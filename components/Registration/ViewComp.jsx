import {
  Button,
  IconButton,
  InputAdornment,
  MenuItem,
  OutlinedInput,
  Select,
  Typography,
  Switch,
} from '@mui/material';
import React, { useState } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Image from 'next/image';
// import { useContextData } from '../../lib/GlobalContext';
// import { nanoid } from 'nanoid';
import { useRouter } from 'next/router';
// import Image from 'next/image';
import { HiLockClosed } from 'react-icons/hi';
import { FaLockOpen } from 'react-icons/fa';
const ViewFormComp = ({ viewForm }) => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const [liveForm, setLiveForm] = useState(true);

  const handleSwitch = (e) => {
    setLiveForm(e.target.checked);
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const [selectComp, setSelectComp] = useState('default Value');

  const handleSelectComp = (e) => {
    setSelectComp(e.target.value);
  };
  return (
    <div>
      {/* title | back button | save */}

      <div className='tw-mb-6 tw-flex tw-justify-between '>
        <div className=' tw-flex tw-w-full tw-items-center tw-space-x-3'>
          <div className='tw-flex  tw-w-full tw-items-center tw-justify-between tw-text-xs'>
            <IconButton
              onClick={() => router.push('/admin/registration/list')}
              aria-label='back'
            >
              <ArrowBackIcon />
            </IconButton>
            <div className='tw-flex tw-items-center tw-space-x-1 '>
              {!liveForm ? (
                <div className='tw-flex tw-items-center tw-space-x-1 tw-text-red-500'>
                  <HiLockClosed className='tw-text-base' />
                  <Typography className='tw-text-xs tw-font-bold '>
                    Form Closed
                  </Typography>
                </div>
              ) : (
                <div className='tw-flex tw-items-center tw-space-x-1 tw-text-emerald-500'>
                  <FaLockOpen className='tw-text-base' />
                  <Typography className='tw-text-xs tw-font-bold'>
                    Form Opened
                  </Typography>
                </div>
              )}
              <Switch
                checked={liveForm}
                onChange={handleSwitch}
                inputProps={{ 'aria-label': 'Live status' }}
                color='success'
              />
            </div>
          </div>
          {/* <Typography className='tw-text-lg tw-font-bold md:tw-text-2xl'>
            Form Preview
          </Typography> */}
        </div>
      </div>

      {/* form */}
      <div className='tw-mx-auto tw-max-w-md tw-space-y-5 tw-rounded-lg tw-p-4 tw-shadow-lg'>
        {/* form title & description */}
        <div className='tw-flex tw-flex-col tw-space-y-1'>
          <Typography className='tw-text-center tw-text-lg tw-font-bold md:tw-text-2xl'>
            {viewForm?.title}
          </Typography>
          <Typography className='tw-text-center tw-text-xs  tw-text-gray-400 md:tw-text-sm'>
            {viewForm?.description}
          </Typography>
          <div className='tw-flex tw-items-center tw-justify-center'>
            <div className='tw-relative tw-h-[10rem] tw-w-full'>
              <Image
                layout='fill'
                objectFit='contain'
                src={viewForm?.imageUrl}
                alt='School Poster'
              />
            </div>
          </div>
        </div>

        {/* form inputs */}
        <div className='tw-flex tw-flex-col tw-space-y-3'>
          {viewForm?.form.map((input, index) => (
            <div key={index} className=''>
              {input?.type === 'text' && (
                <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
                  <label
                    htmlFor={input?.inputName}
                    className='tw-font-fam1 tw-font-semibold'
                  >
                    {input?.labelName}
                  </label>
                  <OutlinedInput
                    id={input?.inputName}
                    name={input?.inputName}
                    size='small'
                    type='text'
                  />
                </div>
              )}
              {input?.type === 'number' && (
                <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
                  <label
                    htmlFor={input?.inputName}
                    className='tw-font-fam1 tw-font-semibold'
                  >
                    {input?.labelName}
                  </label>
                  <OutlinedInput
                    id={input?.inputName}
                    name={input?.inputName}
                    size='small'
                    type='number'
                  />
                </div>
              )}
              {input?.type === 'tel' && (
                <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
                  <label
                    htmlFor={input?.inputName}
                    className='tw-font-fam1 tw-font-semibold'
                  >
                    {input?.labelName}
                  </label>
                  <OutlinedInput
                    id={input?.inputName}
                    name={input?.inputName}
                    size='small'
                    type='tel'
                  />
                </div>
              )}
              {input?.type === 'date' && (
                <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
                  <label
                    htmlFor={input?.inputName}
                    className='tw-font-fam1 tw-font-semibold'
                  >
                    {input?.labelName}
                  </label>
                  <OutlinedInput
                    id={input?.inputName}
                    name={input?.inputName}
                    size='small'
                    type='date'
                  />
                </div>
              )}
              {input?.type === 'datetime-local' && (
                <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
                  <label
                    htmlFor={input?.inputName}
                    className='tw-font-fam1 tw-font-semibold'
                  >
                    {input?.labelName}
                  </label>
                  <OutlinedInput
                    id={input?.inputName}
                    name={input?.inputName}
                    size='small'
                    type='datetime-local'
                  />
                </div>
              )}
              {input?.type === 'email' && (
                <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
                  <label
                    htmlFor={input?.inputName}
                    className='tw-font-fam1 tw-font-semibold'
                  >
                    {input?.labelName}
                  </label>
                  <OutlinedInput
                    id={input?.inputName}
                    name={input?.inputName}
                    size='small'
                    type='email'
                  />
                </div>
              )}
              {input?.type === 'file' && (
                <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
                  <label
                    htmlFor={input?.inputName}
                    className='tw-font-fam1 tw-font-semibold'
                  >
                    {input?.labelName}
                  </label>
                  <OutlinedInput
                    id={input?.inputName}
                    name={input?.inputName}
                    size='small'
                    type='file'
                  />
                </div>
              )}
              {input?.type === 'password' && (
                <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
                  <label
                    htmlFor={input?.inputName}
                    className='tw-font-fam1 tw-font-semibold'
                  >
                    {input?.labelName}
                  </label>
                  <OutlinedInput
                    id={input?.inputName}
                    name={input?.inputName}
                    size='small'
                    type={showPassword ? 'text' : 'password'}
                    endAdornment={
                      <InputAdornment position='end'>
                        <IconButton
                          aria-label='toggle password visibility'
                          onClick={handleShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge='end'
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                </div>
              )}
              {input?.type === 'select' && (
                <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
                  <label
                    htmlFor={input?.inputName}
                    className='tw-font-fam1 tw-font-semibold'
                  >
                    {input?.labelName}
                  </label>
                  <Select
                    // labelId={input?.inputName}
                    id={input?.inputName}
                    name={input?.inputName}
                    size='small'
                    value={selectComp}
                    onChange={handleSelectComp}

                    // label='Input Type'
                  >
                    {input?.selectList.map((value) => (
                      <MenuItem value={value?.selectValue} key={value?.id}>
                        {value?.selectName}
                      </MenuItem>
                    ))}
                  </Select>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* form buttons */}
        <div className=''>
          <Button className='tw-w-[100%] tw-bg-emerald-500 tw-capitalize tw-text-white hover:tw-bg-emerald-600'>
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ViewFormComp;
