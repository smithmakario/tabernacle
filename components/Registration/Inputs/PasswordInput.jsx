import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import {
  IconButton,
  InputAdornment,
  OutlinedInput,
  TextField,
} from '@mui/material';
import React, { useState } from 'react';
// import slugify from 'react-slugify';
import camelCase from 'camelcase';

const PasswordInputComp = ({ inputSize, setInputSize, input }) => {
  const [inputName, setInputName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newInputSize = [...inputSize];
    const selectedObject = newInputSize.find((obj) => obj.id === input.id);
    selectedObject[name] = value;
    // const newInputName = slugify(value, { delimiter: '_' });
    const newInputName = camelCase(value);
    selectedObject.inputName = newInputName;
    console.log('selectedObject :>> ', selectedObject);
    const newIndex1 = newInputSize.findIndex((obj) => obj.id === input.id);
    newInputSize.splice(newIndex1, 1, selectedObject);
    setInputName(newInputName);
    setInputSize(newInputSize);
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <div className='tw-flex tw-flex-col tw-space-y-2 md:tw-flex-row md:tw-space-y-0 md:tw-space-x-3'>
      <TextField
        id='labelName'
        label='Name Of Input'
        variant='standard'
        name='labelName'
        size='small'
        className='tw-w-fit'
        onChange={handleChange}
        value={input?.labelName}
      />
      <OutlinedInput
        id={inputName}
        name={inputName}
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
  );
};

export default PasswordInputComp;
