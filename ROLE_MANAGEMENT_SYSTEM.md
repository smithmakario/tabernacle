# Complete Role Management System

## Overview

The Tabernacle Church Management System includes a comprehensive role-based access control (RBAC) system that allows super admins to create, manage, and assign hierarchical roles with granular permissions. This system ensures proper access control and security throughout the church administration platform.

## Table of Contents

1. [Role Hierarchy](#role-hierarchy)
2. [Permission Categories](#permission-categories)
3. [Dashboard Access Control](#dashboard-access-control)
4. [System Features](#system-features)
5. [Technical Implementation](#technical-implementation)
6. [API Integration](#api-integration)
7. [Security Considerations](#security-considerations)
8. [Usage Guide](#usage-guide)

## Role Hierarchy

The system implements a 12-level hierarchical structure with Setman having the highest authority:

### 1. Setman (Level 1) - `superAdmin`
- **Authority**: Highest authority with full system access
- **Color Code**: Red (#dc2626)
- **Icon**: AdminPanelSettings
- **Permissions**: Complete access to all system features
- **Dashboard**: Full administrative dashboard with all modules

### 2. CEC Members (Level 2) - `cecAdmin`
- **Authority**: Church Executive Council with high-level access
- **Color Code**: Orange (#ea580c)
- **Icon**: Security
- **Permissions**: High-level administrative access with some restrictions
- **Dashboard**: Executive council dashboard with comprehensive overview

### 3. CMF (Level 3) - `cmfAdmin`
- **Authority**: Church Ministry Facilitator administration
- **Color Code**: Yellow (#ca8a04)
- **Icon**: Group
- **Permissions**: Ministry facilitation and coordination administration
- **Dashboard**: CMF-focused dashboard with ministry facilitation tools

### 4. Global Admin (Level 4) - `globalAdmin`
- **Authority**: Global church administration
- **Color Code**: Green (#16a34a)
- **Icon**: AdminPanelSettings
- **Permissions**: Global church oversight and management
- **Dashboard**: Global administration dashboard

### 5. SMR (Level 5) - `smrAdmin`
- **Authority**: Senior Minister Representative
- **Color Code**: Cyan (#0891b2)
- **Icon**: Security
- **Permissions**: Senior ministerial oversight
- **Dashboard**: Minister representative dashboard

### 6. Extension Admin (Level 6) - `extAdmin`
- **Authority**: Branch/Extension administration
- **Color Code**: Purple (#7c3aed)
- **Icon**: Group
- **Permissions**: Branch and extension management
- **Dashboard**: Extension administration dashboard

### 7. Associate Pastor (Level 7) - `pstAdmin`
- **Authority**: Associate Pastor with pastoral duties
- **Color Code**: Emerald (#059669)
- **Icon**: Person
- **Permissions**: Pastoral administration and member care
- **Dashboard**: Pastor-specific dashboard with pastoral tools

### 8. Ministers (Level 8) - `minAdmin`
- **Authority**: Church ministers and leaders
- **Color Code**: Red (#dc2626)
- **Icon**: Person
- **Permissions**: Ministerial duties and member oversight
- **Dashboard**: Minister dashboard with ministry tools

### 9. HOM (Level 9) - `homAdmin`
- **Authority**: Head of Ministry
- **Color Code**: Cyan (#0891b2)
- **Icon**: Group
- **Permissions**: Ministry leadership and coordination
- **Dashboard**: Ministry head dashboard

### 10. AHOM (Level 10) - `ahomAdmin`
- **Authority**: Assistant Head of Ministry
- **Color Code**: Yellow (#ca8a04)
- **Icon**: Group
- **Permissions**: Assistant ministry leadership
- **Dashboard**: Assistant ministry dashboard

### 11. Stewards (Level 11) - `stewards`
- **Authority**: Church stewards and volunteers
- **Color Code**: Gray (#6b7280)
- **Icon**: Person
- **Permissions**: Limited administrative access
- **Dashboard**: Steward dashboard with volunteer tools

### 12. Members (Level 12) - `members`
- **Authority**: Regular church members
- **Color Code**: Gray (#6b7280)
- **Icon**: Person
- **Permissions**: Basic member access
- **Dashboard**: Member dashboard with personal tools

## Permission Categories

### Dashboard Permissions
Control access to different dashboard views and features:

- `full_access` - Complete dashboard access (Setman, CEC)
- `ministry_facilitation` - CMF-specific dashboard for ministry coordination
- `global_overview` - Global admin dashboard
- `minister_dashboard` - Minister-specific dashboard
- `extension_dashboard` - Extension admin dashboard
- `pastor_dashboard` - Pastor-specific dashboard
- `ministry_dashboard` - Ministry head dashboard
- `steward_dashboard` - Steward dashboard
- `member_dashboard` - Member dashboard

### User Management
Control user account operations:

- `create` - Create new user accounts
- `read` - View user information
- `update` - Modify user data
- `delete` - Remove user accounts
- `manage_roles` - Assign and change user roles

### Events Management
Control event creation and management:

- `create` - Create new events
- `read` - View event information
- `update` - Modify event details
- `delete` - Remove events
- `publish` - Publish/unpublish events

### Branches Management
Control branch and extension operations:

- `create` - Create new branches/extensions
- `read` - View branch information
- `update` - Modify branch data
- `delete` - Remove branches
- `manage` - Full branch management
- `update_own` - Update only own branch

### Members Management
Control member data operations:

- `create` - Add new members
- `read` - View member information
- `update` - Modify member data
- `delete` - Remove members
- `manage` - Full member management
- `read_limited` - Limited member access
- `read_own` - View only own profile

### Reports & Analytics
Control report generation and viewing:

- `view_all` - Access to all reports
- `generate` - Create new reports
- `export` - Export report data
- `view_ministry_reports` - CMF-specific ministry facilitation reports
- `view_global` - Global reports
- `view_minister_reports` - Minister reports
- `view_extension` - Extension reports
- `view_pastor_reports` - Pastor reports
- `view_ministry` - Ministry reports
- `view_basic` - Basic reports

### System Settings
Control system configuration access:

- `system_config` - Full system configuration
- `role_management` - Manage roles and permissions
- `permissions` - Permission management
- `basic_config` - Basic configuration access

## Dashboard Access Control

### Hierarchical Access
The system implements strict hierarchical access control where:

1. **Higher-level roles** can access all features available to lower-level roles
2. **Lower-level roles** cannot access features restricted to higher levels
3. **Dashboard visibility** is dynamically determined based on user permissions
4. **Feature availability** is controlled by permission checks throughout the application

### Role-Specific Dashboards

#### Setman Dashboard
- Complete system overview
- All administrative modules
- User management interface
- System configuration tools
- Advanced reporting and analytics

#### CEC Dashboard
- Executive overview
- High-level reporting
- User management (limited)
- Event and branch oversight
- Strategic planning tools

#### CMF Dashboard
- Ministry facilitation overview
- Ministry coordination tools
- Facilitator management interface
- CMF reporting and analytics
- Ministry engagement tools

#### Minister Dashboards
- Ministry-specific overview
- Member management tools
- Event coordination
- Ministry reporting
- Pastoral care tools

#### Extension Admin Dashboard
- Branch management interface
- Extension-specific reporting
- Member oversight for assigned branches
- Event management for extensions

#### Member Dashboard
- Personal profile management
- Event participation
- Basic reporting access
- Communication tools

## System Features

### Role Management Interface
- **Visual Role Cards**: Each role displayed with distinctive icons and colors
- **Hierarchy Visualization**: Clear level indicators and organizational structure
- **Permission Overview**: Expandable permission categories with detailed breakdowns
- **Quick Actions**: Edit and delete functionality for each role

### Create/Edit Role Modals
- **Role Configuration**: Name, description, and hierarchy level assignment
- **Permission Assignment**: Organized accordion interface for granular permission control
- **Form Validation**: Comprehensive validation for role creation and updates
- **User-Friendly Interface**: Intuitive permission selection with checkboxes

### Permission Management
- **Granular Control**: Fine-grained permission assignment for each role
- **Category Organization**: Permissions grouped by functional areas
- **Bulk Assignment**: Ability to assign multiple permissions at once
- **Permission Inheritance**: Lower roles inherit appropriate permissions from higher roles

## Technical Implementation

### Frontend Architecture
- **React Components**: Modular component structure for role management
- **Material-UI**: Professional interface components and styling
- **State Management**: React hooks for managing role and permission state
- **Responsive Design**: Mobile-friendly interface across all devices

### Data Structure
```javascript
const roleDefinitions = {
  roleCode: {
    name: 'Role Name',
    code: 'roleCode',
    hierarchy: 1,
    icon: IconComponent,
    color: '#colorCode',
    description: 'Role description',
    permissions: {
      category: ['permission1', 'permission2']
    }
  }
};
```

### Permission Checking
```javascript
// Example permission check
const hasPermission = (userRole, category, permission) => {
  const role = roleDefinitions[userRole];
  return role?.permissions[category]?.includes(permission) || false;
};
```

## API Integration

### Role Management Endpoints
```
GET    /api/roles              - Get all roles
POST   /api/roles              - Create new role
PUT    /api/roles/:id          - Update role
DELETE /api/roles/:id          - Delete role
GET    /api/roles/:id/permissions - Get role permissions
PUT    /api/roles/:id/permissions - Update role permissions
```

### User Role Assignment
```
GET    /api/users/:id/role     - Get user role
PUT    /api/users/:id/role     - Assign role to user
POST   /api/users/:id/permissions - Check user permissions
```

## Security Considerations

### Access Control
- **Hierarchical Validation**: Lower roles cannot access higher-level features
- **Permission Verification**: All actions validated against user permissions
- **Session Management**: Secure session handling with role-based access
- **API Security**: Protected endpoints with role-based authentication

### Data Protection
- **Role Isolation**: Users can only access data appropriate to their role
- **Audit Logging**: All role changes and permission modifications logged
- **Data Encryption**: Sensitive role and permission data encrypted
- **Backup & Recovery**: Regular backups of role and permission configurations

## Usage Guide

### For Super Admins

#### Creating a New Role
1. Navigate to Role Management page
2. Click "Create Role" button
3. Fill in role details (name, description, hierarchy level)
4. Select appropriate permissions from accordion sections
5. Click "Create Role" to save

#### Editing Existing Roles
1. Find the role card in the roles grid
2. Click "Edit" button
3. Modify role details or permissions as needed
4. Click "Update Role" to save changes

#### Managing Permissions
1. Open role edit modal
2. Expand relevant permission categories
3. Check/uncheck specific permissions
4. Save changes to apply new permissions

### For System Administrators

#### Role Assignment
1. Access user management interface
2. Select user to assign role
3. Choose appropriate role from dropdown
4. Save changes to apply role

#### Permission Verification
1. Use permission checking functions in code
2. Verify user permissions before showing features
3. Implement proper error handling for unauthorized access

### Best Practices

#### Role Design
- **Principle of Least Privilege**: Assign minimum necessary permissions
- **Role Clarity**: Use clear, descriptive role names and descriptions
- **Hierarchy Consistency**: Maintain logical hierarchy structure
- **Permission Grouping**: Organize permissions by functional areas

#### Security Implementation
- **Regular Audits**: Periodically review role assignments and permissions
- **Access Monitoring**: Monitor role usage and access patterns
- **Documentation**: Maintain up-to-date role and permission documentation
- **Testing**: Regularly test permission boundaries and access controls

## Support and Maintenance

### Regular Maintenance Tasks
- Review and update role permissions quarterly
- Audit user role assignments monthly
- Update role descriptions as organizational structure changes
- Monitor system logs for unauthorized access attempts

### Troubleshooting
- **Permission Issues**: Check role assignments and permission configurations
- **Access Problems**: Verify user role and hierarchy level
- **System Errors**: Review role definition syntax and structure
- **Performance Issues**: Optimize permission checking and role queries

## Conclusion

The Complete Role Management System provides a robust, scalable solution for managing user access and permissions within the Tabernacle Church Management System. With its hierarchical structure, granular permissions, and comprehensive management interface, it ensures proper security and access control while maintaining ease of use for administrators.

For technical support or questions about the role management system, please contact the system administrators or refer to the technical documentation.
