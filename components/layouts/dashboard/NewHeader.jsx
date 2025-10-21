import React from 'react';
import { styled, alpha } from '@mui/material/styles';
import { AppBar, Box, FormControl, InputBase, Select, IconButton, Tooltip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LogoutIcon from '@mui/icons-material/Logout';
import Image from 'next/image';
import appBarImg from '../../../public/dashboard/appBarImg.png';
import navLogo from '../../../public/dashboard/navLogo.png';
import MenuItem from '@mui/material/MenuItem';
import { useContextData } from '../../../lib/GlobalContext';
import { useRouter } from 'next/router';

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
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

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3),
  },
  '& .MuiInputBase-input': {
    borderRadius: 4,
    position: 'relative',
    backgroundColor: 'transparent',
    border: '0px ',
    fontSize: 16,
    padding: '10px 26px 10px 12px',
    transition: theme.transitions.create(['border-color', 'box-shadow']),

    '&:focus': {
      borderRadius: 4,
      border: '0px',
      borderColor: 'transparent',
      boxShadow: '0 0 0 0.2rem rgba(0,123,255,.25)',
    },
  },
}));

const StyledSelectInput = styled(Select)(() => ({
  '& .MuiSelect-select': {
    border: '0px',

    '&:focus': {
      border: '0px',
    },
  },
  '& .MuiSelect-icon': {
    color: 'white',
  },
}));

const options = [
  'Admin',
  'Principal',
  // 'Member',
  // 'Hide all notification content',
];

const NewHeader = () => {
  const router = useRouter();
  const { setUserType, userType } = useContextData();
  
  const handleUser = (event) => {
    setUserType(event.target.value);
  };

  const handleLogout = () => {
    // Redirect to logout page which handles proper session clearing
    router.push('/logout');
  };
  return (
    <div className=" tw-relative">
      <Box sx={{ flexGrow: 1 }} className="tw-bg-white tw-bg-opacity-5">
        <AppBar
          position="static"
          className="tw-mx-auto tw-max-w-screen-2xl tw-bg-transparent  tw-shadow-none"
        >
          <div className="tw-flex tw-justify-between tw-px-4 tw-py-2">
            <div className="tw-flex tw-items-center tw-space-x-5 ">
              <div className="tw-relative tw-h-[1.8rem] tw-w-[7rem] md:tw-h-[2rem]  ">
                <Image
                  layout="fill"
                  //   objectFit='cover'
                  src={navLogo}
                  alt="Church unboxed"
                  priority={true}
                />
              </div>
              <Search>
                <SearchIconWrapper>
                  <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                  placeholder="Search…"
                  inputProps={{ "aria-label": "search" }}
                />
              </Search>
            </div>

            <div className='tw-flex tw-items-center tw-space-x-3'>
              <FormControl sx={{ minWidth: 100 }} size='small' className='tw-'>
                <StyledSelectInput
                  labelId='demo-select-small'
                  id='demo-select-small'
                  value={userType}
                  className='tw-text-white'
                  onChange={handleUser}
                  input={<BootstrapInput />}
                >
                  {options.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </StyledSelectInput>
              </FormControl>
              
              <Tooltip title="Logout">
                <IconButton
                  onClick={handleLogout}
                  className='tw-text-white hover:tw-bg-white hover:tw-bg-opacity-20 tw-transition-colors'
                  size='medium'
                >
                  <LogoutIcon />
                </IconButton>
              </Tooltip>
            </div>
          </div>
        </AppBar>
      </Box>

      <div className="tw-absolute tw-inset-0 -tw-z-10 ">
        <div className="tw-relative tw-h-[10rem] tw-w-full ">
          <Image
            src={appBarImg}
            layout="fill"
            objectFit="cover"
            alt="App bar background"
            priority={true}

            //   className='tw-absolute'
          />
        </div>
      </div>
      <div className="tw-absolute tw-inset-0 -tw-z-20 tw-h-[10rem] tw-w-full tw-bg-[#20A766]"></div>
    </div>
  );
};

export default NewHeader;
