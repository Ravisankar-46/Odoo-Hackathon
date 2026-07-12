export interface Policy {
  id: number;
  name: string;
  description: string;
  category: 'environmental' | 'social' | 'governance';
  version: string;
  publishDate: string;
  effectiveDate: string;
  mandatory: boolean;
  acknowledgedPercent: number;
  acknowledgedCount: number;
  totalEmployees: number;
  status: 'active' | 'archived' | 'draft';
  lastUpdated: string;
}

export const policies: Policy[] = [
  { id: 1, name: 'Environmental Sustainability Policy', description: 'Comprehensive guidelines for minimizing environmental impact across all operations, including energy usage, waste management, and resource conservation.', category: 'environmental', version: '3.2', publishDate: '2026-01-15', effectiveDate: '2026-02-01', mandatory: true, acknowledgedPercent: 98, acknowledgedCount: 419, totalEmployees: 428, status: 'active', lastUpdated: '2026-01-15' },
  { id: 2, name: 'Code of Ethics', description: 'Standards of ethical conduct for all employees, directors, and contractors. Covers integrity, conflicts of interest, and reporting mechanisms.', category: 'governance', version: '4.1', publishDate: '2025-11-01', effectiveDate: '2025-12-01', mandatory: true, acknowledgedPercent: 100, acknowledgedCount: 428, totalEmployees: 428, status: 'active', lastUpdated: '2025-11-01' },
  { id: 3, name: 'Anti-Corruption Policy', description: 'Zero tolerance for bribery, corruption, and fraud. Includes gift policies, third-party due diligence, and whistleblower protections.', category: 'governance', version: '2.5', publishDate: '2026-03-10', effectiveDate: '2026-04-01', mandatory: true, acknowledgedPercent: 96, acknowledgedCount: 411, totalEmployees: 428, status: 'active', lastUpdated: '2026-03-10' },
  { id: 4, name: 'Waste Management Policy', description: 'Procedures for responsible waste disposal, recycling mandates, and hazardous material handling across all facilities.', category: 'environmental', version: '2.0', publishDate: '2026-04-20', effectiveDate: '2026-05-01', mandatory: true, acknowledgedPercent: 91, acknowledgedCount: 390, totalEmployees: 428, status: 'active', lastUpdated: '2026-04-20' },
  { id: 5, name: 'Remote Work Policy', description: 'Guidelines for remote and hybrid work arrangements including eligibility, equipment provision, and productivity expectations.', category: 'social', version: '3.0', publishDate: '2026-02-15', effectiveDate: '2026-03-01', mandatory: false, acknowledgedPercent: 89, acknowledgedCount: 381, totalEmployees: 428, status: 'active', lastUpdated: '2026-06-01' },
  { id: 6, name: 'Energy Saving Guidelines', description: 'Practical guidelines for reducing energy consumption at individual workstations and in common areas.', category: 'environmental', version: '1.8', publishDate: '2026-05-05', effectiveDate: '2026-05-15', mandatory: false, acknowledgedPercent: 82, acknowledgedCount: 351, totalEmployees: 428, status: 'active', lastUpdated: '2026-05-05' },
];
