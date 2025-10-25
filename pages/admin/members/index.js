import React, { useState, useEffect } from 'react';
import {
  Step,
  StepLabel,
  Stepper,
  Typography,
  Box,
  Button,
} from '@mui/material';
import { useRouter } from 'next/router';
import DashboardLayout from '../../../components/layouts/dashboard';
import { BiUser } from 'react-icons/bi';
import { styled } from '@mui/material/styles';
import StepConnector, {
  stepConnectorClasses,
} from '@mui/material/StepConnector';
import Check from '@mui/icons-material/Check';
import Personal from '../../../components/members/update/Personal';
import MemberComplete from '../../../components/members/update/MemberComplete';
import { useMembers } from '../../../shared/domain/application/members';
import toast from 'react-hot-toast';

const QontoConnector = styled(StepConnector)(() => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: 'calc(-50% + 25px)',
    right: 'calc(50% + 25px)',
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: 'transparent',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: 'transparent',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: 'transparent',
    borderTopWidth: 3,
    borderRadius: 1,
  },
}));

const QontoStepIconRoot = styled('div')(({ theme, ownerState }) => ({
  color: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#eaeaf0',
  display: 'flex',
  height: 22,
  alignItems: 'center',
  // color: 'white',
  ...(ownerState.active && {
    color: 'white',
  }),
  '& .QontoStepIcon-completedIcon': {
    color: 'white',
    zIndex: 1,
    fontSize: 25,
    backgroundColor: '#16a34a',
    borderRadius: '50%',
    padding: 4,
  },
  '& .QontoStepIcon-circle': {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: 'currentColor',
  },
}));

const icons = {
  1: '1',
  2: '2',
  3: '3',
  4: '4',
};

function QontoStepIcon(props) {
  const { active, completed, className } = props;
  return (
    <QontoStepIconRoot ownerState={{ active }} className={className}>
      {completed ? (
        <Check className='tw-h-[1.5] tw-w-[1.5] tw-rounded-full tw-bg-green-600 tw-p-0.5 tw-text-xl tw-text-white tw-outline tw-outline-2 tw-outline-offset-2 tw-outline-green-600 tw-ring-1 ' />
      ) : active ? (
        <div className='tw-rounded-full tw-bg-green-600 tw-px-2 tw-py-0.5 tw-outline tw-outline-2 tw-outline-offset-2 tw-outline-green-600'>
          {icons[String(props.icon)]}
        </div>
      ) : (
        <div className='tw-rounded-full tw-bg-gray-300 tw-px-2 tw-py-0.5 tw-outline tw-outline-2 tw-outline-offset-2 tw-outline-gray-300'>
          {icons[String(props.icon)]}
        </div>
      )}
    </QontoStepIconRoot>
  );
}

const steps = [0];
const pageTitle = [
  'Personal Information',
  'Complete',
];

const Members = () => {
  const router = useRouter();
  const { id } = router.query;
  const { addMember, editMember, loading } = useMembers();
  const [activeStep, setActiveStep] = useState(0);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    if (id) {
      setIsEditMode(true);
    }
  }, [id]);

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleMemberSuccess = () => {
    toast.success(isEditMode ? 'Member updated successfully!' : 'Member created successfully!');
    router.push('/admin/membersList');
  };

  const handleMemberCancel = () => {
    router.push('/admin/membersList');
  };

  return (
    <DashboardLayout>
      {/* page title */}
      <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
        <span className=' tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
          {isEditMode ? 'Edit Member' : 'Add Member'}
        </span>
      </div>

      {/* page content */}
      <div className='dashboardInfo tw-pt-5 tw-pb-2 lg:tw-pt-0'>
        {/* section title | stepper */}
        <div className='tw-py-3'>
          <div className='tw-flex tw-justify-between'>
            <div className='tw-flex tw-flex-grow tw-space-x-2'>
              <BiUser />
              <Typography variant='body2' className='tw-text-xs tw-font-normal'>
                {activeStep === steps.length
                  ? 'Complete'
                  : pageTitle[activeStep]}
              </Typography>
            </div>
            <div className=''>
              <Stepper
                alternativeLabel
                activeStep={activeStep}
                connector={<QontoConnector />}
              >
                {[1, 2, 3, 4].map((label) => (
                  <Step key={label}>
                    <StepLabel StepIconComponent={QontoStepIcon}></StepLabel>
                  </Step>
                ))}
              </Stepper>
            </div>
          </div>
        </div>
        {activeStep === steps.length ? (
          <div>
            <MemberComplete />
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                pt: 2,
                justifyContent: 'center',
              }}
            >
              <Box />
              <Button
                variant='contained'
                className='tw-mx-3 tw-rounded-full tw-bg-green-600 tw-px-4 tw-capitalize hover:tw-bg-green-700'
                onClick={() => router.push('/admin/membersList')}
              >
                Go To Members List
              </Button>
            </Box>
          </div>
        ) : (
          <div className=''>
            {activeStep === 0 && (
              <Personal 
                memberId={id}
                onSuccess={handleMemberSuccess}
                onCancel={handleMemberCancel}
              />
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Members;
