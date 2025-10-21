import { Typography } from '@mui/material';
import React from 'react';
import DashboardLayout from '../../../../components/layouts/dashboard';

const EventsListPage = () => {
  return (
    <DashboardLayout>
      {/* page title */}
      <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
        <span className=' tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
          Events List
        </span>
      </div>

      {/* page content */}
      <div className='dashboardInfo tw-pt-5 tw-pb-2 lg:tw-pt-0'>
        <Typography>Events List</Typography>
      </div>
    </DashboardLayout>
  );
};

export default EventsListPage;
