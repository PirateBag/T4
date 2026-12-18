// Returns a random positive integer from min (default 100000) up to min + range - 1

export const minimumRandomId = 100000;
export function isIdRandom( id ) { return id >= minimumRandomId }
export function isDatabaseId( id ) { return id < minimumRandomId }



/**
 * Supports the cancel this insert button.
 * Returns true if the insert is disabled.
 *
 * @param object
 * @returns {boolean}
 */
export function disableIfRandom( object ) {
    if ( object === undefined || object?.id === undefined ) {
        return true;
    }

    return !isIdRandom(object.id);
}
/**
 * Supports the cancel this insert button.
 * Returns true if the insert is disabled.
 *
 * @param object
 * @returns {boolean}
 */
export function disableIfDatabase( object ) {
    if ( object === undefined || object?.id === undefined ) {
        return true;
    }

    return !isDatabaseId( object.id );
}



export const randomId = (min = minimumRandomId, range = 1000000) => {
    return Math.floor(Math.random() * range) + min;
};
