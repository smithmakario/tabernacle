import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import {
  MdOutlineDashboard,
  MdKeyboardBackspace,
  MdAnnouncement,
  MdOutlineEventNote,
  MdSettings,
  MdKeyboardArrowRight,
  MdKeyboardArrowDown,
} from "react-icons/md";
import { TbReport, TbCertificate } from "react-icons/tb";
import logoName from "../../../public/logoName.png";

const MobileNavContent = () => {
  const router = useRouter();

  return (
    <div className="tw-w-[15rem] tw-pt-4">
      <div className="tw-flex tw-flex-col tw-space-y-2 tw-pt-3 tw-text-gray-500 ">
        {/* go back */}
        <Link passHref href="/admin/membersList">
          <a
            className={`${
              router.asPath == "/admin/membersList"
                ? "tw-bg-emerald-100 tw-text-green-600"
                : "tw-text-[#20A766]"
            } tw-rounded-md tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4 ">
              <MdKeyboardBackspace className="tw-text-base" />
              <span className="tw-font-semibold">go Back</span>
            </div>
          </a>
        </Link>
        {/* membersView home */}
        <Link passHref href="/admin/membersView">
          <a
            className={`${
              router.asPath == "/admin/membersView"
                ? "tw-bg-emerald-100 tw-text-green-600"
                : ""
            } tw-rounded-md tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4 ">
              <MdOutlineDashboard className="tw-text-base" />
              <span className="tw-font-semibold">Home</span>
            </div>
          </a>
        </Link>

        {/* membersView Announcements */}
        <Link passHref href="/admin/membersView/announcements">
          <a
            className={`${
              router.asPath == "/admin/membersView/announcements"
                ? "tw-bg-emerald-100 tw-text-green-600"
                : ""
            } tw-rounded-md tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <MdAnnouncement className="tw-text-base" />
              <span className="tw-font-semibold">Announcements</span>
            </div>
          </a>
        </Link>
        {/* membersView events */}
        <Link passHref href="/admin/membersView/events">
          <a
            className={`${
              router.asPath == "/admin/membersView/events"
                ? "tw-bg-emerald-100 tw-text-green-600"
                : ""
            } tw-rounded-md tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <MdOutlineEventNote className="tw-text-base" />
              <span className="tw-font-semibold">Events</span>
            </div>
          </a>
        </Link>

        {/* membersView certificates */}
        <Link passHref href="/admin/membersView/certificates">
          <a
            className={`${
              router.asPath == "/admin/membersView/certificates"
                ? "tw-bg-emerald-100 tw-text-green-600"
                : ""
            } tw-rounded-md tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <TbCertificate className="tw-text-base" />
              <span className="tw-font-semibold">Certificates</span>
            </div>
          </a>
        </Link>

        {/* membersView reports */}
        <Link passHref href="/admin/membersView/reports">
          <a
            className={`${
              router.asPath == "/admin/membersView/reports"
                ? "tw-bg-emerald-100 tw-text-green-600"
                : ""
            } tw-rounded-md tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-justify-between">
              <span className="tw-space-x-4">
                <TbReport className="" />
                <span className="tw-font-semibold">Reports</span>
              </span>
              {router.asPath == "/admin/membersView/reports" ? (
                <MdKeyboardArrowDown className="" />
              ) : (
                <MdKeyboardArrowRight className="" />
              )}
            </div>
          </a>
        </Link>

        {router.asPath == "/admin/membersView/reports" ? (
          <div className="tw-flex tw-h-28 tw-w-full tw-flex-row tw-justify-between tw-py-2 tw-px-4 tw-transition-all tw-duration-300 tw-ease-in-out">
            <div className="tw-flex tw-flex-col tw-items-center">
              <div className="tw-h-1/2 tw-w-1 tw-bg-[#20A766]"></div>
              <div
                className={`${
                  router.asPath !== "/admin/membersView/reports"
                    ? "tw-w-1 tw-bg-[#20A766]"
                    : "tw-w-[0.15rem] tw-bg-[#E0E0E0]"
                } tw-h-1/2`}
              ></div>
            </div>
            <div className="tw-flex tw-h-full tw-w-10/12 tw-cursor-pointer tw-flex-col tw-justify-center">
              <Link passHref href="/admin/membersView/reports">
                <p
                  className={`${
                    router.asPath == "/admin/membersView/reports"
                      ? "tw-text-green-600"
                      : ""
                  } tw-text-sm tw-font-semibold`}
                >
                  New Report
                </p>
              </Link>
              <Link passHref href="/admin/membersView/reports">
                <p
                  className={`${
                    router.asPath !== "/admin/membersView/reports"
                      ? "tw-text-green-600"
                      : ""
                  } tw-text-sm tw-font-semibold`}
                >
                  Report List
                </p>
              </Link>
            </div>
          </div>
        ) : null}

        {/* membersView settings */}
        <Link passHref href="/admin/membersView/settings">
          <a
            className={`${
              router.asPath == "/admin/membersView/settings"
                ? "tw-bg-emerald-100 tw-text-green-600"
                : ""
            } tw-rounded-md tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <MdSettings className="tw-text-base" />
              <span className="tw-font-semibold">Settings</span>
            </div>
          </a>
        </Link>
      </div>
      {/* footer */}
      <div className="tw-absolute tw-inset-x-0 tw-bottom-3 tw-flex tw-flex-col tw-items-center tw-justify-center">
        <span className="tw-text-center tw-text-xs tw-font-semibold">
          Powered By
        </span>
        <div className="tw-relative tw-h-[2rem] tw-w-[8rem] ">
          <Image
            layout="fill"
            src={logoName}
            alt="Church unboxed"
            priority={true}
          />
        </div>
      </div>
    </div>
  );
};

export default MobileNavContent;
