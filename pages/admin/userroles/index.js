import { 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  Box, 
  Grid, 
  Chip, 
  IconButton, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Checkbox, 
  FormControlLabel, 
  FormGroup,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Avatar,
  Divider
} from '@mui/material';
import { 
  Add, 
  Edit, 
  Delete, 
  ExpandMore, 
  Close as CloseIcon,
  AdminPanelSettings,
  Security,
  Group,
  Person
} from '@mui/icons-material';
import React, { useState } from 'react';
import DashboardLayout from '../../../components/layouts/dashboard';

const UserRolesPage = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: {},
    hierarchy: 1
  });

  // Define all available roles with their hierarchy and permissions
  const roleDefinitions = {
    setman: {
      name: 'Setman',
      code: 'superAdmin',
      hierarchy: 1,
      icon: AdminPanelSettings,
      color: '#dc2626', // red
      description: 'Highest authority with full system access',
      permissions: {
        dashboard: ['full_access'],
        users: ['create', 'read', 'update', 'delete', 'manage_roles'],
        events: ['create', 'read', 'update', 'delete', 'publish'],
        branches: ['create', 'read', 'update', 'delete', 'manage'],
        members: ['create', 'read', 'update', 'delete', 'manage'],
        reports: ['view_all', 'generate', 'export'],
        settings: ['system_config', 'role_management', 'permissions']
      }
    },
    cecMembers: {
      name: 'CEC Members',
      code: 'cecAdmin',
      hierarchy: 2,
      icon: Security,
      color: '#ea580c', // orange
      description: 'Church Executive Council with high-level access',
      permissions: {
        dashboard: ['full_access'],
        users: ['create', 'read', 'update'],
        events: ['create', 'read', 'update', 'publish'],
        branches: ['read', 'update'],
        members: ['create', 'read', 'update'],
        reports: ['view_all', 'generate'],
        settings: ['basic_config']
      }
    },
    cmf: {
      name: 'CMF',
      code: 'cmfAdmin',
      hierarchy: 3,
      icon: Group,
      color: '#ca8a04', // yellow
      description: 'Church Ministry Facilitator administration',
      permissions: {
        dashboard: ['ministry_facilitation'],
        events: ['create', 'read', 'update'],
        members: ['read', 'update'],
        reports: ['view_ministry_reports']
      }
    },
    globalAdmin: {
      name: 'Global Admin',
      code: 'globalAdmin',
      hierarchy: 4,
      icon: AdminPanelSettings,
      color: '#16a34a', // green
      description: 'Global church administration',
      permissions: {
        dashboard: ['global_overview'],
        users: ['read', 'update'],
        events: ['create', 'read', 'update'],
        branches: ['create', 'read', 'update'],
        members: ['read', 'update'],
        reports: ['view_global']
      }
    },
    smr: {
      name: 'SMR',
      code: 'smrAdmin',
      hierarchy: 5,
      icon: Security,
      color: '#0891b2', // cyan
      description: 'Senior Minister Representative',
      permissions: {
        dashboard: ['minister_dashboard'],
        events: ['create', 'read', 'update'],
        members: ['read', 'update'],
        reports: ['view_minister_reports']
      }
    },
    extAdmin: {
      name: 'Extension Admin',
      code: 'extAdmin',
      hierarchy: 6,
      icon: Group,
      color: '#7c3aed', // purple
      description: 'Branch/Extension administration',
      permissions: {
        dashboard: ['extension_dashboard'],
        events: ['create', 'read', 'update'],
        branches: ['read', 'update_own'],
        members: ['read', 'update'],
        reports: ['view_extension']
      }
    },
    pstAdmin: {
      name: 'Associate Pastor',
      code: 'pstAdmin',
      hierarchy: 7,
      icon: Person,
      color: '#059669', // emerald
      description: 'Associate Pastor with pastoral duties',
      permissions: {
        dashboard: ['pastor_dashboard'],
        events: ['create', 'read', 'update'],
        members: ['read', 'update'],
        reports: ['view_pastor_reports']
      }
    },
    minAdmin: {
      name: 'Ministers',
      code: 'minAdmin',
      hierarchy: 8,
      icon: Person,
      color: '#dc2626', // red
      description: 'Church ministers and leaders',
      permissions: {
        dashboard: ['minister_dashboard'],
        events: ['read', 'update'],
        members: ['read'],
        reports: ['view_basic']
      }
    },
    homAdmin: {
      name: 'HOM',
      code: 'homAdmin',
      hierarchy: 9,
      icon: Group,
      color: '#0891b2', // cyan
      description: 'Head of Ministry',
      permissions: {
        dashboard: ['ministry_dashboard'],
        events: ['read', 'update'],
        members: ['read'],
        reports: ['view_ministry']
      }
    },
    ahomAdmin: {
      name: 'AHOM',
      code: 'ahomAdmin',
      hierarchy: 10,
      icon: Group,
      color: '#ca8a04', // yellow
      description: 'Assistant Head of Ministry',
      permissions: {
        dashboard: ['ministry_dashboard'],
        events: ['read'],
        members: ['read'],
        reports: ['view_basic']
      }
    },
    stewards: {
      name: 'Stewards',
      code: 'stewards',
      hierarchy: 11,
      icon: Person,
      color: '#6b7280', // gray
      description: 'Church stewards and volunteers',
      permissions: {
        dashboard: ['steward_dashboard'],
        events: ['read'],
        members: ['read_limited']
      }
    },
    members: {
      name: 'Members',
      code: 'members',
      hierarchy: 12,
      icon: Person,
      color: '#6b7280', // gray
      description: 'Regular church members',
      permissions: {
        dashboard: ['member_dashboard'],
        events: ['read'],
        members: ['read_own']
      }
    }
  };

  const availablePermissions = {
    dashboard: ['full_access', 'ministry_facilitation', 'global_overview', 'minister_dashboard', 'extension_dashboard', 'pastor_dashboard', 'ministry_dashboard', 'steward_dashboard', 'member_dashboard'],
    users: ['create', 'read', 'update', 'delete', 'manage_roles'],
    events: ['create', 'read', 'update', 'delete', 'publish'],
    branches: ['create', 'read', 'update', 'delete', 'manage', 'update_own'],
    members: ['create', 'read', 'update', 'delete', 'manage', 'read_limited', 'read_own'],
    reports: ['view_all', 'generate', 'export', 'view_ministry_reports', 'view_global', 'view_minister_reports', 'view_extension', 'view_pastor_reports', 'view_ministry', 'view_basic'],
    settings: ['system_config', 'role_management', 'permissions', 'basic_config']
  };

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handlePermissionChange = (category, permission) => (event) => {
    setFormData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [category]: event.target.checked
          ? [...(prev.permissions[category] || []), permission]
          : (prev.permissions[category] || []).filter(p => p !== permission)
      }
    }));
  };

  const handleCreateRole = () => {
    console.log('Creating role:', formData);
    setIsCreateModalOpen(false);
    setFormData({
      name: '',
      description: '',
      permissions: {},
      hierarchy: 1
    });
  };

  const handleEditRole = (role) => {
    setSelectedRole(role);
    setFormData({
      name: role.name,
      description: role.description,
      permissions: role.permissions,
      hierarchy: role.hierarchy
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateRole = () => {
    console.log('Updating role:', selectedRole.code, formData);
    setIsEditModalOpen(false);
    setSelectedRole(null);
    setFormData({
      name: '',
      description: '',
      permissions: {},
      hierarchy: 1
    });
  };

  const handleDeleteRole = (roleCode) => {
    console.log('Deleting role:', roleCode);
    // Add delete confirmation dialog here
  };

  const getRoleIcon = (roleCode) => {
    const role = roleDefinitions[roleCode];
    return role ? role.icon : Person;
  };

  const getRoleColor = (roleCode) => {
    const role = roleDefinitions[roleCode];
    return role ? role.color : '#6b7280';
  };

  return (
    <DashboardLayout>
      {/* page title */}
      <div className='-tw-mt-12 tw-py-5 md:tw-py-4'>
        <span className=' tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl'>
          Role Management
        </span>
      </div>

      {/* page content */}
      <div className='dashboardInfo tw-pt-5 tw-pb-2 lg:tw-pt-0'>
        {/* Header Section */}
        <Box className='tw-mb-6'>
          <Box className='tw-flex tw-items-center tw-justify-between tw-mb-4'>
            <Typography variant='h4' className='tw-text-2xl tw-font-bold tw-text-gray-800'>
              Roles & Permissions
            </Typography>
            <Button
              variant='contained'
              startIcon={<Add />}
              className='tw-bg-[#4DB985] tw-capitalize hover:tw-bg-green-700'
              onClick={() => setIsCreateModalOpen(true)}
              sx={{
                backgroundColor: '#4DB985',
                '&:hover': {
                  backgroundColor: '#16a34a',
                },
              }}
            >
              Create Role
            </Button>
          </Box>
          
          <Typography variant='body1' className='tw-text-gray-600'>
            Manage user roles and their permissions. Roles are organized by hierarchy with Setman having the highest authority.
          </Typography>
        </Box>

        {/* Roles Grid */}
        <Grid container spacing={3}>
          {Object.entries(roleDefinitions).map(([key, role]) => {
            const IconComponent = role.icon;
            return (
              <Grid item xs={12} md={6} lg={4} key={key}>
                <Card className='tw-shadow-sm hover:tw-shadow-md tw-transition-shadow'>
                  <CardContent className='tw-p-4'>
                    <Box className='tw-flex tw-items-center tw-space-x-3 tw-mb-3'>
                      <Avatar
                        sx={{
                          backgroundColor: role.color,
                          width: 48,
                          height: 48,
                        }}
                      >
                        <IconComponent />
                      </Avatar>
                      <Box className='tw-flex-1'>
                        <Typography variant='h6' className='tw-font-bold tw-text-gray-800'>
                          {role.name}
                        </Typography>
                        <Typography variant='body2' className='tw-text-gray-500'>
                          Level {role.hierarchy}
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Typography variant='body2' className='tw-text-gray-600 tw-mb-3'>
                      {role.description}
                    </Typography>

                    <Box className='tw-flex tw-flex-wrap tw-gap-1 tw-mb-4'>
                      {Object.entries(role.permissions).slice(0, 3).map(([category, perms]) => (
                        <Chip
                          key={category}
                          label={category}
                          size='small'
                          variant='outlined'
                          className='tw-text-xs'
                        />
                      ))}
                      {Object.keys(role.permissions).length > 3 && (
                        <Chip
                          label={`+${Object.keys(role.permissions).length - 3} more`}
                          size='small'
                          variant='outlined'
                          className='tw-text-xs'
                        />
                      )}
                    </Box>

                    <Box className='tw-flex tw-space-x-2'>
                      <Button
                        size='small'
                        startIcon={<Edit />}
                        onClick={() => handleEditRole(role)}
                        className='tw-text-[#4DB985] tw-capitalize'
                      >
                        Edit
                      </Button>
                      <Button
                        size='small'
                        startIcon={<Delete />}
                        onClick={() => handleDeleteRole(key)}
                        className='tw-text-red-600 tw-capitalize'
                      >
                        Delete
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* Create Role Modal */}
        <Dialog
          open={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle className='tw-flex tw-items-center tw-justify-between'>
            <Typography variant='h6' className='tw-font-bold'>
              Create New Role
            </Typography>
            <IconButton onClick={() => setIsCreateModalOpen(false)}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent>
            <Box className='tw-space-y-4 tw-pt-2'>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Role Name"
                    value={formData.name}
                    onChange={handleInputChange('name')}
                    placeholder="e.g., Department Head"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Hierarchy Level</InputLabel>
                    <Select
                      value={formData.hierarchy}
                      onChange={handleInputChange('hierarchy')}
                      label="Hierarchy Level"
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((level) => (
                        <MenuItem key={level} value={level}>
                          Level {level}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Description"
                    value={formData.description}
                    onChange={handleInputChange('description')}
                    multiline
                    rows={3}
                    placeholder="Describe the role's responsibilities..."
                  />
                </Grid>
              </Grid>

              <Divider className='tw-my-4' />

              <Typography variant='h6' className='tw-font-bold tw-mb-3'>
                Permissions
              </Typography>

              {Object.entries(availablePermissions).map(([category, permissions]) => (
                <Accordion key={category}>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant='subtitle1' className='tw-font-medium'>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <FormGroup>
                      {permissions.map((permission) => (
                        <FormControlLabel
                          key={permission}
                          control={
                            <Checkbox
                              checked={(formData.permissions[category] || []).includes(permission)}
                              onChange={handlePermissionChange(category, permission)}
                            />
                          }
                          label={permission.replace(/_/g, ' ')}
                        />
                      ))}
                    </FormGroup>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </DialogContent>

          <DialogActions className='tw-px-6 tw-pb-4'>
            <Button
              onClick={() => setIsCreateModalOpen(false)}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateRole}
              variant="contained"
              className='tw-bg-[#4DB985] hover:tw-bg-green-700'
            >
              Create Role
            </Button>
          </DialogActions>
        </Dialog>

        {/* Edit Role Modal */}
        <Dialog
          open={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle className='tw-flex tw-items-center tw-justify-between'>
            <Typography variant='h6' className='tw-font-bold'>
              Edit Role: {selectedRole?.name}
            </Typography>
            <IconButton onClick={() => setIsEditModalOpen(false)}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent>
            <Box className='tw-space-y-4 tw-pt-2'>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Role Name"
                    value={formData.name}
                    onChange={handleInputChange('name')}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Hierarchy Level</InputLabel>
                    <Select
                      value={formData.hierarchy}
                      onChange={handleInputChange('hierarchy')}
                      label="Hierarchy Level"
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((level) => (
                        <MenuItem key={level} value={level}>
                          Level {level}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Description"
                    value={formData.description}
                    onChange={handleInputChange('description')}
                    multiline
                    rows={3}
                  />
                </Grid>
              </Grid>

              <Divider className='tw-my-4' />

              <Typography variant='h6' className='tw-font-bold tw-mb-3'>
                Permissions
              </Typography>

              {Object.entries(availablePermissions).map(([category, permissions]) => (
                <Accordion key={category} defaultExpanded>
                  <AccordionSummary expandIcon={<ExpandMore />}>
                    <Typography variant='subtitle1' className='tw-font-medium'>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <FormGroup>
                      {permissions.map((permission) => (
                        <FormControlLabel
                          key={permission}
                          control={
                            <Checkbox
                              checked={(formData.permissions[category] || []).includes(permission)}
                              onChange={handlePermissionChange(category, permission)}
                            />
                          }
                          label={permission.replace(/_/g, ' ')}
                        />
                      ))}
                    </FormGroup>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </DialogContent>

          <DialogActions className='tw-px-6 tw-pb-4'>
            <Button
              onClick={() => setIsEditModalOpen(false)}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpdateRole}
              variant="contained"
              className='tw-bg-[#4DB985] hover:tw-bg-green-700'
            >
              Update Role
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default UserRolesPage;
