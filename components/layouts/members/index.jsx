import React from "react";
import Header from "./Header";
import Navigation from "./Navigation";

const MembersViewLayout = ({ children }) => {
  return (
    <div className="">
      <Header />
      <div className=" tw-mx-auto tw-mt-[6rem]  tw-flex tw-w-full tw-max-w-screen-2xl">
        <div className="tw-ml-2 lg:tw-ml-4 ">
          <Navigation />
        </div>
        <div className="tw-mx-4 tw-w-full tw-pb-4">{children}</div>
      </div>
    </div>
  );
};

export default MembersViewLayout;
