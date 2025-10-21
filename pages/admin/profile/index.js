import React, { useState } from 'react';
import {
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  Button,
  TextField,
  Divider,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper
} from '@mui/material';
import {
  Edit as EditIcon,
  CameraAlt as CameraIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Save as SaveIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';
import Image from 'next/image';
import { useRouter } from 'next/router';
import DashboardLayout from '../../../components/layouts/dashboard';
import admin from '../../../public/images/admin.png';

const UserProfile = () => {
  const router = useRouter();
  const [isEditMode, setIsEditMode] = useState(false);
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);
  
  // Mock user data
  const [userData, setUserData] = useState({
    id: 1,
    name: 'John Doe',
    email: 'john.doe@tabernacle.org',
    phone: '+234 801 234 5678',
    role: 'SMR Admin',
    department: 'Senior Ministry Representative',
    location: 'Lagos, Nigeria',
    joinDate: 'January 15, 2020',
    lastActive: '2 hours ago',
    profileImage: admin,
    bio: 'Senior Ministry Representative with over 4 years of experience in church administration and member management.',
    permissions: ['Dashboard Access', 'Member Management', 'Event Management', 'Reports Access'],
    statistics: {
      totalMembersManaged: 1247,
      eventsOrganized: 45,
      reportsGenerated: 23,
      yearsOfService: 4
    }
  });

  const [formData, setFormData] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
    location: userData.location,
    bio: userData.bio
  });

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleSaveProfile = () => {
    setUserData(prev => ({
      ...prev,
      ...formData
    }));
    setIsEditMode(false);
  };

  const handleCancelEdit = () => {
    setFormData({
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      location: userData.location,
      bio: userData.bio
    });
    setIsEditMode(false);
  };

  const handleImageChange = () => {
    // Handle image upload logic here
    setIsImageDialogOpen(false);
  };

  return (
    <DashboardLayout>
      <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
        <span className='tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
          User Profile
        </span>
      </div>

      <div className='dashboardInfo tw-pt-5 tw-pb-1 lg:tw-pt-0'>
        <Grid container spacing={3}>
          {/* Profile Header Card */}
          <Grid item xs={12}>
            <Card className='tw-shadow-lg tw-rounded-xl'>
              <CardContent className='tw-p-6'>
                <Box className='tw-flex tw-items-center tw-space-x-6'>
                  {/* Profile Image */}
                  <Box className='tw-relative'>
                    <Avatar
                      className='tw-w-24 tw-h-24 tw-border-4 tw-border-white tw-shadow-lg'
                      sx={{ width: 96, height: 96 }}
                    >
                      <Image
                        src={userData.profileImage}
                        alt={userData.name}
                        layout='fill'
                        className='tw-rounded-full'
                      />
                    </Avatar>
                    <IconButton
                      className='tw-absolute tw-bottom-0 tw-right-0 tw-bg-green-500 hover:tw-bg-green-600'
                      size='small'
                      onClick={() => setIsImageDialogOpen(true)}
                    >
                      <CameraIcon className='tw-text-white tw-text-sm' />
                    </IconButton>
                  </Box>

                  {/* User Info */}
                  <Box className='tw-flex-1'>
                    <Box className='tw-flex tw-items-center tw-space-x-3 tw-mb-2'>
                      <Typography variant='h4' className='tw-font-bold tw-text-gray-800'>
                        {userData.name}
                      </Typography>
                      <Chip
                        label={userData.role}
                        color='primary'
                        size='small'
                        className='tw-bg-green-100 tw-text-green-800'
                      />
                    </Box>
                    <Typography variant='h6' className='tw-text-gray-600 tw-mb-1'>
                      {userData.department}
                    </Typography>
                    <Typography variant='body2' className='tw-text-gray-500'>
                      Member since {userData.joinDate} • Last active {userData.lastActive}
                    </Typography>
                  </Box>

                  {/* Edit Button */}
                  <Button
                    variant='outlined'
                    startIcon={isEditMode ? <CancelIcon /> : <EditIcon />}
                    onClick={() => isEditMode ? handleCancelEdit() : setIsEditMode(true)}
                    className='tw-border-green-500 tw-text-green-500 hover:tw-bg-green-50'
                  >
                    {isEditMode ? 'Cancel' : 'Edit Profile'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Statistics Cards */}
          <Grid item xs={12} md={3}>
            <Card className='tw-shadow-lg tw-rounded-xl tw-text-center'>
              <CardContent className='tw-p-4'>
                <PersonIcon className='tw-text-4xl tw-text-blue-500 tw-mx-auto tw-mb-2' />
                <Typography variant='h4' className='tw-font-bold tw-text-gray-800'>
                  {userData.statistics.totalMembersManaged}
                </Typography>
                <Typography variant='body2' className='tw-text-gray-600'>
                  Members Managed
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card className='tw-shadow-lg tw-rounded-xl tw-text-center'>
              <CardContent className='tw-p-4'>
                <CalendarIcon className='tw-text-4xl tw-text-green-500 tw-mx-auto tw-mb-2' />
                <Typography variant='h4' className='tw-font-bold tw-text-gray-800'>
                  {userData.statistics.eventsOrganized}
                </Typography>
                <Typography variant='body2' className='tw-text-gray-600'>
                  Events Organized
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card className='tw-shadow-lg tw-rounded-xl tw-text-center'>
              <CardContent className='tw-p-4'>
                <SecurityIcon className='tw-text-4xl tw-text-purple-500 tw-mx-auto tw-mb-2' />
                <Typography variant='h4' className='tw-font-bold tw-text-gray-800'>
                  {userData.statistics.reportsGenerated}
                </Typography>
                <Typography variant='body2' className='tw-text-gray-600'>
                  Reports Generated
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card className='tw-shadow-lg tw-rounded-xl tw-text-center'>
              <CardContent className='tw-p-4'>
                <NotificationsIcon className='tw-text-4xl tw-text-orange-500 tw-mx-auto tw-mb-2' />
                <Typography variant='h4' className='tw-font-bold tw-text-gray-800'>
                  {userData.statistics.yearsOfService}
                </Typography>
                <Typography variant='body2' className='tw-text-gray-600'>
                  Years of Service
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Personal Information */}
          <Grid item xs={12} md={8}>
            <Card className='tw-shadow-lg tw-rounded-xl'>
              <CardContent className='tw-p-6'>
                <Typography variant='h6' className='tw-font-semibold tw-mb-4 tw-flex tw-items-center'>
                  <PersonIcon className='tw-mr-2' />
                  Personal Information
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={isEditMode ? formData.name : userData.name}
                      onChange={handleInputChange('name')}
                      disabled={!isEditMode}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <PersonIcon className='tw-text-gray-400 tw-mr-2' />
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      value={isEditMode ? formData.email : userData.email}
                      onChange={handleInputChange('email')}
                      disabled={!isEditMode}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <EmailIcon className='tw-text-gray-400 tw-mr-2' />
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      value={isEditMode ? formData.phone : userData.phone}
                      onChange={handleInputChange('phone')}
                      disabled={!isEditMode}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <PhoneIcon className='tw-text-gray-400 tw-mr-2' />
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Location"
                      value={isEditMode ? formData.location : userData.location}
                      onChange={handleInputChange('location')}
                      disabled={!isEditMode}
                      variant="outlined"
                      InputProps={{
                        startAdornment: <LocationIcon className='tw-text-gray-400 tw-mr-2' />
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Bio"
                      value={isEditMode ? formData.bio : userData.bio}
                      onChange={handleInputChange('bio')}
                      disabled={!isEditMode}
                      variant="outlined"
                      multiline
                      rows={3}
                      placeholder="Tell us about yourself..."
                    />
                  </Grid>
                </Grid>

                {isEditMode && (
                  <Box className='tw-flex tw-justify-end tw-space-x-3 tw-mt-4'>
                    <Button
                      variant='outlined'
                      onClick={handleCancelEdit}
                      className='tw-border-gray-300 tw-text-gray-600'
                    >
                      Cancel
                    </Button>
                    <Button
                      variant='contained'
                      onClick={handleSaveProfile}
                      startIcon={<SaveIcon />}
                      className='tw-bg-green-500 hover:tw-bg-green-600'
                    >
                      Save Changes
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Permissions & Role */}
          <Grid item xs={12} md={4}>
            <Card className='tw-shadow-lg tw-rounded-xl'>
              <CardContent className='tw-p-6'>
                <Typography variant='h6' className='tw-font-semibold tw-mb-4 tw-flex tw-items-center'>
                  <SecurityIcon className='tw-mr-2' />
                  Permissions & Role
                </Typography>
                
                <Box className='tw-space-y-3'>
                  <Box>
                    <Typography variant='body2' className='tw-text-gray-600 tw-mb-1'>
                      Current Role
                    </Typography>
                    <Chip
                      label={userData.role}
                      color='primary'
                      className='tw-bg-green-100 tw-text-green-800'
                    />
                  </Box>
                  
                  <Divider />
                  
                  <Box>
                    <Typography variant='body2' className='tw-text-gray-600 tw-mb-2'>
                      Permissions
                    </Typography>
                    <Box className='tw-flex tw-flex-wrap tw-gap-2'>
                      {userData.permissions.map((permission, index) => (
                        <Chip
                          key={index}
                          label={permission}
                          size='small'
                          variant='outlined'
                          className='tw-text-xs'
                        />
                      ))}
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </div>

      {/* Image Upload Dialog */}
      <Dialog
        open={isImageDialogOpen}
        onClose={() => setIsImageDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Change Profile Picture</DialogTitle>
        <DialogContent>
          <Box className='tw-text-center tw-py-4'>
            <Avatar
              className='tw-w-32 tw-h-32 tw-mx-auto tw-mb-4'
              sx={{ width: 128, height: 128 }}
            >
              <Image
                src={userData.profileImage}
                alt={userData.name}
                layout='fill'
                className='tw-rounded-full'
              />
            </Avatar>
            <Typography variant='body2' className='tw-text-gray-600 tw-mb-4'>
              Click below to upload a new profile picture
            </Typography>
            <Button
              variant='contained'
              component='label'
              startIcon={<CameraIcon />}
              className='tw-bg-green-500 hover:tw-bg-green-600'
            >
              Upload Image
              <input
                type='file'
                hidden
                accept='image/*'
                onChange={handleImageChange}
              />
            </Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsImageDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleImageChange}
            variant='contained'
            className='tw-bg-green-500 hover:tw-bg-green-600'
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
};

export default UserProfile;

