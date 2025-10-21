import { MdOutlineDoubleArrow } from 'react-icons/md';
import { useState } from 'react';
import NavContentComp from './NavContent';
import { Drawer } from '@mui/material';
import MobileNavContent from './MobileNavContent';
import { useContextData } from '../../../lib/GlobalContext';
import NavPrincipalContentComp from './NavPrincipalContent';
import MobilePrincipalNavContent from './MobilePrincipalNavContent';

const NewNavigation = () => {
  const [show, setShow] = useState(false);
  const { userType } = useContextData();
  const [registerLink, setRegisterLink] = useState(false);
  const [studentsLink, setStudentsLink] = useState(false);
  const [eventsLink, setEventsLink] = useState(false);

  const handleLink = (value) => {
    switch (value) {
      case 'register':
        setRegisterLink(!registerLink);
        setStudentsLink(false);
        setEventsLink(false);
        break;
      case 'students':
        setStudentsLink(!studentsLink);
        setRegisterLink(false);
        setEventsLink(false);
        break;
      case 'events':
        setEventsLink(!eventsLink);
        setRegisterLink(false);
        setStudentsLink(false);
        break;
      default:
        break;
    }
  };

  const handleClose = (event) => {
    if (
      event &&
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setShow(false);
  };

  const handleShow = (event) => {
    if (
      event &&
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setShow(true);
  };

  return (
    <div className='tw-relative'>
      {/* large screens only */}
      <div className='tw-relative -tw-mt-[4.9rem] tw-mb-5 tw-hidden tw-min-h-[85vh] tw-w-[14rem] tw-flex-col tw-rounded-lg tw-bg-white tw-px-0 tw-py-4 tw-shadow-lg lg:tw-flex'>
        {userType === 'Admin' ? (
          <NavContentComp />
        ) : (
          <NavPrincipalContentComp
            handleLink={handleLink}
            registerLink={registerLink}
            studentsLink={studentsLink}
            eventsLink={eventsLink}
          />
        )}
        {/* <NavContentComp /> */}
      </div>
      {/* small screens only */}
      <div
        onClick={handleShow}
        className='tw-absolute tw-z-50 -tw-mt-5 tw-flex tw-cursor-pointer tw-rounded-full tw-border-2 tw-border-dashed tw-border-green-600 tw-bg-white tw-p-3 lg:tw-hidden'
      >
        <MdOutlineDoubleArrow className='tw-text-2xl tw-text-green-500' />
      </div>
      <Drawer
        anchor='left'
        open={show}
        onClose={handleClose}
        // onOpen={handleShow}
      >
        {userType === 'Admin' ? (
          <MobileNavContent />
        ) : (
          <MobilePrincipalNavContent
            handleLink={handleLink}
            registerLink={registerLink}
            studentsLink={studentsLink}
            eventsLink={eventsLink}
          />
        )}
      </Drawer>
    </div>
  );
};

export default NewNavigation;
