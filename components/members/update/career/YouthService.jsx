import { FormControl, OutlinedInput, TextField } from '@mui/material';
import React from 'react';

const YouthService = () => {
  return (
    <div>
      {/* form */}
      <div className='tw-grid tw-grid-cols-1 tw-gap-4 tw-py-6 sm:tw-grid-cols-2 md:tw-grid-cols-3'>
        <FormControl className='tw-space-y-2'>
          <label htmlFor='stateDeployment' className='tw-text-sm tw-font-normal'>
            State of Deployment
          </label>
          <OutlinedInput
            id='stateDeployment'
            
            placeholder='State of Deployment'
            type='text'
          />
        </FormControl>
        <FormControl className='tw-space-y-2'>
          <label htmlFor='localGovernment' className='tw-text-sm tw-font-normal'>
            Local Government
          </label>
          <OutlinedInput
            id='localGovernment'
            
            placeholder='Local Government'
            type='text'
          />
        </FormControl>
        <FormControl className='tw-space-y-2'>
          <label htmlFor='ppa' className='tw-text-sm tw-font-normal'>
            PPA
          </label>
          <OutlinedInput id='ppa'  placeholder='PPA' type='text' />
        </FormControl>

        <FormControl className='tw-space-y-2'>
          <label htmlFor='ppaAddress' className='tw-text-sm tw-font-normal'>
            PPA Address
          </label>
          <TextField
            multiline
            //   rows={4}
            id='ppaAddress'
            
            placeholder='PPA Address'
            type='text'
          />
        </FormControl>
      </div>
    </div>
  );
};

export default YouthService;
