import React, { Fragment, useEffect, useMemo, useState } from "react"
import {
  useTable,
  useGlobalFilter,
  useSortBy,
  useFilters,
  usePagination,
} from "react-table"

import {
  Table,
  Row,
  Col,
  Button,
  Input,
  UncontrolledTooltip,
  Badge,
  Alert,
  ListGroup,
  ListGroupItem,
} from "reactstrap"
import {
  DefaultColumnFilter,
  Filter,
  GlobalFilter,
} from "../Filters"
import { Date, Name } from "../ColumnFormatters"
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { showError } from "helpers"
import LoadingSpinner from "components/Common/LoadingSpinner"
import { TableRangeFooterLabel } from "components/Common/TableRangeFooterLabel"
import { setNumberState, selectNumberTotalRecords, selectNumberList } from "redux/number/slice"
import { formatPhoneNumber } from "react-phone-number-input" // Import phone formatter
import { useListNumberQuery } from "redux/number/api"

const ListNumbers = ({ load, onView }) => {
  const data = useSelector(selectNumberList)
  const totalRecords = useSelector(selectNumberTotalRecords)

  const dispatch = useDispatch()

  const [pSize, setPSize] = useState(10)
  const columns = useMemo(
    () => [
      {
        Header: "Number",
        accessor: "number",
        disableFilters: true,
        Cell: cellProps => {
          const formattedNumber = formatPhoneNumber(cellProps.value) // Formatting the number in USA format
          return <span>{formattedNumber}</span>
        },
      },
      {
        Header: "Buy Status",
        accessor: "buyStatus",
        disableFilters: true,
        Cell: cellProps => {
          const status = cellProps.value
          let color = ""
          if (status === "success") color = "success"
          if (status === "pending") color = "warning"
          if (status === "failure") color = "danger"
          return (
            <Badge color={color}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
          )
        },
      },
      {
        Header: "Buy At",
        accessor: "createdAt",
        disableFilters: true,
        Cell: cellProps => <Date {...cellProps} />,
      },
      {
        Header: "In Use",
        accessor: "campaign",
        disableFilters: true,
        Cell: cellProps => {
          const inboundCampaign = cellProps.row.original.inboundCampaign;
          const outboundCampaign = cellProps.row.original.outboundCampaign;
      
          // Check if either of the campaigns is present
          if (inboundCampaign || outboundCampaign) {
            return (
              <ListGroup horizontal>
                {/* Show inbound campaign if available */}
                {inboundCampaign && (
                  <ListGroupItem color="info">
                    Inbound: <strong>{inboundCampaign}</strong>
                  </ListGroupItem>
                )}
      
                {/* Show outbound campaign if available */}
                {outboundCampaign && (
                  <ListGroupItem color="success">
                    Outbound: <strong>{outboundCampaign}</strong>
                  </ListGroupItem>
                )}
              </ListGroup>
            );
          } else {
            // If both campaigns are null, display a neutral message
            return <div className="text-muted">-</div>;
          }
        },
      }
      
      


      // {
      //   Header: "Action",
      //   accessor: "action",
      //   disableFilters: true,
      //   disableSortBy: true,
      //   Cell: cellProps => {
      //     const number = cellProps.row.original
      //     return (
      //       <div className="d-flex gap-3">
      //         <Link
      //           to="#"
      //           className="text-success"
      //           onClick={() => onView(number._id)}
      //         >
      //           <i className="mdi mdi-eye font-size-18" id="viewtooltip" />
      //           <UncontrolledTooltip placement="top" target="viewtooltip">
      //             View
      //           </UncontrolledTooltip>
      //         </Link>
      //       </div>
      //     )
      //   },
      // },
    ],
    [onView]
  )

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    state,
    preGlobalFilteredRows,
    setGlobalFilter,
    visibleColumns,
    state: { pageIndex, pageSize, globalFilter, filters },
  } = useTable(
    {
      columns,
      data,
      defaultColumn: { Filter: DefaultColumnFilter },
      initialState: {
        pageIndex: 0,
        pageSize: 10,
        sortBy: [{ desc: true, id: "createdAt" }],
        hiddenColumns: ["_id"],
      },
      autoResetFilters: false,
      autoResetGlobalFilter: false,
      autoResetSortBy: false,
      manualPagination: true,
      manualSortBy: true,
      manualFilters: true,
      autoResetPage: false,
      pageCount: Math.ceil((totalRecords || 10) / pSize),
    },
    useGlobalFilter,
    useFilters,
    useSortBy,
    usePagination
  )

  const generateSortingIndicator = column => {
    return column.isSorted ? (column.isSortedDesc ? " 🔽" : " 🔼") : ""
  }

  const onChangeInPageSize = event => {
    setPageSize(Number(event.target.value))
    setPSize(Number(event.target.value))
  }

  const onGoToPage = event => {
    const page = event.target.value ? Number(event.target.value) - 1 : 0
    gotoPage(page)
  }

  const listNumber = useListNumberQuery()

  if (listNumber.isSuccess) {
    dispatch(setNumberState({ list: listNumber?.data?.data?.list || [], totalRecords: listNumber?.data?.data?.totalRecords }))
  }

  if (listNumber.isError) {
    showError(listNumber.error)
  }

  useEffect(() => {
    listNumber.refetch()

    return () => {
      dispatch(
        setNumberState({
          list: [],
          totalRecords: 0,
        })
      )
    }
  }, [load, filters, state])

  return (
    <Fragment>
      <Row className="mb-2">
        <Col md={2}>
          <select
            className="form-select"
            value={pageSize}
            onChange={onChangeInPageSize}
          >
            {[10, 20, 30, 40, 50].map(pageSize => (
              <option key={pageSize} value={pageSize}>
                Show {pageSize}
              </option>
            ))}
          </select>
        </Col>
      </Row>

      <div className="table-responsive react-table">
        <Table bordered hover {...getTableProps()}>
          <thead className="table-light table-nowrap">
            <tr>
              <th
                colSpan={visibleColumns.length}
                style={{ textAlign: "left" }}
              >
                <GlobalFilter
                  preGlobalFilteredRows={preGlobalFilteredRows}
                  globalFilter={state.globalFilter}
                  setGlobalFilter={setGlobalFilter}
                />
              </th>
            </tr>

            {headerGroups.map(headerGroup => (
              <tr key={headerGroup.id} {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map(column => (
                  <th key={column.id}>
                    <div className="mb-2" {...column.getSortByToggleProps()}>
                      {column.render("Header")}
                      {generateSortingIndicator(column)}
                    </div>
                    <Filter column={column} />
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody {...getTableBodyProps()}>
            {(listNumber.isFetching || listNumber.isLoading) && (
              <tr>
                <td colSpan={visibleColumns.length} style={{ textAlign: "center" }}>
                  <LoadingSpinner />
                </td>
              </tr>
            )}

            {!page.length && !listNumber.isFetching && !listNumber.isLoading && (
              <tr>
                <td colSpan={visibleColumns.length} style={{ textAlign: "center" }}>
                  <p>No Records Found</p>
                </td>
              </tr>
            )}

            {!listNumber.isFetching && !listNumber.isLoading &&
              page.map(row => {
                prepareRow(row)
                return (
                  <Fragment key={row.getRowProps().key}>
                    <tr>
                      {row.cells.map(cell => {
                        return (
                          <td key={cell.id} {...cell.getCellProps()}>
                            {cell.render("Cell")}
                          </td>
                        )
                      })}
                    </tr>
                  </Fragment>
                )
              })}
          </tbody>
        </Table>
      </div>

      {totalRecords ? (
        <Row className="justify-content-md-end justify-content-center align-items-center">
          <Col className="col justify-content-start">
            <TableRangeFooterLabel
              pageIndex={pageIndex}
              pageSize={pageSize}
              totalRecords={totalRecords}
              label={"record(s)"}
            />
          </Col>
          <Col className="col-md-auto">
            <div className="d-flex gap-1">
              <Button
                color="primary"
                onClick={() => gotoPage(0)}
                disabled={!canPreviousPage}
              >
                {"<<"}
              </Button>
              <Button
                color="primary"
                onClick={previousPage}
                disabled={!canPreviousPage}
              >
                {"<"}
              </Button>
            </div>
          </Col>
          <Col className="col-md-auto d-none d-md-block">
            Page{" "}
            <strong>
              {pageIndex + 1} of {pageOptions.length}
            </strong>
          </Col>
          <Col className="col-md-auto">
            <Input
              type="number"
              min={1}
              style={{ width: 70 }}
              max={pageOptions.length}
              defaultValue={pageIndex + 1}
              onChange={onGoToPage}
            />
          </Col>
          <Col className="col-md-auto">
            <div className="d-flex gap-1">
              <Button
                color="primary"
                onClick={nextPage}
                disabled={!canNextPage}
              >
                {">"}
              </Button>
              <Button
                color="primary"
                onClick={() => gotoPage(pageCount - 1)}
                disabled={!canNextPage}
              >
                {">>"}
              </Button>
            </div>
          </Col>
        </Row>
      ) : null}
    </Fragment>
  )
}

export default ListNumbers
