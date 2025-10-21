import React from 'react';
// import useWindowSize from 'react-use/lib/useWindowSize';
import { useMeasure } from 'react-use';
import Confetti from 'react-confetti';
import Image from 'next/image';
import memberComplete1 from '../../../public/member/memberComplete1.png';
import { Typography } from '@mui/material';

const MemberComplete = () => {
  const [ref, { width, height }] = useMeasure();
  return (
    <div ref={ref} className='tw-pb-2'>
      <div className='tw-relative'>
        <div className='tw-absolute tw-inset-0'>
          <Confetti width={width} height={height} />
        </div>
      </div>
      <div className='tw-relative tw-h-[15rem] tw-w-full tw-overflow-hidden tw-rounded-lg md:tw-h-[17rem]'>
        <Image
          layout='fill'
          objectFit='contain'
          src={memberComplete1}
          alt='Member Complete'
          priority={true}
        />
      </div>
      <Typography
        // variant='h4'
        className='tw-py-4 tw-text-center tw-text-xl tw-font-bold tw-text-emerald-500'
      >
        Member Update Complete
      </Typography>
    </div>
  );
};

export default MemberComplete;
