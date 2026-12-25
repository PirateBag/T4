import React, {useEffect, useState} from 'react';
import {Box, Button} from '@mui/material';
import DataGridHelper from "../Objects/DataGridHelper.jsx";
import SearchParametersForm from "../Objects/SearchParametersForm.jsx";
import ErrorMessage from "../ErrorMessage.jsx";
import {AdjustmentAddMetadata, AdjustmentQueryMetadata, AdjustmentRowMetadata} from "./Adjustment.js";
import {
    adjustmentCrudUrl,
    adjustmentQueryUrl, orderLineItemQueryUrl
} from "../Globals.js";
import {loadItemPickListAll} from "../Objects/ItemPickListService.js";
import {CRUD_ACTION_INSERT, CRUD_ACTION_NONE} from "../enums/crudAction.js";
import {formatDate} from "../lib/dates.js";
import {ScreenStack} from "../Stack.js";
import {postData} from "../HttpUtils.js";
import {enableButton, noop} from "../lib/noop.js";
import {SPF_NONE, SPF_ORDER_LINE} from '../enums/screenParameterFormats.js';
import {randomId} from "../lib/randomId.js";
import {ITEM, XFER} from "../enums/adjustmentType.js";
import {ORDER_TYPE_NA} from "../enums/orderType.js";

const Adjustment = () => {
    const [message, setMessage] = useState("");
    const [queryParameters, setQueryParameters] = useState([{lineNo: 1}]);
    const [rowsOfQueryResults, setRowsOfQueryResults] = useState([]);
    const [selectedQueryRow, setSelectedQueryRow] = useState(null);
    const [itemPickList, setItemPickList] = useState( [] );
    const [adjustmentsToAdd, setAdjustmentsToAdd] = useState([]);
    const [associatedOrder, setAssociatedOrder] = useState(null);

    // Prototype local function to allow coding default values for new adjustment rows
    const getDefaultAdjustmentValues = (lineNo = 1, base = selectedQueryRow) => {
        return {
            lineNo: lineNo,
            id: 999,
            amount: base?.amount ?? 0,
            itemId: base?.itemId ?? "",
            orderId: base?.orderId ?? "",
            orderType: base?.orderType ?? "",
            effectiveDate: formatDate(new Date()),
            adjustmentType: base?.adjustmentType ?? "",
            crudAction: CRUD_ACTION_INSERT
        };
    };

    const getMaxLineNo = (rows) => {
        const maxLineNo = rows.reduce((max, row) => Math.max(max, row.id), 0) + 1;
        const finalMaxLineNo = isNaN(maxLineNo) ? randomId() : maxLineNo +1;

        console.log( 'MaxLineNo: ' + finalMaxLineNo)
        return finalMaxLineNo;
    }

    const addAdjustmentToQueryResultsItem = ( ) => {
        if (queryParameters.length !== 1 ){
            setMessage( "Please provide one and only one query parameter");
            return;
        }
        const getAdjustmentValuesItem =
            {
                lineNo: getMaxLineNo( rowsOfQueryResults ),
                id: randomId(),
                amount: "1",
                itemId: queryParameters[ 0 ].itemId,
                orderId: "0",
                orderType: ORDER_TYPE_NA,
                effectiveDate: formatDate(new Date()),
                adjustmentType: ITEM,
                crudAction: CRUD_ACTION_INSERT
            };
        setRowsOfQueryResults( prev => [getAdjustmentValuesItem, ...prev ] );
    };
    const addAdjustmentToQueryResultsOrder = ( ) => {
        if ( queryParameters.length === 0 || queryParameters[0].orderId === undefined ){
            setMessage( "Please change Adjustment Query Parameters to include an Order ID");
        }
        const getAdjustmentValuesOrder =
            {
                lineNo: getMaxLineNo( rowsOfQueryResults ),
                id: randomId(),
                amount: queryParameters[ 0 ].amount,
                itemId: queryParameters[ 0 ].itemId,
                orderId: queryParameters[ 0 ].orderId,
                effectiveDate: formatDate(new Date()),
                adjustmentType: XFER,
                orderType: queryParameters[ 0 ].orderType,
                crudAction: CRUD_ACTION_INSERT
            };
        setRowsOfQueryResults( prev => [getAdjustmentValuesOrder, ...prev ] );
    };



    const handleAddAdjustment = () => {
        if ( queryParameters.length !== 1 ) {
            setMessage( "Unable to adjust item balance without exactly one valid item in the query parameters");
        }

        // setAdjustmentsToAdd([getDefaultAdjustmentValues(1, selectedQueryRow)]);
    };

    const handleReversalAdjustment = () => {
        const defaultValues = getDefaultAdjustmentValues(1, selectedQueryRow);
        // setAdjustmentsToAdd([{ ...defaultValues, amount: -(defaultValues.amount ?? 0) || 0 }]);
    };

    function mapItemQueryToAdjustmentQueryParameters( rowsOfItems ) {
        if (!Array.isArray(rowsOfItems)) {
            return [];
        }

        const queryParemetersFromCaller =
            rowsOfItems.map((rowOfItem, index) => ({
            lineNo: index + 1,
            amount: 0,
            itemId: rowOfItem?.id,
            orderType: 'NA',
            crudAction: CRUD_ACTION_NONE
        }));

        return queryParemetersFromCaller;
    }

    function mapOrderLineItemsToAdjustmentQueryParameters( rowsOfOrders ) {
        if (!Array.isArray(rowsOfOrders)) {
            return [];
        }
        const parametersForfQuery =  rowsOfOrders.map((order, index) => ({
            lineNo: index + 1,
            amount: 0,
            orderId : order.id,
            itemId: order.itemId,
            orderType: order.orderType,
            crudAction: CRUD_ACTION_NONE
        }));

        return parametersForfQuery;
    }


    /**
     *
     * @param parameters an array of parameter objects, never a scalar.
     * @param format one of the screenTransitionParameterFormat enum values.
     *
     * @returns an adjustment/query compatible parameter object array.
     */
    function queryParametersFromStack( { parameters, format } ) {
        if ( !Array.isArray(parameters) ) {
            throw new Error( "queryParametersFromStack: parameters must be an array" );
        }

        //  Implicitly SPF_ITEM...
        if ( format === SPF_NONE ) {
            return mapItemQueryToAdjustmentQueryParameters( parameters );
        }
        if ( format === SPF_ORDER_LINE ) {
            return mapOrderLineItemsToAdjustmentQueryParameters( parameters );
        }
        throw new Error( "queryParametersFromStack: format not recognized: " + format );
    }

    // Fetch data on mount if empty
    useEffect(() => {
        const fetchData = async () => {
            try {
                if (rowsOfQueryResults.length === 0) {
                    if ( ScreenStack.stackTop().data !== undefined) {
                        const queryParametersForOpeningScreen = queryParametersFromStack(
                            { parameters : ScreenStack.stackTop().data,
                                format: ScreenStack.stackTop().parameterFormat  } );

                        setQueryParameters( queryParametersForOpeningScreen );
                        const adjstumentToBeTransmitted = { 'rows' : queryParametersForOpeningScreen }

                        const orderToBeTransmitted = { 'rows' : [{ 'orderId' : queryParametersForOpeningScreen[0].orderId } ] }

                        const responses =
                            await Promise.all(
                                [postData( {'parameters' : adjstumentToBeTransmitted, 'url' : adjustmentQueryUrl}),
                                        postData( {'parameters' : orderToBeTransmitted, 'url' : orderLineItemQueryUrl})]);

                        const results = responses[0].data?.data || [];
                        setAssociatedOrder( responses[1].data?.data || [] );
                        results.forEach(row => row.crudAction = CRUD_ACTION_NONE);
                        setRowsOfQueryResults( results )
                    }
                }
            } catch (error) {
                console.error("Error fetching data in useEffect:", error);
                setMessage("Error loading initial data");
            }
        };

        fetchData().catch(error => setMessage("Promise rejection in fetchData:" + error));
        loadItemPickListAll({
            responseSetter: (data) => setItemPickList(data.map(item => ({ value: item.id, label: item.external }))),
            errorMessageSetter: setMessage
        });

    }, []); // Dependency array ensures this runs only on mount



    return (
        <div>
            <ErrorMessage message={message}/>
            <br/>
            <SearchParametersForm
                searchUrl={adjustmentQueryUrl}
                setRowsOfQueryResults={setRowsOfQueryResults}
                setMessage={setMessage}
                queryParameters={queryParameters}
                setQueryParameters={setQueryParameters}
                columns={AdjustmentQueryMetadata}
                label="Adjustment Query Parameters"
                rowsOfQueryResults={rowsOfQueryResults}
                pickListsForSelect = {{ 'itemId' : itemPickList}}
                submitButton={{'label': 'Search', 'url': adjustmentCrudUrl}}
                handleClear={noop}
            />

            <hr style={{margin: "20px 0", borderTop: "1px solid #ccc"}}/>

            <Box sx={{width: '100%', mb: 4}}>
                <DataGridHelper label="Adjustment Query Results"
                                columns={AdjustmentRowMetadata}
                                rows={rowsOfQueryResults}
                                setRows={setRowsOfQueryResults}
                                selectQueryRow={selectedQueryRow}
                                setSelectQueryRow={setSelectedQueryRow}
                                setMessage={setMessage}
                                pickListsForSelect = {{ 'itemId' : itemPickList}}
                                autoHeight={true}
                                showCellVerticalBorder={true}
                                showColumnVerticalBorder={true}
                                submitButton={{ 'label': "Save", 'url': adjustmentCrudUrl }}
                                handleClearButton={enableButton}
                                isInsertOnly={true}
                                extraButtons={
                                    <>
                                        <Button variant="outlined" onClick={addAdjustmentToQueryResultsItem}>New Adjustment:Item</Button>
                                        <Button variant="outlined" onClick={addAdjustmentToQueryResultsOrder}>New Adjustment:Order</Button>
                                        {/*<Button variant="outlined" onClick={() => transitionToItemPropertiesChange()} disabled={!selectedRow}>Properties</Button>*/}
                                        {/*<Button variant="outlined" onClick={transitionToOrders} disabled={!selectedRow}>Orders</Button>*/}
                                        {/*<Button variant="outlined" onClick={transitionToAdjustment} disabled={!selectedRow}>Adjustment</Button>*/}
                                    </>
                                }

                />
            </Box>

            <hr style={{margin: "20px 0", borderTop: "1px solid #ccc"}}/>

            <Box sx={{width: '100%', mb: 4}}>
                <DataGridHelper label="Add Adjustments"
                                columns={AdjustmentAddMetadata}
                                rows={adjustmentsToAdd}
                                setRows={setAdjustmentsToAdd}
                                setMessage={setMessage}
                                handleCancelInsert={enableButton}
                                pickListsForSelect = {{ 'itemId' : itemPickList}}
                                autoHeight={true}
                                hideFooter={true}
                                showCellVerticalBorder={true}
                                showColumnVerticalBorder={true}
                                // submitButton={{ 'label': "Save", url: adjustmentCrudUrl, 'setMessage' : setMessage }}
                                extraButtons={
                                    <>
                                        <Button variant="outlined" onClick={handleAddAdjustment}>Item Balance</Button>
                                        <Button variant="outlined" onClick={handleAddAdjustment}>Assign To Order</Button>
                                        <Button variant="outlined" onClick={handleReversalAdjustment}>Reverse</Button>
                                    </>
                                }
                />
            </Box>
        </div>
    );
};

export default Adjustment;
