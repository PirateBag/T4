import {expect, it, vi} from 'vitest';
import React from 'react';
import GenericText from './GenericText.jsx';
import DataGridHelper from '../Objects/DataGridHelper.jsx';
import {ScreenStack} from '../Stack.js';

vi.mock('react', async (importOriginal) => {
    const actual = await importOriginal();
    return {...actual, useMemo: callback => callback()};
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

it('only mounts the report grid while its screen is active', () => {
    const stackTop = vi.spyOn(ScreenStack, 'stackTop').mockReturnValue({
        label: 'Report', data: [{message: 'Header'}, {id: 1, message: 'Row'}],
    });

    expect(findElement(GenericText({isActive: false}), DataGridHelper)).toBeNull();
    expect(findElement(GenericText({isActive: true}), DataGridHelper).props.rows).toEqual([{id: 1, message: 'Row'}]);
    stackTop.mockRestore();
});