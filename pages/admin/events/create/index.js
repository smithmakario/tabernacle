import { 
  Typography, 
  TextField, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel, 
  Button,
  Box,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  IconButton
} from '@mui/material';
// Removed complex date picker imports for compatibility
import { 
  CalendarToday, 
  AccessTime, 
  Add, 
  CloudUpload,
  Image as ImageIcon
} from '@mui/icons-material';
import React, { useState } from 'react';
import DashboardLayout from '../../../../components/layouts/dashboard';

const EventsCreatePage = () => {
  const [formData, setFormData] = useState({
    eventName: '',
    eventType: '',
    startDate: '2022-11-07',
    eventTime: '07:00',
    venue: 'VENUE',
    location: ''
  });
  
  const [selectedImage, setSelectedImage] = useState(null);

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleDateChange = (event) => {
    setFormData(prev => ({
      ...prev,
      startDate: event.target.value
    }));
  };

  const handleTimeChange = (event) => {
    setFormData(prev => ({
      ...prev,
      eventTime: event.target.value
    }));
  };

  const handleVenueChange = (event, newVenue) => {
    if (newVenue !== null) {
      setFormData(prev => ({
        ...prev,
        venue: newVenue
      }));
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const handleImageDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const resetImage = () => {
    setSelectedImage(null);
  };

  const handlePublish = () => {
    console.log('Publishing event:', formData);
    // Add publish logic here
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData);
    // Add save draft logic here
  };

  return (
    <DashboardLayout>
      {/* page title */}
      <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
        <span className=' tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
          Create Event
        </span>
      </div>

      {/* page content */}
      <div className='dashboardInfo tw-pt-5 tw-pb-2 lg:tw-pt-0'>
        <Box className='tw-grid tw-grid-cols-1 lg:tw-grid-cols-3 tw-gap-6'>
          {/* Left Column - Event Details */}
          <Box className='lg:tw-col-span-2 tw-space-y-6'>
            {/* Event Name */}
            <Box>
              <Typography variant='body2' className='tw-text-sm tw-font-medium tw-mb-2 tw-text-gray-700'>
                Event Name
              </Typography>
              <TextField
                fullWidth
                placeholder='Event Name'
                value={formData.eventName}
                onChange={handleInputChange('eventName')}
                variant='outlined'
                className='tw-bg-white'
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                    '& fieldset': {
                      borderColor: '#e5e7eb',
                    },
                    '&:hover fieldset': {
                      borderColor: '#4DB985',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#4DB985',
                    },
                  },
                }}
              />
            </Box>

            {/* Event Type */}
            <Box>
              <Typography variant='body2' className='tw-text-sm tw-font-medium tw-mb-2 tw-text-gray-700'>
                Event Type
              </Typography>
              <FormControl fullWidth>
                <Select
                  value={formData.eventType}
                  onChange={handleInputChange('eventType')}
                  displayEmpty
                  variant='outlined'
                  className='tw-bg-white'
                  sx={{
                    borderRadius: '8px',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#e5e7eb',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#4DB985',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#4DB985',
                    },
                  }}
                >
                  <MenuItem value='' disabled>
                    <em>Single or Otherwise</em>
                  </MenuItem>
                  <MenuItem value='single'>Single Event</MenuItem>
                  <MenuItem value='recurring'>Recurring Event</MenuItem>
                  <MenuItem value='series'>Event Series</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* Date & Time Section */}
            <Box>
              <Box className='tw-flex tw-items-center tw-justify-between tw-mb-4'>
                <Typography variant='h6' className='tw-text-lg tw-font-bold tw-text-gray-800'>
                  DATE & TIME
                </Typography>
                <Button
                  startIcon={<Add />}
                  className='tw-text-[#4DB985] tw-text-sm tw-capitalize tw-p-0 tw-min-w-0'
                >
                  ADD SESSION
                </Button>
              </Box>
              
              <Box className='tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-4'>
                {/* Start Date */}
                <Box>
                  <Typography variant='body2' className='tw-text-sm tw-font-medium tw-mb-2 tw-text-gray-700'>
                    Start Date
                  </Typography>
                  <TextField
                    fullWidth
                    type='date'
                    value={formData.startDate}
                    onChange={handleDateChange}
                    variant='outlined'
                    className='tw-bg-green-50'
                    InputProps={{
                      endAdornment: (
                        <IconButton edge='end'>
                          <CalendarToday className='tw-text-gray-400' />
                        </IconButton>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '8px',
                        backgroundColor: '#f0fdf4',
                        '& fieldset': {
                          borderColor: '#4DB985',
                        },
                        '&:hover fieldset': {
                          borderColor: '#4DB985',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#4DB985',
                        },
                      },
                    }}
                  />
                </Box>

                {/* Event Time */}
                <Box>
                  <Typography variant='body2' className='tw-text-sm tw-font-medium tw-mb-2 tw-text-gray-700'>
                    Event Time
                  </Typography>
                  <TextField
                    fullWidth
                    type='time'
                    value={formData.eventTime}
                    onChange={handleTimeChange}
                    variant='outlined'
                    className='tw-bg-green-50'
                    InputProps={{
                      endAdornment: (
                        <IconButton edge='end'>
                          <AccessTime className='tw-text-gray-400' />
                        </IconButton>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '8px',
                        backgroundColor: '#f0fdf4',
                        '& fieldset': {
                          borderColor: '#4DB985',
                        },
                        '&:hover fieldset': {
                          borderColor: '#4DB985',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#4DB985',
                        },
                      },
                    }}
                  />
                  <Typography variant='caption' className='tw-text-xs tw-text-gray-500 tw-mt-1'>
                    Time zone: WAT (West Africa Time)
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Venue Section */}
            <Box>
              <Typography variant='h6' className='tw-text-lg tw-font-bold tw-text-gray-800 tw-mb-4'>
                VENUE
              </Typography>
              <ToggleButtonGroup
                value={formData.venue}
                exclusive
                onChange={handleVenueChange}
                aria-label='venue selection'
                className='tw-w-full'
              >
                <ToggleButton 
                  value='ONLINE' 
                  className='tw-flex-1 tw-py-3 tw-border tw-border-gray-300 tw-text-gray-600 tw-capitalize'
                  sx={{
                    '&.Mui-selected': {
                      backgroundColor: '#4DB985',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: '#4DB985',
                      },
                    },
                  }}
                >
                  ONLINE
                </ToggleButton>
                <ToggleButton 
                  value='VENUE' 
                  className='tw-flex-1 tw-py-3 tw-border tw-border-gray-300 tw-text-gray-600 tw-capitalize'
                  sx={{
                    '&.Mui-selected': {
                      backgroundColor: '#4DB985',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: '#4DB985',
                      },
                    },
                  }}
                >
                  VENUE
                </ToggleButton>
                <ToggleButton 
                  value='BOTH' 
                  className='tw-flex-1 tw-py-3 tw-border tw-border-gray-300 tw-text-gray-600 tw-capitalize'
                  sx={{
                    '&.Mui-selected': {
                      backgroundColor: '#4DB985',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: '#4DB985',
                      },
                    },
                  }}
                >
                  BOTH
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            {/* Location */}
            <Box>
              <Typography variant='body2' className='tw-text-sm tw-font-medium tw-mb-2 tw-text-gray-700'>
                Location
              </Typography>
              <TextField
                fullWidth
                placeholder='Event Venue Here'
                value={formData.location}
                onChange={handleInputChange('location')}
                variant='outlined'
                className='tw-bg-white'
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                    '& fieldset': {
                      borderColor: '#e5e7eb',
                    },
                    '&:hover fieldset': {
                      borderColor: '#4DB985',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#4DB985',
                    },
                  },
                }}
              />
            </Box>
          </Box>

          {/* Right Column - Image Upload */}
          <Box className='tw-space-y-6'>
            <Paper
              className='tw-p-6 tw-border tw-border-gray-200 tw-rounded-lg'
              onDrop={handleImageDrop}
              onDragOver={handleDragOver}
              sx={{
                minHeight: '400px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                '&:hover': {
                  borderColor: '#4DB985',
                },
              }}
            >
              {selectedImage ? (
                <Box className='tw-w-full tw-h-full tw-flex tw-flex-col tw-items-center tw-justify-center'>
                  <img
                    src={URL.createObjectURL(selectedImage)}
                    alt='Selected event'
                    className='tw-max-w-full tw-max-h-64 tw-rounded-lg tw-mb-4'
                  />
                  <Button
                    onClick={resetImage}
                    className='tw-text-gray-600 tw-text-sm tw-capitalize tw-p-0'
                  >
                    Reset Image
                  </Button>
                </Box>
              ) : (
                <Box className='tw-text-center'>
                  <ImageIcon 
                    sx={{ 
                      fontSize: 64, 
                      color: '#6b7280',
                      marginBottom: 2 
                    }} 
                  />
                  <Typography variant='body2' className='tw-text-gray-600 tw-mb-4'>
                    Drag and Drop or Click to upload Image
                  </Typography>
                  <Button
                    variant='contained'
                    startIcon={<CloudUpload />}
                    className='tw-bg-[#4DB985] tw-capitalize hover:tw-bg-green-700'
                    component='label'
                    sx={{
                      backgroundColor: '#4DB985',
                      '&:hover': {
                        backgroundColor: '#16a34a',
                      },
                    }}
                  >
                    Upload Image
                    <input
                      type='file'
                      hidden
                      accept='image/*'
                      onChange={handleImageUpload}
                    />
                  </Button>
                </Box>
              )}
            </Paper>
          </Box>
        </Box>

        {/* Action Buttons */}
        <Box className='tw-flex tw-items-center tw-justify-between tw-mt-8 tw-pt-6 tw-border-t tw-border-gray-200'>
          <Button
            onClick={handleSaveDraft}
            className='tw-text-gray-600 tw-text-sm tw-capitalize tw-p-0'
          >
            Save as Draft
          </Button>
          <Button
            variant='contained'
            onClick={handlePublish}
            className='tw-bg-[#4DB985] tw-px-8 tw-py-3 tw-text-lg tw-capitalize hover:tw-bg-green-700'
            sx={{
              backgroundColor: '#4DB985',
              borderRadius: '8px',
              '&:hover': {
                backgroundColor: '#16a34a',
              },
            }}
          >
            Publish
          </Button>
        </Box>
      </div>
    </DashboardLayout>
  );
};

export default EventsCreatePage;
