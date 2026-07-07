import { Project, Employee, Material, Equipment, Notification, Task, BudgetItem, Report, Vendor, PurchaseOrder, User, Message } from '../types';

// Sample User
export const currentUser: User = {
  id: 'USR-001',
  name: 'Rahul Sharma',
  email: 'rahul.sharma@buildtrack.com',
  role: 'org_admin',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
};

// Sample Project
export const sampleProject: Project = {
  id: 'PRJ-2024-001',
  name: 'Skyline Tower Commercial Complex',
  client: 'Metro Properties Ltd.',
  location: 'Sector 45, Gurgaon, Haryana',
  status: 'in_progress',
  progress: 67,
  startDate: '2024-03-15',
  endDate: '2025-12-31',
  budget: 45000000,
  spent: 30150000,
  manager: 'Vikram Patel',
  description: 'A 25-story commercial complex with retail spaces, office floors, and underground parking facility. The project includes modern amenities, green building certification, and smart building systems.',
  team: [],
  images: [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1460472178825-58046507d63e?w=800&h=600&fit=crop'
  ]
};

// Sample Employees
export const sampleEmployees: Employee[] = [
  {
    id: 'EMP-001',
    name: 'Vikram Patel',
    role: 'Project Manager',
    department: 'Construction',
    email: 'vikram.patel@buildtrack.com',
    phone: '+91 98765 43210',
    status: 'present',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    assignedProjects: ['PRJ-2024-001']
  }
];

// Additional employee for directory
export const sampleEmployee: Employee = sampleEmployees[0];

// Sample Materials
export const sampleMaterials: Material[] = [
  {
    id: 'MAT-001',
    name: 'Portland Cement (PPC)',
    category: 'Cement & Concrete',
    quantity: 850,
    unit: 'Bags',
    minStock: 200,
    price: 380,
    vendor: 'UltraTech Cement Ltd.'
  }
];

export const sampleMaterial = sampleMaterials[0];

// Sample Equipment
export const sampleEquipment: Equipment = {
  id: 'EQP-001',
  name: 'Tower Crane TC-5015',
  type: 'Lifting Equipment',
  status: 'in_use',
  location: 'Zone A - Construction Site',
  lastMaintenance: '2024-06-15',
  nextMaintenance: '2024-09-15'
};

// Sample Notifications
export const sampleNotifications: Notification[] = [
  {
    id: 'NOT-001',
    title: 'Material Stock Alert',
    message: 'Steel reinforcement bars are running low. Current stock: 45 MT, Minimum required: 100 MT',
    type: 'warning',
    timestamp: '2024-07-07T10:30:00',
    read: false
  },
  {
    id: 'NOT-002',
    title: 'Project Milestone Completed',
    message: 'Skyline Tower has completed the 15th floor slab casting ahead of schedule.',
    type: 'success',
    timestamp: '2024-07-07T09:15:00',
    read: false
  },
  {
    id: 'NOT-003',
    title: 'Safety Inspection Due',
    message: 'Monthly safety inspection for Tower Crane TC-5015 is due in 5 days.',
    type: 'info',
    timestamp: '2024-07-06T14:00:00',
    read: true
  }
];

// Sample Tasks
export const sampleTasks: Task[] = [
  {
    id: 'TSK-001',
    title: 'Complete foundation reinforcement for Block B',
    status: 'in_progress',
    assignee: 'Suresh Kumar',
    dueDate: '2024-07-15',
    priority: 'high',
    projectId: 'PRJ-2024-001'
  },
  {
    id: 'TSK-002',
    title: 'Submit electrical layout plan for approval',
    status: 'review',
    assignee: 'Priya Singh',
    dueDate: '2024-07-10',
    priority: 'medium',
    projectId: 'PRJ-2024-001'
  },
  {
    id: 'TSK-003',
    title: 'Coordinate material delivery for next week',
    status: 'todo',
    assignee: 'Amit Verma',
    dueDate: '2024-07-12',
    priority: 'medium',
    projectId: 'PRJ-2024-001'
  },
  {
    id: 'TSK-004',
    title: 'Quality check - plumbing fixtures Block A',
    status: 'done',
    assignee: 'Ravi Sharma',
    dueDate: '2024-07-05',
    priority: 'low',
    projectId: 'PRJ-2024-001'
  }
];

// Sample Budget Items
export const sampleBudgetItems: BudgetItem[] = [
  { id: 'BUD-001', category: 'Labor & Workforce', allocated: 12000000, spent: 8500000, remaining: 3500000 },
  { id: 'BUD-002', category: 'Materials & Supplies', allocated: 18000000, spent: 12500000, remaining: 5500000 },
  { id: 'BUD-003', category: 'Equipment & Machinery', allocated: 6000000, spent: 4200000, remaining: 1800000 },
  { id: 'BUD-004', category: 'Subcontractors', allocated: 5000000, spent: 3200000, remaining: 1800000 },
  { id: 'BUD-005', category: 'Permits & Legal', allocated: 1500000, spent: 850000, remaining: 650000 },
  { id: 'BUD-006', category: 'Contingency', allocated: 2500000, spent: 900000, remaining: 1600000 }
];

// Sample Reports
export const sampleReports: Report[] = [
  {
    id: 'RPT-001',
    name: 'Weekly Progress Report - Week 28',
    type: 'Progress Report',
    projectId: 'PRJ-2024-001',
    createdAt: '2024-07-07',
    status: 'final'
  }
];

export const sampleReport = sampleReports[0];

// Sample Vendors
export const sampleVendors: Vendor[] = [
  {
    id: 'VND-001',
    name: 'UltraTech Cement Ltd.',
    category: 'Cement & Concrete',
    contactPerson: 'Sanjay Mehta',
    email: 'sanjay.mehta@ultratech.com',
    phone: '+91 11 4567 8900',
    rating: 4.8
  }
];

export const sampleVendor = sampleVendors[0];

// Sample Purchase Orders
export const samplePurchaseOrders: PurchaseOrder[] = [
  {
    id: 'PO-2024-0156',
    vendorId: 'VND-001',
    status: 'delivered',
    total: 762000,
    createdAt: '2024-07-01',
    items: [
      { material: 'Portland Cement (PPC)', quantity: 200, price: 380 },
      { material: 'Ready Mix Concrete M30', quantity: 150, price: 5200 }
    ]
  }
];

// Sample Messages
export const sampleMessages: Message[] = [
  {
    id: 'MSG-001',
    senderId: 'EMP-001',
    senderName: 'Vikram Patel',
    content: 'The structural inspection for Block B has been scheduled for tomorrow. Please ensure all documentation is ready.',
    timestamp: '2024-07-07T11:30:00',
    read: true
  },
  {
    id: 'MSG-002',
    senderId: 'USR-002',
    senderName: 'Anita Desai',
    content: 'Budget approval for the additional flooring material has been granted. Proceed with the procurement.',
    timestamp: '2024-07-07T09:45:00',
    read: false
  }
];

// Attendance Summary
export const attendanceSummary = {
  totalEmployees: 145,
  present: 132,
  absent: 8,
  onLeave: 5,
  attendancePercentage: 91.03
};

// Organization Stats
export const orgStats = {
  totalEmployees: 145,
  activeProjects: 12,
  totalBudget: 285000000,
  attendanceToday: 91.03
};

// Milestones
export const projectMilestones = [
  { id: 'M-1', name: 'Foundation Complete', date: '2024-06-30', status: 'completed' },
  { id: 'M-2', name: 'Ground Floor Structure', date: '2024-08-15', status: 'in_progress' },
  { id: 'M-3', name: '10th Floor Slab', date: '2024-11-30', status: 'upcoming' },
  { id: 'M-4', name: 'External Cladding', date: '2025-03-15', status: 'upcoming' },
  { id: 'M-5', name: 'Interior Fit-out', date: '2025-08-31', status: 'upcoming' },
  { id: 'M-6', name: 'Final Handover', date: '2025-12-31', status: 'upcoming' }
];
