import { BiBookAdd } from 'react-icons/bi';
import Image from 'next/image';
import Link from 'next/link';
import { useContextData } from '../../../lib/GlobalContext';
import DashboardLayout from '../../../components/layouts/dashboard';
import AllSchoolsComp from '../../../components/Schools/AllSchools';
import empty from '../../../public/schools/empty.png';

const SchoolsPage = () => {
  const { dummyData } = useContextData();

  return (
    <div>
      <DashboardLayout>
        {/* title | new school button */}
        <div className=' -tw-mt-12  tw-py-4  lg:tw-py-4'>
          <div className='tw-flex tw-items-center tw-justify-between '>
            <span className='tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
              School
            </span>
            {/* new school button */}
            <div className=''>
              <Link
                href='/admin/schools/new'
                as={`/admin/schools/new`}
                passHref
              >
                <a className=' tw-flex tw-items-center tw-justify-center tw-space-x-2 tw-rounded-full tw-border tw-border-[#20A766] tw-bg-white tw-py-2 tw-px-4 tw-text-[#20A766] tw-no-underline tw-shadow-md tw-transition-all tw-duration-500 tw-ease-in-out hover:tw-border hover:tw-border-white hover:tw-bg-[#20A766] hover:tw-text-white'>
                  <BiBookAdd className='tw-text-xl' />

                  <span className='tw-block tw-font-bold md:tw-hidden'>
                    {' '}
                    New
                  </span>
                  <span className='tw-hidden tw-font-bold md:tw-block'>
                    {' '}
                    Create New School
                  </span>
                </a>
              </Link>
            </div>
          </div>
        </div>

        <div className='dashboardInfo tw-pt-5 tw-pb-1 lg:tw-pt-0'>
          {/* Empy Schools */}
          {dummyData.length === 0 && (
            <div className='tw-flex tw-flex-col tw-items-center tw-justify-center tw-space-y-6 tw-pt-14'>
              <div className='tw-relative tw-h-[15rem] tw-w-[20rem] md:tw-h-[20rem] md:tw-w-[25rem]'>
                <Image
                  src={empty}
                  layout='fill'
                  objectFit='cover'
                  alt='Empty School Placeholder'
                  placeholder='blur'
                  priority={true}
                />
              </div>
              <p className='tw-text-2xl tw-font-bold tw-tracking-wider tw-text-green-500 md:tw-text-2xl'>
                No School is Available
              </p>
            </div>
          )}

          {/* list of schools */}
          {dummyData.length !== 0 && (
            <div className=' tw-flex tw-max-h-[70vh] tw-flex-wrap tw-justify-center tw-gap-x-10 tw-gap-y-6  tw-py-10 tw-px-14 lg:tw-px-10 lg:tw-py-5'>
              {dummyData.length !== 0 &&
                dummyData.map((school) => (
                  <AllSchoolsComp
                    key={school.id}
                    id={school.id}
                    name={school.name}
                    img={school.img}
                    desc={school.desc}
                    access={school.access}
                  />
                ))}
            </div>
          )}
        </div>

        {/* <div className='dashboardInfo tw-pt-5 tw-pb-1  lg:tw-pt-0'></div> */}
      </DashboardLayout>
    </div>
  );
};

export default SchoolsPage;
