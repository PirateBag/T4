import {beforeEach, expect, it, vi} from 'vitest';
import React from 'react';
import OrderMaster from './OrderMaster.jsx';
import DataGridHelper from '../Objects/DataGridHelper.jsx';
import {postData} from '../HttpUtils.js';

let state;
let index;

vi.mock('react', async (importOriginal) => {
    const actual = await importOriginal();
    return {
        ...actual,
        useState: initial => {
            const current = index++;
            if (!(current in state)) state[current] = initial;
            return [state[current], value => {
                state[current] = typeof value === 'function' ? value(state[current]) : value;
            }];
        },
        useRef: initial => {
            const current = index++;
            if (!(current in state)) state[current] = {current: initial};
            return state[current];
        },
        useEffect: () => {},
    };
});
vi.mock('../HttpUtils.js', () => ({postData: vi.fn()}));

function findGrid(element, label) {
    if (!React.isValidElement(element)) return null;
    if (element.type === DataGridHelper && element.props.label === label) return element;
    for (const child of React.Children.toArray(element.props.children)) {
        const found = findGrid(child, label);
        if (found) return found;
    }
    return null;
}

function render() {
    index = 0;
    return OrderMaster();
}

beforeEach(() => {
    state = [];
    vi.resetAllMocks();
});

it('loads components for the latest selection and ignores stale responses', async () => {
    const pending = [];
    postData.mockImplementation(() => new Promise(resolve => pending.push(resolve)));
    let tree = render();
    let grid = findGrid(tree, 'Order Query Results');
    grid.props.setSelectedRow({id: 1});
    grid.props.setSelectedRow({id: 2});
    expect(postData).toHaveBeenCalledTimes(2);
    expect(postData.mock.calls[1][0].parameters.rows).toEqual([{parentOliId: 2}]);
    pending[1]({data: {data: [{id: 20}]}});
    await vi.waitFor(() => expect(findGrid(render(), 'Inputs to order:').props.rows).toHaveLength(1));
    pending[0]({data: {data: [{id: 10}]}});
    await Promise.resolve();
    await Promise.resolve();
    tree = render();
    expect(findGrid(tree, 'Inputs to order:').props.rows[0].id).toBe(20);
    grid = findGrid(tree, 'Order Query Results');
    grid.props.setSelectedRow(null);
    expect(findGrid(render(), 'Inputs to order:').props.rows).toEqual([]);
});

it('invalidates pending requests on deselection and avoids duplicate requests', async () => {
    let resolve;
    postData.mockImplementation(() => new Promise(done => { resolve = done; }));
    const grid = findGrid(render(), 'Order Query Results');
    grid.props.setSelectedRow({id: 1});
    grid.props.setSelectedRow({id: 1});
    expect(postData).toHaveBeenCalledTimes(1);
    grid.props.setSelectedRow(null);
    resolve({data: {data: [{id: 10}]}});
    await Promise.resolve();
    await Promise.resolve();
    expect(findGrid(render(), 'Inputs to order:').props.rows).toEqual([]);
});

it('reports a component loading failure', async () => {
    postData.mockRejectedValue(new Error('network error'));
    findGrid(render(), 'Order Query Results').props.setSelectedRow({id: 1});
    await vi.waitFor(() => expect(state[0]).toBe('Error loading components'));
});