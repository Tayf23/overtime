import type { StoryObj } from '@storybook/nextjs';
import StatsCard from '../components/StatsCard';

const meta = {
  title: 'Components/StatsCard',
  component: StatsCard,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story: any) => (
      <div style={{ width: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof StatsCard>;

// Default mock data from original component
export const Default: Story = {
  args: {
    actualHours: 21807,
    plannedHours: 23667,
    hoursRatio: 92,
  },
};

export const EmptyState: Story = {
  args: {},
};

export const EmptyStateCustomMessage: Story = {
  args: {
    emptyStateTitle: "No hours tracked",
    emptyStateMessage: "Time tracking has not been enabled for this project.",
  },
};

export const ActualHoursOnly: Story = {
  args: {
    actualHours: 15000,
  },
};

export const PlannedHoursOnly: Story = {
  args: {
    plannedHours: 20000,
  },
};

export const RatioOnly: Story = {
  args: {
    hoursRatio: 85,
  },
};

export const OverBudget: Story = {
  args: {
    actualHours: 30000,
    plannedHours: 25000,
    hoursRatio: 120,
  },
};

export const UnderBudget: Story = {
  args: {
    actualHours: 10000,
    plannedHours: 15000,
    hoursRatio: 67,
  },
};

export const PerfectMatch: Story = {
  args: {
    actualHours: 20000,
    plannedHours: 20000,
    hoursRatio: 100,
  },
};

export const LargeNumbers: Story = {
  args: {
    actualHours: 150000,
    plannedHours: 175000,
    hoursRatio: 86,
  },
};

export const SmallNumbers: Story = {
  args: {
    actualHours: 120,
    plannedHours: 150,
    hoursRatio: 80,
  },
};

export const ZeroActualHours: Story = {
  args: {
    actualHours: 0,
    plannedHours: 5000,
    hoursRatio: 0,
  },
};

export const MissingRatio: Story = {
  args: {
    actualHours: 15000,
    plannedHours: 18000,
    // hoursRatio intentionally omitted
  },
};