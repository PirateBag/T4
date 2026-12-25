import React, {useEffect, useState} from 'react';
import {Box, Button} from '@mui/material';
import DataGridHelper, {SEARCH_BUTTON_LABEL} from "./DataGridHelper.jsx";
import {postData} from "../HttpUtils.js";
import {noop} from "../lib/noop.js";


const SearchParametersForm = ({
    searchUrl,
    setRowsOfQueryResults,
    setMessage,
    queryParameters,
    setQueryParameters,
    columns,
    label,
    rowsOfQueryResults,
    handleAdd,
    handleDelete,
    handleClear,
    pickListsForSelect = {},
    ...rest
}) => {
    const [selectedQueryRow, setSelectedQueryRow] = useState();
    // const rowSelectionModel = useMemo(() => ({
    //     type: 'include',
    //     ids: new Set(selectedQueryRows.map(row =>
    //         (columns || []).some(col => col.field === 'lineNo') && row.lineNo != null
    //             ? row.lineNo : row.id ?? row[(columns || [])[0]?.field])),
    // }), [selectedQueryRow, columns]);


    const handleAddClick = (event) => {
        if (setQueryParameters) {
            setQueryParameters(prev => {
                const current = Array.isArray(prev) ? prev : (Array.isArray(queryParameters) ? queryParameters : []);
                const maxLineNo = current.reduce((max, row) => {
                    const num = Number(row?.lineNo);
                    return !isNaN(num) && num > max ? num : max;
                }, 0);
                return [...current, { lineNo: maxLineNo + 1 }];
            });
        }
        setSelectedQueryRow( null );
        if (typeof handleAdd === 'function') {
            handleAdd(event);
        }
    };

    const handleClearClick = (event) => {
        if (setQueryParameters) {
            setQueryParameters([{ lineNo: 1 }]);
        }
        setSelectedQueryRow(null);
        if (typeof handleClear === 'function') {
            handleClear(event);
        }
    };

    const handleDeleteClick = (event) => {
        if (setQueryParameters && selectedQueryRow ) {
            const rowsAfterFilteringSelected = queryParameters.filter( (row) => row.lineNo !== selectedQueryRow.lineNo )
            setQueryParameters( rowsAfterFilteringSelected );
            }

        setSelectedQueryRow( null );
        if (typeof handleDelete === 'function' && handleDelete !== noop ) {
            handleDelete(event);
        }
    };

    const handleSearch = async (event) => {
        if (event) event.preventDefault();
        setSelectedQueryRow(null );
        try {
            const response = await postData({
                parameters: { 'rows': queryParameters },
                url: searchUrl
            });
            if (response.status === 200) {
                if (setMessage) setMessage("Success, retrieved " + (response.data?.data?.length || 0) + " rows");
                if (setRowsOfQueryResults) setRowsOfQueryResults(response.data?.data || []);
            } else {
                if (setMessage) setMessage("Error retrieving with response " + response.status);
                if (setRowsOfQueryResults) setRowsOfQueryResults([]);
            }
        } catch (error) {
            if (setMessage) setMessage("Error: " + error.message);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            if (rowsOfQueryResults && rowsOfQueryResults.length === 0) {
                await handleSearch();
            }
        };
        fetchData().catch(error => setMessage && setMessage("Promise rejection in fetchData: " + error));
    }, []);
    return (
        <Box>
            <Box sx={{width: '100%', mb: 2}}>
                <DataGridHelper label={label}
                                columns={columns}
                                rows={queryParameters}
                                setRows={setQueryParameters}
                                setMessage={setMessage}
                                setSelectedRow={setSelectedQueryRow}
                                autoHeight={true}
                                hideFooter={true}
                                // rowSelectionModel={rowSelectionModel}
                                showCellVerticalBorder={true}
                                showColumnVerticalBorder={true}
                                pickListsForSelect={pickListsForSelect}
                                submitButton={{'label': SEARCH_BUTTON_LABEL, 'url': searchUrl,
                                    'searchPanel': setRowsOfQueryResults  }}
                                extraButtons={
                                    <>
                                        <Button
                                            type="button"
                                            variant="contained"
                                            disabled={handleAdd === undefined}
                                            onClick={handleAddClick}
                                        >Add</Button>

                                        <Button
                                            type="button"
                                            variant="contained"
                                            disabled={handleDelete === undefined || selectedQueryRow === null}
                                            onClick={handleDeleteClick} >
                                            Remove
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outlined"
                                            onClick={handleClearClick}
                                        >
                                            Clear
                                        </Button>

                                    </>
                                }
                                {...rest}
                />
            </Box>
        </Box>
    );
};

export default SearchParametersForm;
