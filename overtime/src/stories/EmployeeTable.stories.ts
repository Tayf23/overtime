import type { Meta, StoryObj } from '@storybook/nextjs';
import PatternFlyEmployeeTable, { type EmployeeRecord } from '../components/AproveEmployeeTable';

const meta: Meta<typeof PatternFlyEmployeeTable> = {
  title: 'Components/PatternFlyEmployeeTable',
  component: PatternFlyEmployeeTable,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    data: {
      description: 'Array of employee records to display in the table',
    },
    totalItems: {
      description: 'Total number of items for pagination',
      control: { type: 'number' },
    },
    defaultSelectedRows: {
      description: 'Array of row IDs that should be selected by default',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockData: EmployeeRecord[] = [
  {
    id: "1",
    employeeName: "####",
    date: "23-07-2025",
    companyHours: 9,
    hoursInPlan: 8,
    requestedHours: 7,
    status: "Conflict",
    alert: "Return",
  },
  {
    id: "2",
    employeeName: "####",
    date: "23-07-2025",
    companyHours: 9,
    hoursInPlan: 7,
    requestedHours: 7,
    status: "Partial Conflict",
    alert: "Pending",
  },
  {
    id: "3",
    employeeName: "####",
    date: "23-07-2025",
    companyHours: 9,
    hoursInPlan: 9,
    requestedHours: 9,
    status: "Matched",
    alert: "Approved",
  },
  {
    id: "4",
    employeeName: "####",
    date: "23-07-2025",
    companyHours: 9,
    hoursInPlan: 9,
    requestedHours: 9,
    status: "Matched",
    alert: "Rejected",
  },
  {
    id: "5",
    employeeName: "####",
    date: "23-07-2025",
    companyHours: 9,
    hoursInPlan: 9,
    requestedHours: 9,
    status: "Matched",
    alert: "Rejected",
  },
];

// Large dataset for testing pagination
const generateLargeDataset = (count: number): EmployeeRecord[] => {
  const statuses: Array<"Conflict" | "Partial Conflict" | "Matched"> = ["Conflict", "Partial Conflict", "Matched"];
  const alerts: Array<"Return" | "Pending" | "Approved" | "Rejected"> = ["Return", "Pending", "Approved", "Rejected"];
  
  return Array.from({ length: count }, (_, index) => ({
    id: `${index + 1}`,
    employeeName: `Employee ${index + 1}`,
    date: "23-07-2025",
    companyHours: 9,
    hoursInPlan: Math.floor(Math.random() * 3) + 7,
    requestedHours: Math.floor(Math.random() * 3) + 7,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    alert: alerts[Math.floor(Math.random() * alerts.length)],
  }));
};

export const Default: Story = {
  args: {
    data: mockData,
    totalItems: 523,
    defaultSelectedRows: ["2"], // Second row pre-selected
  },
};

export const EmptyTable: Story = {
  args: {
    data: [],
    totalItems: 0,
    defaultSelectedRows: [],
  },
};

export const LargeDataset: Story = {
  args: {
    data: generateLargeDataset(20), // Show 20 items per page
    totalItems: 523,
    defaultSelectedRows: [],
  },
};

export const AllConflicts: Story = {
  args: {
    data: mockData.map(item => ({ ...item, status: "Conflict" as const })),
    totalItems: mockData.length,
    defaultSelectedRows: [],
  },
};

export const AllMatched: Story = {
  args: {
    data: mockData.map(item => ({ ...item, status: "Matched" as const, alert: "Approved" as const })),
    totalItems: mockData.length,
    defaultSelectedRows: [],
  },
};

export const MultipleSelected: Story = {
  args: {
    data: mockData,
    totalItems: 523,
    defaultSelectedRows: ["1", "3", "5"], // Multiple rows pre-selected
  },
};