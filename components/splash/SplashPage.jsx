import Image from 'next/image';
import React from 'react';
import landingPage2 from '../../public/splash/landingPage2.png';
const SplashPage = () => {
  return (
    <div className='tw-relative tw-flex tw-h-screen tw-w-screen tw-flex-col  tw-items-center tw-justify-center tw-bg-white'>
      <div className='tw-flex tw-w-full tw-justify-end '>
        <div className='tw-relative tw-h-screen tw-w-screen'>
          <Image
            layout='fill'
            objectFit='contain'
            src={landingPage2}
            alt='Splash Screen Image'
            placeholder='blur'
          />
        </div>
      </div>
    </div>
  );
};

export default SplashPage;
