// Dashboard Configuration for Role-Based Access Control
// Defines what each role sees on their dashboard

export const dashboardConfig = {
  // Setman/CEC Dashboard Configuration
  setman: {
    roleCode: 'superAdmin',
    dashboardTitle: 'Setman Dashboard',
    widgets: [
      {
        id: 'events',
        title: 'Events',
        type: 'events_list',
        size: 'large',
        permissions: ['events.read']
      },
      {
        id: 'service_report',
        title: 'Service Report',
        type: 'service_report',
        size: 'medium',
        permissions: ['reports.view_all']
      },
      {
        id: 'stewardship_pie_chart',
        title: 'Stewardship Strength Across Branches',
        type: 'pie_chart',
        size: 'medium',
        dataType: 'stewardship_by_branches',
        permissions: ['reports.view_all']
      },
      {
        id: 'total_outreach',
        title: 'Total Number of Outreach',
        type: 'stat_card',
        size: 'small',
        dataType: 'outreach_count',
        permissions: ['reports.view_all']
      },
      {
        id: 'leverage_fellowships',
        title: 'Total Number of Leverage Fellowships',
        type: 'stat_card',
        size: 'small',
        dataType: 'fellowship_count',
        permissions: ['reports.view_all']
      },
      {
        id: 'past_events_report',
        title: 'Report on Past Events',
        type: 'events_report',
        size: 'large',
        dataType: 'past_events',
        permissions: ['reports.view_all']
      },
      {
        id: 'total_guests',
        title: 'Total Guests',
        type: 'stat_card',
        size: 'small',
        dataType: 'guest_count',
        permissions: ['reports.view_all']
      }
    ]
  },

  cecMembers: {
    roleCode: 'cecAdmin',
    dashboardTitle: 'CEC Dashboard',
    widgets: [
      {
        id: 'events',
        title: 'Events',
        type: 'events_list',
        size: 'large',
        permissions: ['events.read']
      },
      {
        id: 'service_report',
        title: 'Service Report',
        type: 'service_report',
        size: 'medium',
        permissions: ['reports.view_all']
      },
      {
        id: 'stewardship_pie_chart',
        title: 'Stewardship Strength Across Branches',
        type: 'pie_chart',
        size: 'medium',
        dataType: 'stewardship_by_branches',
        permissions: ['reports.view_all']
      },
      {
        id: 'total_outreach',
        title: 'Total Number of Outreach',
        type: 'stat_card',
        size: 'small',
        dataType: 'outreach_count',
        permissions: ['reports.view_all']
      },
      {
        id: 'leverage_fellowships',
        title: 'Total Number of Leverage Fellowships',
        type: 'stat_card',
        size: 'small',
        dataType: 'fellowship_count',
        permissions: ['reports.view_all']
      },
      {
        id: 'past_events_report',
        title: 'Report on Past Events',
        type: 'events_report',
        size: 'large',
        dataType: 'past_events',
        permissions: ['reports.view_all']
      },
      {
        id: 'total_guests',
        title: 'Total Guests',
        type: 'stat_card',
        size: 'small',
        dataType: 'guest_count',
        permissions: ['reports.view_all']
      }
    ]
  },

  // SMR Dashboard Configuration
  smr: {
    roleCode: 'smrAdmin',
    dashboardTitle: 'SMR Dashboard',
    widgets: [
      {
        id: 'total_members',
        title: 'Total Members',
        type: 'stat_card',
        size: 'small',
        dataType: 'member_count',
        permissions: ['members.read']
      },
      {
        id: 'guest_new_members',
        title: 'Guest / New Members',
        type: 'stat_card',
        size: 'small',
        dataType: 'guest_new_member_count',
        permissions: ['members.read']
      },
      {
        id: 'stewards',
        title: 'Stewards',
        type: 'stat_card',
        size: 'small',
        dataType: 'steward_count',
        permissions: ['members.read']
      },
      {
        id: 'transfers',
        title: 'Transfers',
        type: 'stat_card',
        size: 'small',
        dataType: 'transfer_count',
        permissions: ['members.read']
      },
      {
        id: 'postings',
        title: 'Postings',
        type: 'stat_card',
        size: 'small',
        dataType: 'posting_count',
        permissions: ['members.read']
      },
      {
        id: 'stewards_vs_members_pie',
        title: 'Stewards vs Members',
        type: 'pie_chart',
        size: 'medium',
        dataType: 'stewards_vs_members',
        permissions: ['members.read']
      },
      {
        id: 'members_per_service_chart',
        title: 'Members Per Service Chart',
        type: 'bar_chart',
        size: 'large',
        dataType: 'members_per_service',
        permissions: ['reports.view_minister_reports']
      },
      {
        id: 'events_and_requests',
        title: 'Events and Event Requests',
        type: 'events_with_requests',
        size: 'large',
        eventTypes: ['thanksgiving', 'baby_dedication', 'car_dedication', 'house_dedication', 'child_naming', 'wedding', 'marriage_blessing', 'burial'],
        permissions: ['events.read']
      }
    ]
  },

  // Extension Admin Dashboard Configuration
  extAdmin: {
    roleCode: 'extAdmin',
    dashboardTitle: 'Extension Admin Dashboard',
    widgets: [
      {
        id: 'total_members',
        title: 'Total Members',
        type: 'stat_card',
        size: 'small',
        dataType: 'member_count',
        permissions: ['members.read']
      },
      {
        id: 'guest_new_members',
        title: 'Guest / New Members',
        type: 'stat_card',
        size: 'small',
        dataType: 'guest_new_member_count',
        permissions: ['members.read']
      },
      {
        id: 'stewards',
        title: 'Stewards',
        type: 'stat_card',
        size: 'small',
        dataType: 'steward_count',
        permissions: ['members.read']
      },
      {
        id: 'transfers_to_church',
        title: 'Transfers to Church',
        type: 'stat_card',
        size: 'small',
        dataType: 'transfer_to_church_count',
        permissions: ['members.read']
      },
      {
        id: 'postings_to_church',
        title: 'Postings to Church',
        type: 'stat_card',
        size: 'small',
        dataType: 'posting_to_church_count',
        permissions: ['members.read']
      },
      {
        id: 'stewards_vs_members_pie',
        title: 'Stewards vs Members',
        type: 'pie_chart',
        size: 'medium',
        dataType: 'stewards_vs_members',
        permissions: ['members.read']
      },
      {
        id: 'members_per_service_chart',
        title: 'Members Per Service Chart',
        type: 'bar_chart',
        size: 'large',
        dataType: 'members_per_service',
        permissions: ['reports.view_extension']
      },
      {
        id: 'events_and_requests',
        title: 'Events and Event Requests',
        type: 'events_with_requests',
        size: 'large',
        eventTypes: ['thanksgiving', 'baby_dedication', 'car_dedication', 'house_dedication', 'child_naming', 'wedding', 'marriage_blessing', 'burial'],
        permissions: ['events.read']
      },
      {
        id: 'service_report_button',
        title: 'Service Report',
        type: 'action_button',
        size: 'small',
        action: 'add_service_report',
        permissions: ['reports.generate']
      },
      {
        id: 'announcements',
        title: 'Announcements',
        type: 'announcements_with_views',
        size: 'medium',
        showViews: true,
        permissions: ['announcements.read']
      },
      {
        id: 'announcement_add_button',
        title: 'Add Announcement',
        type: 'action_button',
        size: 'small',
        action: 'add_announcement',
        permissions: ['announcements.create']
      }
    ]
  },

  // Ministry Admin Dashboard Configuration (HOM, AHOM, Pastor, Minister)
  ministryAdmin: {
    roleCode: ['homAdmin', 'ahomAdmin', 'pstAdmin', 'minAdmin'],
    dashboardTitle: 'Ministry Dashboard',
    widgets: [
      {
        id: 'total_ministry_members',
        title: 'Total Ministry Members',
        type: 'stat_card',
        size: 'small',
        dataType: 'ministry_member_count',
        permissions: ['members.read']
      },
      {
        id: 'transfers_to_ministry',
        title: 'Transfers to Ministry',
        type: 'stat_card',
        size: 'small',
        dataType: 'transfer_to_ministry_count',
        permissions: ['members.read']
      },
      {
        id: 'postings_to_ministry',
        title: 'Postings to Ministry',
        type: 'stat_card',
        size: 'small',
        dataType: 'posting_to_ministry_count',
        permissions: ['members.read']
      },
      {
        id: 'upcoming_events',
        title: 'Upcoming Events',
        type: 'upcoming_events',
        size: 'medium',
        permissions: ['events.read']
      },
      {
        id: 'announcements',
        title: 'Announcements',
        type: 'announcements_list',
        size: 'medium',
        permissions: ['announcements.read']
      },
      {
        id: 'stewards_attendance',
        title: 'Stewards Attendance',
        type: 'attendance_chart',
        size: 'large',
        dataType: 'stewards_attendance',
        permissions: ['members.read']
      }
    ]
  },

  // Default fallback for other roles
  default: {
    roleCode: ['cmfAdmin', 'globalAdmin', 'stewards', 'members'],
    dashboardTitle: 'Dashboard',
    widgets: [
      {
        id: 'welcome_message',
        title: 'Welcome',
        type: 'welcome_card',
        size: 'large',
        permissions: []
      }
    ]
  }
};

// Helper function to get dashboard config for a role
export const getDashboardConfig = (roleCode) => {
  // Check if role matches any specific configuration
  for (const [key, config] of Object.entries(dashboardConfig)) {
    if (config.roleCode === roleCode || 
        (Array.isArray(config.roleCode) && config.roleCode.includes(roleCode))) {
      return config;
    }
  }
  
  // Return default configuration
  return dashboardConfig.default;
};

// Helper function to check if user has permission for a widget
export const hasWidgetPermission = (userPermissions, widgetPermissions) => {
  if (!widgetPermissions || widgetPermissions.length === 0) return true;
  
  return widgetPermissions.some(permission => 
    userPermissions.includes(permission)
  );
};

// Widget type definitions
export const widgetTypes = {
  stat_card: 'Statistical information card',
  pie_chart: 'Pie chart visualization',
  bar_chart: 'Bar chart visualization',
  events_list: 'List of events',
  events_with_requests: 'Events with request functionality',
  upcoming_events: 'Upcoming events list',
  service_report: 'Service report display',
  events_report: 'Events report with history',
  announcements_list: 'List of announcements',
  announcements_with_views: 'Announcements with view counts',
  attendance_chart: 'Attendance visualization chart',
  action_button: 'Action button for specific operations',
  welcome_card: 'Welcome message card'
};

// Event types for event requests
export const eventTypes = {
  thanksgiving: 'Thanksgiving',
  baby_dedication: 'Baby Dedication',
  car_dedication: 'Car Dedication',
  house_dedication: 'House Dedication',
  child_naming: 'Child Naming',
  wedding: 'Wedding',
  marriage_blessing: 'Marriage Blessing',
  burial: 'Burial'
};

export default dashboardConfig;

