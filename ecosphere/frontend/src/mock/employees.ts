export interface Employee {
  id: number;
  name: string;
  department: string;
  departmentId: number;
  email: string;
  designation: string;
  esgPoints: number;
  badges: number;
  csrHours: number;
  carbonSaved: number;
  avatar: string;
}

export const employees: Employee[] = [
  { id: 1, name: 'Arun Kumar', department: 'Engineering', departmentId: 1, email: 'arun.kumar@ecosphere.tech', designation: 'Senior Developer', esgPoints: 1240, badges: 8, csrHours: 42, carbonSaved: 1.2, avatar: 'AK' },
  { id: 2, name: 'Priya Sharma', department: 'Human Resources', departmentId: 2, email: 'priya.sharma@ecosphere.tech', designation: 'HR Manager', esgPoints: 1180, badges: 7, csrHours: 56, carbonSaved: 0.9, avatar: 'PS' },
  { id: 3, name: 'Rahul Nair', department: 'Engineering', departmentId: 1, email: 'rahul.nair@ecosphere.tech', designation: 'Tech Lead', esgPoints: 1350, badges: 9, csrHours: 38, carbonSaved: 1.5, avatar: 'RN' },
  { id: 4, name: 'Divya Krishnan', department: 'Operations', departmentId: 3, email: 'divya.krishnan@ecosphere.tech', designation: 'Operations Lead', esgPoints: 1120, badges: 6, csrHours: 48, carbonSaved: 0.8, avatar: 'DK' },
  { id: 5, name: 'Karthik Raj', department: 'Finance', departmentId: 4, email: 'karthik.raj@ecosphere.tech', designation: 'Finance Analyst', esgPoints: 980, badges: 5, csrHours: 32, carbonSaved: 0.6, avatar: 'KR' },
  { id: 6, name: 'Sneha Patel', department: 'Marketing', departmentId: 5, email: 'sneha.patel@ecosphere.tech', designation: 'Marketing Specialist', esgPoints: 1050, badges: 6, csrHours: 44, carbonSaved: 0.7, avatar: 'SP' },
  { id: 7, name: 'Naveen Reddy', department: 'Engineering', departmentId: 1, email: 'naveen.reddy@ecosphere.tech', designation: 'Frontend Developer', esgPoints: 1190, badges: 7, csrHours: 36, carbonSaved: 1.1, avatar: 'NR' },
  { id: 8, name: 'Ananya Rao', department: 'Sales', departmentId: 6, email: 'ananya.rao@ecosphere.tech', designation: 'Sales Executive', esgPoints: 920, badges: 4, csrHours: 28, carbonSaved: 0.5, avatar: 'AR' },
  { id: 9, name: 'Vikram Singh', department: 'Engineering', departmentId: 1, email: 'vikram.singh@ecosphere.tech', designation: 'Backend Developer', esgPoints: 1100, badges: 6, csrHours: 40, carbonSaved: 1.0, avatar: 'VS' },
  { id: 10, name: 'Lakshmi Menon', department: 'Customer Success', departmentId: 8, email: 'lakshmi.menon@ecosphere.tech', designation: 'CS Manager', esgPoints: 1060, badges: 5, csrHours: 52, carbonSaved: 0.8, avatar: 'LM' },
  { id: 11, name: 'Aditya Joshi', department: 'Engineering', departmentId: 1, email: 'aditya.joshi@ecosphere.tech', designation: 'DevOps Engineer', esgPoints: 1010, badges: 5, csrHours: 30, carbonSaved: 0.9, avatar: 'AJ' },
  { id: 12, name: 'Meera Iyer', department: 'Administration', departmentId: 7, email: 'meera.iyer@ecosphere.tech', designation: 'Admin Manager', esgPoints: 890, badges: 4, csrHours: 34, carbonSaved: 0.4, avatar: 'MI' },
  { id: 13, name: 'Sanjay Gupta', department: 'Finance', departmentId: 4, email: 'sanjay.gupta@ecosphere.tech', designation: 'Senior Accountant', esgPoints: 870, badges: 3, csrHours: 24, carbonSaved: 0.3, avatar: 'SG' },
  { id: 14, name: 'Pooja Desai', department: 'Marketing', departmentId: 5, email: 'pooja.desai@ecosphere.tech', designation: 'Content Strategist', esgPoints: 940, badges: 5, csrHours: 38, carbonSaved: 0.6, avatar: 'PD' },
  { id: 15, name: 'Ravi Teja', department: 'Operations', departmentId: 3, email: 'ravi.teja@ecosphere.tech', designation: 'Logistics Lead', esgPoints: 1080, badges: 6, csrHours: 46, carbonSaved: 0.7, avatar: 'RT' },
  { id: 16, name: 'Kavitha Nambiar', department: 'Human Resources', departmentId: 2, email: 'kavitha.nambiar@ecosphere.tech', designation: 'Recruiter', esgPoints: 960, badges: 4, csrHours: 40, carbonSaved: 0.5, avatar: 'KN' },
  { id: 17, name: 'Deepak Verma', department: 'Sales', departmentId: 6, email: 'deepak.verma@ecosphere.tech', designation: 'Regional Sales Head', esgPoints: 850, badges: 3, csrHours: 22, carbonSaved: 0.4, avatar: 'DV' },
  { id: 18, name: 'Swathi Reddy', department: 'Engineering', departmentId: 1, email: 'swathi.reddy@ecosphere.tech', designation: 'QA Engineer', esgPoints: 1030, badges: 5, csrHours: 34, carbonSaved: 0.8, avatar: 'SRe' },
  { id: 19, name: 'Manoj Kumar', department: 'Operations', departmentId: 3, email: 'manoj.kumar@ecosphere.tech', designation: 'Facility Manager', esgPoints: 990, badges: 5, csrHours: 50, carbonSaved: 0.9, avatar: 'MK' },
  { id: 20, name: 'Nisha Agarwal', department: 'Customer Success', departmentId: 8, email: 'nisha.agarwal@ecosphere.tech', designation: 'Support Lead', esgPoints: 910, badges: 4, csrHours: 36, carbonSaved: 0.5, avatar: 'NA' },
  { id: 21, name: 'Amit Patel', department: 'Engineering', departmentId: 1, email: 'amit.patel@ecosphere.tech', designation: 'ML Engineer', esgPoints: 1160, badges: 7, csrHours: 28, carbonSaved: 1.3, avatar: 'AP' },
  { id: 22, name: 'Revathi Sundaram', department: 'Administration', departmentId: 7, email: 'revathi.sundaram@ecosphere.tech', designation: 'Office Coordinator', esgPoints: 820, badges: 3, csrHours: 30, carbonSaved: 0.3, avatar: 'RS' },
  { id: 23, name: 'Suresh Babu', department: 'Finance', departmentId: 4, email: 'suresh.babu@ecosphere.tech', designation: 'Compliance Officer', esgPoints: 940, badges: 4, csrHours: 26, carbonSaved: 0.4, avatar: 'SBe' },
  { id: 24, name: 'Gayatri Prasad', department: 'Human Resources', departmentId: 2, email: 'gayatri.prasad@ecosphere.tech', designation: 'L&D Specialist', esgPoints: 1020, badges: 5, csrHours: 42, carbonSaved: 0.6, avatar: 'GP' },
  { id: 25, name: 'Rajesh Menon', department: 'Engineering', departmentId: 1, email: 'rajesh.menon@ecosphere.tech', designation: 'Architect', esgPoints: 1280, badges: 8, csrHours: 44, carbonSaved: 1.4, avatar: 'RM' },
];
