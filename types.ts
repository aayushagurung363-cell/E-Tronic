
export interface User {
  name: string;
  email: string;
  age: number;
  area: string;
}

export interface VolunteerOpportunity {
  id: string;
  title: string;
  location: string;
  date: string;
  description: string;
  category: 'Tree Planting' | 'Cleanup' | 'Education' | 'Policy';
  joined: boolean;
}

export interface Complaint {
  id: string;
  title: string;
  location: string;
  timestamp: string;
  description: string;
  status: 'Pending' | 'Investigating' | 'Resolved';
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface DailyAction {
  id: string;
  label: string;
  points: number;
  completed: boolean;
  icon: string;
}

export type PageType = 'Home' | 'Dashboard' | 'Progress' | 'Reviews' | 'Auth';
export type DashboardFeature = 'Volunteer' | 'Chat' | 'Complain' | 'Assistant';
