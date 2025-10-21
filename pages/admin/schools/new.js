import Image from 'next/image';
import { useState } from 'react';
import { useContextData } from '../../../lib/GlobalContext';
import { useRouter } from 'next/router';
import {
  FormControl,
  IconButton,
  OutlinedInput,
  TextField,
  ToggleButton,
  Button,
  ToggleButtonGroup,
  // InputLabel,
  InputAdornment,
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { styled } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Refined_2022_1 from '../../../public/schools/Refined_2022_1.png';
import expansion from '../../../public/schools/expansion.png';
const schools = [
  {
    id: 1,
    name: 'Refined',
    img: Refined_2022_1,
    desc: 'A 3-month online mentoring course for women-in-ministry',
    longDesc:
      'A 3-month online mentoring course for women-in-ministry. This is a very long text to share more details about the school that will make sense to anybody that sees this page',
    access: 'Free',
  },
  {
    id: 2,
    name: 'Expansion',
    img: expansion,
    desc: 'A 3-month online mentoring course for men-in-ministry',
    longDesc:
      'A 3-month online mentoring course for men-in-ministry. This is a very long text to share more details about the school that will make sense to anybody that sees this page',
    access: 'Paid',
  },
  {
    id: 3,
    name: 'Refined',
    img: Refined_2022_1,
    desc: 'A 3-month online mentoring course for women-in-ministry',
    longDesc:
      'A 3-month online mentoring course for women-in-ministry. This is a very long text to share more details about the school that will make sense to anybody that sees this page',
    access: 'Free',
  },
  {
    id: 4,
    name: 'Expansion',
    img: expansion,
    desc: 'A 3-month online mentoring course for men-in-ministry',
    longDesc:
      'A 3-month online mentoring course for men-in-ministry. This is a very long text to share more details about the school that will make sense to anybody that sees this page',
    access: 'Free',
  },
  {
    id: 5,
    name: 'Expansion',
    img: expansion,
    desc: 'A 3-month online mentoring course for men-in-ministry',
    longDesc:
      'A 3-month online mentoring course for men-in-ministry. This is a very long text to share more details about the school that will make sense to anybody that sees this page',
    access: 'Paid',
  },
];

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  '& .MuiToggleButtonGroup-grouped': {
    margin: theme.spacing(0.5),
    border: 0,
    '&.Mui-disabled': {
      border: 0,
    },
    '&:not(:first-of-type)': {
      borderRadius: theme.shape.borderRadius,
    },
    '&:first-of-type': {
      borderRadius: theme.shape.borderRadius,
    },
  },
}));

const StyledAccessToggleButton = styled(ToggleButton)({
  '&.Mui-selected, &.Mui-selected:hover': {
    color: 'white',
    backgroundColor: '#047857',
  },
});

const CreateNewSchool = () => {
  const router = useRouter();
  const [paidValue, setPaidValue] = useState('Free');
  const [paidPage, setPaidPage] = useState(false);
  const [currencyValue, setCurrencyValue] = useState('Naira');
  // const [formValue, setFormValue] = useState({});
  const [inputSize, setInputSize] = useState(new Array(2).fill(''));
  const { setDummyData } = useContextData();
  const access = [
    { name: 'Free', value: 'Free' },
    { name: 'Paid', value: 'Paid' },
  ];
  // const currency = [
  //   { name: 'Naira', value: 'Naira' },
  //   { name: 'Dollar', value: 'Dollar' },
  // ];
  // console.log('inputSize :>> ', inputSize);
  // console.log('formValue', formValue);
  // console.log('paidValue :>> ', paidValue);

  const handlePage = () => {
    setPaidPage(true);
  };

  const handleAccess = (event, value) => {
    if (value !== null) {
      setPaidValue(value);
    }
    // setPaidValue(value);
  };

  // const handleCurrency = (event, value) => {
  //   if (value != null) {
  //     setCurrencyValue(value);
  //   }
  //   // setCurrencyValue(value);
  // };

  const handleCurrencyBtn = (value) => {
    if (value != null) {
      setCurrencyValue(value);
    }
  };

  const handleMoreInput = () => {
    setInputSize([...inputSize, '']);
  };

  const handleLessInput = () => {
    setInputSize(inputSize.slice(0, inputSize.length - 1));
  };
  const handleSubmit = () => {
    setDummyData(schools);
    router.push('/admin/schools');
  };
  return (
    <div className='tw-mx-3 tw-space-y-4 tw-pb-4'>
      {/* logo */}
      <div className='tw-flex tw-justify-center tw-pt-4'>
        <div className='tw-relative tw-h-[2.5rem] tw-w-[10rem]'>
          <Image
            layout='fill'
            src='/logoName.png'
            alt='church unboxed'
            priority={true}
          />
        </div>
      </div>
      {/* create school */}
      {!paidPage && (
        <div className='tw-mx-auto tw-flex tw-max-w-lg  tw-flex-col tw-rounded-lg tw-border-x-0 tw-border-t-[12px] tw-border-b-0 tw-border-solid  tw-border-emerald-500 tw-bg-white tw-py-4 tw-px-4 tw-shadow-lg'>
          <span className='tw-text-2xl tw-font-bold'>Create School</span>
          <div className='tw-mt-5 tw-flex tw-flex-col tw-space-y-4'>
            <FormControl className='tw-space-y-2'>
              <label htmlFor='schoolName' className='tw-font-semibold'>
                School Name<span className='tw-text-red-600'>*</span>
              </label>
              <OutlinedInput
                id='schoolName'
                size='small'
                placeholder='School Name'
                type='text'
              />
            </FormControl>
            <FormControl className='tw-space-y-2'>
              <label htmlFor='assignPrinciple' className='tw-font-semibold'>
                Assign Principle<span className='tw-text-red-600'>*</span>
              </label>
              <OutlinedInput
                id='assignPrinciple'
                size='small'
                placeholder='Assign Principle'
                type='text'
              />
            </FormControl>

            <FormControl className='tw-space-y-2'>
              <label htmlFor='description' className='tw-font-semibold'>
                Description<span className='tw-text-red-600'>*</span>
              </label>
              <TextField
                multiline
                //   rows={4}
                id='description'
                size='small'
                placeholder='Description'
                type='text'
              />
            </FormControl>
            {/* school logo */}
            <div className='tw-flex tw-items-center tw-space-x-2'>
              <IconButton
                // color='primary'
                aria-label='upload picture'
                component='label'
              >
                <input hidden accept='image/*' type='file' />
                <AddCircleIcon className='tw-text-2xl tw-text-gray-300 md:tw-text-3xl' />
              </IconButton>
              <span className='tw-text-sm tw-font-semibold'>
                Upload School Logo<span className='tw-text-red-600'>*</span>
              </span>
            </div>
            {/* program advert */}
            <div className='tw-flex tw-items-center tw-space-x-2'>
              <IconButton
                // color='primary'
                aria-label='upload picture'
                component='label'
              >
                <input hidden accept='image/*' type='file' />
                <AddCircleIcon className='tw-text-2xl tw-text-gray-300 md:tw-text-3xl' />
              </IconButton>
              <span className='tw-text-sm tw-font-semibold'>
                Upload Program Advert<span className='tw-text-red-600'>*</span>
              </span>
            </div>
            {/* paid | free */}
            <div className='tw-flex tw-justify-center'>
              <StyledToggleButtonGroup
                value={paidValue}
                exclusive
                onChange={handleAccess}
                aria-label='choose access'
                className='tw-w-1/2 '
                size='small'
              >
                {access.map((item) => (
                  <StyledAccessToggleButton
                    key={item.value}
                    value={item.value}
                    color='success'
                    className={`tw-w-full tw-bg-white tw-text-lg tw-font-semibold tw-capitalize tw-text-emerald-600`}
                  >
                    {item.name}
                  </StyledAccessToggleButton>
                ))}
              </StyledToggleButtonGroup>
            </div>

            <div className='tw-pt-5'>
              {paidValue == 'Free' ? (
                <Button
                  onClick={() => handleSubmit()}
                  className='tw-w-full tw-rounded-full tw-bg-emerald-600 tw-text-center tw-text-lg tw-font-semibold tw-capitalize tw-text-white tw-transition-all tw-duration-300 tw-ease-in hover:tw-bg-emerald-500'
                >
                  Continue
                </Button>
              ) : (
                <Button
                  onClick={() => handlePage()}
                  className='tw-w-full tw-rounded-full tw-bg-emerald-600 tw-text-center tw-text-lg tw-font-semibold tw-capitalize tw-text-white tw-transition-all tw-duration-300 tw-ease-in hover:tw-bg-emerald-500'
                >
                  Next
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* payment page */}
      {paidPage && (
        <div className='tw-mx-auto tw-flex tw-max-w-lg  tw-flex-col tw-rounded-lg tw-border-x-0 tw-border-b-0 tw-border-t-[12px] tw-border-solid tw-border-emerald-500 tw-bg-white tw-py-4 tw-px-4 tw-shadow-lg'>
          <div className='tw-mt-5 '>
            <span className='tw-text-2xl tw-font-bold'>School Fee</span>
            <div className='tw-mt-5 tw-flex tw-flex-col tw-space-y-4 '>
              {/* naira | dollar */}
              <div className='tw-flex tw-flex-col tw-justify-start tw-space-y-2'>
                <label htmlFor='selectCurrency' className='tw-font-semibold'>
                  Select Currency<span className='tw-text-red-600'>*</span>
                </label>

                <div className='tw-flex tw-items-center tw-space-x-1'>
                  <Button
                    // variant={currencyValue === 'Naira' ? 'outlined' : ''}
                    size='small'
                    onClick={() => handleCurrencyBtn('Naira')}
                    className={` tw-px-8 tw-capitalize  ${
                      currencyValue === 'Naira'
                        ? 'tw-border tw-border-solid tw-border-green-700 tw-bg-white tw-text-emerald-700'
                        : 'tw-bg-gray-100 tw-text-gray-500'
                    }`}
                  >
                    Naira
                  </Button>
                  <Button
                    // variant={currencyValue === 'Dollar' ? 'outlined' : ''}
                    onClick={() => handleCurrencyBtn('Dollar')}
                    size='small'
                    className={` tw-px-8 tw-capitalize  ${
                      currencyValue === 'Dollar'
                        ? 'tw-border tw-border-solid tw-border-green-700 tw-bg-white tw-text-emerald-700'
                        : 'tw-bg-gray-100 tw-text-gray-500'
                    }`}
                  >
                    Dollar
                  </Button>
                </div>
              </div>
              {/* amount */}
              <FormControl className='tw-space-y-2' size='small'>
                <label htmlFor='amount' className='tw-font-semibold'>
                  Amount<span className='tw-text-red-600'>*</span>
                </label>
                <OutlinedInput
                  id='amount'
                  placeholder='0.00'
                  // value={values.amount}
                  // onChange={handleChange('amount')}
                  startAdornment={
                    <InputAdornment position='start'>
                      {currencyValue == 'Naira' ? (
                        <span>&#8358;</span>
                      ) : (
                        <span>&#36;</span>
                      )}
                    </InputAdornment>
                  }
                />
              </FormControl>
              {/* paystack */}
              <FormControl className='tw-space-y-2'>
                <label htmlFor='paystackLink' className='tw-font-semibold'>
                  Paystack Link (optional)
                </label>
                <OutlinedInput
                  id='paystackLink'
                  size='small'
                  placeholder='Paystack Link (Optional)'
                  type='text'
                />
              </FormControl>
              {/* installmental payment */}
              <FormControl className='tw-space-y-2'>
                <label htmlFor='paystackLink' className=' tw-flex'>
                  <span className='tw-flex-grow tw-font-semibold'>
                    Installation Payment (optional)
                  </span>
                  <IconButton
                    aria-label='add input'
                    size='small'
                    onClick={() => handleLessInput()}
                    disabled={inputSize.length === 2}
                  >
                    <RemoveIcon fontSize='inherit' />
                  </IconButton>
                  <IconButton
                    aria-label='add input'
                    size='small'
                    onClick={() => handleMoreInput()}
                    disabled={inputSize.length === 10}
                  >
                    <AddIcon fontSize='inherit' />
                  </IconButton>
                </label>
              </FormControl>
              <div className='tw-grid tw-w-fit tw-grid-cols-2 tw-gap-2 sm:tw-grid-cols-3'>
                {inputSize.map((oneInput, index) => (
                  <OutlinedInput
                    key={index}
                    id='amount'
                    placeholder='0.00'
                    size='small'
                    // value={values.amount}
                    // onChange={handleChange('amount')}
                    startAdornment={
                      <InputAdornment position='start'>
                        {currencyValue == 'Naira' ? (
                          <span>&#8358;</span>
                        ) : (
                          <span>&#36;</span>
                        )}
                      </InputAdornment>
                    }
                  />
                ))}
              </div>
              <Button
                onClick={() => handleSubmit()}
                className='tw-w-full tw-rounded-full tw-bg-emerald-600 tw-text-center tw-text-lg tw-font-semibold tw-capitalize tw-text-white tw-transition-all tw-duration-300 tw-ease-in hover:tw-bg-emerald-500'
              >
                Continue
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateNewSchool;
