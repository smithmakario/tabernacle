import React, { useState } from "react";
import { MdOutlineDoubleArrow } from "react-icons/md";
import { Drawer } from "@mui/material";
import NavContentComp from "./NavContent";
import MobileNavContent from "./MobileNavContent";

const Navigation = () => {
  const [show, setShow] = useState(false);
  // console.log('show :>> ', show);
  const handleClose = (event) => {
    if (
      event &&
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setShow(false);
  };

  const handleShow = (event) => {
    if (
      event &&
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setShow(true);
  };

  return (
    <div className="tw-relative">
      {/* large screens only */}
      <div className="tw-relative -tw-mt-[6.9rem] tw-mb-5 tw-hidden tw-h-[85vh] tw-w-[14rem] tw-flex-col tw-rounded-lg tw-bg-white tw-px-0 tw-py-4 tw-shadow-lg lg:tw-flex">
        <NavContentComp />
      </div>
      {/* small screens only */}
      <div
        onClick={handleShow}
        className="tw-absolute tw-z-50 -tw-mt-5 tw-flex tw-cursor-pointer tw-rounded-full tw-border-2 tw-border-dashed tw-border-green-600 tw-bg-white tw-p-3 lg:tw-hidden"
      >
        <MdOutlineDoubleArrow className="tw-text-2xl tw-text-green-500" />
      </div>
      <Drawer
        anchor="left"
        open={show}
        onClose={handleClose}
        // onOpen={handleShow}
      >
        <MobileNavContent />
      </Drawer>
    </div>
  );
};

export default Navigation;
