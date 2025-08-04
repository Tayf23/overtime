import type { Meta, StoryObj } from '@storybook/nextjs';
import EmployeeHoursChart, { type ChartData, type DataPoint } from '../components/Barchart';

const meta: Meta<typeof EmployeeHoursChart> = {
  title: 'Components/EmployeeHoursChart',
  component: EmployeeHoursChart,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    data: {
      description: 'Chart data containing employee and hours information',
    },
    emptyStateTitle: {
      description: 'Title text to display when chart has no data',
      control: { type: 'text' },
    },
    emptyStateMessage: {
      description: 'Message text to display when chart has no data',
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Generate mock data for all 31 days of July 2025
const generateMockData = (): ChartData => {
  const actualEmployees: DataPoint[] = [];
  const plannedEmployees: DataPoint[] = [];
  const requestedHours: DataPoint[] = [];
  const planHours: DataPoint[] = [];
  const companyHours: DataPoint[] = [];

  for (let day = 1; day <= 31; day++) {
    // Generate realistic mock data with some variation
    const baseActualEmployees = 3 + Math.sin(day * 0.2) * 0.5;
    const basePlannedEmployees = 5 + Math.sin(day * 0.15) * 0.8;
    const baseRequestedHours = 2 + Math.sin(day * 0.1) * 0.3;
    const basePlanHours = 5 + Math.sin(day * 0.25) * 1;
    const baseCompanyHours = 7 + Math.sin(day * 0.3) * 1.5;

    actualEmployees.push({
      x: day,
      y: Math.max(1, Math.round(baseActualEmployees * 10) / 10)
    });

    plannedEmployees.push({
      x: day,
      y: Math.max(1, Math.round(basePlannedEmployees * 10) / 10)
    });

    requestedHours.push({
      x: day,
      y: Math.max(0.5, Math.round(baseRequestedHours * 10) / 10)
    });

    planHours.push({
      x: day,
      y: Math.max(1, Math.round(basePlanHours * 10) / 10)
    });

    companyHours.push({
      x: day,
      y: Math.max(2, Math.round(baseCompanyHours * 10) / 10)
    });
  }

  return {
    actualEmployees,
    plannedEmployees,
    requestedHours,
    planHours,
    companyHours
  };
};

// Generate different patterns of data
const generateFlatData = (): ChartData => {
  const data: ChartData = {
    actualEmployees: [],
    plannedEmployees: [],
    requestedHours: [],
    planHours: [],
    companyHours: []
  };

  for (let day = 1; day <= 31; day++) {
    data.actualEmployees.push({ x: day, y: 3 });
    data.plannedEmployees.push({ x: day, y: 5 });
    data.requestedHours.push({ x: day, y: 2 });
    data.planHours.push({ x: day, y: 4 });
    data.companyHours.push({ x: day, y: 8 });
  }

  return data;
};

const generateTrendingUpData = (): ChartData => {
  const data: ChartData = {
    actualEmployees: [],
    plannedEmployees: [],
    requestedHours: [],
    planHours: [],
    companyHours: []
  };

  for (let day = 1; day <= 31; day++) {
    data.actualEmployees.push({ x: day, y: Math.min(8, 2 + day * 0.2) });
    data.plannedEmployees.push({ x: day, y: Math.min(10, 3 + day * 0.25) });
    data.requestedHours.push({ x: day, y: Math.min(5, 1 + day * 0.13) });
    data.planHours.push({ x: day, y: Math.min(8, 2 + day * 0.2) });
    data.companyHours.push({ x: day, y: Math.min(12, 5 + day * 0.23) });
  }

  return data;
};

const generateSparseData = (): ChartData => {
  const data: ChartData = {
    actualEmployees: [],
    plannedEmployees: [],
    requestedHours: [],
    planHours: [],
    companyHours: []
  };

  // Only add data for specific days
  const activeDays = [1, 5, 10, 15, 20, 25, 30];
  
  for (let day of activeDays) {
    data.actualEmployees.push({ x: day, y: 3 + Math.random() * 2 });
    data.plannedEmployees.push({ x: day, y: 4 + Math.random() * 3 });
    data.requestedHours.push({ x: day, y: 2 + Math.random() * 2 });
    data.planHours.push({ x: day, y: 3 + Math.random() * 3 });
    data.companyHours.push({ x: day, y: 6 + Math.random() * 3 });
  }

  return data;
};

export const Default: Story = {
  args: {
    data: generateMockData(),
  },
};

export const EmptyChart: Story = {
  args: {
    data: undefined,
  },
};

export const EmptyChartCustomMessage: Story = {
  args: {
    data: undefined,
    emptyStateTitle: "No employee data for July 2025",
    emptyStateMessage: "Please select a different month or check your data source.",
  },
};

export const FlatData: Story = {
  args: {
    data: generateFlatData(),
  },
};

export const TrendingUp: Story = {
  args: {
    data: generateTrendingUpData(),
  },
};

export const SparseData: Story = {
  args: {
    data: generateSparseData(),
  },
};

export const EmptyDataObject: Story = {
  args: {
    data: {
      actualEmployees: [],
      plannedEmployees: [],
      requestedHours: [],
      planHours: [],
      companyHours: []
    },
  },
};