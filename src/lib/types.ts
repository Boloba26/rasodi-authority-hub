export interface Case {
  id: string;
  title: string;
  description: string;
  date: string;
  parties: string[];
  status: 'Pending' | 'In Progress' | 'Resolved';
  outcome?: string;
}

export interface AttendanceRecord {
  id: string;
  meetingDate: string;
  meetingType: 'Executive' | 'Community';
  attendees: { personId: string; present: boolean }[];
}

export interface Person {
  id: string;
  fullName: string;
  idNumber: string;
  phone: string;
  address: string;
  role: 'Member' | 'Executive' | 'Chief' | 'Elder';
}

export interface Property {
  id: string;
  ownerId: string;
  plotNumber: string;
  propertyType: 'Residential' | 'Commercial' | 'Agricultural';
  registeredDate: string;
}

export interface CensusData {
  id: string;
  personId: string;
  householdCount: number;
  sensorId?: string; // For the "sensors" requirement
  lastUpdated: string;
}