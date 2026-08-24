export const INITIAL_BOOKINGS = [
  {
    id: 'BK-8901',
    userName: 'Sarah Jenkins',
    userEmail: 'sarah.j@enterprise.io',
    userRole: 'Product Lead',
    resourceName: 'Focus Pod 4A (Quiet Zone)',
    resourceType: 'Desk',
    date: '2026-08-25',
    timeSlot: '09:00 AM - 01:00 PM',
    duration: '4 hrs',
    status: 'Confirmed',
    equipment: ['4K Monitor', 'Standing Desk', 'Noise Cancelling'],
    aiGenerated: false
  },
  {
    id: 'BK-8902',
    userName: 'Alex Rivera',
    userEmail: 'alex.r@enterprise.io',
    userRole: 'Engineering Manager',
    resourceName: 'Conference Room Apollo (12 seats)',
    resourceType: 'Meeting Room',
    date: '2026-08-25',
    timeSlot: '02:00 PM - 04:30 PM',
    duration: '2.5 hrs',
    status: 'In-Progress',
    equipment: ['Dual Display', 'Polycom AV', 'Whiteboard'],
    aiGenerated: true
  },
  {
    id: 'BK-8903',
    userName: 'Elena Rostova',
    userEmail: 'elena.r@enterprise.io',
    userRole: 'UX Designer',
    resourceName: 'Collaborative Hub Beta',
    resourceType: 'Desk',
    date: '2026-08-26',
    timeSlot: '10:00 AM - 06:00 PM',
    duration: '8 hrs',
    status: 'Confirmed',
    equipment: ['Apple Studio Display', 'Ergo Chair'],
    aiGenerated: true
  },
  {
    id: 'BK-8904',
    userName: 'Marcus Chen',
    userEmail: 'marcus.c@enterprise.io',
    userRole: 'Data Scientist',
    resourceName: 'Executive Boardroom Sigma',
    resourceType: 'Meeting Room',
    date: '2026-08-27',
    timeSlot: '11:00 AM - 12:30 PM',
    duration: '1.5 hrs',
    status: 'Pending',
    equipment: ['4K Projector', 'Telepresence', 'Mic Array'],
    aiGenerated: false
  }
];

export const WORKSPACE_INVENTORY = [
  {
    id: 'res-1',
    name: 'Executive Boardroom Sigma',
    type: 'Meeting Room',
    capacity: 16,
    floor: 'Floor 4 - Executive Wing',
    noiseLevel: 'Silent / Soundproof',
    amenities: ['4K Projector', 'Telepresence', 'Mic Array', 'Digital Whiteboard'],
    matchScore: 98,
    ratePerHour: '$45/hr'
  },
  {
    id: 'res-2',
    name: 'Apollo Collaboration Suite',
    type: 'Meeting Room',
    capacity: 8,
    floor: 'Floor 3 - Innovation Lab',
    noiseLevel: 'Moderate / Collaborative',
    amenities: ['Dual Display', 'Whiteboard', 'Polycom AV'],
    matchScore: 94,
    ratePerHour: '$30/hr'
  },
  {
    id: 'res-3',
    name: 'Zenith Focus Pod 7B',
    type: 'Desk',
    capacity: 1,
    floor: 'Floor 2 - Deep Work Zone',
    noiseLevel: 'Ultra Quiet',
    amenities: ['Standing Desk', 'Dual 4K Displays', 'Ergonomic Chair', 'USB-C Dock'],
    matchScore: 99,
    ratePerHour: '$15/hr'
  },
  {
    id: 'res-4',
    name: 'Open Studio Desk 14',
    type: 'Desk',
    capacity: 1,
    floor: 'Floor 1 - Main Atrium',
    noiseLevel: 'Active / Energetic',
    amenities: ['Single 27" Display', 'Power Strip', 'Locker Access'],
    matchScore: 88,
    ratePerHour: '$10/hr'
  }
];
