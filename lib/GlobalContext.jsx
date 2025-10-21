import { nanoid } from 'nanoid';
import { createContext, useContext, useState } from 'react';

export const GlobalContextData = createContext();

export default function GlobalContext({ children }) {
  const noSchools = [];
  const [dummyData, setDummyData] = useState(noSchools);
  const [userType, setUserType] = useState('Admin');
  // const [registerForm, setRegisterForm] = useState([]);
  const [registerForm, setRegisterForm] = useState([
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
  ]);

  console.log('registerForm', registerForm);
  return (
    <GlobalContextData.Provider
      value={{
        dummyData,
        setDummyData,
        userType,
        setUserType,
        registerForm,
        setRegisterForm,
      }}
    >
      {children}
    </GlobalContextData.Provider>
  );
}

export const useContextData = () => useContext(GlobalContextData);

// export default GlobalContext;
