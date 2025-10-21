import React from "react";
import Image from "next/image";
import { MdOutlineFileDownload } from "react-icons/md";
import { IconButton } from "@mui/material";
import MembersViewLayout from "../../../components/layouts/members";
import admin from "../../../public/images/admin.png";
import pdfIcon from "../../../public/images/pdfIcon.png";

const Certificates = () => {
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
            <p className="tw-text-sm tw-font-medium">Certificates List</p>
            <div className="tw-grid tw-grid-cols-1 tw-gap-4 md:tw-grid-cols-3 lg:tw-grid-cols-5 lg:tw-gap-8">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((index) => (
                <div
                  key={index}
                  className="tw-flex tw-h-40 tw-w-[9.75rem] tw-flex-col tw-items-center tw-justify-center tw-rounded-md tw-bg-[#F3F5F7]"
                >
                  <div className="tw-flex tw-h-[7rem] tw-w-5/6 tw-items-center tw-justify-center tw-rounded tw-bg-[#ED1C24]">
                    <div className="tw-relative tw-h-[4rem] tw-w-[4rem]">
                      <Image
                        layout="fill"
                        src={pdfIcon}
                        alt={`certificate-${index}`}
                        placeholder="blur"
                        priority={true}
                      />
                    </div>
                  </div>
                  <div className="tw-flex tw-flex-row tw-items-end tw-px-3 tw-pt-1">
                    <span className="tw-text-xs tw-font-bold tw-text-black">
                      Membership Certificate
                    </span>
                    <div className="tw-flex tw-h-4 tw-w-5 tw-items-center tw-justify-center tw-rounded-sm tw-bg-[#ED1C24]">
                      <IconButton aria-label="show-details" size="small">
                        <MdOutlineFileDownload className="tw-text-white" />
                      </IconButton>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="tw-h-2"></div>
          </div>
        </div>
      </div>
    </MembersViewLayout>
  );
};

export default Certificates;
