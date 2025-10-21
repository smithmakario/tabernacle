import { IconButton, OutlinedInput, TextField } from '@mui/material';
import { nanoid } from 'nanoid';
import React, { useState } from 'react';
// import slugify from 'react-slugify';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import camelCase from 'camelcase';

const SelectInputComp = ({ inputSize, setInputSize, input }) => {
  // eslint-disable-next-line no-unused-vars
  const [_, setInputName] = useState('');
  // const [selectName1, setSelectName1] = useState('');
  // const [valueName, setValueName] = useState('')
  const [newInput, setNewInput] = useState(input);

  // console.log('newInput', newInput);
  console.log('inputSize :>> ', inputSize);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newInputSize = [...inputSize];
    const selectedObject = inputSize.find((obj) => obj.id === input.id);
    selectedObject[name] = value;
    // const newInputName = slugify(value, { delimiter: '_' });
    const newInputName = camelCase(value);
    selectedObject.inputName = newInputName;
    const newIndex1 = newInputSize.findIndex((obj) => obj.id === input.id);
    newInputSize.splice(newIndex1, 1, selectedObject);
    setInputName(newInputName);
    setInputSize(newInputSize);
    // setInputSize(newInputSize);
  };

  const handleSelectChange = (e, id) => {
    const { name, value } = e.target;
    console.log(id);
    const selectList = newInput?.selectList;
    const newSelectList = [...selectList];

    const selectedObject = newSelectList.find((obj) => obj.id === id);
    // console.log('selectedObject :>> ', selectedObject);
    selectedObject[name] = value;
    // const selectInputValue = slugify(value, { delimiter: '_' });
    const selectInputValue = camelCase(value);
    selectedObject.selectValue = selectInputValue;
    const newIndex1 = newSelectList.findIndex((obj) => obj.id === id);
    newSelectList.splice(newIndex1, 1, selectedObject);
    setNewInput({ ...newInput, selectList: newSelectList });
    const newInputSize = [...inputSize];
    const newIndex2 = newInputSize.findIndex((obj) => obj.id === input.id);
    newInputSize.splice(newIndex2, 1, newInput);
    setInputSize(newInputSize);
  };

  const handleSelectAddInput = (index) => {
    // console.log(index);
    const selectList = newInput?.selectList;
    const newSelectList = [...selectList];
    const newObjectt = { id: nanoid(), selectValue: '' };
    const newIndexx = index + 1;
    console.log('newIndexx', newIndexx);
    newSelectList.splice(newIndexx, 0, newObjectt);
    // console.log('newSelectList', newSelectList);
    setNewInput({ ...newInput, selectList: newSelectList });
    const newInputSize = [...inputSize];
    const newIndex1 = newInputSize.findIndex((obj) => obj.id === input.id);
    console.log('newIndex1', newIndex1);
    newInputSize.splice(newIndex1, 1, newInput);
    setInputSize(newInputSize);
  };

  const handleRemoveSelectInput = (index) => {
    //get the index of the object in the array the remove the object from the array
    const selectList = newInput?.selectList;
    const newSelectList = [...selectList];
    newSelectList.splice(index, 1);
    setNewInput({ ...newInput, selectList: newSelectList });
  };

  return (
    <div className='tw-flex tw-items-center tw-space-x-1'>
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
      <div className='tw-flex tw-flex-col tw-space-y-2'>
        {newInput?.selectList.map((select, index) => (
          <div key={index} className='tw-flex tw-items-center tw-space-x-2'>
            <OutlinedInput
              id='selectName'
              name='selectName'
              defaultValue={index === 0 ? select.selectName : ''}
              // value={select?.selectValue}
              disabled={index === 0}
              onChange={(e) => handleSelectChange(e, select.id)}
              // InputProps={{
              //   readOnly: true,
              // }}
              size='small'
              type='text'
            />
            <div className=' tw-flex tw-space-x-2'>
              <IconButton
                onClick={() => handleSelectAddInput(index)}
                aria-label='add'
                size='small'
              >
                <AddIcon fontSize='inherit' />
              </IconButton>
              <IconButton
                onClick={() => handleRemoveSelectInput(index)}
                aria-label='remove'
                size='small'
                disabled={index === 0}
              >
                <RemoveIcon fontSize='inherit' />
              </IconButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectInputComp;
