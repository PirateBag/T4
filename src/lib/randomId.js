// Returns a random positive integer from min (default 100000) up to min + range - 1

export const minimumRandomId = 100000;
export function isIdRandom( id ) { return id >= minimumRandomId }
export function isDatabaseId( id ) { return id < minimumRandomId }

export function ifObjectHasDbId( object ) { object.id && isDatabaseId(object.id) }
export function ifObjectHasRandomId( object ) { object.id && isIdRandom(object.id) }

export const randomId = (min = minimumRandomId, range = 1000000) => {
    return Math.floor(Math.random() * range) + min;
};
