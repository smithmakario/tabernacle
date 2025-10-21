import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
// import { nanoid } from 'nanoid';
import Image from 'next/image';
import React, { useState } from 'react';
import DashboardLayout from '../../../../components/layouts/dashboard';
import { useContextData } from '../../../../lib/GlobalContext';
import VisibilityIcon from '@mui/icons-material/Visibility';
// import { FiEdit } from 'react-icons/fi';
import EditIcon from '@mui/icons-material/Edit';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import emptyReg2 from '../../../../public/createForm/emptyReg2.png';
import { useRouter } from 'next/router';
const RegistrationListPage = () => {
  const { registerForm, setRegisterForm } = useContextData();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const handleOpenDelete = () => {
    setConfirmDelete(true);
  };

  const handleSetDelete = (id) => {
    setConfirmDelete(true);
    setDeleteId(id);
  };

  const handleCloseDelete = () => {
    setConfirmDelete(false);
  };

  const router = useRouter();
  const handleEdit = (id) => {
    router.push(`/admin/registration/edit/${id}`);
  };
  const handleView = (id) => {
    router.push(`/admin/registration/view/${id}`);
  };
  const handleDeleteForm = () => {
    try {
      const formIndex = registerForm.findIndex(
        (oneForm) => oneForm.id === deleteId
      );
      registerForm.splice(formIndex, 1);
      setRegisterForm(registerForm);
      setConfirmDelete(false);
    } catch (error) {
      console.error(error);
    }
  };

  // const dummyData = [
  //   {
  //     id: nanoid(),
  //     title: 'Refined Women',
  //     description:
  //       'Book a seat now in the upcoming bootcamp as seat is selling fast',
  //     imageUrl:
  //       'https://res.cloudinary.com/luvely/image/upload/v1661780483/church_unboxed/program1_vgiwd1.png',
  //     form: [
  //       {
  //         id: nanoid(),
  //         inputName: 'firstName',
  //         labelName: 'First Name',
  //         type: 'text',
  //       },
  //       {
  //         id: nanoid(),
  //         inputName: 'lastName',
  //         labelName: 'Last Name',
  //         type: 'text',
  //       },
  //       { id: nanoid(), inputName: 'email', labelName: 'Email', type: 'email' },
  //       {
  //         id: nanoid(),
  //         inputName: 'phoneNumber',
  //         labelName: 'Phone Number',
  //         type: 'tel',
  //       },
  //     ],
  //   },
  //   {
  //     id: nanoid(),
  //     title: 'Expansion Men',
  //     description:
  //       'Book a seat now in the upcoming bootcamp as seat is selling fast',
  //     imageUrl:
  //       'https://res.cloudinary.com/luvely/image/upload/v1661780483/church_unboxed/program2_j8eefw.png',
  //     form: [
  //       {
  //         id: nanoid(),
  //         inputName: 'fullName',
  //         labelName: 'Full Name',
  //         type: 'text',
  //       },
  //       { id: nanoid(), inputName: 'email', labelName: 'Email', type: 'email' },
  //       {
  //         id: nanoid(),
  //         inputName: 'accountNumber',
  //         labelName: 'Account Number',
  //         type: 'number',
  //       },
  //       {
  //         id: nanoid(),
  //         inputName: 'dateOfBirth',
  //         labelName: 'Date of Birth',
  //         type: 'date',
  //       },
  //     ],
  //   },
  // ];
  return (
    <div>
      <DashboardLayout>
        {/* page title */}
        <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
          <span className=' tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
            Registration list
          </span>
        </div>
        {/* page content */}
        <div className='dashboardInfo tw-pt-5 tw-pb-4 lg:tw-pt-0'>
          {registerForm.length === 0 ? (
            <div className='tw-flex tw-flex-col tw-items-center tw-justify-center tw-space-y-6 tw-pt-14'>
              <div className='tw-relative tw-h-[15rem] tw-w-[20rem] md:tw-h-[20rem] md:tw-w-[25rem]'>
                <Image
                  src={emptyReg2}
                  layout='fill'
                  objectFit='cover'
                  alt='Empty Registration Forms'
                  placeholder='blur'
                  priority={true}
                />
              </div>
              <p className='tw-text-2xl tw-font-bold tw-tracking-wider tw-text-emerald-500 md:tw-text-2xl'>
                No Form is Available
              </p>
            </div>
          ) : (
            <div className='tw-space-y-4'>
              {registerForm.map((oneForm, index) => (
                <div
                  key={index}
                  className='tw-flex tw-flex-col tw-justify-between tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-lg md:tw-flex-row md:tw-space-y-0'
                >
                  {/* image | title */}
                  <div className='tw-flex tw-items-center tw-space-x-2'>
                    <div className='tw-relative tw-h-[6rem] tw-w-[6rem]'>
                      <Image
                        layout='fill'
                        objectFit='contain'
                        src={oneForm?.imageUrl}
                        alt={oneForm?.title}
                      />
                    </div>
                    <Typography className=' tw-font-bold'>
                      {oneForm?.title}
                    </Typography>
                  </div>

                  {/* buttons */}
                  <div className='tw-flex tw-items-center tw-space-x-4'>
                    {/* view */}
                    <div className='tw-flex tw-flex-col'>
                      <Button
                        variant='outlined'
                        color='success'
                        size='small'
                        className='tw-hidden tw-rounded-full tw-capitalize md:tw-flex'
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleView(oneForm?.id)}
                      >
                        View
                      </Button>
                      <IconButton
                        aria-label='view'
                        size='small'
                        className='tw-flex tw-rounded-full tw-border tw-border-solid tw-p-1 tw-text-emerald-500 hover:tw-text-emerald-600 active:tw-text-emerald-600 md:tw-hidden'
                        onClick={() => handleView(oneForm?.id)}
                      >
                        <VisibilityIcon fontSize='inherit' />
                      </IconButton>
                    </div>
                    {/* edit */}
                    <div className='tw-flex tw-flex-col'>
                      <Button
                        variant='outlined'
                        className='tw-hidden tw-rounded-full tw-capitalize md:tw-flex'
                        color='info'
                        size='small'
                        startIcon={<EditIcon />}
                        onClick={() => handleEdit(oneForm?.id)}
                      >
                        Edit
                      </Button>
                      <IconButton
                        aria-label='edit'
                        size='small'
                        className='tw-flex tw-rounded-full tw-border tw-border-solid tw-p-1 tw-text-blue-500 hover:tw-text-blue-600 active:tw-text-blue-600 md:tw-hidden'
                        onClick={() => handleEdit(oneForm?.id)}
                      >
                        <EditIcon fontSize='inherit' />
                      </IconButton>
                    </div>
                    {/* delete */}
                    <div className='tw-flex tw-flex-col'>
                      <Button
                        className='tw-hidden tw-rounded-full tw-capitalize md:tw-flex'
                        color='error'
                        size='small'
                        variant='outlined'
                        startIcon={<DeleteForeverIcon />}
                        onClick={() => handleSetDelete(oneForm?.id)}
                      >
                        Delete
                      </Button>
                      <IconButton
                        aria-label='edit'
                        size='small'
                        className='tw-flex tw-rounded-full tw-border tw-border-solid tw-p-1 tw-text-red-500 hover:tw-text-red-600 active:tw-text-red-600 md:tw-hidden'
                        onClick={() => handleOpenDelete()}
                      >
                        <DeleteForeverIcon fontSize='inherit' />
                      </IconButton>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <Dialog
            open={confirmDelete}
            onClose={handleCloseDelete}
            aria-labelledby='confirm-delete-form'
            aria-describedby='do-you-want-to-delete'
          >
            <DialogTitle id='confirm-delete-form'>Delete Form</DialogTitle>
            <DialogContent>
              <DialogContentText id='do-you-want-to-delete'>
                Are you sure you want to delete this form?
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button
                onClick={handleCloseDelete}
                className='tw-capitalize tw-text-red-500'
              >
                Cancel
              </Button>
              <Button
                className='tw-capitalize tw-text-emerald-500'
                onClick={() => handleDeleteForm()}
                autoFocus
              >
                confirm
              </Button>
            </DialogActions>
          </Dialog>
        </div>
      </DashboardLayout>
    </div>
  );
};

export default RegistrationListPage;
