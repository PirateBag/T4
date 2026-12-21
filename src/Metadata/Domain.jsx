import {ValidationRule} from './ValidateRule.js';
import {CaseConversion} from "./ValidationRuleConstants.js";

/**
 * Validation rules for username field
 * - Min length: 3 characters
 * - Max length: 20 characters
 * - Case: lowercase
 * - Prevents default value 'user'
 */

export const USERNAME_VALIDATION = new ValidationRule({
    domainName: 'userName',
    type: 'text',
    minLengthInChars: 3,
    maxLengthInChars: 20,
    caseConversion: CaseConversion.NONE,
    defaultValue: 'fred',
    defaultHeader: 'User Name'
});

/**
 * Validation rules for password field
 * - Min length: 8 characters
 * - Max length: 50 characters
 * - Case: none (case-sensitive)
 * - Prevents default value 'password'
 */
export const PASSWORD_VALIDATION = new ValidationRule({
    domainName: 'password',
    type: 'password',
    minLength: 6,
    maxLength: 50,
    caseConversion: CaseConversion.NONE,
    defaultValue: 'dilban',
    defaultHeader: 'Password'
});

/**
 * Validation rules for SummaryId field
 * - Min length: 6 characters
 * - Max length: 50 characters
 * - Case: none
 * - Prevents default value 'password'
 */
export const SUMMARYID_VALIDATION = new ValidationRule({
    domainName: 'summaryId',
    type: 'text',
    minLengthInChars: 6,
    maxLengthInChars: 10,
    caseConversion: CaseConversion.NONE,
    defaultHeader: 'Summary ID'
});

/**
 * Validation rules for any ID reference, be it Primary or foreign key.
 * It is likely additional support will be required to provide picklists.
 * - Min length: 1 character
 * - Max length: 10 characters
 * - Case: none
 * - Prevents default value 'password'
 */
export const ID_VALIDATION = new ValidationRule({
    domainName: 'id',
    type: 'number',
    minValue: 1,
    minLengthInChars: 1,
    maxLengthInChars: 4,
    caseConversion: CaseConversion.NONE,
    defaultHeader: 'Id'
});


/**
 * Validation rules for any cost reference.
 * PIt is likely additional support will be required to provide picklists.
 * - Min length: 1 character
 * - Max length: 10 characters
 * - Case: none
 * - Prevents default value 'password'
 */
export const COST_VALIDATION = new ValidationRule({
    domainName: 'unitCost',
    type: 'number',
    minLengthInChars: 1,
    maxLengthInChars: 10,
    caseConversion: CaseConversion.NONE,
    // defaultValue: 0.0,
    minValue: 0.0,
    defaultHeader: 'Unit Cost'
});

/**
 * Validation rules for Sourcing.  Presentation is a three-character upper case string.
 * - Min length: 3 characters
 * - Max length: 3 characters
 * - Case: none
 * - Prevents default value 'password'
 */
export const SOURCING_VALIDATION = new ValidationRule({
    domainName: 'sourcing',
    type: 'singleSelect',
    minLengthInChars: 3,
    maxLengthInChars: 3,
    caseConversion: CaseConversion.NONE,
    valueOptions: ['MAN', 'PUR' ],
    defaultHeader: 'Source'
});



/**
 * Validation rules for Description field
 * - Min length: 6 characters
 * - Max length: 50 characters
 * - Case: none
 * - Prevents default value 'password'
 */
export const DESCRIPTION_VALIDATION = new ValidationRule({
    type: 'text',
    domainName: 'description',
    defaultHeader: 'Description',
    minLengthInChars: 6,
    maxLengthInChars: 30,
    caseConversion: CaseConversion.NONE
});


/* Validation rules for any depth reference.
* - Min length: 1 character
* - Max length: 3 characters
* - Case: none
*/
export const MAX_DEPTH_VALIDATION = new ValidationRule({
    domainName: 'maxDepth',
    type: 'number',
    minLengthInChars: 1,
    maxLengthInChars: 3,
    caseConversion: CaseConversion.NONE,
    // defaultValue: 0,
    defaultHeader: 'Depth'
});

/* Validation rules for any depth reference.
* - Min length: 1 character
* - Max length: 3 characters
* - Case: none
*/
export const LEAD_TIME_VALIDATION = new ValidationRule({
    domainName: 'leadTime',
    type: 'number',
    minLengthInChars: 1,
    maxLengthInChars: 9,
    caseConversion: CaseConversion.NONE,
    minValue : 1,
    // defaultValue: 0,
    defaultHeader: 'Lead Time'
});


export const QUANTITY_VALIDATION = new ValidationRule({
    domainName: 'quantityPer',
    type: 'number',
    minLengthInChars: 1,
    maxLengthInChars: 8,
    caseConversion: CaseConversion.NONE,
    // defaultValue: 0.0,
    defaultHeader: 'Quantity Per Volume'
});

export const TEXT_VALIDATION = new ValidationRule({
    domainName: 'text',
    type: 'text',
    minLengthInChars: 0,
    maxLengthInChars: 100,
    caseConversion: CaseConversion.NONE,

    defaultValue: " ",
    defaultHeader: ' '
});

export const CRUD_VALIDATION = new ValidationRule({
    domainName: 'crudAction',
    type: 'text',
    minLengthInChars: 6,
    maxLengthInChars: 6,
    caseConversion: CaseConversion.UPPERCASE,

    defaultValue: " ",
    defaultHeader: ' ',
    editable: false
});

export const DATE_VALIDATION = new ValidationRule({
    domainName: 'date',
    type: 'text',
    minLengthInChars: 9,
    maxLengthInChars: 10,
    caseConversion: CaseConversion.UPPERCASE,
    defaultValue: " ",
    defaultHeader: ' ',
    editable: false
});

export const CHECKBOX_VALIDATION = new ValidationRule({
    domainName: 'checkbox',
    type: 'checkbox',
    defaultValue: true,
    defaultHeader: 'Checkbox'
});

export const ORDER_STATE_VALIDATION  = new ValidationRule({
    domainName: 'orderState',
    type: 'singleSelect',
    minLengthInChars: 4,
    maxLengthInChars: 6,
    caseConversion: CaseConversion.UPPER,
    valueOptions: ['PLANNED', 'OPEN', 'CLOSED'],
    defaultHeader: 'Order State'
});

export const ORDER_TYPE_VALIDATION = new ValidationRule({
    domainName: 'orderType',
    type: 'singleSelect',
    minLengthInChars: 2,
    maxLengthInChars: 6,
    caseConversion: CaseConversion.UPPER,
    valueOptions: ['PO', 'MODET', 'MOHEAD', 'NA' ],
    defaultHeader: 'Order State'
});

export const ADJUSTMENT_TYPE_VALIDATION = new ValidationRule({
    domainName: 'orderType',
    type: 'singleSelect',
    minLengthInChars: 4,
    maxLengthInChars: 6,
    caseConversion: CaseConversion.UPPER,
    valueOptions: ['ITEM', 'XFER' ],
    defaultHeader: 'Adjustment Type'
});


/**
 * Array of all validation rules
 */
export const VALIDATION_RULES = [
    USERNAME_VALIDATION,
    PASSWORD_VALIDATION,
    SUMMARYID_VALIDATION,
    DESCRIPTION_VALIDATION,
    ID_VALIDATION,
    COST_VALIDATION,
    SOURCING_VALIDATION,
    MAX_DEPTH_VALIDATION,
    LEAD_TIME_VALIDATION,
    QUANTITY_VALIDATION,
    TEXT_VALIDATION,
    CRUD_VALIDATION,
    DATE_VALIDATION,
    CHECKBOX_VALIDATION,
    ORDER_STATE_VALIDATION,
    ORDER_TYPE_VALIDATION
];


