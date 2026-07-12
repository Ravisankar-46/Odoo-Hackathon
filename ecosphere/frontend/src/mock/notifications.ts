export interface Notification {
  id: number;
  type: 'achievement' | 'reminder' | 'update' | 'alert' | 'info';
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: string;
}

export const notifications: Notification[] = [
  { id: 1, type: 'achievement', title: 'Badge Earned!', message: 'Congratulations! You earned the Green Starter badge.', time: '10 min ago', read: false, icon: '🌱' },
  { id: 2, type: 'update', title: 'CSR Registration Approved', message: 'Your registration for Beach Cleanup Drive has been approved.', time: '25 min ago', read: false, icon: '✅' },
  { id: 3, type: 'reminder', title: 'New Challenge Tomorrow', message: 'Cycle To Office Week starts tomorrow. Get ready!', time: '1 hour ago', read: false, icon: '🚲' },
  { id: 4, type: 'achievement', title: 'Reward Redeemed', message: 'You successfully redeemed Coffee Voucher for 200 points.', time: '2 hours ago', read: true, icon: '☕' },
  { id: 5, type: 'alert', title: 'Policy Acknowledgement Pending', message: 'Please acknowledge the Waste Management Policy before July 15.', time: '3 hours ago', read: false, icon: '📋' },
  { id: 6, type: 'info', title: 'Department Score Updated', message: 'Engineering department ESG score increased to 91.', time: '4 hours ago', read: true, icon: '📊' },
  { id: 7, type: 'achievement', title: 'Milestone Reached', message: 'You have completed 5 challenges this quarter!', time: '5 hours ago', read: true, icon: '🏆' },
  { id: 8, type: 'reminder', title: 'Weekly Carbon Log', message: 'Don\'t forget to log your carbon-saving activities for this week.', time: '6 hours ago', read: true, icon: '🌍' },
  { id: 9, type: 'update', title: 'New Reward Available', message: 'Kindle Paperwhite has been added to the rewards catalog.', time: '8 hours ago', read: true, icon: '📖' },
  { id: 10, type: 'info', title: 'Company ESG Score', message: 'EcoSphere ESG score improved to 84/100 this quarter.', time: '1 day ago', read: true, icon: '📈' },
  { id: 11, type: 'alert', title: 'Goal Deadline Approaching', message: 'Reduce Office Electricity goal deadline is September 30.', time: '1 day ago', read: true, icon: '⏰' },
  { id: 12, type: 'achievement', title: 'Top Performer', message: 'You are in the top 10% ESG performers this month!', time: '2 days ago', read: true, icon: '⭐' },
  { id: 13, type: 'update', title: 'Challenge Completed', message: 'Energy Saving Week challenge has been completed. Great work!', time: '2 days ago', read: true, icon: '⚡' },
  { id: 14, type: 'reminder', title: 'Tree Plantation Drive', message: 'Tree Plantation at Campus event is on July 15. Register now!', time: '3 days ago', read: true, icon: '🌱' },
  { id: 15, type: 'info', title: 'Monthly ESG Report', message: 'June 2026 ESG report is now available in the dashboard.', time: '3 days ago', read: true, icon: '📊' },
  { id: 16, type: 'achievement', title: 'Badge Progress', message: 'You are 80% towards earning the Tree Champion badge.', time: '4 days ago', read: true, icon: '🌳' },
  { id: 17, type: 'alert', title: 'Low Stock Alert', message: 'Smart Watch reward stock is running low. Only 8 left!', time: '4 days ago', read: true, icon: '⌚' },
  { id: 18, type: 'update', title: 'Policy Updated', message: 'Remote Work Policy has been updated to version 3.0.', time: '5 days ago', read: true, icon: '📝' },
  { id: 19, type: 'info', title: 'Team Activity', message: '12 team members joined the Zero Plastic Challenge.', time: '5 days ago', read: true, icon: '👥' },
  { id: 20, type: 'reminder', title: 'Quarterly Review', message: 'Q2 2026 ESG review meeting scheduled for July 18.', time: '6 days ago', read: true, icon: '📅' },
];

export interface Activity {
  id: number;
  time: string;
  employee: string;
  employeeAvatar: string;
  action: string;
  target: string;
  icon: string;
}

export const recentActivities: Activity[] = [
  { id: 1, time: '09:00 AM', employee: 'Priya Sharma', employeeAvatar: 'PS', action: 'completed', target: 'Zero Plastic Challenge', icon: '♻️' },
  { id: 2, time: '09:45 AM', employee: 'Rahul Nair', employeeAvatar: 'RN', action: 'earned', target: 'CSR Hero Badge', icon: '🦸' },
  { id: 3, time: '10:20 AM', employee: 'Engineering Dept', employeeAvatar: 'E', action: 'crossed ESG score', target: '91 points', icon: '📈' },
  { id: 4, time: '11:15 AM', employee: 'Tree Plantation Drive', employeeAvatar: '🌱', action: 'registrations opened for', target: 'Hyderabad Campus', icon: '🌳' },
  { id: 5, time: '12:30 PM', employee: 'Ananya Rao', employeeAvatar: 'AR', action: 'redeemed', target: 'Amazon Gift Card', icon: '🎁' },
  { id: 6, time: '01:15 PM', employee: 'Naveen Reddy', employeeAvatar: 'NR', action: 'joined', target: 'Green Commute Month', icon: '🌿' },
  { id: 7, time: '02:00 PM', employee: 'Sneha Patel', employeeAvatar: 'SP', action: 'acknowledged', target: 'Waste Management Policy', icon: '📋' },
  { id: 8, time: '03:30 PM', employee: 'Vikram Singh', employeeAvatar: 'VS', action: 'logged', target: '4.2 kg carbon saved', icon: '🌍' },
];
