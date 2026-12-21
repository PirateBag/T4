import {
    COST_VALIDATION,
    CRUD_VALIDATION,
    DESCRIPTION_VALIDATION,
    ID_VALIDATION,
    LEAD_TIME_VALIDATION,
    QUANTITY_VALIDATION,
    SOURCING_VALIDATION
} from "../Metadata/Domain.jsx";

export const ItemDtoToString = (item) => item.id + "," + item.description;
export const ItemDtoToStringWithOperation = (item) => "Updated: " + ItemDtoToString(item);


export const ParentItemRules = [
    ID_VALIDATION.appendGridFieldOptions( { 'editable': false } ),
    DESCRIPTION_VALIDATION.appendGridFieldOptions({ 'editable': true, 'headerName' : 'Description' } ),
    COST_VALIDATION.appendGridFieldOptions({ 'editable': true,'headerName': 'Unit Cost' } ),
    SOURCING_VALIDATION.appendGridFieldOptions({ 'editable': true, 'headerName' : 'Sourcing'} ),
    LEAD_TIME_VALIDATION.appendGridFieldOptions({ 'editable': true, headerName : 'Lead Time' } ),
    CRUD_VALIDATION.appendGridFieldOptions( { 'editable': false, 'hidden': 'true'} )
];


export const BomComponentsDto = [
    //  ID_VALIDATION.appendGridFieldOptions({field: 'id', 'editable': false, 'headerName': 'Id'}),
    ID_VALIDATION.appendGridFieldOptions({field: 'childId', 'editable': true, 'headerName': 'Child', width: 300, useSelect: true}),
    QUANTITY_VALIDATION.appendGridFieldOptions({field: 'quantityPer', 'editable': true, 'headerName' : 'Quantiy Per', width: 145}),
    COST_VALIDATION.appendGridFieldOptions({field: 'unitCost', editable: false, 'headerName': 'Unit Cost', width: 115}),
    COST_VALIDATION.appendGridFieldOptions({
        field: 'extendedCost',
        editable: false,
        'headerName': 'Extended Cost',
        width: 115
    })
]

export const BomParentsDto = [
    //  ID_VALIDATION.appendGridFieldOptions({field: 'id', 'editable': false, 'headerName': 'Id'}),
    DESCRIPTION_VALIDATION.appendGridFieldOptions({
        field: 'parentDescription',
        'editable': false,
        'headerName': 'Parent',
        width: 300,
        focusable: false
    }),
    QUANTITY_VALIDATION.appendGridFieldOptions({field: 'quantityPer', 'editable': true, 'headerName' : 'Quantiy Per', width: 145}),
    COST_VALIDATION.appendGridFieldOptions({field: 'unitCost', editable: false, 'headerName': 'Unit Cost', width: 115}),
    COST_VALIDATION.appendGridFieldOptions({
        field: 'extendedCost',
        editable: false,
        'headerName': 'Extended Cost',
        width: 115
    })
]
