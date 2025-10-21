import React, { useState, useMemo } from "react";
// import { useRouter } from "next/router";
import Link from "next/link";
import {
  Typography,
  Box,
  Button,
  Modal,
  OutlinedInput,
  FormControl,
  IconButton,
} from "@mui/material";
import { useFormControl } from "@mui/material/FormControl";
import { MdRemoveRedEye, MdClear, MdAdd } from "react-icons/md";
import { BsFillCaretDownFill, BsFillCaretRightFill } from "react-icons/bs";
import DashboardLayout from "../../../components/layouts/dashboard";
import FormHelperText from "@mui/material/FormHelperText";
//
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

function MyFormHelperText() {
  const { focused } = useFormControl() || {};

  const helperText = useMemo(() => {
    if (focused) {
      return "Please reassign as the user is not a Pastor";
    }

    return "";
  }, [focused]);

  return (
    <FormHelperText className="tw-text-[#ED1C24]">{helperText}</FormHelperText>
  );
}

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 650,
  bgcolor: "background.paper",
  border: "1px solid #fff",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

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

const MinistriesView = () => {
  //   const router = useRouter();
  const [openAddMember, setOpenAddMember] = useState(false);
  //
  const [openLeadership, setOpenLeadership] = useState(true);
  const [openFinance, setOpenFinance] = useState(false);
  const [openMembers, setOpenMembers] = useState(false);
  // table components
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  //
  const [selectLeader1, setSelectLeader1] = useState(true);
  const [selectLeader2, setSelectLeader2] = useState(false);
  const [selectLeader3, setSelectLeader3] = useState(true);
  const [selectLeader4, setSelectLeader4] = useState(false);
  //
  const handleOpenAddMember = () => {
    setOpenAddMember(true);
    setPage(0);
    setRowsPerPage(10);
  };
  const handleCloseAddMember = () => {
    setOpenAddMember(false);
    setPage(0);
    setRowsPerPage(10);
  };

  return (
    <>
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
                <Typography
                  variant="body2"
                  className="tw-text-sm tw-font-normal"
                >
                  Music Ministry
                </Typography>
              </div>

              <Button
                variant="outlined"
                size="small"
                className="tw-my-2 tw-rounded tw-border-[#20A766] tw-px-2 tw-text-xs tw-font-light tw-capitalize tw-text-[#20A766] hover:tw-border-[#20A766] hover:tw-bg-[#DEF2E8] lg:tw-px-6 lg:tw-text-sm"
                onClick={() => {
                  handleOpenAddMember();
                }}
              >
                Add Member
              </Button>
            </div>
          </div>
          {/* // page content */}
          <div className="dashboardInfo dashboardWidth tw-h-[65vh] tw-max-h-fit tw-bg-inherit tw-pt-5 tw-pb-2 lg:tw-h-fit lg:tw-pt-0">
            {/* section */}
            <div className="tw-flex tw-h-fit tw-w-full tw-flex-col tw-py-2">
              <div
                className="tw-flex tw-h-[3.5rem] tw-flex-row tw-items-center tw-justify-between tw-rounded-md tw-bg-[#20A766] tw-px-5"
                onClick={() => {
                  setOpenLeadership(!openLeadership);
                }}
              >
                <p className="tw-text-xs tw-font-medium tw-uppercase tw-text-[#fff]">
                  Leadership
                </p>
                {openLeadership ? (
                  <div
                    onClick={() => {
                      setOpenLeadership(!openLeadership);
                    }}
                  >
                    <BsFillCaretDownFill className="tw-text-white" />
                  </div>
                ) : (
                  <div
                    onClick={() => {
                      setOpenLeadership(!openLeadership);
                    }}
                  >
                    <BsFillCaretRightFill className="tw-text-white" />
                  </div>
                )}
              </div>
              {openLeadership ? (
                <div className="tw-fex-row tw-flex tw-h-[9.67rem] tw-items-center tw-justify-between tw-rounded-b-md tw-bg-[#fff] tw-px-2 lg:tw-px-12">
                  {selectLeader1 ? (
                    <div className="tw-flex tw-flex-col tw-items-center">
                      <div className="tw-flex tw-h-12 tw-w-12 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#D9D9D9]">
                        <IconButton
                          aria-label="show-details"
                          size="small"
                          onClick={() => {
                            setSelectLeader1(!selectLeader1);
                          }}
                        >
                          <MdAdd className="tw-text-[2rem] tw-text-white" />
                        </IconButton>
                      </div>
                      <span className="tw-py-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                        add role
                      </span>
                    </div>
                  ) : (
                    <div className="tw-flex tw-flex-col tw-items-center">
                      <div className="tw-flex tw-flex-row">
                        <span className="tw-py-1 tw-pr-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                          pastor in charge
                        </span>
                        <div className="tw-flex tw-h-3 tw-w-3 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#ED1C24]">
                          <IconButton
                            aria-label="show-details"
                            size="small"
                            onClick={() => {
                              setSelectLeader1(!selectLeader1);
                            }}
                          >
                            <MdClear className="tw-text-[0.6rem] tw-text-white" />
                          </IconButton>
                        </div>
                      </div>
                      <span className="tw-py-1 tw-text-sm tw-font-medium tw-text-black">
                        Pelumi Odejide
                      </span>
                    </div>
                  )}

                  {selectLeader2 ? (
                    <div className="tw-flex tw-flex-col tw-items-center">
                      <div className="tw-flex tw-h-12 tw-w-12 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#D9D9D9]">
                        <IconButton
                          aria-label="show-details"
                          size="small"
                          onClick={() => {
                            setSelectLeader2(!selectLeader2);
                          }}
                        >
                          <MdAdd className="tw-text-[2rem] tw-text-white" />
                        </IconButton>
                      </div>
                      <span className="tw-py-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                        add role
                      </span>
                    </div>
                  ) : (
                    <div className="tw-flex tw-flex-col tw-items-center">
                      <div className="tw-flex tw-flex-row">
                        <span className="tw-py-1 tw-pr-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                          Minister in charge
                        </span>
                        <div className="tw-flex tw-h-3 tw-w-3 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#ED1C24]">
                          <IconButton
                            aria-label="show-details"
                            size="small"
                            onClick={() => {
                              setSelectLeader2(!selectLeader2);
                            }}
                          >
                            <MdClear className="tw-text-[0.6rem] tw-text-white" />
                          </IconButton>
                        </div>
                      </div>
                      <span className="tw-py-1 tw-text-sm tw-font-medium tw-text-black">
                        Adeyemo Nifemi
                      </span>
                    </div>
                  )}
                  {selectLeader3 ? (
                    <div className="tw-flex tw-flex-col tw-items-center">
                      <div className="tw-flex tw-h-12 tw-w-12 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#D9D9D9]">
                        <IconButton
                          aria-label="show-details"
                          size="small"
                          onClick={() => {
                            setSelectLeader3(!selectLeader3);
                          }}
                        >
                          <MdAdd className="tw-text-[2rem] tw-text-white" />
                        </IconButton>
                      </div>
                      <span className="tw-py-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                        add role
                      </span>
                    </div>
                  ) : (
                    <div className="tw-flex tw-flex-col tw-items-center">
                      <div className="tw-flex tw-flex-row">
                        <span className="tw-py-1 tw-pr-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                          Head of ministry
                        </span>
                        <div className="tw-flex tw-h-3 tw-w-3 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#ED1C24]">
                          <IconButton
                            aria-label="show-details"
                            size="small"
                            onClick={() => {
                              setSelectLeader3(!selectLeader3);
                            }}
                          >
                            <MdClear className="tw-text-[0.6rem] tw-text-white" />
                          </IconButton>
                        </div>
                      </div>
                      <span className="tw-py-1 tw-text-sm tw-font-medium tw-text-black">
                        Sola Durojaiye
                      </span>
                    </div>
                  )}
                  {selectLeader4 ? (
                    <div className="tw-flex tw-flex-col tw-items-center">
                      <div className="tw-flex tw-h-12 tw-w-12 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#D9D9D9]">
                        <IconButton
                          aria-label="show-details"
                          size="small"
                          onClick={() => {
                            setSelectLeader4(!selectLeader4);
                          }}
                        >
                          <MdAdd className="tw-text-[2rem] tw-text-white" />
                        </IconButton>
                      </div>
                      <span className="tw-py-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                        add role
                      </span>
                    </div>
                  ) : (
                    <div className="tw-flex tw-flex-col tw-items-center">
                      <div className="tw-flex tw-flex-row">
                        <span className="tw-py-1 tw-pr-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                          ASST. Head of ministry
                        </span>
                        <div className="tw-flex tw-h-3 tw-w-3 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#ED1C24]">
                          <IconButton
                            aria-label="show-details"
                            size="small"
                            onClick={() => {
                              setSelectLeader4(!selectLeader4);
                            }}
                          >
                            <MdClear className="tw-text-[0.6rem] tw-text-white" />
                          </IconButton>
                        </div>
                      </div>
                      <span className="tw-py-1 tw-text-sm tw-font-medium tw-text-black">
                        Tumininu Oni
                      </span>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
            <div className="tw-flex tw-h-fit tw-w-full tw-flex-col tw-py-2">
              <div
                className="tw-flex tw-h-[3.5rem] tw-flex-row tw-items-center tw-justify-between tw-rounded-md tw-bg-[#20A766] tw-px-5"
                onClick={() => {
                  setOpenFinance(!openFinance);
                }}
              >
                <p className="tw-text-xs tw-font-medium tw-uppercase tw-text-[#fff]">
                  Finance
                </p>
                {openFinance ? (
                  <div
                    onClick={() => {
                      setOpenFinance(!openFinance);
                    }}
                  >
                    <BsFillCaretDownFill className="tw-text-white" />
                  </div>
                ) : (
                  <div
                    onClick={() => {
                      setOpenFinance(!openFinance);
                    }}
                  >
                    <BsFillCaretRightFill className="tw-text-white" />
                  </div>
                )}
              </div>
              {openFinance ? (
                <div className="tw-fex-row tw-flex tw-h-[9.67rem] tw-items-center tw-justify-between tw-rounded-b-md tw-bg-[#fff] tw-px-2 lg:tw-px-12">
                  <div className="tw-flex tw-flex-col tw-items-center">
                    <span className="tw-py-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                      previous balance
                    </span>
                    <span className="tw-py-1 tw-text-sm tw-font-medium tw-text-black">
                      NGN 100,005
                    </span>
                  </div>
                  <div className="tw-flex tw-flex-col tw-items-center">
                    <span className="tw-py-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                      Sources
                    </span>
                    <span className="tw-py-1 tw-text-sm tw-font-medium tw-text-black">
                      Gifts/Donations/Gifts
                    </span>
                  </div>
                  <div className="tw-flex tw-flex-col tw-items-center">
                    <span className="tw-py-1 tw-text-[0.6rem] tw-font-normal tw-uppercase tw-text-[#20A766]">
                      Total in Purse
                    </span>
                    <span className="tw-py-1 tw-text-sm tw-font-medium tw-text-black">
                      NGN 200,460
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
            <div className="tw-flex tw-h-fit tw-w-full tw-flex-col tw-py-2">
              <div
                className="tw-flex tw-h-[3.5rem] tw-flex-row tw-items-center tw-justify-between tw-rounded-md tw-bg-[#20A766] tw-px-5"
                onClick={() => {
                  setOpenMembers(!openMembers);
                }}
              >
                <p className="tw-text-xs tw-font-medium tw-uppercase tw-text-[#fff]">
                  Members
                </p>
                {openMembers ? (
                  <div
                    onClick={() => {
                      setOpenMembers(!openMembers);
                    }}
                  >
                    <BsFillCaretDownFill className="tw-text-white" />
                  </div>
                ) : (
                  <div
                    onClick={() => {
                      setOpenMembers(!openMembers);
                    }}
                  >
                    <BsFillCaretRightFill className="tw-text-white" />
                  </div>
                )}
              </div>
              {openMembers ? (
                <div className="tw-h-fit tw-overflow-y-auto tw-rounded-b-md tw-bg-[#fff]">
                  <>
                    <Paper
                      sx={{
                        width: "100%",
                        height: "100%",
                        overflow: "hidden",
                        backgroundColor: "inherit",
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
                                    color: "#20A766",
                                    backgroundColor: "#fff",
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
                                        <TableCell
                                          key={column.id}
                                          align={column.align}
                                        >
                                          {column.options &&
                                          typeof value === "number"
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
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </DashboardLayout>
      <Modal
        open={openAddMember}
        onClose={handleCloseAddMember}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="tw-flex tw-flex-col">
          <FormControl className="tw-my-3 tw-space-y-2">
            <label htmlFor="roleName" className="tw-text-sm tw-font-normal">
              Role Name
            </label>
            <OutlinedInput id="roleName" placeholder="Role Name" type="text" />
          </FormControl>
          <FormControl className="tw-my-3 tw-space-y-2">
            <label htmlFor="lastName" className="tw-text-sm tw-font-normal">
              Last Name
            </label>
            <OutlinedInput
              id="lastName"
              placeholder="Last Name"
              type="text"
              //   error
              className="tw-border-[#20A766] hover:tw-border-[#20A766]"
            />
            <MyFormHelperText />
          </FormControl>
          <div className="tw-flex tw-flex-row tw-justify-center">
            <Button
              variant="contained"
              onClick={() => {
                console.log("yooo");
                handleCloseAddMember();
              }}
              className="tw-mx-2 tw-mt-20 tw-w-3/4 tw-rounded-full tw-bg-green-600 tw-px-4 tw-py-3 tw-capitalize hover:tw-bg-green-700"
            >
              Save
            </Button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default MinistriesView;
