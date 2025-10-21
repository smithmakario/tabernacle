// import React from 'react'
import Image from 'next/image';
import { BsArrowRight } from 'react-icons/bs';
import Link from 'next/link';
const AllSchoolsComp = ({ id, name, img, desc, access }) => {
  return (
    <div>
      {/* single card */}
      <div className='tw-flex tw-w-[15rem] tw-flex-col tw-rounded-xl tw-shadow-lg lg:tw-w-[18rem]'>
        <div className='tw-relative -tw-mb-5 tw-h-[15rem] tw-w-[15rem] lg:tw-h-[18rem] lg:tw-w-[18rem]'>
          <Image
            src={img}
            alt='school images'
            layout='fill'
            objectFit='cover'
            priority={true}
          />
        </div>
        <div className=' tw-w-full tw-space-y-2 tw-rounded-b-xl tw-bg-green-600 tw-px-4 tw-pt-8 tw-pb-4 lg:tw-space-y-3'>
          <div className='tw-flex tw-items-center tw-justify-between'>
            <span className='tw-text-xl tw-font-bold tw-text-white'>
              {name}
            </span>
            <span className='tw-font-semibold tw-text-white'>{access}</span>
          </div>
          <p className='tw-text-sm tw-text-white lg:tw-w-4/5 '>{desc}</p>
          <Link href={`/admin/schools/${id}`} passHref>
            <a className='tw-flex tw-items-center tw-justify-start tw-space-x-2 tw-text-white tw-no-underline hover:tw-text-white'>
              <span>Go into school</span>
              <BsArrowRight />
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AllSchoolsComp;
