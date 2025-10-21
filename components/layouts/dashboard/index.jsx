import React from 'react';
// import Header from './Header';
import NewNavigation from './NewNavigation';
// import Navigation from './Navigation';
import NewHeader from './NewHeader';

const DashboardLayout = ({ children }) => {
  return (
    <div className=''>
      <NewHeader />
      <div className=' tw-mx-auto tw-mt-[6rem]  tw-flex tw-w-full tw-max-w-screen-2xl'>
        <div className='tw-ml-2 lg:tw-ml-4 '>
          <NewNavigation />
        </div>
        <div className='tw-mx-4 tw-w-full tw-pb-4'>{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
