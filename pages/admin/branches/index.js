import { 
  Button, 
  Typography, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField, 
  Box, 
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Avatar,
  IconButton,
  Chip,
  Card,
  CardContent
} from '@mui/material';
import { Close as CloseIcon, CloudUpload, Image as ImageIcon, FilterList, Clear } from '@mui/icons-material';
import Image from 'next/image';
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import DashboardLayout from '../../../components/layouts/dashboard';
// import Branch from '../../../components/branches/Branch'
import branch1 from '../../../public/branches/branch1.png';
import branch2 from '../../../public/branches/branch2.png';
import branch3 from '../../../public/branches/branch3.png';
import DashboardIcon from '@mui/icons-material/Dashboard';
const Branches = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    branchName: '',
    pastorName: '',
    address: '',
    continent: '',
    national: '',
    regional: ''
  });
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Filter state
  const [filters, setFilters] = useState({
    continent: '',
    national: '',
    regional: ''
  });

  // Mock branches data with location information
  const branches = [
    {
      id: 1,
      name: 'GLT Extension Lagos',
      pastor: 'Pastor Sola & Ibukun Adeyinka',
      address: 'Lagos, Nigeria',
      continent: 'Africa',
      national: 'Nigeria',
      regional: 'West Africa',
      image: branch1
    },
    {
      id: 2,
      name: 'GLT Extension Abuja',
      pastor: 'Pastor Olaolu & Adekemi Oluwadare',
      address: 'Abuja, Nigeria',
      continent: 'Africa',
      national: 'Nigeria',
      regional: 'West Africa',
      image: branch2
    },
    {
      id: 3,
      name: 'GLT Extension Port Harcourt',
      pastor: 'Pastor Sam & Bunmi Adebiyi',
      address: 'Port Harcourt, Nigeria',
      continent: 'Africa',
      national: 'Nigeria',
      regional: 'West Africa',
      image: branch3
    },
    {
      id: 4,
      name: 'GLT Extension London',
      pastor: 'Pastor John & Sarah Williams',
      address: 'London, UK',
      continent: 'Europe',
      national: 'United Kingdom',
      regional: 'Europe',
      image: branch1
    },
    {
      id: 5,
      name: 'GLT Extension New York',
      pastor: 'Pastor Michael & Grace Johnson',
      address: 'New York, USA',
      continent: 'North America',
      national: 'United States',
      regional: 'North America',
      image: branch2
    },
    {
      id: 6,
      name: 'GLT Extension Toronto',
      pastor: 'Pastor David & Mary Brown',
      address: 'Toronto, Canada',
      continent: 'North America',
      national: 'Canada',
      regional: 'North America',
      image: branch3
    }
  ];

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Reset form data when closing
    setFormData({
      branchName: '',
      pastorName: '',
      address: '',
      continent: '',
      national: '',
      regional: ''
    });
    setSelectedImage(null);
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

  const handleSubmit = () => {
    console.log('Creating branch:', { ...formData, image: selectedImage });
    // Add API call here
    handleCloseModal();
  };

  // Filter handlers
  const handleFilterChange = (filterType) => (event) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: event.target.value
    }));
  };

  const clearFilters = () => {
    setFilters({
      continent: '',
      national: '',
      regional: ''
    });
  };

  // Filter branches based on selected filters
  const filteredBranches = branches.filter(branch => {
    const matchesContinent = !filters.continent || branch.continent === filters.continent;
    const matchesNational = !filters.national || branch.national === filters.national;
    const matchesRegional = !filters.regional || branch.regional === filters.regional;
    
    return matchesContinent && matchesNational && matchesRegional;
  });

  // Get unique values for filter options
  const continents = [...new Set(branches.map(branch => branch.continent))];
  const countries = [...new Set(branches.map(branch => branch.national))];
  const regions = [...new Set(branches.map(branch => branch.regional))];

  // Check if any filters are active
  const hasActiveFilters = filters.continent || filters.national || filters.regional;

  // Navigation handler for dashboard button
  const handleDashboardClick = (branchId) => {
    router.push('/admin/dashboard/smr');
  };

  return (
    <DashboardLayout>
      <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
        <span className=' tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
          Branches
        </span>
      </div>

      <div className='dashboardInfo tw-pt-5 tw-pb-1 lg:tw-pt-0'>
        {/* title & button */}
        <div className='tw-flex tw-items-center tw-justify-between'>
          <span className='tw-text-xl tw-font-semibold sm:tw-text-2xl'>
            Create Branch
          </span>
          <Button
            variant='outlined'
            className=' tw-border-[#4DB985] tw-bg-white tw-capitalize tw-text-[#4DB985] hover:tw-border-[#4DB985] hover:tw-bg-green-700'
            onClick={handleOpenModal}
          >
            Add Branch
          </Button>
        </div>

        {/* Filter Section */}
        <Card className='tw-mt-4 tw-mb-6'>
          <CardContent className='tw-p-4'>
            <Box className='tw-flex tw-items-center tw-justify-between tw-mb-4'>
              <Typography variant='h6' className='tw-font-semibold tw-text-gray-800 tw-flex tw-items-center'>
                <FilterList className='tw-mr-2' />
                Filter Branches
              </Typography>
              {hasActiveFilters && (
                <Button
                  size='small'
                  startIcon={<Clear />}
                  onClick={clearFilters}
                  className='tw-text-gray-600 tw-capitalize'
                >
                  Clear Filters
                </Button>
              )}
            </Box>

            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Continent</InputLabel>
                  <Select
                    value={filters.continent}
                    onChange={handleFilterChange('continent')}
                    label="Continent"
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
                    <MenuItem value="">All Continents</MenuItem>
                    {continents.map((continent) => (
                      <MenuItem key={continent} value={continent}>
                        {continent}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>National</InputLabel>
                  <Select
                    value={filters.national}
                    onChange={handleFilterChange('national')}
                    label="National"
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
                    <MenuItem value="">All Countries</MenuItem>
                    {countries.map((country) => (
                      <MenuItem key={country} value={country}>
                        {country}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Regional</InputLabel>
                  <Select
                    value={filters.regional}
                    onChange={handleFilterChange('regional')}
                    label="Regional"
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
                    <MenuItem value="">All Regions</MenuItem>
                    {regions.map((region) => (
                      <MenuItem key={region} value={region}>
                        {region}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            {/* Active Filters Display */}
            {hasActiveFilters && (
              <Box className='tw-mt-4'>
                <Typography variant='body2' className='tw-text-gray-600 tw-mb-2'>
                  Active Filters:
                </Typography>
                <Box className='tw-flex tw-flex-wrap tw-gap-2'>
                  {filters.continent && (
                    <Chip
                      label={`Continent: ${filters.continent}`}
                      onDelete={() => handleFilterChange('continent')({ target: { value: '' } })}
                      size='small'
                      color='primary'
                    />
                  )}
                  {filters.national && (
                    <Chip
                      label={`Country: ${filters.national}`}
                      onDelete={() => handleFilterChange('national')({ target: { value: '' } })}
                      size='small'
                      color='primary'
                    />
                  )}
                  {filters.regional && (
                    <Chip
                      label={`Region: ${filters.regional}`}
                      onDelete={() => handleFilterChange('regional')({ target: { value: '' } })}
                      size='small'
                      color='primary'
                    />
                  )}
                </Box>
              </Box>
            )}

            {/* Results Count */}
            <Box className='tw-mt-4 tw-pt-4 tw-border-t tw-border-gray-200'>
              <Typography variant='body2' className='tw-text-gray-600'>
                Showing {filteredBranches.length} of {branches.length} branches
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* Filtered Branches Display */}
        {filteredBranches.length > 0 ? (
          <div className='tw-grid tw-grid-cols-1 tw-gap-x-6 tw-gap-y-6 tw-pt-4 md:tw-grid-cols-2'>
            {filteredBranches.map((branch) => (
              <div key={branch.id} className='tw-relative tw-rounded-xl tw-px-4 tw-py-5 tw-shadow-lg'>
                {/* content */}
                <div className='tw-flex tw-space-x-3'>
                  {/* image */}
                  <div className='tw-relative tw-h-[10rem] tw-w-[10rem] tw-overflow-hidden tw-rounded-lg'>
                    <Image
                      layout='fill'
                      objectFit='cover'
                      src={branch.image}
                      alt={branch.name}
                    />
                  </div>
                  {/* title and name */}
                  <div className='tw-flex tw-flex-col tw-justify-between tw-py-1'>
                    <Typography
                      variant='body1'
                      className='tw-text-xl tw-font-bold tw-text-white'
                    >
                      {branch.name}
                    </Typography>
                    <div className=''>
                      <Typography
                        variant='body1'
                        className='tw-text-sm tw-text-gray-400'
                      >
                        {branch.address}
                      </Typography>
                      <Typography
                        variant='body1'
                        className='tw-text-lg tw-font-bold'
                      >
                        {branch.pastor}
                      </Typography>
                      <div className='tw-mt-2 tw-flex tw-flex-wrap tw-gap-1'>
                        <Chip
                          label={branch.continent}
                          size='small'
                          variant='outlined'
                          className='tw-text-xs'
                        />
                        <Chip
                          label={branch.national}
                          size='small'
                          variant='outlined'
                          className='tw-text-xs'
                        />
                        <Chip
                          label={branch.regional}
                          size='small'
                          variant='outlined'
                          className='tw-text-xs'
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* dashboard btn */}
                <div className='tw-flex tw-justify-end tw-pt-4'>
                  <Button
                    variant='contained'
                    size='small'
                    startIcon={<DashboardIcon />}
                    onClick={() => handleDashboardClick(branch.id)}
                    className='tw-rounded-full tw-border-[#4DB985] tw-bg-[#4DB985] tw-capitalize tw-text-white hover:tw-border-[#4DB985] hover:tw-bg-green-700'
                  >
                    Dashboard
                  </Button>
                </div>
                {/* bg green color */}
                <div className='tw-absolute tw-inset-0 -tw-z-10'>
                  <div className='tw-h-1/3 tw-w-full tw-rounded-t-xl tw-bg-green-600'></div>
                  <div className='-tw-mt-2 tw-h-2/3 tw-w-full tw-rounded-t-xl tw-bg-white'></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Box className='tw-text-center tw-py-12'>
            <Typography variant='h6' className='tw-text-gray-500 tw-mb-2'>
              No branches found
            </Typography>
            <Typography variant='body2' className='tw-text-gray-400'>
              Try adjusting your filters or add a new branch
            </Typography>
          </Box>
        )}
      </div>

      {/* Add Branch Modal */}
      <Dialog
        open={isModalOpen}
        onClose={handleCloseModal}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            minHeight: '80vh',
            borderRadius: '12px',
          }
        }}
      >
        <DialogTitle className='tw-flex tw-items-center tw-justify-between tw-pb-4'>
          <Typography variant='h5' className='tw-font-bold tw-text-gray-800'>
            Create New Branch/Extension
          </Typography>
          <Button
            onClick={handleCloseModal}
            className='tw-p-0 tw-min-w-0'
          >
            <CloseIcon className='tw-text-gray-500' />
          </Button>
        </DialogTitle>

        <DialogContent className='tw-pt-0'>
          <Box className='tw-space-y-6'>
            <Grid container spacing={3}>
              {/* Branch Name */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Name of Branch/Extension"
                  value={formData.branchName}
                  onChange={handleInputChange('branchName')}
                  variant="outlined"
                  placeholder="Enter branch name"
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
              </Grid>

              {/* Pastor Name */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Name of Pastor"
                  value={formData.pastorName}
                  onChange={handleInputChange('pastorName')}
                  variant="outlined"
                  placeholder="Enter pastor's name"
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
              </Grid>

              {/* Address */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  value={formData.address}
                  onChange={handleInputChange('address')}
                  variant="outlined"
                  multiline
                  rows={3}
                  placeholder="Enter complete address"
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
              </Grid>

              {/* Image Upload */}
              <Grid item xs={12}>
                <Typography variant='body2' className='tw-text-sm tw-font-medium tw-mb-3 tw-text-gray-700'>
                  Branch Image
                </Typography>
                <Paper
                  className='tw-p-6 tw-border tw-border-gray-200 tw-rounded-lg'
                  onDrop={handleImageDrop}
                  onDragOver={handleDragOver}
                  sx={{
                    minHeight: '200px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    '&:hover': {
                      borderColor: '#4DB985',
                      backgroundColor: '#f9fafb',
                    },
                  }}
                >
                  {selectedImage ? (
                    <Box className='tw-w-full tw-h-full tw-flex tw-flex-col tw-items-center tw-justify-center'>
                      <Avatar
                        variant='rounded'
                        src={URL.createObjectURL(selectedImage)}
                        sx={{
                          width: 120,
                          height: 120,
                          marginBottom: 2,
                        }}
                      />
                      <Typography variant='body2' className='tw-text-gray-600 tw-mb-2'>
                        {selectedImage.name}
                      </Typography>
                      <Button
                        onClick={resetImage}
                        className='tw-text-gray-600 tw-text-sm tw-capitalize tw-p-0'
                      >
                        Remove Image
                      </Button>
                    </Box>
                  ) : (
                    <Box className='tw-text-center'>
                      <ImageIcon 
                        sx={{ 
                          fontSize: 48, 
                          color: '#6b7280',
                          marginBottom: 2 
                        }} 
                      />
                      <Typography variant='body2' className='tw-text-gray-600 tw-mb-4'>
                        Drag and Drop or Click to upload Branch Image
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
              </Grid>

              {/* Continent */}
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Continent</InputLabel>
                  <Select
                    value={formData.continent}
                    onChange={handleInputChange('continent')}
                    label="Continent"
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
                    {continents.map((continent) => (
                      <MenuItem key={continent} value={continent}>
                        {continent}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* National */}
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>National</InputLabel>
                  <Select
                    value={formData.national}
                    onChange={handleInputChange('national')}
                    label="National"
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
                    {countries.map((country) => (
                      <MenuItem key={country} value={country}>
                        {country}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Regional */}
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Regional</InputLabel>
                  <Select
                    value={formData.regional}
                    onChange={handleInputChange('regional')}
                    label="Regional"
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
                    {regions.map((region) => (
                      <MenuItem key={region} value={region}>
                        {region}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>

        <DialogActions className='tw-px-6 tw-pb-6 tw-pt-4'>
          <Button
            onClick={handleCloseModal}
            variant="outlined"
            className='tw-border-gray-300 tw-text-gray-700 tw-capitalize'
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            className='tw-bg-[#4DB985] tw-capitalize hover:tw-bg-green-700'
            sx={{
              backgroundColor: '#4DB985',
              '&:hover': {
                backgroundColor: '#16a34a',
              },
            }}
          >
            Create Branch
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
};

export default Branches;
/**
 * <div className="row branchesList">
              <div className="col-md-6 my-1 branch">
                <Branch 
                    image="/images/b1.png"
                    title="GLT Extension" 
                    role="SETMAN REPRESENTATIVE" 
                    names="Pastor Sola & Ibukun Adeyinka"
                />
              </div>    
              <div className="col-md-6 my-3">
                <Branch 
                    image="/images/b2.png"
                    title="GLT Extension" 
                    role="SETMAN REPRESENTATIVE" 
                    names="Pastor Sola & Ibukun Adeyinka"
                />
              </div>
              <div className="col-md-6 my-3 branch">
                <Branch 
                    image="/images/b1.png"
                    title="GLT Extension" 
                    role="SETMAN REPRESENTATIVE" 
                    names="Pastor Sola & Ibukun Adeyinka"
                />
              </div>    
              <div className="col-md-6 my-3">
                <Branch 
                    image="/images/b2.png"
                    title="GLT Extension" 
                    role="SETMAN REPRESENTATIVE" 
                    names="Pastor Sola & Ibukun Adeyinka"
                />
              </div>
          </div>
 */
