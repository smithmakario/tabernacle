import { OutlinedInput, TextField } from '@mui/material';
import React, { useState } from 'react';
// import slugify from 'react-slugify';
import camelCase from 'camelcase';

const DateTimeLocalInputComp = ({ inputSize, setInputSize, input }) => {
  const [inputName, setInputName] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newInputSize = [...inputSize];
    const selectedObject = newInputSize.find((obj) => obj.id === input.id);
    selectedObject[name] = value;
    // const newInputName = slugify(value, { delimiter: '_' });
    const newInputName = camelCase(value, { delimiter: '_' });
    selectedObject.inputName = newInputName;
    console.log('selectedObject :>> ', selectedObject);
    const newIndex1 = newInputSize.findIndex((obj) => obj.id === input.id);
    newInputSize.splice(newIndex1, 1, selectedObject);
    setInputName(newInputName);
    setInputSize(newInputSize);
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
        // disabled
        size='small'
        type='datetime-local'
      />
    </div>
  );
};

export default DateTimeLocalInputComp;
