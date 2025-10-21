import Link from "next/link";
import admin from "../../../public/images/admin.png";
import Image from "next/image";
import { MdOutlineDashboard } from "react-icons/md";
import { CgHome } from "react-icons/cg";
import { FiUsers } from "react-icons/fi";
import { BsShield } from "react-icons/bs";
import { AiOutlineCalendar } from "react-icons/ai";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { TbReport } from "react-icons/tb";
import { BiUserCircle } from "react-icons/bi";
import { RiEqualizerLine } from "react-icons/ri";
import logoName from "../../../public/logoName.png";
import { useRouter } from "next/router";

const MobileNavContent = () => {
  const router = useRouter();

  return (
    <div className="tw-w-[15rem] tw-pt-4">
      {/* image and name */}
      <Link href='/admin/profile'>
        <a className="tw-flex tw-flex-col tw-items-center tw-justify-center tw-cursor-pointer hover:tw-bg-gray-50 tw-rounded-lg tw-p-2 tw-transition-colors">
          <div className="tw-relative tw-h-[4rem] tw-w-[4rem] tw-overflow-hidden tw-rounded-full tw-outline-dashed tw-outline-1  tw-outline-offset-4 tw-outline-green-500 hover:tw-outline-green-600 tw-transition-colors">
            <Image
              layout="fill"
              src={admin}
              alt="admin face"
              placeholder="blur"
              priority={true}
            />
          </div>
          <span className=" tw-pt-3 tw-text-lg tw-font-bold hover:tw-text-green-600 tw-transition-colors">John Doe</span>
          <span className="-tw-mt-1 tw-text-sm tw-font-semibold">Admin</span>
        </a>
      </Link>
      {/* links */}
      <div className=' tw-flex tw-min-h-[70vh] tw-flex-col tw-space-y-2 tw-pt-3 tw-text-gray-500'>
        {/* Dashboard */}
        <Link passHref href="/admin/dashboard">
          <a
            className={`${
              router.asPath == '/admin/dashboard'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4 ">
              <MdOutlineDashboard className="tw-text-base" />
              <span className="tw-font-semibold">Dashboard</span>
            </div>
          </a>
        </Link>

        {/* Branches */}
        <Link passHref href="/admin/branches">
          <a
            className={`${
              router.asPath == '/admin/branches'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <CgHome className="tw-text-base" />
              <span className="tw-font-semibold">Branches</span>
            </div>
          </a>
        </Link>
        {/* Members */}
        <Link passHref href="/admin/membersList">
          <a
            className={`${
              router.asPath == '/admin/members'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <FiUsers className="tw-text-base" />
              <span className="tw-font-semibold">Members</span>
            </div>
          </a>
        </Link>

        {/* Ministries */}
        <Link passHref href="/admin/ministries">
          <a
            className={`${
              router.asPath == '/admin/ministries'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <BsShield className="tw-text-base" />
              <span className="tw-font-semibold">Ministries</span>
            </div>
          </a>
        </Link>
        {/* Events */}
        <Link passHref href="/admin/events">
          <a
            className={`${
              router.asPath == '/admin/events'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <AiOutlineCalendar className="tw-text-base" />
              <span className="tw-font-semibold">Events</span>
            </div>
          </a>
        </Link>
        {/* School */}
        <Link passHref href="/admin/schools">
          <a
            className={`${
              router.asPath == '/admin/schools'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <HiOutlineAcademicCap className="tw-text-base" />
              <span className="tw-font-semibold">Schools</span>
            </div>
          </a>
        </Link>
        {/* Reports */}
        <Link passHref href="/admin/reports">
          <a
            className={`${
              router.asPath == '/admin/reports'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-justify-start tw-space-x-4">
              <TbReport className="tw-text-base" />
              <span className="tw-font-semibold">Reports</span>
            </div>
          </a>
        </Link>
        {/* User Roles */}
        <Link passHref href="/admin/userroles">
          <a
            className={`${
              router.asPath == '/admin/userroles'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-justify-start tw-space-x-4">
              <BiUserCircle className="tw-text-base" />
              <span className="tw-font-semibold">User Roles</span>
            </div>
          </a>
        </Link>
        {/* Settings */}
        <Link passHref href="/admin/settings">
          <a
            className={`${
              router.asPath == '/admin/settings'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className="tw-flex tw-items-center tw-space-x-4">
              <RiEqualizerLine className="tw-text-base" />
              <span className="tw-font-semibold">Settings</span>
            </div>
          </a>
        </Link>
      </div>
      {/* footer */}
      <div className='tw-flex tw-flex-col tw-items-center tw-justify-center'>
        <span className='tw-text-center tw-text-xs tw-font-semibold'>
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
