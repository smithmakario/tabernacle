import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';
import DashboardLayout from '../../../../components/layouts/dashboard';
// import EditComp from '../../../../components/Registration/EditComp';
import ViewFormComp from '../../../../components/Registration/ViewComp';
import { useContextData } from '../../../../lib/GlobalContext';
import editEmpty1 from '../../../../public/createForm/emptyEdit1.png';
const ViewFormPage = () => {
  const router = useRouter();
  const { registerForm } = useContextData();

  const filteredForm = registerForm.filter(
    (form) => form.id === router.query.id
  );
  // console.log(router);
  // console.log('filteredForm :>> ', filteredForm);

  return (
    <div>
      <DashboardLayout>
        {/* page title */}
        <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
          <span className=' tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
            View Form
          </span>
        </div>
        {/* page content */}
        <div className='dashboardInfo tw-min-h-[70vh]  tw-pt-5 tw-pb-2 lg:tw-pt-0'>
          {filteredForm.length !== 0 ? (
            <ViewFormComp viewForm={filteredForm[0]} />
          ) : (
            <div className='tw-flex tw-flex-col tw-items-center tw-justify-center tw-space-y-6 tw-pt-14'>
              <div className='tw-relative tw-h-[15rem] tw-w-[20rem] md:tw-h-[20rem] md:tw-w-[25rem]'>
                <Image
                  src={editEmpty1}
                  layout='fill'
                  objectFit='contain'
                  alt='Empty Registration Forms'
                  placeholder='blur'
                  priority={true}
                />
              </div>
              <p className='tw-text-2xl tw-font-bold tw-tracking-wider tw-text-emerald-500 md:tw-text-2xl'>
                This form deos not exist
              </p>
            </div>
          )}
        </div>
      </DashboardLayout>
    </div>
  );
};

export default ViewFormPage;
