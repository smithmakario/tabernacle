import React, { useState } from "react";
import Link from "next/link";
// import { useRouter } from "next/router";
import { Typography, Box, Button } from "@mui/material";
import { MdRemoveRedEye } from "react-icons/md";
import DashboardLayout from "../../../components/layouts/dashboard";
import EmptyMembersList from "../../../components/members/update/EmptyMembersList";
//
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

// table data component data's
const columns = [
  {
    id: "id",
    label: "ID",
    minWidth: 50,
    options: (value) => {
      return (
        <div className="tw-flex tw-flex-row tw-justify-center tw-rounded-md tw-bg-[#DEF2E8] tw-px-[0.15rem] tw-py-[0.4rem] tw-text-xs tw-font-light tw-text-black">
          {value.toLocaleString("en-US", {
            minimumIntegerDigits: 2,
            useGrouping: false,
          })}
        </div>
      );
    },
  },
  {
    id: "ministryName",
    label: "Ministry Name",
    minWidth: 150,
    options: (value) => {
      return <p className="tw-text-xs tw-font-light tw-text-black">{value}</p>;
    },
  },
  {
    id: "pastorInCharge",
    label: "Pastor in charge",
    minWidth: 150,
    options: (value) => {
      return <p className="tw-text-xs tw-font-light tw-text-black">{value}</p>;
    },
  },
  {
    id: "headOfMinistry",
    label: "Head of Ministry",
    minWidth: 150,
    options: (value) => {
      return <p className="tw-text-xs tw-font-light tw-text-black">{value}</p>;
    },
  },
  {
    id: "noOfMembers",
    label: "No. of members",
    minWidth: 90,
    options: (value) => {
      return <p className="tw-text-xs tw-font-light tw-text-black">{value}</p>;
    },
  },
  {
    id: "action",
    label: "",
    minWidth: 120,
    options: (value) => {
      return (
        <span className="tw-flex tw-flex-row">
          <Link passHref href={`/admin/ministries/ministriesView/`}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<MdRemoveRedEye />}
              className="tw-rounded-md tw-border-[#20A766] tw-px-1 tw-text-xs tw-font-light tw-capitalize tw-text-[#20A766] hover:tw-border-[#20A766] hover:tw-bg-[#DEF2E8] lg:tw-px-2 lg:tw-text-sm"
              onClick={() => {
                console.log("value", value);
                // handleSubmit(value);
              }}
            >
              View
            </Button>
          </Link>
        </span>
      );
    },
  },
];

function createData(
  id,
  ministryName,
  pastorInCharge,
  headOfMinistry,
  noOfMembers,
  action
) {
  return {
    id,
    ministryName,
    pastorInCharge,
    headOfMinistry,
    noOfMembers,
    action,
  };
}

const tableData = [
  createData(1, "Music", "Pastor Babatope", "Sola Durojaiye", 25, 1),
  createData(2, "Drama", "Elder Ibukun", "Sola Durojaiye", 25, 2),
  createData(3, "Follow Up", "Deacon Smith", "Sola Durojaiye", 25, 3),
  createData(4, "Bible study", "Apostle Funsho", "Sola Durojaiye", 25, 4),
];

const MinistriesPage = () => {
  // const router = useRouter();
  // table components
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleSubmit = () => {
    console.log("handleSubmit");
    setPage(0);
    setRowsPerPage(10);
  };

  return (
    <DashboardLayout>
      {/* page title */}
      <div className="-tw-mt-12 tw-py-5 md:tw-py-4">
        <span className="tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl">
          Ministries
        </span>
      </div>

      {/* page content */}
      <div className="dashboardInfo dashboardWidth tw-pt-5 tw-pb-2 lg:tw-pt-0">
        {/* section title | stepper */}
        <div className="tw-py-3">
          <div className="tw-flex tw-flex-row tw-items-center tw-justify-between">
            <div className="tw-flex tw-flex-grow tw-space-x-2">
              <Typography variant="body2" className="tw-text-xs tw-font-normal">
                Ministry Details
              </Typography>
            </div>

            <Button
              variant="outlined"
              size="small"
              className="tw-my-2 tw-rounded tw-border-[#20A766] tw-px-2 tw-text-xs tw-font-light tw-capitalize tw-text-[#20A766] hover:tw-border-[#20A766] hover:tw-bg-[#DEF2E8] lg:tw-px-6 lg:tw-text-sm"
              onClick={() => {
                // router.push("/admin/members");
              }}
            >
              Add Ministry
            </Button>
          </div>
        </div>

        {tableData.length === 0 ? (
          <div>
            <EmptyMembersList />
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                pt: 2,
                justifyContent: "center",
              }}
            >
              <Box />
              <Button
                variant="contained"
                className="tw-mx-3 tw-rounded-full tw-bg-green-600 tw-px-4 tw-capitalize hover:tw-bg-green-700"
                onClick={() => {
                  handleSubmit();
                }}
              >
                Add Ministry
              </Button>
            </Box>
          </div>
        ) : (
          <>
            <Paper
              sx={{
                width: "100%",
                height: "100%",
                overflow: "hidden",
                backgroundColor: "inherit",
                marginTop: 5,
              }}
            >
              <TableContainer sx={{ maxHeight: 440 }}>
                <Table
                  // stickyHeader
                  aria-label="sticky table"
                  sx={{
                    backgroundColor: "inherit",
                  }}
                >
                  <TableHead>
                    <TableRow>
                      {columns.map((column) => (
                        <TableCell
                          key={column.id}
                          align={column.align}
                          style={{
                            minWidth: column.minWidth,
                            color: "#FFFFFF",
                            backgroundColor: "#20A766",
                            zIndex: 10,
                          }}
                        >
                          {column.label}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableData
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((row) => {
                        return (
                          <TableRow
                            hover
                            role="checkbox"
                            tabIndex={-1}
                            key={row.id}
                          >
                            {columns.map((column) => {
                              const value = row[column.id];
                              return (
                                <TableCell key={column.id} align={column.align}>
                                  {column.options && typeof value === "number"
                                    ? column.options(value)
                                    : value}
                                </TableCell>
                              );
                            })}
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default MinistriesPage;
