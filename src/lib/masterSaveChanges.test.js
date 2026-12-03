import { describe, it, expect, vi } from 'vitest';
import { mergeRowsFromResponse } from './masterSaveChanges.js';
import { CRUD_ACTION_CHANGE, CRUD_ACTION_DELETE, CRUD_ACTION_INSERT, CRUD_ACTION_NONE } from '../enums/crudAction.js';

describe('mergeRowsFromResponse', () => {
    it('merges response inserts and changes after retained rows', () => {
        const rows = [
            { id: 1, crudAction: CRUD_ACTION_NONE },
            { id: 2, crudAction: CRUD_ACTION_CHANGE },
            { id: -1, crudAction: CRUD_ACTION_INSERT },
            { id: 3, crudAction: CRUD_ACTION_DELETE },
        ];
        const inserted = { id: 4, crudAction: CRUD_ACTION_INSERT };
        const changed = { id: 2, crudAction: CRUD_ACTION_CHANGE, name: 'updated' };
        const updatedRowsSetter = vi.fn();

        mergeRowsFromResponse({
            response: { status: 200, data: { errors: [], data: [changed, inserted] } },
            rows,
            updatedRowsSetter,
        });

        expect(updatedRowsSetter).toHaveBeenCalledOnce();
        expect(updatedRowsSetter).toHaveBeenCalledWith([
            rows[0], rows[1], inserted, { id: 2, crudAction: CRUD_ACTION_NONE, name: 'updated' },
        ]);
        expect(changed.crudAction).toBe(CRUD_ACTION_NONE);
        expect(inserted.crudAction).toBe(CRUD_ACTION_INSERT);
    });

    it('resets response rows matching removed on-screen inserts or deletes', () => {
        const updatedRowsSetter = vi.fn();
        mergeRowsFromResponse({
            response: { status: 200, data: { errors: [], data: [
                { id: 1, crudAction: CRUD_ACTION_INSERT },
                { id: 2, crudAction: CRUD_ACTION_DELETE },
            ] } },
            rows: [
                { id: 1, crudAction: CRUD_ACTION_INSERT },
                { id: 2, crudAction: CRUD_ACTION_DELETE },
            ],
            updatedRowsSetter,
        });

        expect(updatedRowsSetter).toHaveBeenCalledWith([
            { id: 1, crudAction: CRUD_ACTION_NONE },
            { id: 2, crudAction: CRUD_ACTION_NONE },
        ]);
    });

    it('sets an empty array when both row lists are empty', () => {
        const updatedRowsSetter = vi.fn();
        mergeRowsFromResponse({
            response: { status: 200, data: { errors: [], data: [] } },
            rows: [],
            updatedRowsSetter,
        });
        expect(updatedRowsSetter).toHaveBeenCalledExactlyOnceWith([]);
    });

    it('does not update rows for a non-200 response', () => {
        const updatedRowsSetter = vi.fn();
        mergeRowsFromResponse({ response: { status: 500 }, rows: [], updatedRowsSetter });
        expect(updatedRowsSetter).not.toHaveBeenCalled();
    });

    it('does not update rows when the response contains errors', () => {
        const updatedRowsSetter = vi.fn();
        const row = { id: 1, crudAction: CRUD_ACTION_CHANGE };
        mergeRowsFromResponse({
            response: { status: 200, data: { errors: ['failed'], data: [row] } },
            rows: [row],
            updatedRowsSetter,
        });
        expect(updatedRowsSetter).not.toHaveBeenCalled();
        expect(row.crudAction).toBe(CRUD_ACTION_CHANGE);
    });
});