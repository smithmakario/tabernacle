import React, { useState } from 'react';
// import { nanoid } from 'nanoid';
import PreviewFormComp from './PreviewForm';
import FormCompletedComp from './FormCompleted';
import EditBuilderComp from './EditBuilder';

const EditComp = ({ editForm }) => {
  const [activePage, setActivePage] = useState(1);
  // const id = nanoid();
  const [inputSize, setInputSize] = useState(editForm?.form);

  const [formValue, setFormValue] = useState({
    title: editForm?.title,
    description: editForm?.description,
    imageUrl: editForm?.imageUrl,
  });

  const handleForm = (e) => {
    const { name, value } = e.target;
    setFormValue({ ...formValue, [name]: value });
  };

  console.log('inputSize', inputSize);

  return (
    <div className='tw-p-2'>
      <div className='tw-mx-auto tw-flex tw-max-w-6xl  tw-flex-col tw-rounded-lg tw-border-x-0 tw-border-t-[12px] tw-border-b-0 tw-border-solid  tw-border-emerald-500 tw-bg-white tw-py-4 tw-px-4 tw-shadow-lg '>
        {activePage === 1 && (
          <div>
            <EditBuilderComp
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

export default EditComp;
