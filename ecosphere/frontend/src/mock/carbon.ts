export interface CarbonRecord {
  id: number;
  date: string;
  employee: string;
  employeeId: number;
  department: string;
  departmentId: number;
  category: 'travel' | 'electricity' | 'paper' | 'water' | 'fuel' | 'waste';
  activity: string;
  quantity: number;
  unit: string;
  carbonSaved: number;
  carbonEmitted: number;
  status: 'confirmed' | 'pending';
}

function generateCarbonRecords(): CarbonRecord[] {
  const employees = [
    { id: 1, name: 'Arun Kumar', dept: 'Engineering', deptId: 1 },
    { id: 2, name: 'Priya Sharma', dept: 'Human Resources', deptId: 2 },
    { id: 3, name: 'Rahul Nair', dept: 'Engineering', deptId: 1 },
    { id: 4, name: 'Divya Krishnan', dept: 'Operations', deptId: 3 },
    { id: 5, name: 'Karthik Raj', dept: 'Finance', deptId: 4 },
    { id: 6, name: 'Sneha Patel', dept: 'Marketing', deptId: 5 },
    { id: 7, name: 'Naveen Reddy', dept: 'Engineering', deptId: 1 },
    { id: 8, name: 'Ananya Rao', dept: 'Sales', deptId: 6 },
    { id: 9, name: 'Vikram Singh', dept: 'Engineering', deptId: 1 },
    { id: 10, name: 'Lakshmi Menon', dept: 'Customer Success', deptId: 8 },
  ];

  const activities: { category: CarbonRecord['category']; activity: string; unit: string; savedRange: [number, number]; emittedRange: [number, number]; qtyRange: [number, number] }[] = [
    { category: 'travel', activity: 'Cycled to office', unit: 'km', savedRange: [1.5, 4.2], emittedRange: [0, 0], qtyRange: [5, 25] },
    { category: 'travel', activity: 'Used public transport', unit: 'km', savedRange: [0.8, 2.5], emittedRange: [0.2, 0.8], qtyRange: [10, 40] },
    { category: 'travel', activity: 'Carpooled to work', unit: 'km', savedRange: [1.0, 3.0], emittedRange: [0.3, 1.0], qtyRange: [8, 30] },
    { category: 'travel', activity: 'Walked to office', unit: 'km', savedRange: [1.2, 3.5], emittedRange: [0, 0], qtyRange: [2, 10] },
    { category: 'electricity', activity: 'Switched off workstation', unit: 'hours', savedRange: [0.5, 1.8], emittedRange: [0, 0], qtyRange: [4, 12] },
    { category: 'electricity', activity: 'Used natural lighting', unit: 'hours', savedRange: [0.3, 1.2], emittedRange: [0, 0], qtyRange: [2, 8] },
    { category: 'paper', activity: 'Digital documentation', unit: 'pages', savedRange: [0.1, 0.5], emittedRange: [0, 0], qtyRange: [20, 100] },
    { category: 'paper', activity: 'Paperless meeting', unit: 'meetings', savedRange: [0.2, 0.8], emittedRange: [0, 0], qtyRange: [1, 5] },
    { category: 'water', activity: 'Water conservation action', unit: 'liters', savedRange: [0.1, 0.6], emittedRange: [0, 0], qtyRange: [10, 50] },
    { category: 'fuel', activity: 'Remote work day', unit: 'days', savedRange: [2.0, 5.0], emittedRange: [0, 0], qtyRange: [1, 1] },
    { category: 'waste', activity: 'Recycled materials', unit: 'kg', savedRange: [0.5, 2.0], emittedRange: [0, 0], qtyRange: [1, 8] },
    { category: 'waste', activity: 'Used reusable container', unit: 'times', savedRange: [0.1, 0.3], emittedRange: [0, 0], qtyRange: [5, 20] },
  ];

  const records: CarbonRecord[] = [];
  let id = 1;

  for (let day = 1; day <= 30; day++) {
    const month = day <= 10 ? '06' : '07';
    const year = day <= 10 ? '2026' : '2026';
    const actualDay = day <= 10 ? day + 20 : day - 10;
    const dateStr = `${year}-${month}-${String(actualDay).padStart(2, '0')}`;

    const numRecords = 3 + Math.floor(Math.random() * 3);
    for (let r = 0; r < numRecords && records.length < 120; r++) {
      const emp = employees[Math.floor(Math.random() * employees.length)];
      const act = activities[Math.floor(Math.random() * activities.length)];
      const saved = +(act.savedRange[0] + Math.random() * (act.savedRange[1] - act.savedRange[0])).toFixed(2);
      const emitted = +(act.emittedRange[0] + Math.random() * (act.emittedRange[1] - act.emittedRange[0])).toFixed(2);
      const qty = +(act.qtyRange[0] + Math.random() * (act.qtyRange[1] - act.qtyRange[0])).toFixed(1);

      records.push({
        id: id++,
        date: dateStr,
        employee: emp.name,
        employeeId: emp.id,
        department: emp.dept,
        departmentId: emp.deptId,
        category: act.category,
        activity: act.activity,
        quantity: qty,
        unit: act.unit,
        carbonSaved: saved,
        carbonEmitted: emitted,
        status: day <= 25 ? 'confirmed' : 'pending',
      });
    }
  }

  return records;
}

export const carbonRecords: CarbonRecord[] = generateCarbonRecords();
