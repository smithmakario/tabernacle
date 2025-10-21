import React from "react";
import Image from "next/image";
import { MdKeyboardArrowRight } from "react-icons/md";
import { IconButton } from "@mui/material";
import MembersViewLayout from "../../../components/layouts/members";
import admin from "../../../public/images/admin.png";

const Events = () => {
  return (
    <MembersViewLayout>
      <div className="lg:tw-px-5">
        {/* page title */}
        <div className="-tw-mt-32 tw-py-5 md:tw-py-4">
          <div className="tw-flex tw-flex-row tw-items-end">
            <div className="tw-relative tw-h-[8rem] tw-w-[8rem] tw-overflow-hidden tw-rounded-full tw-outline-dashed tw-outline-1 tw-outline-offset-4 tw-outline-green-500">
              <Image
                layout="fill"
                src={admin}
                alt="admin face"
                placeholder="blur"
                priority={true}
              />
            </div>
            <div className="tw-flex tw-flex-col tw-pl-3">
              <span className="tw-pt-1 tw-text-lg tw-font-bold tw-text-[#20A766]">
                John Doe
              </span>
              <span className="tw-text-xs tw-font-thin">Steward</span>
            </div>
          </div>
        </div>

        {/* page content */}
        <div className="dashboardInfo dashboardWidth tw-h-[65vh] tw-max-h-fit tw-rounded-md tw-bg-white tw-pt-5 tw-pb-2 lg:tw-h-[66vh] lg:tw-pt-0">
          {/* section */}
          <div className="tw-h-full tw-w-full tw-py-4 tw-px-6">
            <p className="tw-text-sm tw-font-medium">Upcoming Events</p>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((index) => (
              <div
                key={index}
                className="tw-my-3 tw-flex tw-h-36 tw-flex-col tw-items-center tw-justify-between tw-rounded-md tw-bg-[#F3F5F7] tw-px-3 lg:tw-h-12 lg:tw-flex-row"
              >
                <div className="tw-flex tw-flex-row tw-items-center">
                  <div className="tw-h-9 tw-w-9 tw-rounded-full tw-bg-black"></div>

                  <div className="tw-flex tw-flex-col tw-px-3">
                    <span className="tw-text-xs tw-font-medium">
                      Finest Worship
                    </span>
                    <span className="tw-text-[0.6rem] tw-font-thin">
                      Ile-ife
                    </span>
                  </div>
                </div>

                <p className="tw-text-xs tw-font-medium">16th February, 2013</p>
                <div className="tw-flex tw-flex-row tw-items-center">
                  <p className="tw-pr-5 tw-text-xs tw-font-medium">Ongoing</p>
                  <IconButton aria-label="show-details" size="small">
                    <MdKeyboardArrowRight className="tw-text-green-500" />
                  </IconButton>
                </div>
              </div>
            ))}
            <div className="tw-h-2"></div>
          </div>
        </div>
      </div>
    </MembersViewLayout>
  );
};

export default Events;
