import {
  Button,
  IconButton,
  InputAdornment,
  MenuItem,
  OutlinedInput,
  Select,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useContextData } from '../../lib/GlobalContext';
import { nanoid } from 'nanoid';
import { useRouter } from 'next/router';
// import Image from 'next/image';

const PreviewFormComp = ({
  activePage,
  setActivePage,
  inputSize,
  formValue,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const dummyData = [
    {
      id: nanoid(),
      title: 'Refined Women',
      description:
        'Book a seat now in the upcoming bootcamp as seat is selling fast',
      imageUrl:
        'https://res.cloudinary.com/luvely/image/upload/v1661780483/church_unboxed/program1_vgiwd1.png',
      form: [
        {
          id: nanoid(),
          inputName: 'firstName',
          labelName: 'First Name',
          type: 'text',
        },
        {
          id: nanoid(),
          inputName: 'lastName',
          labelName: 'Last Name',
          type: 'text',
        },
        { id: nanoid(), inputName: 'email', labelName: 'Email', type: 'email' },
        {
          id: nanoid(),
          inputName: 'phoneNumber',
          labelName: 'Phone Number',
          type: 'tel',
        },
      ],
    },
    {
      id: nanoid(),
      title: 'Expansion Men',
      description:
        'Book a seat now in the upcoming bootcamp as seat is selling fast',
      imageUrl:
        'https://res.cloudinary.com/luvely/image/upload/v1661780483/church_unboxed/program2_j8eefw.png',
      form: [
        {
          id: nanoid(),
          inputName: 'fullName',
          labelName: 'Full Name',
          type: 'text',
        },
        { id: nanoid(), inputName: 'email', labelName: 'Email', type: 'email' },
        {
          id: nanoid(),
          inputName: 'accountNumber',
          labelName: 'Account Number',
          type: 'number',
        },
        {
          id: nanoid(),
          inputName: 'dateOfBirth',
          labelName: 'Date of Birth',
          type: 'date',
        },
      ],
    },
  ];

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleNextPage = () => {
    setActivePage(activePage + 1);
  };
  const handlePreviousPage = () => {
    setActivePage(activePage - 1);
  };

  const { registerForm, setRegisterForm } = useContextData();

  const handleSave = () => {
    if (router?.query?.id) {
      console.log('edit form');
      const completeForm = {
        ...formValue,
        id: router?.query?.id,
        form: inputSize,
      };
      const oldFormId = registerForm.findIndex(
        (old) => old.id === router?.query?.id
      );
      registerForm.splice(oldFormId, 1, completeForm);
      // registerForm[oldFormId] = completeForm
      setRegisterForm(registerForm);
      handleNextPage();
    } else {
      console.log('create form');
      const completeForm = {
        ...formValue,
        id: nanoid(),
        form: inputSize,
      };
      dummyData.push(completeForm);
      setRegisterForm(dummyData);
      handleNextPage();
    }
  };

  console.log('inputSize', inputSize);
  console.log('formValue', formValue);
  console.log('combined :>> ', {
    ...formValue,
    form: inputSize,
  });

  const [selectComp, setSelectComp] = useState('default Value');

  const handleSelectComp = (e) => {
    setSelectComp(e.target.value);
  };
  return (
    <div>
      {/* title | back button | save */}

      <div className='tw-mb-6 tw-flex tw-justify-between'>
        <div className=' tw-flex tw-items-center tw-space-x-3 '>
          <div className='tw-flex tw-items-center tw-justify-center tw-text-xs md:tw-text-sm'>
            <IconButton onClick={() => handlePreviousPage()} aria-label='back'>
              <ArrowBackIcon />
            </IconButton>
          </div>
          <Typography className='tw-text-lg tw-font-bold md:tw-text-2xl'>
            Form Preview
          </Typography>
        </div>
        <Button
          onClick={() => handleSave()}
          // variant='contained'
          // color='success'
          className='tw-text-bold tw-h-fit tw-bg-emerald-500 tw-capitalize tw-text-white hover:tw-bg-emerald-600 md:tw-px-8'
        >
          Save
        </Button>
      </div>

      {/* form */}
      <div className='tw-mx-auto tw-max-w-md tw-space-y-5 tw-rounded-lg tw-p-4 tw-shadow-lg'>
        {/* form title & description */}
        <div className='tw-flex tw-flex-col tw-space-y-1'>
          <Typography className='tw-text-center tw-text-lg tw-font-bold md:tw-text-2xl'>
            {formValue?.title}
          </Typography>
          <Typography className='tw-text-center tw-text-xs  tw-text-gray-400 md:tw-text-sm'>
            {formValue?.description}
          </Typography>
          {/* <div className='tw-flex tw-items-center tw-justify-center'>
            <div className='tw-relative tw-h-[10rem] tw-w-full'>
              <Image
                layout='fill'
                objectFit='contain'
                src={formValue?.imageUrl}
                alt='School Poster'
              />
            </div>
          </div> */}
        </div>

        {/* form inputs */}
        <div className='tw-flex tw-flex-col tw-space-y-3'>
          {inputSize.map((input, index) => (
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

export default PreviewFormComp;
