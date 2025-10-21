import React, { useState } from 'react';
import DashboardLayout from '../../../components/layouts/dashboard';
import { useContextData } from '../../../lib/GlobalContext';
import { useMount } from 'react-use';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { Typography } from '@mui/material';
import { HiOutlineUserCircle } from 'react-icons/hi';
import { CgFileDocument } from 'react-icons/cg';
import { BiSlideshow } from 'react-icons/bi';
import { AiOutlineReload } from 'react-icons/ai';
import { GiMoneyStack } from 'react-icons/gi';

const SchoolDetails = () => {
  const { dummyData } = useContextData();
  const [detailData, setDetailData] = useState(null);
  const router = useRouter();
  console.log(router);
  const { id } = router.query;

  useMount(() => {
    const schoolData = dummyData.find((school) => school.id === Number(id));
    setDetailData(schoolData);
  });
  console.log('detailData', detailData);

  return (
    <div>
      <DashboardLayout>
        {/* title | new school button */}
        {detailData && (
          <div>
            <div className=' -tw-mt-12  tw-py-4  lg:tw-py-4'>
              <span className='tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
                School - {detailData?.name}
              </span>
            </div>

            <div className='dashboardInfo tw-space-y-6 tw-pt-5 tw-pb-1 md:tw-space-y-8 lg:tw-pt-0'>
              {/* top card */}
              <div className='tw-flex tw-flex-col tw-items-center tw-space-x-0 tw-space-y-3 tw-rounded-lg tw-bg-white tw-p-3 md:tw-flex-row md:tw-space-x-3 md:tw-space-y-0'>
                {/* image */}
                <div className='tw-relative tw-h-[6rem] tw-w-[7rem] tw-overflow-hidden tw-rounded-md'>
                  <Image
                    layout='fill'
                    objectFit='contain'
                    src={detailData?.img}
                    alt={detailData?.name}
                  />
                </div>
                {/* info */}
                <div className='tw-flex tw-flex-col tw-justify-center tw-space-y-0'>
                  {/* name | edit button */}
                  <div>
                    <Typography
                      className='tw-text-center tw-text-xl tw-font-bold md:tw-text-left'
                      gutterBottom
                    >
                      {detailData?.name}
                    </Typography>
                  </div>
                  {/* details */}
                  <Typography className='tw-text-center tw-text-xs md:tw-w-4/5 md:tw-text-left'>
                    {detailData?.longDesc}
                  </Typography>
                </div>
              </div>

              <div className='tw-grid tw-grid-cols-2 tw-gap-x-4 tw-gap-y-4 md:tw-grid-cols-4'>
                {/* card 1 */}
                <div className='tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md'>
                  {/* icon & title */}
                  <div className='tw-flex tw-items-center tw-space-x-2'>
                    <div className='tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 '>
                      <HiOutlineUserCircle className='tw-text-2xl tw-text-green-600' />
                    </div>
                    <span className=' tw-text-sm tw-font-semibold'>
                      Applicants
                    </span>
                  </div>
                  <Typography variant='body1' className='tw-font-bold'>
                    2,402
                  </Typography>
                </div>
                {/* card 2 */}
                <div className='tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md'>
                  {/* icon & title */}
                  <div className='tw-flex tw-items-center tw-space-x-2'>
                    <div className='tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 '>
                      <HiOutlineUserCircle className='tw-text-2xl tw-text-green-600' />
                    </div>
                    <span className=' tw-text-sm tw-font-semibold'>
                      Paid Students
                    </span>
                  </div>
                  <Typography variant='body1' className='tw-font-bold'>
                    2,673
                  </Typography>
                </div>
                {/* card 3 */}
                <div className='tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md'>
                  {/* icon & title */}
                  <div className='tw-flex tw-items-center tw-space-x-2'>
                    <div className='tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 '>
                      <GiMoneyStack className='tw-text-2xl tw-text-green-600' />
                    </div>
                    <span className=' tw-text-sm tw-font-semibold'>
                      Revenue (&#x20A6;)
                    </span>
                  </div>
                  <Typography variant='body1' className='tw-font-bold'>
                    124,601,890.92
                  </Typography>
                </div>

                {/* card 4 */}
                <div className='tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md'>
                  {/* icon & title */}
                  <div className='tw-flex tw-items-center tw-space-x-2'>
                    <div className='tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 '>
                      <GiMoneyStack className='tw-text-2xl tw-text-green-600' />
                    </div>
                    <span className=' tw-text-sm tw-font-semibold'>
                      Revenue (&#36;)
                    </span>
                  </div>
                  <Typography variant='body1' className='tw-font-bold'>
                    4,601.74
                  </Typography>
                </div>

                {/* card 5 */}
                <div className='tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md'>
                  {/* icon & title */}
                  <div className='tw-flex tw-items-center tw-space-x-2'>
                    <div className='tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 '>
                      <AiOutlineReload className='tw-text-2xl tw-text-green-600' />
                    </div>
                    <span className=' tw-text-sm tw-font-semibold'>Status</span>
                  </div>
                  <Typography variant='body1' className='tw-font-bold'>
                    Ongoing
                  </Typography>
                </div>

                {/* card 6 */}
                <div className='tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md'>
                  {/* icon & title */}
                  <div className='tw-flex tw-items-center tw-space-x-2'>
                    <div className='tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 '>
                      <BiSlideshow className='tw-text-2xl tw-text-green-600' />
                    </div>
                    <span className=' tw-text-sm tw-font-semibold'>
                      Courses
                    </span>
                  </div>
                  <Typography variant='body1' className='tw-font-bold'>
                    12
                  </Typography>
                </div>

                {/* card 7 */}
                <div className='tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md'>
                  {/* icon & title */}
                  <div className='tw-flex tw-items-center tw-space-x-2'>
                    <div className='tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 '>
                      <CgFileDocument className='tw-text-xl tw-text-green-600' />
                    </div>
                    <span className=' tw-text-sm tw-font-semibold'>
                      Cirriculum
                    </span>
                  </div>
                  <Typography variant='body1' className='tw-font-bold'>
                    58
                  </Typography>
                </div>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </div>
  );
};

export default SchoolDetails;
