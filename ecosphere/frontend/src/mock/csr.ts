export interface CSRActivity {
  id: number;
  name: string;
  description: string;
  category: 'community' | 'environment' | 'education' | 'health';
  location: string;
  date: string;
  seats: number;
  volunteers: number;
  csrHours: number;
  organizer: string;
  department: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  image: string;
}

export const csrActivities: CSRActivity[] = [
  { id: 1, name: 'Blood Donation Camp', description: 'Organize a blood donation camp in collaboration with the Chennai Red Cross Society. All eligible employees are encouraged to participate.', category: 'health', location: 'Chennai Office', date: '2026-07-20', seats: 80, volunteers: 62, csrHours: 4, organizer: 'Priya Sharma', department: 'Human Resources', status: 'upcoming', image: '🩸' },
  { id: 2, name: 'Beach Cleanup Drive', description: 'Collect and sort waste from Marina Beach to protect marine ecosystems. Equipment and refreshments provided.', category: 'environment', location: 'Marina Beach, Chennai', date: '2026-07-28', seats: 50, volunteers: 41, csrHours: 6, organizer: 'Divya Krishnan', department: 'Operations', status: 'upcoming', image: '🏖️' },
  { id: 3, name: 'Government School Teaching', description: 'Spend a day teaching science, math, and English to students at local government schools. Prepare interactive lessons.', category: 'education', location: 'Government Higher Secondary School, Bangalore', date: '2026-08-05', seats: 30, volunteers: 24, csrHours: 8, organizer: 'Gayatri Prasad', department: 'Human Resources', status: 'upcoming', image: '📚' },
  { id: 4, name: 'Tree Plantation at Campus', description: 'Plant native species around the Hyderabad campus. Each volunteer plants at least 3 saplings.', category: 'environment', location: 'Hyderabad Office Campus', date: '2026-07-15', seats: 60, volunteers: 55, csrHours: 5, organizer: 'Manoj Kumar', department: 'Operations', status: 'ongoing', image: '🌱' },
  { id: 5, name: 'Food Donation Drive', description: 'Prepare and distribute nutritious meals to orphanages and homeless shelters across Pune.', category: 'community', location: 'Pune City Center', date: '2026-07-10', seats: 40, volunteers: 38, csrHours: 6, organizer: 'Sanjay Gupta', department: 'Finance', status: 'completed', image: '🍲' },
  { id: 6, name: 'Lake Restoration Project', description: 'Participate in the restoration of Varthur Lake including desilting, waste removal, and planting riparian vegetation.', category: 'environment', location: 'Varthur Lake, Bangalore', date: '2026-08-12', seats: 45, volunteers: 18, csrHours: 8, organizer: 'Naveen Reddy', department: 'Engineering', status: 'upcoming', image: '🏞️' },
  { id: 7, name: 'Old Age Home Visit', description: 'Spend quality time with residents of an old age home. Bring gifts, share stories, and organize cultural activities.', category: 'community', location: 'Sri Ramakrishna Old Age Home, Chennai', date: '2026-06-25', seats: 25, volunteers: 25, csrHours: 4, organizer: 'Lakshmi Menon', department: 'Customer Success', status: 'completed', image: '🤝' },
  { id: 8, name: 'Animal Shelter Support', description: 'Help with cleaning, feeding, and caring for rescued animals at a local shelter. Provide veterinary supplies.', category: 'community', location: 'Blue Cross Animal Shelter, Chennai', date: '2026-06-18', seats: 20, volunteers: 18, csrHours: 5, organizer: 'Nisha Agarwal', department: 'Customer Success', status: 'completed', image: '🐾' },
  { id: 9, name: 'Career Guidance Camp', description: 'Guide college students on career opportunities in technology, resume building, and interview preparation.', category: 'education', location: 'Anna University, Chennai', date: '2026-08-20', seats: 35, volunteers: 12, csrHours: 6, organizer: 'Arun Kumar', department: 'Engineering', status: 'upcoming', image: '🎓' },
  { id: 10, name: 'Health Awareness Program', description: 'Conduct health screening camps and awareness sessions on diabetes, hypertension, and mental health.', category: 'health', location: 'Community Hall, Hyderabad', date: '2026-09-01', seats: 60, volunteers: 8, csrHours: 7, organizer: 'Dr. Kavitha Nambiar', department: 'Human Resources', status: 'upcoming', image: '🏥' },
];
