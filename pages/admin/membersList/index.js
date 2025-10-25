import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Typography,
  Box,
  Button,
  InputBase,
  Popper,
  MenuItem,
  FormControl,
  Select,
} from "@mui/material";
import DashboardLayout from "../../../components/layouts/dashboard";
import { BiUser } from "react-icons/bi";
import { styled, alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import EmptyMembersList from "../../../components/members/update/EmptyMembersList";
import { useMembers } from "../../../shared/domain/application/members";
import toast from "react-hot-toast";
//
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";

// search component functions

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.black, 0.055),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.black, 0.075),
  },
  marginLeft: 0,
  width: "fit-content",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "12ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));

// table data component data's
const columns = [
  { id: "name", label: "Name", minWidth: 170 },
  { id: "email", label: "Email", minWidth: 170 },
  {
    id: "marital_status",
    label: "Marital Status",
    minWidth: 170,
  },
  { id: "current_extension", label: "Extension", minWidth: 150 },
  { id: "ministry", label: "Ministry", minWidth: 120 },
  {
    id: "action",
    label: "Action",
    minWidth: 170,
    options: (value) => {
      return (
        <span className="tw-flex tw-flex-row">
          <Link passHref href={`/admin/membersView/${value}`}>
            <Button
              variant="contained"
              size="small"
              className="tw-ml-3 tw-rounded-full tw-bg-green-600 tw-px-2 tw-text-xs tw-font-light tw-uppercase hover:tw-bg-green-700 lg:tw-px-6 lg:tw-text-sm"
            >
              View
            </Button>
          </Link>
          <Link passHref href={`/admin/members/${value}`}>
            <Button
              variant="contained"
              size="small"
              className="tw-ml-3 tw-rounded-full tw-bg-transparent tw-px-2 tw-text-xs tw-font-light tw-uppercase tw-text-green-600 hover:tw-bg-inherit lg:tw-px-6 lg:tw-text-sm"
            >
              Edit
            </Button>
          </Link>
        </span>
      );
    },
  },
];

// Remove old static data - now using API

const MembersList = () => {
  const router = useRouter();
  const {
    loading,
    members,
    pagination,
    filterOptions,
    fetchMembers,
    fetchFilterOptions,
  } = useMembers();

  // table components
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    career_discipline: "",
    ministry: "",
    marital_status: "",
    extension: "",
  });

  // Load members on component mount
  useEffect(() => {
    loadMembers();
    loadFilterOptions();
  }, []);

  // Load members when filters change
  useEffect(() => {
    loadMembers();
  }, [page, rowsPerPage, searchTerm, filters]);

  const loadMembers = async () => {
    try {
      const params = {
        page: page + 1, // API uses 1-based pagination
        per_page: rowsPerPage,
        ...filters,
      };

      if (searchTerm) {
        params.search = searchTerm;
      }

      await fetchMembers(params);
    } catch (error) {
      console.error("Error loading members:", error);
    }
  };

  const loadFilterOptions = async () => {
    try {
      await fetchFilterOptions();
    } catch (error) {
      console.error("Error loading filter options:", error);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPage(0); // Reset to first page when searching
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    setPage(0); // Reset to first page when filtering
  };

  const clearFilters = () => {
    setFilters({
      career_discipline: "",
      ministry: "",
      marital_status: "",
      extension: "",
    });
    setSearchTerm("");
    setPage(0);
  };

  const [anchorElFilter, setAnchorElFilter] = useState(null);

  const handleClickFilter = (event) => {
    setAnchorElFilter(anchorElFilter ? null : event.currentTarget);
  };

  const openFilter = Boolean(anchorElFilter);
  const idFilter = openFilter ? "simple-popper" : undefined;

  // Format member data for table display
  const formatMemberData = (member) => {
    return {
      id: member.id,
      name: `${member.first_name} ${member.last_name}`,
      email: member.email,
      marital_status: member.marital_status || "N/A",
      current_extension: member.current_extension || "N/A",
      ministry: member.ministry || "N/A",
      action: member.id,
    };
  };

  return (
    <DashboardLayout>
      {/* page title */}
      <div className="-tw-mt-12 tw-py-5 md:tw-py-4">
        <span className="tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl">
          Members
        </span>
      </div>

      {/* page content */}
      <div className="dashboardInfo dashboardWidth tw-pt-5 tw-pb-2 lg:tw-pt-0">
        {/* section title | stepper */}
        <div className="tw-py-3">
          <div className="tw-flex tw-flex-col tw-justify-between lg:tw-flex-row">
            <div className="tw-flex tw-flex-grow tw-space-x-2">
              <BiUser />
              <Typography variant="body2" className="tw-text-xs tw-font-normal">
                Members
              </Typography>
            </div>
            <div className="tw-flex tw-flex-col lg:tw-flex-row">
              <Button
                variant="contained"
                size="small"
                className="tw-my-2 tw-rounded-full tw-bg-green-600 tw-px-2 tw-text-xs tw-font-light tw-uppercase hover:tw-bg-green-700 lg:tw-my-0 lg:tw-mr-3 lg:tw-px-6 lg:tw-text-sm"
                onClick={() => {
                  router.push("/admin/members");
                  // handleClickFilter(e);
                }}
              >
                Add Member
              </Button>
              <Search>
                <SearchIconWrapper>
                  <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                  placeholder="Search…"
                  inputProps={{ "aria-label": "search" }}
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
              </Search>
              <Button
                variant="contained"
                size="small"
                className="tw-my-2 tw-rounded-full tw-bg-green-600 tw-px-2 tw-text-xs tw-font-light tw-uppercase hover:tw-bg-green-700 lg:tw-my-0  lg:tw-ml-3 lg:tw-px-6 lg:tw-text-sm"
                onClick={(e) => {
                  handleClickFilter(e);
                }}
              >
                Filter
              </Button>
            </div>
          </div>
        </div>
        <div className="tw-z-[999999]">
          <Popper
            id={idFilter}
            open={openFilter}
            anchorEl={anchorElFilter}
            placement={"bottom-start"}
          >
            <Box className="tw-relative tw-z-[999999] tw-mt-1 tw-h-[14rem] tw-w-[14rem] tw-rounded-md tw-bg-[#fff] tw-shadow lg:tw-w-[20rem]">
              <div className="tw-flex tw-h-2/6 tw-flex-row tw-items-center tw-bg-[#20A766] tw-px-5 tw-text-white tw-opacity-75">
                Filter Settings
              </div>
              <div className="tw-flex tw-h-2/6 tw-flex-row tw-items-center tw-justify-between tw-bg-[#fff] tw-px-5 tw-text-sm tw-font-light tw-text-black tw-opacity-75">
                <>Filter by</>
                <FormControl
                  variant="standard"
                  className="tw-w-[15rem] lg:tw-w-[12.8rem]"
                >
                  <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={filters.career_discipline}
                    onChange={(e) => handleFilterChange('career_discipline', e.target.value)}
                    label="Career Discipline"
                  >
                    <MenuItem value="">
                      <em>All</em>
                    </MenuItem>
                    {filterOptions?.career_disciplines?.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </div>
              <div className="tw-flex tw-h-2/6 tw-flex-row tw-items-center tw-justify-between tw-bg-[#fff] tw-px-5 tw-text-sm tw-font-light tw-text-black tw-opacity-75">
                <>Ministry</>
                <FormControl
                  variant="standard"
                  className="tw-w-[15rem] lg:tw-w-[12.8rem]"
                >
                  <Select
                    labelId="ministry-select"
                    id="ministry-select"
                    value={filters.ministry}
                    onChange={(e) => handleFilterChange('ministry', e.target.value)}
                    label="Ministry"
                  >
                    <MenuItem value="">
                      <em>All</em>
                    </MenuItem>
                    {filterOptions?.ministries?.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </div>
              <div className="tw-flex tw-h-2/6 tw-flex-row tw-items-center tw-justify-end tw-bg-[#fff] tw-px-5 tw-text-black tw-opacity-75">
                <Button
                  color="inherit"
                  onClick={clearFilters}
                  sx={{ mr: 1 }}
                  className="tw-rounded-full tw-px-4 tw-text-xs tw-capitalize tw-text-[#20A766]"
                >
                  Clear Filters
                </Button>
                <Button
                  variant="contained"
                  onClick={handleClickFilter}
                  className="tw-ml-2 tw-rounded-full tw-bg-[#20A766] tw-px-2 tw-text-xs tw-capitalize hover:tw-bg-green-700"
                >
                  {"Close"}
                </Button>
              </div>
            </Box>
          </Popper>
        </div>

        {loading ? (
          <div className="tw-flex tw-justify-center tw-py-8">
            <Typography>Loading members...</Typography>
          </div>
        ) : members.length === 0 ? (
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
                onClick={() => router.push('/admin/members')}
              >
                Add Member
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
                            color: "rgba(32, 167, 102, 1)",
                            // backgroundColor: "inherit",
                            borderColor: "rgba(0, 0, 0, 1)",
                            borderTopWidth: 1,
                            borderBottomWidth: 1,
                            zIndex: 10,
                          }}
                        >
                          {column.label}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {members
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((member) => {
                        const row = formatMemberData(member);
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
              <div
                style={{
                  color: "rgba(32, 167, 102, 1)",
                  // backgroundColor: "inherit",
                  borderColor: "rgba(0, 0, 0, 1)",
                  borderTopWidth: 10,
                  borderBottomWidth: 10,
                }}
              >
                <TablePagination
                  rowsPerPageOptions={[10, 25, 100]}
                  component="div"
                  count={pagination?.total || 0}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  style={{
                    color: "rgba(32, 167, 102, 1)",
                    borderColor: "rgba(0, 0, 0, 1)",
                    borderTopWidth: 10,
                    borderBottomWidth: 10,
                  }}
                />
              </div>
            </Paper>
            {/* <div className="tw-mx-auto tw-flex tw-max-w-screen-lg tw-justify-between tw-pt-5">
              <Button
                color="inherit"
                sx={{ mr: 1 }}
                className="tw-mx-2 tw-rounded-full tw-px-4 tw-capitalize"
              >
                Back
              </Button>
              <Button
                variant="contained"
                className="tw-mx-2 tw-rounded-full tw-bg-green-600 tw-px-4 tw-capitalize hover:tw-bg-green-700"
              >
                {"Continue"}
              </Button>
            </div> */}
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default MembersList;
