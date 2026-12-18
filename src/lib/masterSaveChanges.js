import {CRUD_ACTION_DELETE, CRUD_ACTION_INSERT, CRUD_ACTION_NONE} from "../enums/crudAction.js";
import {postData} from "../HttpUtils.js";
import {extractMessageFromResponse} from "./extractMessageFromResponse.js";

 function isRowMemberOf( {searchFor, rowsToSearch} ) {
     const rValue = rowsToSearch.some( row => row.id === searchFor.id );
     return rValue;
 }

export function mergeRowsFromResponse( { response, rows, updatedRowsSetter } ) {
    if ( response.status === 200 && response.data.errors.length === 0) {

        const listOfRowsToDeleteFromResponse = rows.filter( row => row.crudAction === CRUD_ACTION_DELETE );

        const rowsFromResponse = response.data.data;
        const rowsFromResponseLessDeleted = rowsFromResponse.filter(
            (row) => !isRowMemberOf(  {'searchFor' : row, 'rowsToSearch' : listOfRowsToDeleteFromResponse } ) );

        const screenWithoutChangedRows =  rows.filter( row => row.crudAction === CRUD_ACTION_NONE );

        const combinedChanges = screenWithoutChangedRows.concat( rowsFromResponseLessDeleted );

        const combinedChangesWithCrudActionNOne = combinedChanges.map( row => { return { ...row, crudAction: CRUD_ACTION_NONE } } );

        console.log( "Combined changes to be added to screen.", combinedChangesWithCrudActionNOne );
        updatedRowsSetter( combinedChangesWithCrudActionNOne );
    }
}
export async function masterSaveChanges( { rows, messageSetter, updatedRowsSetter, url } ) {

    const rowsWithInsertIdsSetToZero =
        rows.map( row => row.crudAction === CRUD_ACTION_INSERT ? { ...row, id: 0 } : row );
    const objectToTransmit =  { rows: rowsWithInsertIdsSetToZero.filter( row => row.crudAction !== CRUD_ACTION_NONE ) };

    try {
        const response  = await postData({
            'parameters': objectToTransmit,
            'url': url
        });

        mergeRowsFromResponse( { response, rows, updatedRowsSetter } );

        if ( response.status !== 200 ) {
            messageSetter( "Error updating order: Status: " + response.status );
            return response;
        }
        const errorMessage = extractMessageFromResponse( response );
        messageSetter( errorMessage );
        return response;
    } catch (error) {
        messageSetter("Unusual error updating order: " +  error );
        return error.response || { status: 500 };
    }
}

