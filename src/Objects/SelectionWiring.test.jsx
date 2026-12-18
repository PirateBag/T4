import {beforeEach, expect, it, vi} from 'vitest';
import React from 'react';
import {DataGrid} from '@mui/x-data-grid';
import DataGridHelper from './DataGridHelper.jsx';
import SearchParametersForm from './SearchParametersForm.jsx';

let state;
let stateIndex;

vi.mock('react', async (importOriginal) => {
    const actual = await importOriginal();
    return {
        ...actual,
        default: {
            ...actual.default,
            useMemo: callback => callback(),
            useCallback: callback => callback,
        },
        useState: initial => {
            const index = stateIndex++;
            if (!(index in state)) state[index] = initial;
            return [state[index], value => {
                state[index] = typeof value === 'function' ? value(state[index]) : value;
            }];
        },
        useEffect: () => {},
        useMemo: callback => callback(),
    };
});

function findElement(element, type) {
    if (!React.isValidElement(element)) return null;
    if (element.type === type) return element;
    for (const child of React.Children.toArray(element.props.children)) {
        const found = findElement(child, type);
        if (found) return found;
    }
    return null;
}

beforeEach(() => {
    state = [];
    stateIndex = 0;
});

it('converts grid selection models to selected rows for the caller', () => {
    const rows = [{lineNo: 1}, {lineNo: 2}];
    const onSelectionChange = vi.fn();
    const grid = findElement(DataGridHelper({
        rows, columns: [{field: 'lineNo'}], onSelectionChange,
    }), DataGrid);

    grid.props.onRowSelectionModelChange({type: 'include', ids: new Set([2])});
    expect(onSelectionChange).toHaveBeenLastCalledWith([rows[1]]);
    grid.props.onRowSelectionModelChange({type: 'exclude', ids: new Set([2])});
    expect(onSelectionChange).toHaveBeenLastCalledWith([rows[0]]);
    grid.props.onRowSelectionModelChange({type: 'include', ids: new Set()});
    expect(onSelectionChange).toHaveBeenLastCalledWith([]);
});

it('uses selected parameter rows when removing a row', () => {
    let rows = [{lineNo: 1}, {lineNo: 2}];
    const props = {
        queryParameters: rows,
        columns: [{field: 'lineNo'}],
        setQueryParameters: update => { rows = update(rows); },
        handleDelete: () => {},
    };
    let grid = findElement(SearchParametersForm(props), DataGridHelper);
    grid.props.onSelectionChange([rows[1]]);
    stateIndex = 0;
    grid = findElement(SearchParametersForm(props), DataGridHelper);
    expect(grid.props.rowSelectionModel.ids).toEqual(new Set([2]));
    const buttons = React.Children.toArray(grid.props.extraButtons.props.children);
    const remove = buttons[1];
    expect(remove.props.disabled).toBe(false);
    remove.props.onClick();
    expect(rows).toEqual([{lineNo: 1}]);
    stateIndex = 0;
    grid = findElement(SearchParametersForm(props), DataGridHelper);
    expect(grid.props.rowSelectionModel.ids.size).toBe(0);
});