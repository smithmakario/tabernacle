import React, { useState } from "react";
import Image from "next/image";
import {
  MdOutlineCheck,
  MdOutlineAdd,
  MdKeyboardArrowRight,
  MdKeyboardArrowDown,
} from "react-icons/md";
import { IconButton, Button } from "@mui/material";
import { Input, Select } from "@mantine/core";
import MembersViewLayout from "../../../components/layouts/members";
import RichTextEditor from "../../../components/RichText";
import admin from "../../../public/images/admin.png";
import { formatNumber } from "../../../shared/utils";

//
const careVisionInitialValue =
  "<p>Your initial <b>html value</b> or an empty string to init editor without value</p>";
//

const Reports = () => {
  const [reportLevel, SetReportLevel] = useState("careVision");
  const [totalCarePurseAmount, SetTotalCarePurseAmount] = useState(120000);
  const [careVisionValue, onChangeCareVision] = useState(
    careVisionInitialValue
  );
  const [careGoalsValue, onChangeCareGoals] = useState(careVisionInitialValue);
  const [carePurseValue, onChangeCarePurse] = useState(careVisionInitialValue);
  const [carePurseType, setCarePurseType] = useState([
    { value: "outflow", label: "Outflow" },
    { value: "inflow", label: "Inflow" },
  ]);
  const [totalNumCarePurseAmountInput, SetTotalNumCarePurseAmountInput] =
    useState([]);
  const [openReport, setOpenReport] = useState(false);

  const handleAddNewCarePlusAmountInput = () => {
    // let carePurseInputs = [...totalNumCarePurseAmountInput, carePurseInput];
    SetTotalCarePurseAmount(300000);
    SetTotalNumCarePurseAmountInput(
      totalNumCarePurseAmountInput.concat(
        <CarePlusAmountInput
          key={totalNumCarePurseAmountInput.length}
          totalNumCarePurseAmountInput={totalNumCarePurseAmountInput}
        />
      )
    );
    SetTotalCarePurseAmount(1300000);
  };

  const CarePlusAmountInput = ({ totalNumCarePurseAmountInput }) => {
    const handleSubmit = (e) => {
      //   handleAddNewCarePlusAmountInput([
      //     carePurseInputNum,
      //     carePurseInputPurpose,
      //     carePurseInputType,
      //     carePurseInputAmount,
      //   ]);
      e.preventDefault();
    };

    return (
      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        <div className="tw-flex tw-w-full tw-flex-row tw-border-0 tw-border-b tw-border-solid tw-border-[#858585]">
          <p className="tw-flex tw-w-1/12 tw-justify-center tw-border-0 tw-border-r tw-border-solid tw-border-[#858585] tw-text-sm tw-font-normal tw-text-[#20A766]">
            {(totalNumCarePurseAmountInput.length + 1).toLocaleString("en-US", {
              minimumIntegerDigits: 2,
              useGrouping: false,
            })}
          </p>
          <span className="tw-my-[0.8rem] tw-flex tw-w-4/12 tw-justify-center tw-border-0 tw-border-r tw-border-solid tw-border-[#858585] tw-text-sm tw-font-normal tw-text-[#20A766]">
            <Input
              variant="unstyled"
              placeholder="Purpose"
              radius="xs"
              size="xs"
              className="tw-w-full tw-border-0 tw-border-solid tw-border-[#858585] tw-px-2"
            />
          </span>
          <span className="tw-my-[0.8rem] tw-flex tw-w-4/12 tw-justify-center tw-border-0 tw-border-r tw-border-solid tw-border-[#858585] tw-text-sm tw-font-normal tw-text-[#20A766]">
            <Select
              data={carePurseType}
              transition="pop-top-left"
              transitionDuration={80}
              transitionTimingFunction="ease"
              variant="unstyled"
              placeholder="Type"
              radius="xs"
              size="xs"
              className="tw-w-full tw-border-0 tw-border-solid tw-border-[#858585] tw-px-2"
              onClick={(val) => {
                setCarePurseType(val);
              }}
            />
          </span>
          <span className="tw-my-[0.8rem] tw-flex tw-w-3/12 tw-justify-center tw-text-sm tw-font-normal tw-text-[#20A766]">
            <Input
              variant="unstyled"
              placeholder="0.00"
              radius="xs"
              size="xs"
              className="tw-w-full tw-border-0 tw-border-solid tw-border-[#858585] tw-px-2"
            />
          </span>
        </div>
      </form>
    );
  };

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
          <>
            <div className="tw-relative tw-mb-5 tw-hidden tw-h-[65vh] tw-w-[14rem] tw-flex-col tw-rounded-lg tw-bg-white tw-px-0 tw-py-4 tw-shadow-lg lg:tw-flex lg:tw-h-[66vh]">
              <div className="tw-mt-5 tw-flex tw-flex-col tw-space-y-1.5 tw-pt-1 tw-text-gray-500">
                <a
                  className={`tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                >
                  <div className="tw-flex tw-items-center tw-space-x-4">
                    <span className="tw-text-sm tw-font-medium tw-text-black">
                      Report Outline
                    </span>
                  </div>
                </a>

                <a
                  className={`${
                    reportLevel === "careVision"
                      ? " tw-text-[#20A766]"
                      : "tw-text-[#999999]"
                  }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                  onClick={() => {
                    SetReportLevel("careVision");
                  }}
                >
                  <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                    <span className="tw-text-xs tw-font-medium">
                      Care Vision
                    </span>
                    {reportLevel === "careVision" ? (
                      <MdOutlineCheck className="tw-text-[#20A766]" />
                    ) : null}
                  </div>
                </a>

                <a
                  className={`${
                    reportLevel === "careGoals"
                      ? " tw-text-[#20A766]"
                      : "tw-text-[#999999]"
                  }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                  onClick={() => {
                    SetReportLevel("careGoals");
                  }}
                >
                  <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                    <span className="tw-text-xs tw-font-medium">
                      Care Goals
                    </span>
                    {reportLevel === "careGoals" ? (
                      <MdOutlineCheck className="tw-text-[#20A766]" />
                    ) : null}
                  </div>
                </a>

                <a
                  className={`${
                    reportLevel === "anniversaryAndEvents"
                      ? " tw-text-[#20A766]"
                      : "tw-text-[#999999]"
                  }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                  onClick={() => {
                    SetReportLevel("anniversaryAndEvents");
                  }}
                >
                  <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                    <span className="tw-text-xs tw-font-medium">
                      Anniversary & Events
                    </span>
                    {reportLevel === "anniversaryAndEvents" ? (
                      <MdOutlineCheck className="tw-text-[#20A766]" />
                    ) : null}
                  </div>
                </a>

                <a
                  className={`${
                    reportLevel === "membership"
                      ? " tw-text-[#20A766]"
                      : "tw-text-[#999999]"
                  }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                  onClick={() => {
                    SetReportLevel("membership");
                  }}
                >
                  <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                    <span className="tw-text-xs tw-font-medium">
                      Membership
                    </span>
                    {reportLevel === "membership" ? (
                      <MdOutlineCheck className="tw-text-[#20A766]" />
                    ) : null}
                  </div>
                </a>

                <a
                  className={`${
                    reportLevel === "carePurse"
                      ? " tw-text-[#20A766]"
                      : "tw-text-[#999999]"
                  }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                  onClick={() => {
                    SetReportLevel("carePurse");
                  }}
                >
                  <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                    <span className="tw-text-xs tw-font-medium">
                      Care Purse
                    </span>
                    {reportLevel === "carePurse" ? (
                      <MdOutlineCheck className="tw-text-[#20A766]" />
                    ) : null}
                  </div>
                </a>
                <a
                  className={`${
                    reportLevel === "nextCareFocus"
                      ? " tw-text-[#20A766]"
                      : "tw-text-[#999999]"
                  }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                  onClick={() => {
                    SetReportLevel("nextCareFocus");
                  }}
                >
                  <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                    <span className="tw-text-xs tw-font-medium">
                      Next Care Focus
                    </span>
                    {reportLevel === "nextCareFocus" ? (
                      <MdOutlineCheck className="tw-text-[#20A766]" />
                    ) : null}
                  </div>
                </a>
              </div>
            </div>
            {/* // */}
            <div className="tw-relative tw-mb-5 tw-flex tw-h-fit tw-w-full tw-flex-col tw-rounded-lg tw-bg-white tw-px-0 tw-py-4 tw-shadow-lg lg:tw-hidden">
              <div
                className="tw-flex tw-flex-col tw-space-y-1.5 tw-pt-1 tw-text-gray-500"
                onClick={() => {
                  setOpenReport(!openReport);
                }}
              >
                <a
                  className={`tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                >
                  <div className="tw-flex tw-flex-row tw-items-center tw-justify-between tw-space-x-4">
                    <span className="tw-text-sm tw-font-medium tw-text-black">
                      Report Outline
                    </span>
                    {openReport ? (
                      <IconButton aria-label="show-details" size="small">
                        <MdKeyboardArrowDown className="tw-text-black" />
                      </IconButton>
                    ) : (
                      <IconButton aria-label="show-details" size="small">
                        <MdKeyboardArrowRight className="tw-text-black" />
                      </IconButton>
                    )}
                  </div>
                </a>

                {openReport ? (
                  <>
                    <a
                      className={`${
                        reportLevel === "careVision"
                          ? " tw-text-[#20A766]"
                          : "tw-text-[#999999]"
                      }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                      onClick={() => {
                        SetReportLevel("careVision");
                      }}
                    >
                      <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                        <span className="tw-text-xs tw-font-medium">
                          Care Vision
                        </span>
                        {reportLevel === "careVision" ? (
                          <MdOutlineCheck className="tw-text-[#20A766]" />
                        ) : null}
                      </div>
                    </a>

                    <a
                      className={`${
                        reportLevel === "careGoals"
                          ? " tw-text-[#20A766]"
                          : "tw-text-[#999999]"
                      }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                      onClick={() => {
                        SetReportLevel("careGoals");
                      }}
                    >
                      <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                        <span className="tw-text-xs tw-font-medium">
                          Care Goals
                        </span>
                        {reportLevel === "careGoals" ? (
                          <MdOutlineCheck className="tw-text-[#20A766]" />
                        ) : null}
                      </div>
                    </a>

                    <a
                      className={`${
                        reportLevel === "anniversaryAndEvents"
                          ? " tw-text-[#20A766]"
                          : "tw-text-[#999999]"
                      }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                      onClick={() => {
                        SetReportLevel("anniversaryAndEvents");
                      }}
                    >
                      <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                        <span className="tw-text-xs tw-font-medium">
                          Anniversary & Events
                        </span>
                        {reportLevel === "anniversaryAndEvents" ? (
                          <MdOutlineCheck className="tw-text-[#20A766]" />
                        ) : null}
                      </div>
                    </a>

                    <a
                      className={`${
                        reportLevel === "membership"
                          ? " tw-text-[#20A766]"
                          : "tw-text-[#999999]"
                      }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                      onClick={() => {
                        SetReportLevel("membership");
                      }}
                    >
                      <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                        <span className="tw-text-xs tw-font-medium">
                          Membership
                        </span>
                        {reportLevel === "membership" ? (
                          <MdOutlineCheck className="tw-text-[#20A766]" />
                        ) : null}
                      </div>
                    </a>

                    <a
                      className={`${
                        reportLevel === "carePurse"
                          ? " tw-text-[#20A766]"
                          : "tw-text-[#999999]"
                      }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                      onClick={() => {
                        SetReportLevel("carePurse");
                      }}
                    >
                      <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                        <span className="tw-text-xs tw-font-medium">
                          Care Purse
                        </span>
                        {reportLevel === "carePurse" ? (
                          <MdOutlineCheck className="tw-text-[#20A766]" />
                        ) : null}
                      </div>
                    </a>
                    <a
                      className={`${
                        reportLevel === "nextCareFocus"
                          ? " tw-text-[#20A766]"
                          : "tw-text-[#999999]"
                      }  tw-cursor-pointer tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300 tw-ease-in-out`}
                      onClick={() => {
                        SetReportLevel("nextCareFocus");
                      }}
                    >
                      <div className="tw-flex tw-items-center tw-justify-between tw-space-x-4 ">
                        <span className="tw-text-xs tw-font-medium">
                          Next Care Focus
                        </span>
                        {reportLevel === "nextCareFocus" ? (
                          <MdOutlineCheck className="tw-text-[#20A766]" />
                        ) : null}
                      </div>
                    </a>
                  </>
                ) : null}
              </div>
            </div>
            {/* // */}
          </>
          <div className="dashboardInfo membersHomeWidth tw-h-[65vh] tw-max-h-fit tw-rounded-md tw-bg-white tw-pt-5 tw-pb-2 lg:tw-h-[66vh] lg:tw-pt-0">
            <div className="tw-h-full tw-w-full tw-py-4 tw-px-6">
              {reportLevel === "careVision" ? (
                <>
                  <div className="tw-flex tw-flex-row tw-items-center tw-justify-between">
                    <p className="tw-text-sm tw-font-medium">Care Vision</p>
                    <div className="tw-rounded-sm tw-bg-[#D9D9D9] ">
                      <p className="tw-px-2 tw-text-xs tw-font-medium tw-leading-[0] tw-text-[#20A766]">
                        Jan 2022
                      </p>
                    </div>
                  </div>
                  <div className="tw-my-3 tw-flex tw-h-full tw-flex-col tw-items-center tw-justify-between tw-rounded-md tw-bg-[#fff]">
                    <div className="tw-flex tw-h-1/2 tw-w-full tw-flex-col tw-justify-between tw-bg-[#fff]">
                      {careVisionValue.replace(/(<([^>]+)>)/gi, "")}
                      <div className="tw-flex tw-flex-row tw-justify-end tw-border-0 tw-border-t-2 tw-border-solid tw-border-black tw-py-1 tw-pt-3">
                        <Button
                          variant="contained"
                          className="tw-rounded-full tw-bg-green-600 tw-px-4 tw-uppercase hover:tw-bg-green-700"
                          onClick={() => {
                            //   handleSubmit();
                          }}
                        >
                          GIVE REPORT
                        </Button>
                      </div>
                    </div>
                    <div className="tw-flex tw-h-1/2 tw-w-full tw-flex-col tw-justify-between tw-bg-[#fff]">
                      <RichTextEditor
                        value={careVisionValue}
                        onChange={onChangeCareVision}
                      />
                      <div className="tw-mt-1 tw-flex tw-flex-row tw-justify-end">
                        <Button
                          variant="contained"
                          className="tw-rounded-full tw-bg-green-600 tw-px-4 tw-uppercase hover:tw-bg-green-700"
                          onClick={() => {
                            //   handleSubmit();
                          }}
                        >
                          Submit
                        </Button>
                      </div>
                    </div>
                  </div>
                </>
              ) : reportLevel === "careGoals" ? (
                <>
                  <div className="tw-flex tw-flex-row tw-items-center tw-justify-between">
                    <p className="tw-text-sm tw-font-medium">Care Goals</p>
                    <></>
                  </div>
                  <div className="tw-my-3 tw-flex tw-h-full tw-flex-col tw-items-center tw-justify-between tw-rounded-md tw-bg-[#fff]">
                    <div className="tw-flex tw-h-1/2 tw-w-full tw-flex-col tw-justify-between tw-bg-[#fff]">
                      {careGoalsValue.replace(/(<([^>]+)>)/gi, "")}
                      <div className="tw-flex tw-flex-row tw-justify-end tw-border-0 tw-border-t-2 tw-border-solid tw-border-black tw-py-1 tw-pt-3">
                        <Button
                          variant="contained"
                          className="tw-rounded-full tw-bg-green-600 tw-px-4 tw-uppercase hover:tw-bg-green-700"
                          onClick={() => {
                            //   handleSubmit();
                          }}
                        >
                          GIVE REPORT
                        </Button>
                      </div>
                    </div>
                    <div className="tw-flex tw-h-1/2 tw-w-full tw-flex-col tw-justify-between tw-bg-[#fff]">
                      <RichTextEditor
                        value={careGoalsValue}
                        onChange={onChangeCareGoals}
                      />
                      <div className="tw-mt-1 tw-flex tw-flex-row tw-justify-end">
                        <Button
                          variant="contained"
                          className="tw-rounded-full tw-bg-green-600 tw-px-4 tw-uppercase hover:tw-bg-green-700"
                          onClick={() => {
                            //   handleSubmit();
                          }}
                        >
                          Submit
                        </Button>
                      </div>
                    </div>
                  </div>
                </>
              ) : reportLevel === "anniversaryAndEvents" ? (
                <>
                  <p className="tw-text-sm tw-font-medium">
                    Anniversary And Events
                  </p>
                  <div className="tw-my-3 tw-flex tw-h-12 tw-flex-row tw-items-center tw-justify-between tw-rounded-md tw-bg-[#F3F5F7] tw-px-3"></div>
                </>
              ) : reportLevel === "membership" ? (
                <>
                  <p className="tw-text-sm tw-font-medium">Membership</p>
                  <div className="tw-my-3 tw-flex tw-h-12 tw-flex-row tw-items-center tw-justify-between tw-rounded-md tw-bg-[#F3F5F7] tw-px-3"></div>
                </>
              ) : reportLevel === "carePurse" ? (
                <>
                  <div className="tw-flex tw-flex-row tw-items-center tw-justify-between">
                    <p className="tw-text-sm tw-font-medium">Care Purse</p>
                    <></>
                  </div>
                  <div className="tw-my-3 tw-flex tw-h-full tw-flex-col tw-items-center tw-justify-between tw-rounded-md tw-bg-[#fff]">
                    <div className="tw-flex tw-h-1/2 tw-w-full tw-flex-col tw-justify-between tw-bg-[#fff]">
                      {carePurseValue.replace(/(<([^>]+)>)/gi, "")}
                      <div>
                        <div className="tw-flex tw-flex-row tw-justify-end tw-py-2">
                          <div className="tw-rounded tw-border-[1.5px] tw-border-solid tw-border-[#AFAFAF] tw-py-1.5 tw-pl-2 tw-pr-7 tw-text-sm tw-font-bold">
                            NGN {formatNumber(totalCarePurseAmount.toFixed(2))}
                          </div>
                        </div>
                        <div className="tw-flex tw-flex-row tw-justify-end tw-border-0 tw-border-t-2 tw-border-solid tw-border-black tw-py-1 tw-pt-3">
                          <Button
                            variant="contained"
                            className="tw-rounded-full tw-bg-green-600 tw-px-4 tw-uppercase hover:tw-bg-green-700"
                            onClick={() => {
                              //   handleSubmit();
                            }}
                          >
                            GIVE REPORT
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="tw-flex tw-h-1/2 tw-w-full tw-flex-col tw-justify-between tw-bg-[#fff]">
                      <>
                        <RichTextEditor
                          value={carePurseValue}
                          onChange={onChangeCarePurse}
                        />
                        <div className="tw-flex tw-w-full tw-flex-row tw-border-0 tw-border-b tw-border-solid tw-border-[#858585]">
                          <p className="tw-flex tw-w-1/12 tw-justify-center tw-border-0 tw-border-r tw-border-solid tw-border-[#858585] tw-text-xs tw-font-normal tw-text-[#20A766] lg:tw-text-sm">
                            S/N
                          </p>
                          <p className="tw-flex tw-w-4/12 tw-justify-center tw-border-0 tw-border-r tw-border-solid tw-border-[#858585] tw-text-xs tw-font-normal tw-text-[#20A766] lg:tw-text-sm">
                            Purpose
                          </p>
                          <p className="tw-flex tw-w-4/12 tw-justify-center tw-border-0 tw-border-r tw-border-solid tw-border-[#858585] tw-text-xs tw-font-normal tw-text-[#20A766] lg:tw-text-sm">
                            Type
                          </p>
                          <p className="tw-flex tw-w-3/12 tw-justify-center tw-text-xs tw-font-normal tw-text-[#20A766] lg:tw-text-sm">
                            Amount Spent (NGN)
                          </p>
                        </div>
                        {totalNumCarePurseAmountInput}
                        <div className="tw-flex tw-flex-row tw-justify-end">
                          <MdOutlineAdd
                            className="tw-bg-[#20A766] tw-text-[#fff] hover:tw-bg-[#fff] hover:tw-text-[#20A766]"
                            onClick={(e) => {
                              handleAddNewCarePlusAmountInput(e);
                            }}
                          />
                        </div>
                      </>
                      <div className="tw-mt-3 tw-flex tw-flex-row tw-justify-end">
                        <Button
                          variant="contained"
                          className="tw-rounded-full tw-bg-green-600 tw-px-4 tw-uppercase hover:tw-bg-green-700"
                          onClick={() => {
                            // handleAddNewCarePlusAmountInput(e);
                          }}
                        >
                          Submit
                        </Button>
                      </div>
                    </div>
                  </div>
                </>
              ) : reportLevel === "nextCareFocus" ? (
                <>
                  <p className="tw-text-sm tw-font-medium">Next Care Focus</p>
                  <div className="tw-my-3 tw-flex tw-h-12 tw-flex-row tw-items-center tw-justify-between tw-rounded-md tw-bg-[#F3F5F7] tw-px-3"></div>
                </>
              ) : null}

              <div className="tw-h-2"></div>
            </div>
          </div>
        </div>
      </div>
    </MembersViewLayout>
  );
};

export default Reports;
