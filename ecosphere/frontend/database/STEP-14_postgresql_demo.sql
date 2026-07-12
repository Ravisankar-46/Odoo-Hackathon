-- EcoSphere ESG Demo Database
-- STEP 14: Frontend Login and Demo System
-- Database: ecosphere_demo
-- This script creates demo records matching the frontend mock data
-- For demonstration purposes only (SQLTools)

-- Drop existing tables if they exist
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS carbon_records CASCADE;
DROP TABLE IF EXISTS rewards CASCADE;
DROP TABLE IF EXISTS badges CASCADE;
DROP TABLE IF EXISTS policies CASCADE;
DROP TABLE IF EXISTS csr_activities CASCADE;
DROP TABLE IF EXISTS challenges CASCADE;
DROP TABLE IF EXISTS goals CASCADE;
DROP TABLE IF EXISTS departments CASCADE;
DROP TABLE IF EXISTS employees CASCADE;

-- Employees table
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    employee_id VARCHAR(20) UNIQUE NOT NULL,
    employee_name VARCHAR(100) NOT NULL,
    department VARCHAR(50) NOT NULL,
    role VARCHAR(30) NOT NULL,
    designation VARCHAR(100),
    email VARCHAR(100),
    esg_points INTEGER DEFAULT 0,
    company VARCHAR(100) DEFAULT 'EcoSphere Technologies Pvt Ltd'
);

INSERT INTO employees (employee_id, employee_name, department, role, designation, email, esg_points) VALUES
('EMP001', 'Ravi Kumar', 'Engineering', 'Employee', 'Software Engineer', 'ravi.kumar@ecosphere.tech', 1250),
('EMP010', 'Priya Sharma', 'Human Resources', 'ESG Manager', 'ESG Manager', 'priya.sharma@ecosphere.tech', 1180),
('EMP020', 'Arun Prakash', 'Administration', 'Administrator', 'System Administrator', 'arun.prakash@ecosphere.tech', 900),
('EMP100', 'Ananya Rao', 'Executive', 'CEO', 'Chief Executive Officer', 'ananya.rao@ecosphere.tech', 0),
('EMP002', 'Divya Krishnan', 'Operations', 'Employee', 'Operations Lead', 'divya.krishnan@ecosphere.tech', 980),
('EMP003', 'Meera Iyer', 'Administration', 'Employee', 'Admin Coordinator', 'meera.iyer@ecosphere.tech', 750),
('EMP004', 'Ravi Teja', 'Operations', 'Employee', 'Logistics Manager', 'ravi.teja@ecosphere.tech', 820),
('EMP005', 'Manoj Kumar', 'Operations', 'Employee', 'Facility Manager', 'manoj.kumar@ecosphere.tech', 670),
('EMP006', 'Kavitha Nambiar', 'Human Resources', 'Employee', 'HR Executive', 'kavitha.nambiar@ecosphere.tech', 1100),
('EMP007', 'Arun Kumar', 'Engineering', 'Employee', 'Senior Engineer', 'arun.kumar@ecosphere.tech', 890),
('EMP008', 'Sanjay Gupta', 'Finance', 'Employee', 'Finance Analyst', 'sanjay.gupta@ecosphere.tech', 540),
('EMP009', 'Lakshmi Menon', 'Marketing', 'Employee', 'Marketing Manager', 'lakshmi.menon@ecosphere.tech', 720),
('EMP011', 'Naveen Reddy', 'Engineering', 'Employee', 'DevOps Engineer', 'naveen.reddy@ecosphere.tech', 630),
('EMP012', 'Gayatri Prasad', 'Human Resources', 'Employee', 'HR Coordinator', 'gayatri.prasad@ecosphere.tech', 580),
('EMP013', 'Nisha Agarwal', 'Marketing', 'Employee', 'Brand Manager', 'nisha.agarwal@ecosphere.tech', 690),
('EMP014', 'Rahul Verma', 'Finance', 'Employee', 'Accountant', 'rahul.verma@ecosphere.tech', 460),
('EMP015', 'Sneha Kapoor', 'Engineering', 'Employee', 'Frontend Developer', 'sneha.kapoor@ecosphere.tech', 780),
('EMP016', 'Vikram Singh', 'Sustainability', 'Employee', 'Sustainability Analyst', 'vikram.singh@ecosphere.tech', 920),
('EMP017', 'Pooja Patel', 'Finance', 'Employee', 'Financial Controller', 'pooja.patel@ecosphere.tech', 510),
('EMP018', 'Ajay Deshmukh', 'Operations', 'Employee', 'Supply Chain Manager', 'ajay.deshmukh@ecosphere.tech', 440),
('EMP019', 'Deepa Nair', 'Human Resources', 'Employee', 'Talent Acquisition', 'deepa.nair@ecosphere.tech', 670),
('EMP021', 'Karthik Rajan', 'Engineering', 'Employee', 'Backend Developer', 'karthik.rajan@ecosphere.tech', 710),
('EMP022', 'Anjali Mehta', 'Marketing', 'Employee', 'Content Strategist', 'anjali.mehta@ecosphere.tech', 590),
('EMP023', 'Suresh Babu', 'Operations', 'Employee', 'Warehouse Manager', 'suresh.babu@ecosphere.tech', 380),
('EMP024', 'Ritu Agarwal', 'Sustainability', 'Employee', 'Environmental Analyst', 'ritu.agarwal@ecosphere.tech', 850),
('EMP025', 'Mohan Das', 'Administration', 'Employee', 'Office Manager', 'mohan.das@ecosphere.tech', 420);

-- Departments table
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    employee_count INTEGER DEFAULT 0,
    esg_score INTEGER DEFAULT 0,
    color VARCHAR(20)
);

INSERT INTO departments (name, employee_count, esg_score, color) VALUES
('Engineering', 5, 92, '#10b981'),
('Human Resources', 4, 88, '#3b82f6'),
('Administration', 3, 81, '#8b5cf6'),
('Executive', 1, 90, '#14b8a6'),
('Operations', 5, 86, '#06b6d4'),
('Finance', 3, 79, '#f59e0b'),
('Marketing', 3, 84, '#ec4899'),
('Sustainability', 2, 95, '#22c55e');

-- Goals table
CREATE TABLE goals (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(30) NOT NULL,
    owner VARCHAR(100),
    department VARCHAR(50),
    target NUMERIC NOT NULL,
    current NUMERIC DEFAULT 0,
    unit VARCHAR(20),
    deadline DATE,
    status VARCHAR(20) DEFAULT 'on-track',
    priority VARCHAR(10) DEFAULT 'medium'
);

INSERT INTO goals (name, description, category, owner, department, target, current, unit, deadline, status, priority) VALUES
('Reduce Office Electricity by 15%', 'Implement energy-efficient lighting and equipment upgrades across all office locations.', 'environmental', 'Divya Krishnan', 'Operations', 15, 11.2, '%', '2026-09-30', 'on-track', 'high'),
('Paperless Documentation', 'Transition 90% of internal documentation to digital formats.', 'environmental', 'Meera Iyer', 'Administration', 90, 72, '%', '2026-12-31', 'on-track', 'medium'),
('Green Transportation Adoption', 'Encourage employees to use public transport, cycling, or carpooling.', 'environmental', 'Ravi Teja', 'Operations', 60, 38, '%', '2026-11-15', 'at-risk', 'high'),
('Plastic Free Campus', 'Eliminate single-use plastics from all office premises.', 'environmental', 'Manoj Kumar', 'Operations', 100, 85, '%', '2026-08-31', 'on-track', 'high'),
('Employee Wellness Initiative', 'Launch comprehensive wellness programs covering mental health and fitness.', 'social', 'Priya Sharma', 'Human Resources', 80, 74, '%', '2026-10-15', 'on-track', 'medium'),
('Tree Plantation Drive', 'Plant 2000 trees across all office campus locations.', 'environmental', 'Kavitha Nambiar', 'Human Resources', 2000, 1640, 'trees', '2026-08-15', 'on-track', 'medium'),
('Water Conservation', 'Reduce water consumption by 20% through rainwater harvesting and low-flow fixtures.', 'environmental', 'Manoj Kumar', 'Operations', 20, 12, '%', '2026-12-31', 'behind', 'high'),
('Carbon Neutral Office', 'Achieve carbon neutrality for all office locations by offsetting emissions.', 'governance', 'Arun Kumar', 'Engineering', 100, 62, '%', '2027-03-31', 'at-risk', 'high');

-- Challenges table
CREATE TABLE challenges (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    banner VARCHAR(10),
    category VARCHAR(30) DEFAULT 'environmental',
    reward_points INTEGER DEFAULT 100,
    difficulty VARCHAR(10) DEFAULT 'medium',
    participants INTEGER DEFAULT 0,
    max_participants INTEGER DEFAULT 100,
    completion_percent INTEGER DEFAULT 0,
    remaining_days INTEGER DEFAULT 0,
    start_date DATE,
    end_date DATE,
    status VARCHAR(20) DEFAULT 'active'
);

INSERT INTO challenges (name, description, banner, category, reward_points, difficulty, participants, max_participants, completion_percent, remaining_days, start_date, end_date, status) VALUES
('Cycle To Office Week', 'Commit to cycling to work for an entire week.', '🚲', 'environmental', 150, 'medium', 64, 100, 72, 3, '2026-07-07', '2026-07-13', 'active'),
('Zero Plastic Challenge', 'Go one full week without using any single-use plastic items.', '♻️', 'environmental', 200, 'hard', 89, 150, 58, 5, '2026-07-05', '2026-07-15', 'active'),
('Public Transport Week', 'Use public transportation for your daily commute.', '🚌', 'environmental', 120, 'easy', 112, 200, 84, 1, '2026-07-01', '2026-07-07', 'active'),
('Switch Off Fridays', 'Turn off all non-essential electronics every Friday.', '💡', 'environmental', 100, 'easy', 156, 200, 90, 2, '2026-07-03', '2026-07-10', 'active'),
('Reusable Bottle Challenge', 'Use only reusable water bottles for 30 days.', '🍶', 'environmental', 175, 'medium', 134, 180, 45, 18, '2026-07-01', '2026-07-30', 'active'),
('Work From Home Green Day', 'Work from home one day per week to reduce commuting emissions.', '🏡', 'environmental', 80, 'easy', 201, 300, 67, 8, '2026-07-01', '2026-07-20', 'active'),
('Paperless Meeting Challenge', 'Conduct all meetings without printing any documents.', '📋', 'environmental', 130, 'medium', 98, 120, 55, 7, '2026-07-06', '2026-07-20', 'active'),
('Green Commute Month', 'Use eco-friendly commuting options for the entire month.', '🌿', 'environmental', 250, 'hard', 78, 150, 32, 22, '2026-07-01', '2026-07-31', 'active'),
('Digital Cleanup Day', 'Delete unused files and emails to reduce digital carbon footprint.', '🗑️', 'environmental', 90, 'easy', 167, 200, 78, 0, '2026-06-28', '2026-07-05', 'completed'),
('Energy Saving Week', 'Reduce energy consumption at your workstation by 25%.', '⚡', 'environmental', 160, 'medium', 143, 180, 100, 0, '2026-06-20', '2026-06-27', 'completed'),
('Walk Instead Of Drive', 'Walk to nearby destinations instead of driving for one week.', '🚶', 'environmental', 110, 'easy', 0, 150, 0, 14, '2026-07-21', '2026-07-28', 'upcoming'),
('Plant A Tree', 'Each participant plants a tree at one of our campus locations.', '🌳', 'environmental', 300, 'hard', 0, 100, 0, 21, '2026-07-25', '2026-08-10', 'upcoming');

-- CSR Activities table
CREATE TABLE csr_activities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(30) NOT NULL,
    location VARCHAR(200),
    date DATE,
    seats INTEGER DEFAULT 0,
    volunteers INTEGER DEFAULT 0,
    csr_hours INTEGER DEFAULT 0,
    organizer VARCHAR(100),
    department VARCHAR(50),
    status VARCHAR(20) DEFAULT 'upcoming',
    image VARCHAR(10)
);

INSERT INTO csr_activities (name, description, category, location, date, seats, volunteers, csr_hours, organizer, department, status, image) VALUES
('Blood Donation Camp', 'Organize a blood donation camp in collaboration with the Chennai Red Cross Society.', 'health', 'Chennai Office', '2026-07-20', 80, 62, 4, 'Priya Sharma', 'Human Resources', 'upcoming', '🩸'),
('Beach Cleanup Drive', 'Collect and sort waste from Marina Beach to protect marine ecosystems.', 'environment', 'Marina Beach, Chennai', '2026-07-28', 50, 41, 6, 'Divya Krishnan', 'Operations', 'upcoming', '🏖️'),
('Government School Teaching', 'Spend a day teaching science, math, and English to students at local government schools.', 'education', 'Government School, Bangalore', '2026-08-05', 30, 24, 8, 'Gayatri Prasad', 'Human Resources', 'upcoming', '📚'),
('Tree Plantation at Campus', 'Plant native species around the Hyderabad campus.', 'environment', 'Hyderabad Office Campus', '2026-07-15', 60, 55, 5, 'Manoj Kumar', 'Operations', 'ongoing', '🌱'),
('Food Donation Drive', 'Prepare and distribute nutritious meals to orphanages and homeless shelters.', 'community', 'Pune City Center', '2026-07-10', 40, 38, 6, 'Sanjay Gupta', 'Finance', 'completed', '🍲'),
('Lake Restoration Project', 'Participate in the restoration of Varthur Lake.', 'environment', 'Varthur Lake, Bangalore', '2026-08-12', 45, 18, 8, 'Naveen Reddy', 'Engineering', 'upcoming', '🏞️'),
('Old Age Home Visit', 'Spend quality time with residents of an old age home.', 'community', 'Sri Ramakrishna Home, Chennai', '2026-06-25', 25, 25, 4, 'Lakshmi Menon', 'Marketing', 'completed', '🤝'),
('Animal Shelter Support', 'Help with cleaning, feeding, and caring for rescued animals.', 'community', 'Blue Cross Shelter, Chennai', '2026-06-18', 20, 18, 5, 'Nisha Agarwal', 'Marketing', 'completed', '🐾'),
('Career Guidance Camp', 'Guide college students on career opportunities in technology.', 'education', 'Anna University, Chennai', '2026-08-20', 35, 12, 6, 'Arun Kumar', 'Engineering', 'upcoming', '🎓'),
('Health Awareness Program', 'Conduct health screening camps and awareness sessions.', 'health', 'Community Hall, Hyderabad', '2026-09-01', 60, 8, 7, 'Dr. Kavitha Nambiar', 'Human Resources', 'upcoming', '🏥');

-- Policies table
CREATE TABLE policies (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(30) NOT NULL,
    version VARCHAR(10),
    publish_date DATE,
    effective_date DATE,
    mandatory BOOLEAN DEFAULT false,
    acknowledged_percent INTEGER DEFAULT 0,
    acknowledged_count INTEGER DEFAULT 0,
    total_employees INTEGER DEFAULT 428,
    status VARCHAR(20) DEFAULT 'active',
    last_updated DATE
);

INSERT INTO policies (name, description, category, version, publish_date, effective_date, mandatory, acknowledged_percent, acknowledged_count, total_employees, status, last_updated) VALUES
('Environmental Sustainability Policy', 'Comprehensive guidelines for minimizing environmental impact across all operations.', 'environmental', '3.2', '2026-01-15', '2026-02-01', true, 98, 419, 428, 'active', '2026-01-15'),
('Code of Ethics', 'Standards of ethical conduct for all employees, directors, and contractors.', 'governance', '4.1', '2025-11-01', '2025-12-01', true, 100, 428, 428, 'active', '2025-11-01'),
('Anti-Corruption Policy', 'Zero tolerance for bribery, corruption, and fraud.', 'governance', '2.5', '2026-03-10', '2026-04-01', true, 96, 411, 428, 'active', '2026-03-10'),
('Waste Management Policy', 'Procedures for responsible waste disposal and recycling mandates.', 'environmental', '2.0', '2026-04-20', '2026-05-01', true, 91, 390, 428, 'active', '2026-04-20'),
('Remote Work Policy', 'Guidelines for remote and hybrid work arrangements.', 'social', '3.0', '2026-02-15', '2026-03-01', false, 89, 381, 428, 'active', '2026-06-01'),
('Energy Saving Guidelines', 'Practical guidelines for reducing energy consumption at workstations.', 'environmental', '1.8', '2026-05-05', '2026-05-15', false, 82, 351, 428, 'active', '2026-05-05');

-- Badges table
CREATE TABLE badges (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(30) NOT NULL,
    level VARCHAR(20) NOT NULL,
    icon VARCHAR(10),
    points_required INTEGER DEFAULT 0,
    holders INTEGER DEFAULT 0,
    earned BOOLEAN DEFAULT false,
    criteria TEXT
);

INSERT INTO badges (name, description, category, level, icon, points_required, holders, earned, criteria) VALUES
('Green Starter', 'Awarded for completing your first sustainability challenge.', 'environmental', 'bronze', '🌱', 50, 342, true, 'Complete 1 challenge'),
('Tree Champion', 'Recognized for outstanding contribution to tree plantation drives.', 'environmental', 'silver', '🌳', 200, 186, true, 'Plant 10 trees'),
('CSR Hero', 'Awarded to employees who have volunteered more than 40 hours of CSR activities.', 'social', 'gold', '🦸', 500, 98, true, '40+ CSR hours'),
('Carbon Warrior', 'For employees who have personally saved more than 1 ton of carbon emissions.', 'environmental', 'gold', '🌍', 400, 67, false, 'Save 1 ton CO2'),
('Policy Expert', 'Awarded for acknowledging all mandatory policies within 7 days of publication.', 'governance', 'bronze', '📋', 100, 298, true, 'Acknowledge all policies'),
('Volunteer Star', 'Recognized for participating in 5 or more CSR activities within a single quarter.', 'social', 'silver', '⭐', 300, 124, false, '5+ CSR activities in a quarter'),
('Eco Leader', 'Awarded to department heads whose team achieves the highest ESG score improvement.', 'environmental', 'platinum', '👑', 800, 12, false, 'Team ESG improvement leader'),
('Earth Guardian', 'Reserved for employees who have completed all environmental challenges in a year.', 'environmental', 'diamond', '💎', 1500, 5, false, 'Complete all environmental challenges'),
('Sustainability Mentor', 'Awarded to employees who have mentored at least 5 others in sustainability practices.', 'social', 'gold', '🎓', 600, 34, false, 'Mentor 5+ people'),
('Zero Waste Hero', 'For achieving zero waste at your workstation for 30 consecutive days.', 'environmental', 'silver', '♻️', 250, 156, true, '30 days zero waste'),
('Renewable Champion', 'Awarded for actively promoting and adopting renewable energy solutions.', 'environmental', 'gold', '⚡', 450, 45, false, 'Promote renewable energy'),
('Green Innovator', 'For proposing an ESG improvement idea that gets implemented company-wide.', 'environmental', 'platinum', '💡', 750, 18, false, 'Implement a company-wide green initiative'),
('Community Builder', 'Recognized for organizing or leading community engagement events with 50+ participants.', 'social', 'silver', '🏘️', 350, 72, false, 'Organize event with 50+ people'),
('Energy Saver', 'Awarded for reducing personal energy consumption by 30% compared to the monthly average.', 'environmental', 'bronze', '🔋', 150, 210, true, '30% energy reduction'),
('EcoSphere Legend', 'The highest honor in EcoSphere ESG. Awarded to the top 1% ESG performers annually.', 'environmental', 'diamond', '🏆', 2000, 3, false, 'Top 1% annual ESG performer');

-- Rewards table
CREATE TABLE rewards (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(30) NOT NULL,
    points_required INTEGER DEFAULT 0,
    stock INTEGER DEFAULT 0,
    max_stock INTEGER DEFAULT 0,
    redeemed INTEGER DEFAULT 0,
    popularity INTEGER DEFAULT 0,
    image VARCHAR(10),
    featured BOOLEAN DEFAULT false,
    available BOOLEAN DEFAULT true
);

INSERT INTO rewards (name, description, category, points_required, stock, max_stock, redeemed, popularity, image, featured, available) VALUES
('Amazon Gift Card - 500', 'Redeem for 500 INR Amazon gift card', 'gift-card', 500, 45, 50, 5, 92, '🎁', true, true),
('Amazon Gift Card - 1000', 'Redeem for 1000 INR Amazon gift card', 'gift-card', 1000, 28, 30, 2, 88, '🎁', true, true),
('Netflix Subscription (1 Month)', 'One month of Netflix premium subscription', 'experience', 800, 18, 20, 2, 75, '📺', true, true),
('Spa Wellness Session', 'Relax with a premium spa session at partner wellness centers', 'wellness', 1200, 10, 15, 5, 82, '💆', true, true),
('Bamboo Desk Organizer', 'Eco-friendly bamboo desk organizer set', 'eco', 300, 60, 75, 15, 64, '🎋', false, true),
('Reusable Water Bottle', 'Premium stainless steel insulated water bottle', 'eco', 200, 120, 150, 30, 78, '🍶', false, true),
('Plant Your Own Tree Kit', 'Grow your own tree from seed with this complete kit', 'eco', 150, 85, 100, 15, 71, '🌱', false, true),
('Solar Power Bank', '10,000mAh solar-powered portable charger', 'eco', 600, 25, 30, 5, 65, '🔋', false, true),
('Fitness Tracker Band', 'Smart fitness tracker with heart rate and step monitoring', 'wellness', 900, 15, 20, 5, 73, '⌚', false, true),
('Yoga Session Pass (5 Classes)', '5 yoga classes at partner studios', 'wellness', 400, 40, 50, 10, 69, '🧘', false, true),
('Weekend Trekking Trip', 'Guided weekend trekking trip to nearby hill station', 'experience', 1500, 8, 10, 2, 85, '🏔️', true, true),
('Cooking Workshop', 'Learn sustainable cooking from expert chefs', 'experience', 700, 22, 25, 3, 61, '🍳', false, true),
('EcoSphere T-Shirt', 'Premium organic cotton EcoSphere branded T-shirt', 'merchandise', 250, 90, 120, 30, 80, '👕', false, true),
('EcoSphere Cap', 'Stylish EcoSphere embroidered cap', 'merchandise', 150, 110, 150, 40, 74, '🧢', false, true),
('EcoSphere Notebook Set', 'Set of 3 recycled paper notebooks', 'merchandise', 100, 200, 250, 50, 68, '📓', false, true),
('EcoSphere Backpack', 'Eco-friendly backpack made from recycled materials', 'merchandise', 800, 12, 15, 3, 45, '🎒', false, true),
('Team Lunch Coupon', 'Complimentary team lunch at partner restaurant', 'experience', 600, 30, 35, 5, 77, '🍽️', false, true),
('Swiggy Gift Voucher - 500', '500 INR Swiggy food delivery voucher', 'gift-card', 500, 50, 50, 0, 70, '🍕', false, true);

-- Carbon Records table
CREATE TABLE carbon_records (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    employee VARCHAR(100),
    employee_id INTEGER,
    department VARCHAR(50),
    department_id INTEGER,
    category VARCHAR(30) NOT NULL,
    activity VARCHAR(200),
    quantity NUMERIC DEFAULT 0,
    unit VARCHAR(20),
    carbon_saved NUMERIC DEFAULT 0,
    carbon_emitted NUMERIC DEFAULT 0,
    status VARCHAR(20) DEFAULT 'confirmed'
);

-- Sample carbon records (30 days of data)
INSERT INTO carbon_records (date, employee, employee_id, department, category, activity, quantity, unit, carbon_saved, carbon_emitted) VALUES
('2026-06-01', 'Ravi Kumar', 1, 'Engineering', 'travel', 'Cycled to office', 12, 'km', 3.2, 0),
('2026-06-01', 'Priya Sharma', 2, 'Human Resources', 'electricity', 'Turned off AC for 4 hours', 4, 'hours', 2.1, 0),
('2026-06-01', 'Arun Prakash', 3, 'Administration', 'paper', 'Reduced printing by 50 sheets', 50, 'sheets', 0.8, 0),
('2026-06-02', 'Ravi Kumar', 1, 'Engineering', 'travel', 'Car pooled with team', 15, 'km', 4.5, 1.2),
('2026-06-02', 'Divya Krishnan', 5, 'Operations', 'waste', 'Recycled 2kg of waste', 2, 'kg', 1.5, 0),
('2026-06-02', 'Meera Iyer', 6, 'Administration', 'electricity', 'Used natural light all day', 8, 'hours', 3.0, 0),
('2026-06-03', 'Priya Sharma', 2, 'Human Resources', 'travel', 'Used public bus', 10, 'km', 2.8, 0.5),
('2026-06-03', 'Kavitha Nambiar', 9, 'Human Resources', 'water', 'Fixed leaking faucet', 1, 'fix', 5.0, 0),
('2026-06-03', 'Manoj Kumar', 8, 'Operations', 'fuel', 'Optimized delivery route', 25, 'km', 6.2, 0),
('2026-06-04', 'Arun Prakash', 3, 'Administration', 'paper', 'Digital signatures for 20 documents', 20, 'docs', 1.2, 0),
('2026-06-04', 'Ravi Teja', 7, 'Operations', 'travel', 'Walked to nearby meeting', 3, 'km', 0.9, 0),
('2026-06-04', 'Sanjay Gupta', 11, 'Finance', 'electricity', 'Turned off monitor during breaks', 6, 'hours', 1.8, 0),
('2026-06-05', 'Ravi Kumar', 1, 'Engineering', 'travel', 'Cycled to office', 12, 'km', 3.2, 0),
('2026-06-05', 'Nisha Agarwal', 16, 'Marketing', 'waste', 'Composted kitchen waste', 1, 'kg', 0.8, 0),
('2026-06-05', 'Naveen Reddy', 14, 'Engineering', 'electricity', 'Server optimization', 1, 'task', 8.0, 0),
('2026-06-06', 'Priya Sharma', 2, 'Human Resources', 'travel', 'Team carpool', 20, 'km', 6.0, 2.0),
('2026-06-06', 'Gayatri Prasad', 15, 'Human Resources', 'paper', 'Digital onboarding packets', 30, 'packets', 1.5, 0),
('2026-06-07', 'Arun Prakash', 3, 'Administration', 'water', 'Installed aerator on faucet', 1, 'install', 3.5, 0),
('2026-06-07', 'Rahul Verma', 17, 'Finance', 'travel', 'Used electric auto', 8, 'km', 1.6, 0.3),
('2026-06-08', 'Divya Krishnan', 5, 'Operations', 'fuel', 'Consolidated shipments', 30, 'km', 7.5, 0),
('2026-06-08', 'Sneha Kapoor', 18, 'Engineering', 'electricity', 'Remote work day', 8, 'hours', 4.0, 0),
('2026-06-08', 'Vikram Singh', 19, 'Sustainability', 'travel', 'Electric vehicle commute', 15, 'km', 4.2, 0),
('2026-06-09', 'Ravi Kumar', 1, 'Engineering', 'waste', 'E-waste recycling drive', 5, 'kg', 3.0, 0),
('2026-06-09', 'Pooja Patel', 20, 'Finance', 'paper', 'Paperless invoice processing', 40, 'invoices', 0.6, 0),
('2026-06-10', 'Priya Sharma', 2, 'Human Resources', 'travel', 'Train commute', 25, 'km', 5.5, 1.0),
('2026-06-10', 'Ajay Deshmukh', 21, 'Operations', 'fuel', 'Efficient route planning', 20, 'km', 5.0, 0),
('2026-06-11', 'Deepa Nair', 22, 'Human Resources', 'electricity', 'Meeting room light optimization', 4, 'hours', 1.2, 0),
('2026-06-11', 'Arun Prakash', 3, 'Administration', 'water', 'Rainwater harvesting maintenance', 1, 'task', 4.0, 0),
('2026-06-12', 'Karthik Rajan', 23, 'Engineering', 'travel', 'Cycled to office', 10, 'km', 2.8, 0),
('2026-06-12', 'Anjali Mehta', 24, 'Marketing', 'waste', 'Upcycled promotional materials', 3, 'kg', 1.2, 0),
('2026-06-13', 'Ritu Agarwal', 25, 'Sustainability', 'electricity', 'Solar panel efficiency check', 1, 'check', 6.0, 0),
('2026-06-13', 'Mohan Das', 26, 'Administration', 'paper', 'Digital visitor management', 15, 'entries', 0.5, 0),
('2026-06-14', 'Ravi Kumar', 1, 'Engineering', 'travel', 'Public transport commute', 12, 'km', 3.0, 0.8),
('2026-06-14', 'Suresh Babu', 27, 'Operations', 'fuel', 'Electric forklift usage', 8, 'hours', 4.0, 0),
('2026-06-15', 'Priya Sharma', 2, 'Human Resources', 'travel', 'Carpool to client meeting', 30, 'km', 9.0, 3.0);

-- Notifications table
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    type VARCHAR(30) NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT,
    time VARCHAR(50) DEFAULT 'Just now',
    icon VARCHAR(10),
    read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO notifications (type, title, message, time, icon, read) VALUES
('achievement', 'Challenge Completed!', 'You completed the "Public Transport Week" challenge. Great job!', '5 min ago', '🏆', false),
('update', 'New CSR Activity', 'A new CSR activity "Lake Restoration Project" has been posted.', '15 min ago', '🌊', false),
('reminder', 'Policy Acknowledgement Due', 'Please acknowledge the "Energy Saving Guidelines" policy.', '1 hour ago', '📋', false),
('achievement', 'Badge Earned!', 'Congratulations! You earned the "Energy Saver" badge.', '2 hours ago', '🎖️', false),
('update', 'Goal Progress Update', 'The "Plastic Free Campus" goal is now at 85% completion.', '3 hours ago', '🎯', false),
('reminder', 'CSR Activity Tomorrow', 'Reminder: Beach Cleanup Drive is tomorrow at Marina Beach.', '5 hours ago', '🏖️', false),
('achievement', 'Points Earned', 'You earned 150 ESG points for completing "Cycle To Office Week".', '1 day ago', '⭐', false),
('update', 'New Challenge Available', 'A new challenge "Plant A Tree" is now open for registration.', '1 day ago', '🌳', false),
('achievement', 'Reward Redeemed', 'Your "Amazon Gift Card - 500" has been approved and is being processed.', '2 days ago', '🎁', false),
('reminder', 'Monthly ESG Report', 'The monthly ESG performance report for June is now available.', '2 days ago', '📊', true),
('update', 'Department Score Update', 'Sustainability department now leads with an ESG score of 95!', '3 days ago', '📈', true),
('achievement', 'Goal Achieved', 'The "Tree Plantation Drive" has reached its target of 2000 trees!', '3 days ago', '🌲', true),
('update', 'Policy Updated', 'The "Remote Work Policy" has been updated to version 3.0.', '5 days ago', '📄', true),
('reminder', 'Reward Available', 'New rewards have been added to the catalog. Check them out!', '1 week ago', '🎉', true),
('achievement', 'Milestone Reached', 'You have completed 5 challenges this quarter!', '1 week ago', '🚀', true),
('update', 'New Feature', 'Carbon tracking dashboard now includes weekly trends.', '2 weeks ago', '💡', true),
('reminder', 'Quarterly Review', 'Q3 ESG review meeting is scheduled for next Monday.', '2 weeks ago', '📅', true),
('achievement', 'Welcome to EcoSphere!', 'Welcome aboard! Start your ESG journey today.', '3 weeks ago', '👋', true),
('update', 'Company ESG Score', 'EcoSphere achieved an overall ESG score of 84 for Q2 2026.', '1 month ago', '🏢', true),
('achievement', 'Top Performer', 'Engineering department is the top ESG performer this month!', '1 month ago', '👏', true);
