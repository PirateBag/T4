import {
    ADJUSTMENT_TYPE_VALIDATION, CRUD_VALIDATION,
    DATE_VALIDATION,
    ID_VALIDATION,
    ORDER_TYPE_VALIDATION, QUANTITY_VALIDATION
} from "../Metadata/Domain.jsx";

export const AdjustmentQueryMetadata = [
    ID_VALIDATION.appendGridFieldOptions( { 'editable': true, 'headerName' : 'Line', 'field' : 'lineNo' } ),
    ID_VALIDATION.appendGridFieldOptions( { 'editable': true ,'headerName': 'Id', 'field' : 'id', 'width' : 100 } ),
    QUANTITY_VALIDATION.appendGridFieldOptions({ 'editable': true, 'headerName': 'Amount', 'field' : 'amount' } ),
    ID_VALIDATION.appendGridFieldOptions( { 'editable': true , 'field' : 'itemId', 'headerName': 'Item', 'width' : 200, useSelect: true } ),
    ID_VALIDATION.appendGridFieldOptions( { 'editable': true, 'headerName' : 'Order', 'field' : 'orderId' } ),
    ORDER_TYPE_VALIDATION.appendGridFieldOptions({  'headerName': 'Order Type', 'field' : 'orderType' } ),
    DATE_VALIDATION.appendGridFieldOptions({ 'editable': true, 'headerName': 'Date', 'field' : 'effectiveDate' } ),
    ADJUSTMENT_TYPE_VALIDATION.appendGridFieldOptions({ 'editable': true, 'headerName': 'Adjust Type', 'field' : 'adjustmentType' } )
 ];

// You are not allowed to change anything in an existing row of Adjustment.
export const AdjustmentRowMetadata = [
    ID_VALIDATION.appendGridFieldOptions( { 'editable': false, 'headerName' : 'Line', 'field' : 'lineNo' } ),
    CRUD_VALIDATION.appendGridFieldOptions( { 'editable': false, 'hidden': 'true', headerName: 'Action' } ),
    ID_VALIDATION.appendGridFieldOptions( { 'editable': false , 'headerName': 'Id', 'field' : 'id', 'width' : 100 } ),
    QUANTITY_VALIDATION.appendGridFieldOptions({ 'editable': true, 'headerName': 'Amount', 'field' : 'amount' } ),
    ID_VALIDATION.appendGridFieldOptions( { 'editable': false , 'field' : 'itemId', 'headerName': 'Item', 'width' : 200 } ),
    //  For adjustments only , allow the min value of the order id to be 0, not 1...
    ID_VALIDATION.appendGridFieldOptions( { 'editable': false, 'headerName' : 'Order', 'field' : 'orderId',     minValue: 0, } ),
    ORDER_TYPE_VALIDATION.appendGridFieldOptions({ 'editable': false, 'headerName': 'Order Type', 'field' : 'orderType' } ),
    DATE_VALIDATION.appendGridFieldOptions({ 'editable': false, 'headerName': 'Date', 'field' : 'effectiveDate' } ),
    ADJUSTMENT_TYPE_VALIDATION.appendGridFieldOptions({ 'editable': false, 'headerName': 'Adjust Type', 'field' : 'adjustmentType' } )
];


export const AdjustmentAddMetadata = [
    ID_VALIDATION.appendGridFieldOptions( { 'editable': false, 'headerName' : 'Line', 'field' : 'lineNo' } ),
    CRUD_VALIDATION.appendGridFieldOptions( { 'editable': false, 'hidden': 'true', headerName: 'Action' } ),
    ID_VALIDATION.appendGridFieldOptions( { 'editable': false, 'headerName': 'Id', 'field' : 'id', 'width' : 100 } ),
    QUANTITY_VALIDATION.appendGridFieldOptions({ 'editable': true, 'headerName': 'Amount', 'field' : 'amount' } ),
    ID_VALIDATION.appendGridFieldOptions( { 'editable': true , 'field' : 'itemId', 'headerName': 'Item', 'width' : 200, useSelect: true } ),
    ID_VALIDATION.appendGridFieldOptions( { 'editable': true, 'headerName' : 'Order', 'field' : 'orderId' } ),
    ORDER_TYPE_VALIDATION.appendGridFieldOptions({  'editable' : false, 'headerName': 'Order Type', 'field' : 'orderType' } ),
    DATE_VALIDATION.appendGridFieldOptions({ 'editable': true, 'headerName': 'Date', 'field' : 'effectiveDate' } ),
    ADJUSTMENT_TYPE_VALIDATION.appendGridFieldOptions({ 'editable': true, 'headerName': 'Adjust Type', 'field' : 'adjustmentType' } )
];
