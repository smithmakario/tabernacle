import React from "react";
// import useWindowSize from 'react-use/lib/useWindowSize';
import { useMeasure } from "react-use";
import Image from "next/image";
import emptyMembersList from "../../../public/member/emptyMembersList.png";
import { Typography } from "@mui/material";

const EmptyMembersList = () => {
  const [ref] = useMeasure();
  return (
    <div ref={ref} className="tw-py-2">
      {/* <div className="tw-relative">
        <div className="tw-absolute tw-inset-0">
          <Confetti width={width} height={height} />
        </div>
      </div> */}
      <div className="tw-relative tw-h-[15rem] tw-w-full tw-overflow-hidden tw-rounded-lg md:tw-h-[17rem]">
        <Image
          layout="fill"
          objectFit="contain"
          src={emptyMembersList}
          alt="Member Complete"
          priority={true}
        />
      </div>
      <Typography
        // variant='h4'
        className="tw-py-4 tw-text-center tw-text-xl tw-font-bold tw-text-emerald-500"
      >
        No Member is available
      </Typography>
    </div>
  );
};

export default EmptyMembersList;
