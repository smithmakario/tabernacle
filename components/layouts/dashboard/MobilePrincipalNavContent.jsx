import Link from 'next/link';
import admin from '../../../public/images/admin.png';
import Image from 'next/image';
import { MdOutlineDashboard } from 'react-icons/md';
import { CgHome } from 'react-icons/cg';
// import { FiUsers } from 'react-icons/fi';
// import { BsShield } from 'react-icons/bs';
import { AiOutlineCalendar } from 'react-icons/ai';
import { HiOutlineAcademicCap } from 'react-icons/hi';
// import { TbReport } from 'react-icons/tb';
import { BiUserCircle } from 'react-icons/bi';
import { RiEqualizerLine } from 'react-icons/ri';
import logoName from '../../../public/logoName.png';
import { useRouter } from 'next/router';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowUp';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';

const MobilePrincipalNavContent = ({
  registerLink,

  studentsLink,

  eventsLink,
  handleLink,
}) => {
  const router = useRouter();

  return (
    <div className=' tw-w-[15rem] tw-pt-4 '>
      {/* image and name */}
      <Link href='/admin/profile'>
        <a className='tw-flex tw-flex-col tw-items-center tw-justify-center tw-cursor-pointer hover:tw-bg-gray-50 tw-rounded-lg tw-p-2 tw-transition-colors'>
          <div className='tw-relative tw-h-[4rem] tw-w-[4rem] tw-overflow-hidden tw-rounded-full tw-outline-dashed tw-outline-1  tw-outline-offset-4 tw-outline-green-500 hover:tw-outline-green-600 tw-transition-colors'>
            <Image
              layout='fill'
              src={admin}
              alt='admin face'
              placeholder='blur'
              priority={true}
            />
          </div>
          <span className=' tw-pt-3 tw-text-lg tw-font-bold hover:tw-text-green-600 tw-transition-colors'>Kemi Osho</span>
          <span className='-tw-mt-1 tw-text-sm tw-font-semibold'>Principal</span>
        </a>
      </Link>
      {/* links */}
      <div className=' tw-flex tw-min-h-[70vh] tw-flex-col tw-space-y-2 tw-pt-3 tw-text-gray-500'>
        {/* Dashboard */}
        <Link passHref href='/admin/dashboard'>
          <a
            className={`${
              router.asPath == '/admin/dashboard'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className='tw-flex tw-items-center tw-space-x-4 '>
              <MdOutlineDashboard className='tw-text-base' />
              <span className='tw-font-semibold'>Dashboard</span>
            </div>
          </a>
        </Link>

        {/* Registration */}
        <div
          onClick={() => handleLink('register')}
          className={`${
            router.asPath == '/admin/registration/create' ||
            router.asPath == '/admin/registration/list' ||
            router.pathname == '/admin/registration/view/[id]' ||
            router.pathname == '/admin/registration/edit/[id]'
              ? 'tw-bg-emerald-100 tw-text-green-600'
              : ''
          }  tw-cursor-pointer tw-py-1.5  tw-px-5 tw-text-sm tw-transition-all tw-duration-300  tw-ease-in-out hover:tw-text-green-500`}
        >
          <div className='tw-flex tw-items-center tw-justify-between'>
            <div className='tw-flex tw-items-center tw-space-x-4'>
              <CgHome className='tw-text-base' />
              <span className='tw-font-semibold'>Registration</span>
            </div>
            <KeyboardArrowDownIcon
              className={`tw-transition-all tw-duration-300 tw-ease-in ${
                !registerLink ? 'tw-rotate-180' : 'tw-rotate-0'
              }`}
            />
          </div>
        </div>

        {registerLink && (
          <div className='tw-flex tw-flex-col tw-pl-5 tw-text-sm tw-transition-all  tw-duration-300 tw-ease-in-out '>
            {/* Create */}
            <Link passHref href='/admin/registration/create'>
              <a
                className={`${
                  router.asPath == '/admin/registration/create'
                    ? ' tw-border-emerald-400 tw-text-green-500'
                    : ''
                } tw-border-l-3 tw-cursor-pointer tw-space-x-2 tw-border-y-0 tw-border-r-0  tw-border-solid tw-border-gray-200 tw-px-4 tw-py-1  tw-pl-5 tw-text-sm  tw-font-semibold  tw-no-underline  tw-transition-all tw-duration-300 tw-ease-in-out `}
              >
                Create
              </a>
            </Link>
            <Link passHref href='/admin/registration/list'>
              <a
                className={`${
                  router.asPath == '/admin/registration/list'
                    ? ' tw-border-emerald-400 tw-text-green-500'
                    : ''
                }   tw-border-l-3 tw-cursor-pointer tw-space-x-2 tw-border-y-0 tw-border-r-0  tw-border-solid tw-border-gray-300 tw-px-4 tw-py-1 tw-pl-5  tw-text-sm tw-font-semibold  tw-no-underline  tw-transition-all  tw-duration-300 tw-ease-in-out `}
              >
                List
              </a>
            </Link>
          </div>
        )}

        {/* Students */}
        <div
          onClick={() => handleLink('students')}
          className={`${
            router.asPath == '/admin/students/create' ||
            router.asPath == '/admin/students/list'
              ? 'tw-bg-emerald-100 tw-text-green-600'
              : ''
          }  tw-cursor-pointer tw-py-1.5  tw-px-5 tw-text-sm tw-transition-all tw-duration-300  tw-ease-in-out hover:tw-text-green-500`}
        >
          <div className='tw-flex tw-items-center tw-justify-between'>
            <div className='tw-flex tw-items-center tw-space-x-4'>
              <SupervisorAccountIcon className='tw-text-sm' />
              <span className='tw-font-semibold'>Students</span>
            </div>
            <KeyboardArrowDownIcon
              className={`tw-transition-all tw-duration-300 tw-ease-in ${
                !studentsLink ? 'tw-rotate-180' : 'tw-rotate-0'
              }`}
            />
          </div>
        </div>

        {studentsLink && (
          <div className='tw-flex tw-flex-col tw-pl-5 tw-text-sm tw-transition-all  tw-duration-300 tw-ease-in-out '>
            {/* Create */}
            <Link passHref href='/admin/students/create'>
              <a
                className={`${
                  router.asPath == '/admin/students/create'
                    ? ' tw-border-emerald-400 tw-text-green-500'
                    : ''
                } tw-border-l-3 tw-cursor-pointer tw-space-x-2 tw-border-y-0 tw-border-r-0  tw-border-solid tw-border-gray-200 tw-px-4 tw-py-1  tw-pl-5 tw-text-sm  tw-font-semibold  tw-no-underline  tw-transition-all tw-duration-300 tw-ease-in-out `}
              >
                Create
              </a>
            </Link>
            <Link passHref href='/admin/students/list'>
              <a
                className={`${
                  router.asPath == '/admin/students/list'
                    ? ' tw-border-emerald-400 tw-text-green-500'
                    : ''
                }   tw-border-l-3 tw-cursor-pointer tw-space-x-2 tw-border-y-0 tw-border-r-0  tw-border-solid tw-border-gray-300 tw-px-4 tw-py-1 tw-pl-5  tw-text-sm tw-font-semibold  tw-no-underline  tw-transition-all  tw-duration-300 tw-ease-in-out `}
              >
                List
              </a>
            </Link>
          </div>
        )}

        {/* Courses */}
        <Link passHref href='/admin/courses'>
          <a
            className={`${
              router.asPath == '/admin/courses'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className='tw-flex tw-items-center tw-space-x-4'>
              <AutoStoriesIcon className='tw-text-base' />
              <span className='tw-font-semibold'>Courses</span>
            </div>
          </a>
        </Link>

        {/* Events */}
        <div
          onClick={() => handleLink('events')}
          className={`${
            router.asPath == '/admin/events/create' ||
            router.asPath == '/admin/events/list'
              ? 'tw-bg-emerald-100 tw-text-green-600'
              : ''
          }  tw-cursor-pointer tw-py-1.5  tw-px-5 tw-text-sm tw-transition-all tw-duration-300  tw-ease-in-out hover:tw-text-green-500`}
        >
          <div className='tw-flex tw-items-center tw-justify-between'>
            <div className='tw-flex tw-items-center tw-space-x-4'>
              <AiOutlineCalendar className='tw-text-base' />
              <span className='tw-font-semibold'>Events</span>
            </div>
            <KeyboardArrowDownIcon
              className={`tw-transition-all tw-duration-300 tw-ease-in ${
                !eventsLink ? 'tw-rotate-180' : 'tw-rotate-0'
              }`}
            />
          </div>
        </div>

        {eventsLink && (
          <div className='tw-flex tw-flex-col tw-pl-5 tw-text-sm tw-transition-all  tw-duration-300 tw-ease-in-out '>
            {/* Create */}
            <Link passHref href='/admin/events/create'>
              <a
                className={`${
                  router.asPath == '/admin/events/create'
                    ? ' tw-border-emerald-400 tw-text-green-500'
                    : ''
                } tw-border-l-3 tw-cursor-pointer tw-space-x-2 tw-border-y-0 tw-border-r-0  tw-border-solid tw-border-gray-200 tw-px-4 tw-py-1  tw-pl-5 tw-text-sm  tw-font-semibold  tw-no-underline  tw-transition-all tw-duration-300 tw-ease-in-out `}
              >
                Create
              </a>
            </Link>
            <Link passHref href='/admin/events/list'>
              <a
                className={`${
                  router.asPath == '/admin/events/list'
                    ? ' tw-border-emerald-400 tw-text-green-500'
                    : ''
                }   tw-border-l-3 tw-cursor-pointer tw-space-x-2 tw-border-y-0 tw-border-r-0  tw-border-solid tw-border-gray-300 tw-px-4 tw-py-1 tw-pl-5  tw-text-sm tw-font-semibold  tw-no-underline  tw-transition-all  tw-duration-300 tw-ease-in-out `}
              >
                List
              </a>
            </Link>
          </div>
        )}

        {/* Results */}
        <Link passHref href='/admin/results'>
          <a
            className={`${
              router.asPath == '/admin/results'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className='tw-flex tw-items-center tw-space-x-4'>
              <HiOutlineAcademicCap className='tw-text-base' />
              <span className='tw-font-semibold'>Results</span>
            </div>
          </a>
        </Link>

        {/* Teachers */}
        <Link passHref href='/admin/teachers'>
          <a
            className={`${
              router.asPath == '/admin/teachers'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className='tw-flex tw-items-center tw-justify-start tw-space-x-4'>
              <BiUserCircle className='tw-text-base' />
              <span className='tw-font-semibold'>Teachers</span>
            </div>
          </a>
        </Link>
        {/* Settings */}
        <Link passHref href='/admin/settings'>
          <a
            className={`${
              router.asPath == '/admin/settings'
                ? 'tw-bg-emerald-100 tw-text-green-600'
                : ''
            }  tw-py-1.5  tw-px-5 tw-text-sm tw-no-underline tw-transition-all  tw-duration-300 tw-ease-in-out hover:tw-text-green-500`}
          >
            <div className='tw-flex tw-items-center tw-space-x-4'>
              <RiEqualizerLine className='tw-text-base' />
              <span className='tw-font-semibold'>Settings</span>
            </div>
          </a>
        </Link>
      </div>
      {/* footer */}
      <div className='tw-flex tw-flex-col tw-items-center tw-justify-center'>
        <span className='tw-text-center tw-text-xs tw-font-semibold'>
          Powered By
        </span>
        <div className='tw-relative tw-h-[2rem] tw-w-[8rem] '>
          <Image
            layout='fill'
            src={logoName}
            alt='Church unboxed'
            priority={true}
          />
        </div>
      </div>
    </div>
  );
};

export default MobilePrincipalNavContent;
