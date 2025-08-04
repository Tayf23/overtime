import type { Meta, StoryObj } from '@storybook/nextjs';
import EmployeeDashboard from '../app/approve-request-dashboard/page';

// Mock data for PatternFlyEmployeeTable
const mockEmployeeData = [
  {
    id: "1",
    employeeName: "John Smith",
    date: "2025-07-15",
    companyHours: 8,
    hoursInPlan: 8,
    requestedHours: 6,
    status: "Conflict" as const,
    alert: "Pending" as const
  },
  {
    id: "2",
    employeeName: "Sarah Johnson",
    date: "2025-07-16",
    companyHours: 8,
    hoursInPlan: 6,
    requestedHours: 4,
    status: "Partial Conflict" as const,
    alert: "Approved" as const
  },
  {
    id: "3",
    employeeName: "Michael Brown",
    date: "2025-07-17",
    companyHours: 8,
    hoursInPlan: 8,
    requestedHours: 8,
    status: "Matched" as const,
    alert: "Approved" as const
  },
  {
    id: "4",
    employeeName: "Emily Davis",
    date: "2025-07-18",
    companyHours: 6,
    hoursInPlan: 6,
    requestedHours: 4,
    status: "Partial Conflict" as const,
    alert: "Return" as const
  },
  {
    id: "5",
    employeeName: "David Wilson",
    date: "2025-07-19",
    companyHours: 8,
    hoursInPlan: 4,
    requestedHours: 2,
    status: "Conflict" as const,
    alert: "Rejected" as const
  },
  {
    id: "6",
    employeeName: "Lisa Anderson",
    date: "2025-07-20",
    companyHours: 8,
    hoursInPlan: 8,
    requestedHours: 8,
    status: "Matched" as const,
    alert: "Approved" as const
  },
  {
    id: "7",
    employeeName: "Robert Taylor",
    date: "2025-07-21",
    companyHours: 6,
    hoursInPlan: 8,
    requestedHours: 6,
    status: "Partial Conflict" as const,
    alert: "Pending" as const
  },
  {
    id: "8",
    employeeName: "Jessica Martinez",
    date: "2025-07-22",
    companyHours: 8,
    hoursInPlan: 6,
    requestedHours: 8,
    status: "Conflict" as const,
    alert: "Pending" as const
  }
];

// Mock data for EmployeeHoursChart
const mockChartData = {
  actualEmployees: [
    { x: 1, y: 5 }, { x: 2, y: 6 }, { x: 3, y: 4 }, { x: 4, y: 7 },
    { x: 5, y: 3 }, { x: 6, y: 0 }, { x: 7, y: 0 }, { x: 8, y: 5 },
    { x: 9, y: 6 }, { x: 10, y: 7 }, { x: 11, y: 5 }, { x: 12, y: 4 },
    { x: 13, y: 0 }, { x: 14, y: 0 }, { x: 15, y: 6 }, { x: 16, y: 7 },
    { x: 17, y: 5 }, { x: 18, y: 6 }, { x: 19, y: 4 }, { x: 20, y: 0 },
    { x: 21, y: 0 }, { x: 22, y: 5 }, { x: 23, y: 6 }, { x: 24, y: 7 },
    { x: 25, y: 5 }, { x: 26, y: 4 }, { x: 27, y: 0 }, { x: 28, y: 0 },
    { x: 29, y: 6 }, { x: 30, y: 7 }, { x: 31, y: 5 }
  ],
  plannedEmployees: [
    { x: 1, y: 6 }, { x: 2, y: 6 }, { x: 3, y: 6 }, { x: 4, y: 6 },
    { x: 5, y: 6 }, { x: 6, y: 0 }, { x: 7, y: 0 }, { x: 8, y: 6 },
    { x: 9, y: 6 }, { x: 10, y: 6 }, { x: 11, y: 6 }, { x: 12, y: 6 },
    { x: 13, y: 0 }, { x: 14, y: 0 }, { x: 15, y: 6 }, { x: 16, y: 6 },
    { x: 17, y: 6 }, { x: 18, y: 6 }, { x: 19, y: 6 }, { x: 20, y: 0 },
    { x: 21, y: 0 }, { x: 22, y: 6 }, { x: 23, y: 6 }, { x: 24, y: 6 },
    { x: 25, y: 6 }, { x: 26, y: 6 }, { x: 27, y: 0 }, { x: 28, y: 0 },
    { x: 29, y: 6 }, { x: 30, y: 6 }, { x: 31, y: 6 }
  ],
  requestedHours: [
    { x: 1, y: 8 }, { x: 2, y: 9 }, { x: 3, y: 7 }, { x: 4, y: 10 },
    { x: 5, y: 6 }, { x: 6, y: 0 }, { x: 7, y: 0 }, { x: 8, y: 8 },
    { x: 9, y: 9 }, { x: 10, y: 10 }, { x: 11, y: 8 }, { x: 12, y: 7 },
    { x: 13, y: 0 }, { x: 14, y: 0 }, { x: 15, y: 9 }, { x: 16, y: 10 },
    { x: 17, y: 8 }, { x: 18, y: 9 }, { x: 19, y: 7 }, { x: 20, y: 0 },
    { x: 21, y: 0 }, { x: 22, y: 8 }, { x: 23, y: 9 }, { x: 24, y: 10 },
    { x: 25, y: 8 }, { x: 26, y: 7 }, { x: 27, y: 0 }, { x: 28, y: 0 },
    { x: 29, y: 9 }, { x: 30, y: 10 }, { x: 31, y: 8 }
  ],
  planHours: [
    { x: 1, y: 9 }, { x: 2, y: 9 }, { x: 3, y: 9 }, { x: 4, y: 9 },
    { x: 5, y: 9 }, { x: 6, y: 0 }, { x: 7, y: 0 }, { x: 8, y: 9 },
    { x: 9, y: 9 }, { x: 10, y: 9 }, { x: 11, y: 9 }, { x: 12, y: 9 },
    { x: 13, y: 0 }, { x: 14, y: 0 }, { x: 15, y: 9 }, { x: 16, y: 9 },
    { x: 17, y: 9 }, { x: 18, y: 9 }, { x: 19, y: 9 }, { x: 20, y: 0 },
    { x: 21, y: 0 }, { x: 22, y: 9 }, { x: 23, y: 9 }, { x: 24, y: 9 },
    { x: 25, y: 9 }, { x: 26, y: 9 }, { x: 27, y: 0 }, { x: 28, y: 0 },
    { x: 29, y: 9 }, { x: 30, y: 9 }, { x: 31, y: 9 }
  ],
  companyHours: [
    { x: 1, y: 10 }, { x: 2, y: 11 }, { x: 3, y: 9 }, { x: 4, y: 12 },
    { x: 5, y: 8 }, { x: 6, y: 0 }, { x: 7, y: 0 }, { x: 8, y: 10 },
    { x: 9, y: 11 }, { x: 10, y: 12 }, { x: 11, y: 10 }, { x: 12, y: 9 },
    { x: 13, y: 0 }, { x: 14, y: 0 }, { x: 15, y: 11 }, { x: 16, y: 12 },
    { x: 17, y: 10 }, { x: 18, y: 11 }, { x: 19, y: 9 }, { x: 20, y: 0 },
    { x: 21, y: 0 }, { x: 22, y: 10 }, { x: 23, y: 11 }, { x: 24, y: 12 },
    { x: 25, y: 10 }, { x: 26, y: 9 }, { x: 27, y: 0 }, { x: 28, y: 0 },
    { x: 29, y: 11 }, { x: 30, y: 12 }, { x: 31, y: 10 }
  ]
};

// Mock data for TotalPlannedActualCharts
const mockPlannedDonutData = {
  outerData: [
    { x: "Department A", y: 45 },
    { x: "Department B", y: 30 },
    { x: "Department C", y: 25 }
  ],
  innerData: [
    { x: "Full-time", y: 70 },
    { x: "Part-time", y: 30 }
  ],
  hours: 2450,
  headcount: 125
};

const mockActualDonutData = {
  outerData: [
    { x: "Department A", y: 42 },
    { x: "Department B", y: 35 },
    { x: "Department C", y: 23 }
  ],
  innerData: [
    { x: "Full-time", y: 68 },
    { x: "Part-time", y: 32 }
  ],
  hours: 2180,
  headcount: 118
};

// Mock data for StatsCard
const mockStatsData = {
  actualHours: 2180,
  plannedHours: 2450,
  hoursRatio: 89
};

// Mock data for empty states
const emptyEmployeeData: any[] = [];
const emptyChartData = {
  actualEmployees: [],
  plannedEmployees: [],
  requestedHours: [],
  planHours: [],
  companyHours: []
};

// Define the meta configuration for the component
const meta: Meta<typeof EmployeeDashboard> = {
  title: 'Pages/EmployeeDashboard',
  component: EmployeeDashboard,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Employee Dashboard page showing summary statistics, charts, and employee data table with month filtering capability.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    // Define controls for the props if EmployeeDashboard accepts them
    employeeData: {
      control: 'object',
      description: 'Array of employee records for the table'
    },
    chartData: {
      control: 'object', 
      description: 'Chart data for employee hours visualization'
    },
    statsData: {
      control: 'object',
      description: 'Statistics data for the summary cards'
    }
  }
};

export default meta;

// Define the Story type
type Story = StoryObj<typeof meta>;

// Default story with full mock data
export const Default: Story = {
  name: 'Default Dashboard',
  args: {
    // Pass mock data as props to EmployeeDashboard
    employeeData: mockEmployeeData,
    totalItems: mockEmployeeData.length,
    chartData: mockChartData,
    plannedData: mockPlannedDonutData,
    actualData: mockActualDonutData,
    statsData: mockStatsData
  },
  parameters: {
    docs: {
      description: {
        story: 'The default view of the employee dashboard with all components populated with realistic data showing various employee statuses and hours tracking.'
      }
    }
  }
};

// High workload scenario
export const HighWorkloadPeriod: Story = {
  name: 'High Workload Period',
  args: {
    employeeData: mockEmployeeData.map(emp => ({
      ...emp,
      requestedHours: emp.requestedHours + 2,
      status: Math.random() > 0.5 ? "Conflict" : "Partial Conflict",
      alert: "Pending"
    })),
    totalItems: mockEmployeeData.length,
    chartData: {
      ...mockChartData,
      requestedHours: mockChartData.requestedHours.map(point => ({ ...point, y: point.y + 2 })),
      companyHours: mockChartData.companyHours.map(point => ({ ...point, y: point.y + 3 }))
    },
    plannedData: {
      ...mockPlannedDonutData,
      hours: 3200,
      headcount: 125
    },
    actualData: {
      ...mockActualDonutData,
      hours: 3450,
      headcount: 118
    },
    statsData: {
      actualHours: 3450,
      plannedHours: 3200,
      hoursRatio: 108
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Dashboard during a high workload period showing increased overtime requests and conflicts between planned vs actual hours.'
      }
    }
  }
};

// Low activity scenario
export const LowActivityPeriod: Story = {
  name: 'Low Activity Period',
  args: {
    employeeData: mockEmployeeData.slice(0, 3).map(emp => ({
      ...emp,
      requestedHours: Math.max(emp.requestedHours - 2, 0),
      status: "Matched",
      alert: "Approved"
    })),
    totalItems: 3,
    chartData: {
      ...mockChartData,
      actualEmployees: mockChartData.actualEmployees.map(point => ({ ...point, y: Math.max(point.y - 2, 0) })),
      requestedHours: mockChartData.requestedHours.map(point => ({ ...point, y: Math.max(point.y - 3, 0) }))
    },
    plannedData: {
      ...mockPlannedDonutData,
      hours: 1800,
      headcount: 85
    },
    actualData: {
      ...mockActualDonutData,
      hours: 1650,
      headcount: 78
    },
    statsData: {
      actualHours: 1650,
      plannedHours: 1800,
      hoursRatio: 92
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Dashboard during a low activity period with minimal overtime requests and well-balanced workloads.'
      }
    }
  }
};

// Conflict-heavy scenario
export const ConflictHeavyPeriod: Story = {
  name: 'Conflict Heavy Period',
  args: {
    employeeData: mockEmployeeData.map(emp => ({
      ...emp,
      status: Math.random() > 0.3 ? "Conflict" : "Partial Conflict",
      alert: Math.random() > 0.5 ? "Pending" : "Return"
    })),
    totalItems: mockEmployeeData.length,
    chartData: mockChartData,
    plannedData: mockPlannedDonutData,
    actualData: mockActualDonutData,
    statsData: mockStatsData
  },
  parameters: {
    docs: {
      description: {
        story: 'Dashboard showing a period with many scheduling conflicts requiring management attention and resolution.'
      }
    }
  }
};

// Empty state scenarios
export const EmptyState: Story = {
  name: 'Empty State',
  args: {
    employeeData: emptyEmployeeData,
    totalItems: 0,
    chartData: emptyChartData,
    plannedData: undefined,
    actualData: undefined,
    statsData: {}
  },
  parameters: {
    docs: {
      description: {
        story: 'Dashboard in empty state when no employee data is available, showing appropriate empty state messages.'
      }
    }
  }
};

// Mobile view with data
export const MobileView: Story = {
  name: 'Mobile View',
  args: {
    employeeData: mockEmployeeData.slice(0, 5), // Fewer items for mobile
    totalItems: 5,
    chartData: mockChartData,
    plannedData: mockPlannedDonutData,
    actualData: mockActualDonutData,
    statsData: mockStatsData
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'How the dashboard appears on mobile devices with responsive layout and condensed data view.'
      }
    }
  }
};

// Tablet view
export const TabletView: Story = {
  name: 'Tablet View',
  args: {
    employeeData: mockEmployeeData,
    totalItems: mockEmployeeData.length,
    chartData: mockChartData,
    plannedData: mockPlannedDonutData,
    actualData: mockActualDonutData,
    statsData: mockStatsData
  },
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
    docs: {
      description: {
        story: 'Dashboard optimized for tablet viewing with balanced layout and readable components.'
      }
    }
  }
};

// Large dataset scenario
export const LargeDataset: Story = {
  name: 'Large Dataset',
  args: {
    employeeData: [
      ...mockEmployeeData,
      ...Array.from({ length: 50 }, (_, i) => ({
        id: `${i + 10}`,
        employeeName: `Employee ${i + 10}`,
        date: `2025-07-${String((i % 28) + 1).padStart(2, '0')}`,
        companyHours: Math.floor(Math.random() * 4) + 6,
        hoursInPlan: Math.floor(Math.random() * 4) + 6,
        requestedHours: Math.floor(Math.random() * 6) + 4,
        status: ["Conflict", "Partial Conflict", "Matched"][Math.floor(Math.random() * 3)] as any,
        alert: ["Return", "Pending", "Approved", "Rejected"][Math.floor(Math.random() * 4)] as any
      }))
    ],
    totalItems: 58,
    chartData: mockChartData,
    plannedData: {
      ...mockPlannedDonutData,
      hours: 4500,
      headcount: 200
    },
    actualData: {
      ...mockActualDonutData,
      hours: 4200,
      headcount: 195
    },
    statsData: {
      actualHours: 4200,
      plannedHours: 4500,
      hoursRatio: 93
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Dashboard handling a large dataset with pagination and performance considerations.'
      }
    }
  }
};

// Overtime focus scenario
export const OvertimeDashboard: Story = {
  name: 'Overtime Dashboard View',
  args: {
    employeeData: mockEmployeeData.filter(emp => emp.status === "Conflict" || emp.status === "Partial Conflict"),
    totalItems: mockEmployeeData.filter(emp => emp.status === "Conflict" || emp.status === "Partial Conflict").length,
    chartData: {
      ...mockChartData,
      requestedHours: mockChartData.requestedHours.map(point => ({ ...point, y: point.y + 3 }))
    },
    plannedData: mockPlannedDonutData,
    actualData: {
      ...mockActualDonutData,
      hours: mockActualDonutData.hours + 500
    },
    statsData: {
      ...mockStatsData,
      hoursRatio: 112
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Employee dashboard focused on overtime tracking and approval workflow, filtering for conflict cases only.'
      }
    }
  }
};