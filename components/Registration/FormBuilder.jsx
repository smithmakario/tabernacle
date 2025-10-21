import {
  Button,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  // TextField,
  Typography,
} from '@mui/material';
import React from 'react';
import DateInputComp from './Inputs/DateInput';
import DateTimeLocalInputComp from './Inputs/DateTimeLocalInput';
import EmailInputComp from './Inputs/EmailInput';
import FileInputComp from './Inputs/FileInput';
import NumberInputComp from './Inputs/NumberInput';
import PasswordInputComp from './Inputs/PasswordInput';
import TelephoneInputComp from './Inputs/TelephoneInput';
import TextInput from './Inputs/TextInput';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import AddCircleIcon from '@mui/icons-material/AddCircle';

import SelectInputComp from './Inputs/SelectInput';
import { nanoid } from 'nanoid';
import axios from 'axios';

const FormBuilderComp = ({
  activePage,
  setActivePage,
  inputSize,
  setInputSize,
  handleForm,
  formValue,
  setFormValue,
}) => {
  // const [formValue, setFormValue] = useState({})
  const handleAddInput = (index) => {
    // get the index in the array then slice the array by that index and add new value in the new index
    const newInputSize = [...inputSize];
    const newObject = {
      id: nanoid(),
      type: '',
      labelName: '',
      inputName: '',
      inputValue: '',
      // selectList: [
      //   {
      //     id: nanoid(),
      //     selectValue: 'default Value',
      //     selectName: 'Choose a value',
      //   },
      //   { id: nanoid(), selectValue: '', selectName: '' },
      // ],
    };

    const newIndex = index + 1;
    newInputSize.splice(newIndex, 0, newObject);
    setInputSize(newInputSize);
  };
  const handleRemoveInput = (index) => {
    //get the index of the object in the array the remove the object from the array
    const newInputSize = [...inputSize];
    newInputSize.splice(index, 1);
    setInputSize(newInputSize);
  };

  const handleChange = (event, index) => {
    const newInputSize = [...inputSize];
    const selectedObject = inputSize[index];
    // console.log('selectedObject :>> ', selectedObject);
    selectedObject.type = event.target.value;
    if (event.target.value === 'select') {
      selectedObject.selectList = [
        {
          id: nanoid(),
          selectName: 'Choose a value',
          selectValue: 'default Value',
        },
        { id: nanoid(), selectName: '', selectValue: '' },
      ];
    } else if (event.target.value !== 'select' && selectedObject.selectList) {
      delete selectedObject.selectList;
    }
    newInputSize.splice(index, 1, selectedObject);
    setInputSize(newInputSize);
  };

  const handleNextPage = () => {
    setActivePage(activePage + 1);
  };

  const handleImageForm = async (e) => {
    const name = e.target.name;
    const value = e.target.files[0];
    // console.log('value', value);
    let formData = new FormData();
    formData.append('file', value);
    formData.append('upload_preset', 'luvely-preset');
    let response = await axios.post(
      'https://api.cloudinary.com/v1_1/luvely/image/upload',
      formData
    );
    const imageUrl = response?.data?.secure_url;
    setFormValue({ ...formValue, [name]: imageUrl });
    // setImageName({ ...imageName, [name]: value.name });
  };

  return (
    <div>
      {/* title | preview button */}
      <div className='tw-flex tw-justify-between'>
        <Typography className='tw-text-2xl tw-font-bold'>
          Form Builder
        </Typography>
        <Button
          onClick={handleNextPage}
          variant='outlined'
          color='success'
          className='tw-capitalize tw-text-emerald-600'
          disabled={
            (inputSize.length === 1 && inputSize[0].type === '') ||
            formValue?.title === '' ||
            formValue?.description === '' ||
            formValue?.imageUrl === ''
          }
        >
          Preview
        </Button>
      </div>
      {/* title | description */}
      <div className='tw-flex tw-flex-col  tw-space-y-3 tw-pt-2 '>
        <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
          <label htmlFor='title' className='tw-font-fam1 tw-font-semibold'>
            Title
          </label>
          <OutlinedInput
            id='title'
            name='title'
            size='small'
            type='text'
            value={formValue?.title}
            onChange={handleForm}
          />
        </div>
        <div className='tw-flex tw-w-full tw-flex-col tw-space-y-1 md:tw-w-[100%]'>
          <label
            htmlFor='description'
            className='tw-font-fam1 tw-font-semibold'
          >
            Description
          </label>
          <OutlinedInput
            id='description'
            multiline
            name='description'
            size='small'
            type='text'
            value={formValue?.description}
            onChange={handleForm}
          />
        </div>
        <div className='tw-flex tw-items-center tw-space-x-2'>
          <IconButton
            // color='primary'
            aria-label='upload picture'
            component='label'
          >
            <input
              hidden
              accept='image/*'
              type='file'
              name='imageUrl'
              onChange={(e) => handleImageForm(e)}
            />
            <AddCircleIcon className='tw-text-3xl tw-text-gray-300 md:tw-text-5xl' />
          </IconButton>
          <span className='tw-font-semibold'>Upload Image</span>
          {formValue?.imageUrl && (
            // <Button onClick={formValue?.imageUrl} className='tw-capitalize'>
            //   View
            // </Button>
            <a
              href={formValue.imageUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='tw-rounded-md tw-border tw-border-solid tw-border-emerald-500 tw-py-1 tw-px-4 tw-text-sm'
            >
              View
            </a>
          )}
        </div>
      </div>
      {/* form inputs */}
      {inputSize.map((input, index) => (
        <div
          key={index}
          className='tw-flex tw-flex-col tw-space-y-2 md:tw-flex-row md:tw-space-y-0 md:tw-space-x-3'
        >
          <div className='tw-mt-3 tw-flex tw-w-fit tw-flex-col tw-space-y-2 tw-rounded-lg tw-border  tw-border-solid tw-border-gray-200 tw-p-3'>
            <div className='tw-flex tw-items-center tw-justify-between'>
              <FormControl
                variant='standard'
                sx={{ minWidth: 200 }}
                className='tw-w-fit'
                size='small'
              >
                <InputLabel id='select-label'>Select Input Type</InputLabel>
                <Select
                  labelId='select-label'
                  id='input-select'
                  name='inputType'
                  value={inputSize[index].type}
                  onChange={(e) => handleChange(e, index)}
                  label='Input Type'
                >
                  <MenuItem value=''>
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value={'text'}>Text</MenuItem>
                  <MenuItem value={'number'}>Number</MenuItem>
                  <MenuItem value={'tel'}>Telephone</MenuItem>
                  <MenuItem value={'date'}>Date</MenuItem>
                  <MenuItem value={'datetime-local'}>Date/Time</MenuItem>
                  <MenuItem value={'email'}>Email</MenuItem>
                  <MenuItem value={'file'}>File</MenuItem>
                  <MenuItem value={'password'}>Password</MenuItem>
                  <MenuItem value={'select'}>Select</MenuItem>
                </Select>
              </FormControl>
              <div className=' tw-flex tw-space-x-2'>
                <IconButton
                  onClick={() => handleAddInput(index)}
                  aria-label='add'
                  size='small'
                >
                  <AddIcon fontSize='inherit' />
                </IconButton>
                <IconButton
                  onClick={() => handleRemoveInput(index)}
                  aria-label='remove'
                  size='small'
                  disabled={inputSize.length === 1}
                >
                  <RemoveIcon fontSize='inherit' />
                </IconButton>
              </div>
            </div>
            {inputSize[index].type === 'text' && (
              <TextInput
                inputSize={inputSize}
                setInputSize={setInputSize}
                input={input}
              />
            )}
            {inputSize[index].type === 'date' && (
              <DateInputComp
                inputSize={inputSize}
                setInputSize={setInputSize}
                input={input}
              />
            )}
            {inputSize[index].type === 'datetime-local' && (
              <DateTimeLocalInputComp
                inputSize={inputSize}
                setInputSize={setInputSize}
                input={input}
              />
            )}
            {inputSize[index].type === 'email' && (
              <EmailInputComp
                inputSize={inputSize}
                setInputSize={setInputSize}
                input={input}
              />
            )}
            {inputSize[index].type === 'tel' && (
              <TelephoneInputComp
                inputSize={inputSize}
                setInputSize={setInputSize}
                input={input}
              />
            )}
            {inputSize[index].type === 'number' && (
              <NumberInputComp
                inputSize={inputSize}
                setInputSize={setInputSize}
                input={input}
              />
            )}
            {inputSize[index].type === 'file' && (
              <FileInputComp
                inputSize={inputSize}
                setInputSize={setInputSize}
                input={input}
              />
            )}
            {inputSize[index].type === 'password' && (
              <PasswordInputComp
                inputSize={inputSize}
                setInputSize={setInputSize}
                input={input}
              />
            )}
            {inputSize[index].type === 'select' && (
              <SelectInputComp
                inputSize={inputSize}
                setInputSize={setInputSize}
                input={input}
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FormBuilderComp;
