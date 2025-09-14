import React, { Fragment, useEffect, useMemo, useState } from "react";
import {
  useTable,
  useGlobalFilter,
  useSortBy,
  usePagination,
  useFilters,
} from "react-table";
import {
  Table,
  Row,
  Col,
  Button,
  Input,
  UncontrolledTooltip,
  Badge,
} from "reactstrap";
import {
  DefaultColumnFilter,
  Filter,
  GlobalFilter,
} from "../Filters"; 
import { Date, Name } from "../ColumnFormatters"; 
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import LoadingSpinner from "components/Common/LoadingSpinner";
import { TableRangeFooterLabel } from "components/Common/TableRangeFooterLabel";
import { useListCampaignQuery } from "redux/campaign/api"; 
import { selectCampaignList, selectCampaignTotalRecords, setCampaignState } from "redux/campaign/slice"; 
import { showError } from "helpers";

const ListCampaigns = ({ load, onView }) => {
  const data = useSelector(selectCampaignList);
  const totalRecords = useSelector(selectCampaignTotalRecords);
  
  const dispatch = useDispatch();
  const [pSize, setPSize] = useState(10);

  const columns = useMemo(
    () => [
      {
        Header: "Name",
        accessor: "name",
        disableFilters: true,
        Cell: cellProps => {
          const campaign = cellProps.row.original;
          return (
            <Link
              to="#"
              className="text-primary"
              onClick={() => onView(campaign._id)} // Handle view logic here
            >
              {campaign.name}
            </Link>
          );
        },
      },
      {
        Header: "Active",
        accessor: "isActive",
        disableFilters: true,
        Cell: cellProps => {
          const isActive = cellProps.value;
          return (
            <Badge color={isActive ? "success" : "danger"}>
              {isActive ? "Active" : "Not Active"}
            </Badge>
          );
        },
      },
      {
        Header: "Code",
        accessor: "slug",
        disableFilters: true,
        Cell: cellProps => <span>{cellProps.value}</span>,
      },
      {
        Header: "Created By",
        accessor: "createdBy",
        disableFilters: true,
        Cell: cellProps => <span>{cellProps.value}</span>,
      },
      {
        Header: "Created At",
        accessor: "createdAt",
        disableFilters: true,
        Cell: cellProps => <Date {...cellProps} />, // Assuming Date is a formatter for date
      },
      {
        Header: "Actions",
        accessor: "action",
        disableFilters: true,
        disableSortBy: true,
        Cell: cellProps => {
          const campaign = cellProps.row.original;
          return (
            <div className="d-flex gap-3">
              <Link
                to="#"
                className="text-success"
                onClick={() => onView(campaign._id)}
              >
                <i className="mdi mdi-eye font-size-18" id={`view_${campaign._id}`} />
                <UncontrolledTooltip placement="top" target={`view_${campaign._id}`}>
                  View Campaign Details
                </UncontrolledTooltip>
              </Link>
            </div>
          );
        },
      },
    ],
    [onView]
  );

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
  );

  const generateSortingIndicator = column => {
    return column.isSorted ? (column.isSortedDesc ? " 🔽" : " 🔼") : "";
  };

  const onChangeInPageSize = event => {
    setPageSize(Number(event.target.value));
    setPSize(Number(event.target.value));
  };

  const onGoToPage = event => {
    const page = event.target.value ? Number(event.target.value) - 1 : 0;
    gotoPage(page);
  };

  const listCampaign = useListCampaignQuery();

  if (listCampaign.isSuccess) {
    dispatch(
      setCampaignState({
        list: listCampaign?.data?.data?.list || [],
        totalRecords: listCampaign?.data?.data?.totalRecords,
      })
    );
  }

  if (listCampaign.isError) {
    showError(listCampaign.error)
  }

  useEffect(() => {
    listCampaign.refetch();

    return () => {
      dispatch(
        setCampaignState({
          list: [],
          totalRecords: 0,
        })
      );
    };
  }, [load, filters, state]);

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
              <th colSpan={visibleColumns.length} style={{ textAlign: "left" }}>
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
            {(listCampaign.isFetching || listCampaign.isLoading) && (
              <tr>
                <td colSpan={visibleColumns.length} style={{ textAlign: "center" }}>
                  <LoadingSpinner />
                </td>
              </tr>
            )}

            {!page.length && !listCampaign.isFetching && !listCampaign.isLoading && (
              <tr>
                <td colSpan={visibleColumns.length} style={{ textAlign: "center" }}>
                  <p>No Records Found</p>
                </td>
              </tr>
            )}

            {!listCampaign.isFetching && !listCampaign.isLoading &&
              page.map(row => {
                prepareRow(row);
                return (
                  <Fragment key={row.getRowProps().key}>
                    <tr>
                      {row.cells.map(cell => {
                        return (
                          <td key={cell.id} {...cell.getCellProps()}>
                            {cell.render("Cell")}
                          </td>
                        );
                      })}
                    </tr>
                  </Fragment>
                );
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
  );
};

export default ListCampaigns;
