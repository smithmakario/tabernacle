import { 
  Button, 
  Typography, 
  TextField, 
  InputAdornment,
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  IconButton,
  Menu,
  MenuItem,
  Avatar
} from '@mui/material';
import { 
  Add, 
  FileUpload, 
  Search, 
  FilterList, 
  MoreVert,
  Visibility,
  Edit,
  Link as LinkIcon
} from '@mui/icons-material';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import DashboardLayout from '../../../components/layouts/dashboard';

const EventsPage = () => {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for events
  const events = [
    {
      id: 1,
      title: 'Dynamics of the Spirit School of Ministry',
      date: 'JULY 21-23, 2022',
      location: 'GLT Auditorium, Opposite Diganga Annex, Ife-Ibadan Expressway, Ile-Ife, Osun State',
      attendance: { current: 450, max: 1000 },
      status: 'ONGOING',
      image: '/images/dodcom-event.jpg',
      description: 'New Creation Realities'
    },
    {
      id: 2,
      title: 'Finest Worship',
      date: 'NOVEMBER 17, 2022',
      location: 'GLT Worship Arena, Opposite Diganga Annex, Ife-Ibadan Expressway, Ile-Ife, Osun State',
      attendance: { current: 450, max: 1000 },
      status: 'UPCOMING',
      image: '/images/finest-worship.jpg',
      description: 'GOD OF ANSWERS'
    },
    {
      id: 3,
      title: 'Ministers Conference for Campus Leaders',
      date: 'MAY 17, 2022',
      location: 'OAU Campus, Ife-Ibadan Expressway, Ile-Ife, Osun State',
      attendance: { current: 450, max: 1000 },
      status: 'ENDED',
      image: '/images/mccl-event.jpg',
      description: 'MINISTERS CONFERENCE FOR CAMPUS LEADERS'
    },
    {
      id: 4,
      title: 'Newly Created Event',
      date: 'MAY 17, 2022',
      location: 'OAU Campus, Ife-Ibadan Expressway, Ile-Ife, Osun State',
      attendance: { current: 450, max: 1000 },
      status: 'UPCOMING',
      image: '/images/new-event.jpg',
      description: 'New Event'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'ONGOING':
        return { color: '#22c55e', bgColor: '#dcfce7' };
      case 'UPCOMING':
        return { color: '#f59e0b', bgColor: '#fef3c7' };
      case 'ENDED':
        return { color: '#ef4444', bgColor: '#fee2e2' };
      default:
        return { color: '#6b7280', bgColor: '#f3f4f6' };
    }
  };

  const handleMenuOpen = (event, eventData) => {
    setAnchorEl(event.currentTarget);
    setSelectedEvent(eventData);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedEvent(null);
  };

  const handleView = () => {
    console.log('View event:', selectedEvent);
    handleMenuClose();
  };

  const handleEdit = () => {
    console.log('Edit event:', selectedEvent);
    handleMenuClose();
  };

  const handleCopyLink = () => {
    console.log('Copy link for event:', selectedEvent);
    handleMenuClose();
  };

  const handleImportExcel = () => {
    console.log('Import Excel file');
  };

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      {/* page title */}
      <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
        <span className=' tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
          Events
        </span>
      </div>

      {/* page content */}
      <div className='dashboardInfo tw-pt-5 tw-pb-2 lg:tw-pt-0'>
        {/* Header Section */}
        <Box className='tw-mb-6'>
          {/* <Typography variant='h4' className='tw-text-2xl tw-font-bold tw-text-gray-800 tw-mb-4'>
            Events
          </Typography> */}
          
          {/* Action Buttons */}
          <Box className='tw-flex tw-flex-wrap tw-gap-3 tw-mb-4'>
            <Button
              variant='contained'
              startIcon={<Add />}
              className='tw-bg-[#4DB985] tw-capitalize hover:tw-bg-green-700'
              onClick={() => router.push('/admin/events/create')}
              sx={{
                backgroundColor: '#4DB985',
                '&:hover': {
                  backgroundColor: '#16a34a',
                },
              }}
            >
              CREATE EVENT
            </Button>
            
            <Button
              variant='outlined'
              startIcon={<FileUpload />}
              className='tw-border-gray-300 tw-text-gray-700 tw-capitalize'
              onClick={handleImportExcel}
            >
              IMPORT EXCEL
            </Button>
          </Box>

          {/* Search and Filter */}
          <Box className='tw-flex tw-flex-wrap tw-gap-3 tw-items-center'>
            <TextField
              placeholder='Search'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <Search className='tw-text-gray-400' />
                  </InputAdornment>
                ),
              }}
              className='tw-flex-1 tw-min-w-64'
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                  backgroundColor: 'white',
                },
              }}
            />
            
            <Button
              variant='contained'
              startIcon={<FilterList />}
              className='tw-bg-[#4DB985] tw-capitalize hover:tw-bg-green-700'
              sx={{
                backgroundColor: '#4DB985',
                '&:hover': {
                  backgroundColor: '#16a34a',
                },
              }}
            >
              FILTER
            </Button>
          </Box>
        </Box>

        {/* Events List Header */}
        <Box className='tw-flex tw-items-center tw-justify-between tw-py-3 tw-border-b tw-border-gray-200'>
          <Typography variant='h6' className='tw-font-semibold tw-text-gray-800'>
            EVENT
          </Typography>
          <Typography variant='h6' className='tw-font-semibold tw-text-gray-800'>
            ATTENDANCE
          </Typography>
          <Typography variant='h6' className='tw-font-semibold tw-text-gray-800'>
            STATUS
          </Typography>
          <Box></Box> {/* Empty box for actions column */}
        </Box>

        {/* Events List */}
        <Box className='tw-space-y-4 tw-mt-4'>
          {filteredEvents.map((event) => {
            const statusColor = getStatusColor(event.status);
            const attendancePercentage = (event.attendance.current / event.attendance.max) * 100;
            
            return (
              <Card key={event.id} className='tw-shadow-sm hover:tw-shadow-md tw-transition-shadow'>
                <CardContent className='tw-py-4'>
                  <Box className='tw-flex tw-items-center tw-justify-between'>
                    {/* Event Details */}
                    <Box className='tw-flex tw-items-center tw-space-x-4 tw-flex-1'>
                      <Avatar
                        variant='rounded'
                        src={event.image}
                        className='tw-w-16 tw-h-16 tw-bg-gray-200'
                        sx={{
                          width: 64,
                          height: 64,
                          backgroundColor: '#f3f4f6',
                        }}
                      >
                        <Typography variant='caption' className='tw-text-xs tw-text-gray-500'>
                          {event.description}
                        </Typography>
                      </Avatar>
                      
                      <Box className='tw-flex-1'>
                        <Typography variant='h6' className='tw-font-bold tw-text-gray-800 tw-mb-1'>
                          {event.title}
                        </Typography>
                        <Typography variant='body2' className='tw-text-gray-600 tw-mb-1'>
                          {event.date}
                        </Typography>
                        <Typography variant='body2' className='tw-text-gray-500 tw-text-sm'>
                          {event.location}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Attendance */}
                    <Box className='tw-w-32 tw-mx-4'>
                      <Typography variant='body2' className='tw-text-gray-600 tw-mb-1'>
                        {event.attendance.current}/{event.attendance.max}
                      </Typography>
                      <LinearProgress
                        variant='determinate'
                        value={attendancePercentage}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: '#e5e7eb',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: '#4DB985',
                            borderRadius: 4,
                          },
                        }}
                      />
                    </Box>

                    {/* Status */}
                    <Box className='tw-w-24 tw-text-center'>
                      <Chip
                        label={event.status}
                        size='small'
                        sx={{
                          backgroundColor: statusColor.bgColor,
                          color: statusColor.color,
                          fontWeight: 'bold',
                          '&::before': {
                            content: '""',
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: statusColor.color,
                            marginRight: 1,
                            display: 'inline-block',
                          },
                        }}
                      />
                    </Box>

                    {/* Actions */}
                    <Box className='tw-w-12 tw-text-center'>
                      <IconButton
                        onClick={(e) => handleMenuOpen(e, event)}
                        className='tw-text-gray-400 hover:tw-text-gray-600'
                      >
                        <MoreVert />
                      </IconButton>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Box>

        {/* Action Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          <MenuItem onClick={handleView}>
            <Visibility className='tw-mr-2 tw-text-gray-600' />
            VIEW
          </MenuItem>
          <MenuItem onClick={handleEdit}>
            <Edit className='tw-mr-2 tw-text-gray-600' />
            EDIT
          </MenuItem>
          <MenuItem onClick={handleCopyLink}>
            <LinkIcon className='tw-mr-2 tw-text-gray-600' />
            COPY LINK
          </MenuItem>
        </Menu>
      </div>
    </DashboardLayout>
  );
};

export default EventsPage;
