import { FormControl, OutlinedInput, TextField } from '@mui/material';
import React from 'react';

const Enterprenuer = () => {
  return (
    <div>
      {/* form */}
      <div className='tw-grid tw-grid-cols-1 tw-gap-4 tw-py-6 sm:tw-grid-cols-2 md:tw-grid-cols-3'>
        <FormControl className='tw-space-y-2'>
          <label htmlFor='businessName' className='tw-text-sm tw-font-normal'>
            Name of Business/Service
          </label>
          <OutlinedInput
            id='businessName'
            
            placeholder='Name of Business/Service'
            type='text'
          />
        </FormControl>
        <FormControl className='tw-space-y-2'>
          <label htmlFor='businessNature' className='tw-text-sm tw-font-normal'>
            Nature of Business
          </label>
          <OutlinedInput
            id='businessNature'
            
            placeholder='Nature of Business'
            type='text'
          />
        </FormControl>
        <FormControl className='tw-space-y-2'>
          <label htmlFor='position' className='tw-text-sm tw-font-normal'>
            Position
          </label>
          <OutlinedInput
            id='position'
            
            placeholder='Position'
            type='text'
          />
        </FormControl>

        <FormControl className='tw-space-y-2'>
          <label htmlFor='businessAddress' className='tw-text-sm tw-font-normal'>
            Business Address
          </label>
          <TextField
            multiline
            //   rows={4}
            id='businessAddress'
            
            placeholder='Business Address'
            type='text'
          />
        </FormControl>
      </div>
    </div>
  );
};

export default Enterprenuer;
