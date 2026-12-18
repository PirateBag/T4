import {expect, it, vi} from 'vitest';
import React from 'react';
import {DataGrid} from '@mui/x-data-grid';
import {Button} from '@mui/material';
import DataGridHelper from './DataGridHelper.jsx';
import {enableButton} from '../lib/noop.js';

let active = true;

vi.mock('react', async (importOriginal) => {
    const actual = await importOriginal();
    const hooks = {useContext: () => active, useMemo: callback => callback(), useCallback: callback => callback};
    return {...actual, ...hooks, default: {...actual.default, ...hooks}};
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

it('unmounts the grid on hidden screens and restores it when active', () => {
    active = false;
    expect(findElement(DataGridHelper({rows: [], columns: []}), DataGrid)).toBeNull();
    active = true;
    expect(findElement(DataGridHelper({rows: [], columns: []}), DataGrid)).not.toBeNull();
});

it('disables the cancel-insert button when no row or a database row is selected', () => {
    const props = {rows: [], columns: [], handleCancelInsert: enableButton, showRows: false, extraButtons: <></>};
    expect(findElement(DataGridHelper({...props, selectedRow: null}), Button).props.disabled).toBe(true);
    expect(findElement(DataGridHelper({...props, selectedRow: undefined}), Button).props.disabled).toBe(true);
    expect(findElement(DataGridHelper({...props, selectedRow: {id: 1}}), Button).props.disabled).toBe(true);
    const button = findElement(DataGridHelper({...props, selectedRow: {id: 100000}}), Button);
    expect(button.props.children).toBe('CancelThis Insert');
    expect(button.props.disabled).toBe(false);
});