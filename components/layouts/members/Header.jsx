import React from "react";
import { FiEdit } from "react-icons/fi";
import { AppBar, Box, IconButton } from "@mui/material";
import Image from "next/image";
import appBarImg from "../../../public/member/membersHeaderImage.png";
import navLogo from "../../../public/dashboard/navLogo.png";

const Header = () => {
  return (
    <div className="tw-relative">
      <Box sx={{ flexGrow: 1 }} className="tw-bg-[#054225]">
        <AppBar
          position="static"
          className="tw-mx-auto tw-max-w-screen-2xl tw-bg-transparent tw-shadow-none"
        >
          <div className="tw-flex tw-justify-between tw-px-4 tw-py-2">
            <div className="tw-flex tw-items-center tw-space-x-5 ">
              <div className="tw-relative tw-h-[1.8rem] tw-w-[7rem] md:tw-h-[2rem]  ">
                <Image
                  layout="fill"
                  src={navLogo}
                  alt="Church unboxed"
                  priority={true}
                />
              </div>
            </div>
          </div>
        </AppBar>
      </Box>

      <div className="tw-absolute tw-inset-0 -tw-z-10">
        <div className="tw-relative tw-h-[10rem] tw-w-full">
          <Image
            src={appBarImg}
            layout="fill"
            objectFit="cover"
            alt="App bar background"
            priority={true}
          />
        </div>
      </div>
      <div className="tw-relative tw-flex tw-flex-row tw-justify-between tw-px-5 tw-py-3">
        <div></div>
        <div className="tw-flex tw-h-9 tw-w-9 tw-flex-row tw-items-center tw-justify-center tw-self-end tw-rounded-full tw-bg-white">
          <IconButton
            // color='primary'
            aria-label="upload picture"
            component="label"
          >
            <input hidden accept="image/*" type="file" />
            <FiEdit className="tw-text-lg tw-text-[#20A766]" />
          </IconButton>
        </div>
      </div>
      <div className="tw-absolute tw-inset-0 -tw-z-20 tw-h-[10rem] tw-w-full tw-bg-transparent"></div>
    </div>
  );
};

export default Header;
