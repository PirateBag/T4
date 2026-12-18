import {beforeEach, expect, it, vi} from 'vitest';
import React from 'react';
import App from './App.jsx';
import {ScreenStack} from './Stack.js';
import {ScreenTransition} from './ScreenTransition.js';
import {CRUD_ACTION_NONE} from './enums/crudAction.js';

let state;
let index;
let effects;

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
        useEffect: effect => effects.push(effect),
    };
});

vi.mock('./Forms/Login2.jsx', () => ({default: () => null}));

beforeEach(() => {
    state = [];
    index = 0;
    effects = [];
    ScreenStack.items = [ScreenStack.items[0]];
});

it('tracks the active screen when navigation returns to the same stack depth', () => {
    App();
    const cleanup = effects[0]();
    const screen = label => new ScreenTransition(label, () => null, CRUD_ACTION_NONE, []);
    ScreenStack.push(screen('Item Query'));
    ScreenStack.push(screen('Item Properties'));
    ScreenStack.pop();

    expect(state[1]).toBe(ScreenStack.stackTop());
    cleanup();
});

it('keeps previous screens mounted and hides them until returning', () => {
    App();
    const cleanup = effects[0]();
    const query = () => null;
    const properties = () => null;
    ScreenStack.push(new ScreenTransition('Item Query', query, CRUD_ACTION_NONE, []));
    ScreenStack.push(new ScreenTransition('Item Properties', properties, CRUD_ACTION_NONE, []));

    index = 0;
    let app = App();
    let screens = React.Children.toArray(app.props.children.props.children).slice(1);
    expect(screens).toHaveLength(3);
    expect(screens[1].props.hidden).toBe(true);
    expect(screens[1].props.children.props.value).toBe(false);
    expect(screens[1].props.children.props.children.type).toBe(query);
    expect(screens[1].props.children.props.children.props.isActive).toBe(false);
    expect(screens[2].props.hidden).toBe(false);
    expect(screens[2].props.children.props.value).toBe(true);
    expect(screens[2].props.children.props.children.props.isActive).toBe(true);

    ScreenStack.pop();
    index = 0;
    app = App();
    screens = React.Children.toArray(app.props.children.props.children).slice(1);
    expect(screens).toHaveLength(2);
    expect(screens[1].props.hidden).toBe(false);
    expect(screens[1].props.children.props.value).toBe(true);
    expect(screens[1].props.children.props.children.type).toBe(query);
    expect(screens[1].props.children.props.children.props.isActive).toBe(true);
    cleanup();
});