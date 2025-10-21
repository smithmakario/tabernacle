import React from 'react';
import formCreated from '../../public/createForm/formCreated.png';
import { useMeasure } from 'react-use';
import Confetti from 'react-confetti';
import Image from 'next/image';

import { Typography } from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/router';

const FormCompletedComp = () => {
  const [ref, { width, height }] = useMeasure();
  const router = useRouter();
  return (
    <div ref={ref} className='tw-pb-2 '>
      <div className='tw-relative'>
        <div className='tw-absolute tw-inset-0'>
          <Confetti width={width} height={height} />
        </div>
      </div>
      <div className='tw-relative tw-h-[15rem] tw-w-full tw-overflow-hidden tw-rounded-lg md:tw-h-[17rem]'>
        <Image
          layout='fill'
          objectFit='contain'
          src={formCreated}
          alt='Member Complete'
          priority={true}
        />
      </div>
      <Typography
        // variant='h4'
        className='tw-py-4 tw-text-center tw-text-xl tw-font-bold tw-text-emerald-500'
      >
        {router.query.id
          ? 'Form Updated Successfully'
          : 'Form Created Successfully'}
      </Typography>
      <div className='tw-flex tw-w-full tw-justify-center'>
        <Link href='/admin/registration/list' passHref>
          <a className='tw-font-fam1 tw-w-[60%] tw-rounded-lg tw-bg-emerald-500 tw-py-2 tw-px-4 tw-text-center tw-font-bold tw-text-white hover:tw-bg-emerald-600'>
            Go to List
          </a>
        </Link>
      </div>
    </div>
  );
};

export default FormCompletedComp;
