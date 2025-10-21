import React, { useState } from "react";
import Image from "next/image";
import {
  MdOutlineDashboard,
  MdWifiCalling3,
  MdKeyboardArrowRight,
  MdKeyboardArrowDown,
} from "react-icons/md";
import { Button, IconButton } from "@mui/material";
import MembersViewLayout from "../../../components/layouts/members";
import admin from "../../../public/images/admin.png";

const MembersView = () => {
  const [openAbout, setOpenAbout] = useState(true);
  const [openLeaders, setOpenLeaders] = useState(false);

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
        <div className="dashboardInfo dashboardWidth tw-flex tw-max-h-fit tw-flex-col tw-justify-between tw-pt-5 tw-pb-2 lg:tw-flex-row lg:tw-pt-0">
          {/* section */}
          <div className="tw-flex tw-flex-col">
            <div
              className={`${
                openAbout ? "tw-h-[60vh]" : "tw-h-[10vh]"
              } tw-relative tw-mb-5 tw-hidden tw-w-[14rem] tw-flex-col tw-rounded-lg tw-bg-white tw-px-4 tw-py-4 tw-shadow-lg lg:tw-flex`}
              onClick={() => {
                setOpenAbout(!openAbout);
                setOpenLeaders(!openLeaders);
              }}
            >
              <div className="tw-flex tw-flex-row tw-items-center tw-justify-between">
                <p className="tw-text-sm tw-font-medium">About</p>
                {openAbout ? (
                  <IconButton aria-label="show-details" size="small">
                    <MdKeyboardArrowDown className="tw-text-black" />
                  </IconButton>
                ) : (
                  <IconButton aria-label="show-details" size="small">
                    <MdKeyboardArrowRight className="tw-text-black" />
                  </IconButton>
                )}
              </div>
              {openAbout && (
                <div className="tw-flex tw-flex-col">
                  <div className="tw-my-3 tw-flex tw-flex-col">
                    <span className="tw-text-[0.5rem] tw-font-thin">Name</span>
                    <span className="tw-text-xs tw-font-medium">
                      Jeremiah Linus
                    </span>
                  </div>

                  <div className="tw-my-3 tw-flex tw-flex-col">
                    <span className="tw-text-[0.5rem] tw-font-thin">
                      Date of Birth
                    </span>
                    <span className="tw-text-xs tw-font-medium">
                      May 99, 2092
                    </span>
                  </div>
                  <div className="tw-my-3 tw-flex tw-flex-col">
                    <span className="tw-text-[0.5rem] tw-font-thin">
                      Address
                    </span>
                    <span className="tw-text-xs tw-font-medium">
                      Ojuelegba Rd, Ajah
                    </span>
                  </div>
                  <div className="tw-my-3 tw-flex tw-flex-col">
                    <span className="tw-text-[0.5rem] tw-font-thin">Email</span>
                    <span className="tw-text-xs tw-font-medium">
                      jerry.linus@gmail.com
                    </span>
                  </div>
                  <div className="tw-my-3 tw-flex tw-flex-col">
                    <span className="tw-text-[0.5rem] tw-font-thin">
                      Phone Number
                    </span>
                    <span className="tw-text-xs tw-font-medium">
                      +234 803 000 1234
                    </span>
                  </div>
                  <div className="tw-my-3 tw-flex tw-flex-col">
                    <span className="tw-text-[0.5rem] tw-font-thin">
                      Access Code
                    </span>
                    <span className="tw-text-xs tw-font-medium">n?BjyKM</span>
                  </div>
                  {/* edit button */}
                  <div className="tw-my-3 tw-flex tw-flex-col">
                    <Button
                      variant="contained"
                      size="small"
                      className="tw-rounded-full tw-bg-green-600 tw-px-2 tw-text-xs tw-font-light tw-capitalize hover:tw-bg-green-700 lg:tw-px-6 lg:tw-text-sm"
                      onClick={() => {
                        // handleSubmit();
                      }}
                    >
                      <MdOutlineDashboard className="tw-text-white" />
                      Edit
                    </Button>
                  </div>
                </div>
              )}
            </div>
            <div
              className={`${
                openLeaders ? "tw-h-[60vh]" : "tw-h-[10vh]"
              } tw-relative tw-mb-5 tw-hidden tw-w-[14rem] tw-flex-col tw-rounded-lg tw-bg-white tw-px-4 tw-py-4 tw-shadow-lg lg:tw-flex`}
              onClick={() => {
                setOpenLeaders(!openLeaders);
                setOpenAbout(!openAbout);
              }}
            >
              <div className="tw-flex tw-flex-row tw-items-center tw-justify-between">
                <p className="tw-text-sm tw-font-medium">Church Leadership</p>
                {openLeaders ? (
                  <IconButton aria-label="show-details" size="small">
                    <MdKeyboardArrowDown className="tw-text-black" />
                  </IconButton>
                ) : (
                  <IconButton aria-label="show-details" size="small">
                    <MdKeyboardArrowRight className="tw-text-black" />
                  </IconButton>
                )}
              </div>
              {openLeaders && (
                <div className="tw-flex tw-flex-col">
                  <div className="tw-my-3 tw-flex tw-flex-row tw-items-center">
                    <div className="tw-mr-3 tw-h-9 tw-w-9 tw-rounded-full tw-bg-black"></div>
                    <div className="tw-flex tw-flex-col">
                      <span className="tw-text-xs tw-font-medium">
                        Pastor Sola Adeyinka
                      </span>
                      <span className="tw-text-[0.5rem] tw-font-thin">
                        Setman Representative
                      </span>
                    </div>
                  </div>
                  <div className="tw-my-3 tw-flex tw-flex-row tw-items-center">
                    <div className="tw-mr-3 tw-h-9 tw-w-9 tw-rounded-full tw-bg-black"></div>
                    <div className="tw-flex tw-flex-col">
                      <span className="tw-text-xs tw-font-medium">
                        Minister Akande Sola
                      </span>
                      <span className="tw-text-[0.5rem] tw-font-thin">
                        Minister-in-Charge
                      </span>
                    </div>
                  </div>
                  <div className="tw-my-3 tw-flex tw-flex-row tw-items-center">
                    <div className="tw-mr-3 tw-h-9 tw-w-9 tw-rounded-full tw-bg-black"></div>
                    <div className="tw-flex tw-flex-col">
                      <span className="tw-text-xs tw-font-medium">
                        Akinyemi Fivers
                      </span>
                      <span className="tw-text-[0.5rem] tw-font-thin">
                        Head of Ministry
                      </span>
                    </div>
                  </div>
                  <div className="tw-my-3 tw-flex tw-flex-row tw-items-center">
                    <div className="tw-mr-3 tw-h-9 tw-w-9 tw-rounded-full tw-bg-black"></div>
                    <div className="tw-flex tw-flex-col">
                      <span className="tw-text-xs tw-font-medium">
                        Akinyemi Fivers
                      </span>
                      <span className="tw-text-[0.5rem] tw-font-thin">
                        Asst. Head of Ministry
                      </span>
                    </div>
                  </div>

                  {/* leaders call line */}
                  <div className="tw-mt-5 tw-flex tw-flex-row tw-items-center tw-rounded-md tw-bg-[#20A766] tw-py-2 tw-px-2">
                    <div className="tw-mr-3 tw-flex tw-h-9 tw-w-9 tw-flex-row tw-items-center tw-justify-center tw-rounded-full tw-bg-white">
                      <MdWifiCalling3 className="tw-text-[#20A766]" />
                    </div>
                    <div className="tw-flex tw-flex-col">
                      <span className="tw-text-xs tw-font-medium">
                        Akinyemi Fivers
                      </span>
                      <span className="tw-text-[0.5rem] tw-font-thin">
                        Asst. Head of Ministry
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="dashboardInfo membersHomeWidth tw-h-[65vh] tw-max-h-fit tw-rounded-md tw-bg-white tw-pt-5 tw-pb-2 lg:tw-h-[66vh] lg:tw-pt-0 ">
            <div className="tw-h-full tw-w-full tw-py-4 tw-px-6">
              <p className="tw-text-sm tw-font-medium">Activities</p>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((index) => (
                <div
                  key={index}
                  className="tw-my-3 tw-flex tw-h-12 tw-flex-row tw-items-center tw-justify-between tw-rounded-md tw-bg-[#F3F5F7] tw-px-3"
                >
                  <div className="tw-flex tw-flex-row tw-items-center">
                    <div className="tw-h-9 tw-w-9 tw-rounded-full tw-bg-black"></div>
                    <p className="tw-px-4 tw-text-xs tw-font-medium">
                      Water Baptism
                    </p>
                  </div>

                  <p className="tw-text-xs tw-font-medium">
                    Certificate Ready for Download
                  </p>
                  <p className="tw-text-xs tw-font-medium">
                    16th February, 2013
                  </p>
                </div>
              ))}
              <div className="tw-h-2"></div>
            </div>
          </div>
        </div>
      </div>
    </MembersViewLayout>
  );
};

export default MembersView;
