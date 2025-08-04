import type { Meta, StoryObj } from '@storybook/nextjs';
import TotalPlannedActualCharts, { 
  type ChartData, 
  type DonutDataPoint,
  type TotalPlannedActualChartsProps 
} from '../components/DonutNestedChart';

const meta: Meta<typeof TotalPlannedActualCharts> = {
  title: 'Components/TotalPlannedActualCharts',
  component: TotalPlannedActualCharts,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    plannedData: {
      description: 'Data for the planned donut chart',
    },
    actualData: {
      description: 'Data for the actual donut chart',
    },
    emptyStateTitle: {
      description: 'Title text to display when charts have no data',
      control: { type: 'text' },
    },
    emptyStateMessage: {
      description: 'Message text to display when charts have no data',
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Mock data from the original component
const mockPlannedData: ChartData = {
  outerData: [
    { x: 'Completed', y: 70 },
    { x: 'In Progress', y: 20 },
    { x: 'Pending', y: 10 }
  ],
  innerData: [
    { x: 'Completed', y: 65 },
    { x: 'In Progress', y: 25 },
    { x: 'Pending', y: 10 }
  ],
  hours: 3000,
  headcount: 50
};

const mockActualData: ChartData = {
  outerData: [
    { x: 'Completed', y: 75 },
    { x: 'In Progress', y: 15 },
    { x: 'Pending', y: 10 }
  ],
  innerData: [
    { x: 'Completed', y: 60 },
    { x: 'In Progress', y: 30 },
    { x: 'Pending', y: 10 }
  ],
  hours: 3000,
  headcount: 50
};

// Different data variations
const highCompletionData: ChartData = {
  outerData: [
    { x: 'Completed', y: 90 },
    { x: 'In Progress', y: 8 },
    { x: 'Pending', y: 2 }
  ],
  innerData: [
    { x: 'Completed', y: 85 },
    { x: 'In Progress', y: 10 },
    { x: 'Pending', y: 5 }
  ],
  hours: 4500,
  headcount: 75
};

const highPendingData: ChartData = {
  outerData: [
    { x: 'Completed', y: 20 },
    { x: 'In Progress', y: 30 },
    { x: 'Pending', y: 50 }
  ],
  innerData: [
    { x: 'Completed', y: 15 },
    { x: 'In Progress', y: 25 },
    { x: 'Pending', y: 60 }
  ],
  hours: 1500,
  headcount: 25
};

const balancedData: ChartData = {
  outerData: [
    { x: 'Completed', y: 33 },
    { x: 'In Progress', y: 34 },
    { x: 'Pending', y: 33 }
  ],
  innerData: [
    { x: 'Completed', y: 33 },
    { x: 'In Progress', y: 34 },
    { x: 'Pending', y: 33 }
  ],
  hours: 2400,
  headcount: 40
};

export const Default: Story = {
  args: {
    plannedData: mockPlannedData,
    actualData: mockActualData,
  },
};

export const EmptyState: Story = {
  args: {
    plannedData: undefined,
    actualData: undefined,
  },
};

export const EmptyStateCustomMessage: Story = {
  args: {
    plannedData: undefined,
    actualData: undefined,
    emptyStateTitle: "No project data",
    emptyStateMessage: "Please select a project to view planned vs actual metrics.",
  },
};

export const PlannedOnly: Story = {
  args: {
    plannedData: mockPlannedData,
    actualData: undefined,
  },
};

export const ActualOnly: Story = {
  args: {
    plannedData: undefined,
    actualData: mockActualData,
  },
};

export const HighCompletion: Story = {
  args: {
    plannedData: highCompletionData,
    actualData: highCompletionData,
  },
};

export const HighPending: Story = {
  args: {
    plannedData: highPendingData,
    actualData: highPendingData,
  },
};

export const Balanced: Story = {
  args: {
    plannedData: balancedData,
    actualData: balancedData,
  },
};

export const MismatchedData: Story = {
  args: {
    plannedData: highCompletionData,
    actualData: highPendingData,
  },
};