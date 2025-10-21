import React, { useState } from 'react';

import { nanoid } from 'nanoid';
import FormBuilderComp from './FormBuilder';
import PreviewFormComp from './PreviewForm';
import FormCompletedComp from './FormCompleted';

const CreateComp = () => {
  const [activePage, setActivePage] = useState(1);
  const id = nanoid();
  // const select1 = nanoid();
  // const select2 = nanoid();
  const [inputSize, setInputSize] = useState([
    {
      id: id,
      type: '',
      labelName: '',
      inputName: '',
      inputValue: '',
      // selectList: [
      //   {
      //     id: select1,
      //     selectValue: 'default Value',
      //     selectName: 'Choose a value',
      //   },
      //   { id: select2, selectValue: '', selectName: '' },
      // ],
    },
  ]);

  const [formValue, setFormValue] = useState({
    title: '',
    description: '',
    // imageUrl:
    //   'https://res.cloudinary.com/luvely/image/upload/v1661786610/luvely/pcg7yn1jcrqn0mo1dnt3.jpg',
    imageUrl: '',
  });
  // console.log('formValue :>> ', formValue);

  const handleForm = (e) => {
    const { name, value } = e.target;
    setFormValue({ ...formValue, [name]: value });
  };

  console.log('inputSize', inputSize);

  // const handleAddInput = (index) => {
  //   // get the index in the array then slice the array by that index and add new value in the new index
  //   const newInputSize = [...inputSize];
  //   const newObject = {
  //     id: nanoid(),
  //     type: '',
  //     labelName: '',
  //     inputName: '',
  //     inputValue: '',
  //     selectList: [
  //       { id: nanoid(), selectValue: 'default Value', selectName: '' },
  //       { id: nanoid(), selectValue: '', selectName: '' },
  //     ],
  //   };

  //   const newIndex = index + 1;
  //   newInputSize.splice(newIndex, 0, newObject);
  //   setInputSize(newInputSize);
  // };
  // const handleRemoveInput = (index) => {
  //   //get the index of the object in the array the remove the object from the array
  //   const newInputSize = [...inputSize];
  //   newInputSize.splice(index, 1);
  //   setInputSize(newInputSize);
  // };

  // const handleChange = (event, index) => {
  //   const newInputSize = [...inputSize];
  //   const selectedObject = inputSize[index];
  //   // console.log('selectedObject :>> ', selectedObject);
  //   selectedObject.type = event.target.value;
  //   newInputSize.splice(index, 1, selectedObject);
  //   setInputSize(newInputSize);
  // };

  return (
    <div className='tw-p-2'>
      <div className='tw-mx-auto tw-flex tw-max-w-6xl  tw-flex-col tw-rounded-lg tw-border-x-0 tw-border-t-[12px] tw-border-b-0 tw-border-solid  tw-border-emerald-500 tw-bg-white tw-py-4 tw-px-4 tw-shadow-lg '>
        {activePage === 1 && (
          <div>
            <FormBuilderComp
              activePage={activePage}
              setActivePage={setActivePage}
              inputSize={inputSize}
              setInputSize={setInputSize}
              handleForm={handleForm}
              formValue={formValue}
              setFormValue={setFormValue}
            />
          </div>
        )}
        {activePage === 2 && (
          <div>
            <PreviewFormComp
              activePage={activePage}
              setActivePage={setActivePage}
              inputSize={inputSize}
              formValue={formValue}
            />
          </div>
        )}
        {activePage === 3 && (
          <div>
            <FormCompletedComp />
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateComp;
