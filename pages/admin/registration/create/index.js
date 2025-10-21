import React from 'react';
import DashboardLayout from '../../../../components/layouts/dashboard';
import CreateComp from '../../../../components/Registration/CreateComp';

const RegistrationCreatePage = () => {
  return (
    <div>
      <DashboardLayout>
        {/* page title */}
        <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
          <span className=' tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
            Create Registration
          </span>
        </div>
        {/* page content */}
        <div className='dashboardInfo tw-min-h-[70vh]  tw-pt-5 tw-pb-2 lg:tw-pt-0'>
          <CreateComp />
        </div>
      </DashboardLayout>
    </div>
  );
};

export default RegistrationCreatePage;
