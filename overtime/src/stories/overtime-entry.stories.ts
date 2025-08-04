// import type { Meta, StoryObj } from '@storybook/nextjs';
// import  OverTimeEntry  from '../app/overtime-entry/page';


//   const OverTimeEntryData=[
//     {
//       id: "1",
//       date: "23-07-2025",
//       hours: 9,
//       status: "Inserted",
//       statusId: "7",
//       comment: "Conflict",
//       employee: "John Doe"
//     },
//      {
//       id: "1",
//       date: "23-07-2025",
//       hours: 9,
//       status: "Inserted",
//       statusId: "7",
//       comment: "Conflict",
//       employee: "John Doe"
//     },
//   ]



// const meta: Meta<typeof OverTimeEntry> = {
//     title: 'Overtime/Entry',
//     component: OverTimeEntry
// }

// export default meta;
// type Story = StoryObj<typeof OverTimeEntry>;

// export const Default : Story = {
//   }

// // export const OvertimePage: Story = {
//     // args: {
//     // data: OverTimeEntryData,  } 
// // }



import type { Meta, StoryObj } from '@storybook/nextjs';
// Import your component directly - adjust the path to match your file structure
import OverTimeEntry from '../app/request-dashboard/page';

const OverTimeEntryData = [
  {
    id: "1",
    date: "2025-07-23",
    hours: 9,
    status: "Inserted" as const,
    statusId: "INS-001",
    comment: "Project deadline work",
    employee: "John Doe"
  },
  {
    id: "2",
    date: "2025-07-24",
    hours: 5,
    status: "Pending" as const,
    statusId: "PEN-002",
    comment: "Weekend maintenance",
    employee: "Jane Smith"
  },
  {
    id: "3",
    date: "2025-07-25",
    hours: 3,
    status: "Approved" as const,
    statusId: "APP-003",
    comment: "Emergency fix",
    employee: "Bob Wilson"
  },
  {
    id: "4",
    date: "2025-07-26",
    hours: 8,
    status: "Rejected" as const,
    statusId: "REJ-004",
    comment: "Overtime not authorized",
    rejectComment: "No prior approval from manager",
    employee: "Alice Brown"
  },
  {
    id: "5",
    date: "2025-07-27",
    hours: 6,
    status: "Inserted" as const,
    statusId: "INS-005",
    comment: "Client meeting preparation",
    employee: "Mike Johnson"
  }
];

const meta: Meta<typeof OverTimeEntry> = {
  title: 'Overtime/Entry',
  component: OverTimeEntry,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    data: {
      description: 'Array of overtime entries to display',
    },
    onAddEntries: {
      description: 'Callback when new entries are added (supports multiple dates)',
      action: 'entries added',
    },
    onEditEntry: {
      description: 'Callback when an entry is edited',
      action: 'entry edited',
    },
    onDeleteEntry: {
      description: 'Callback when an entry is deleted',
      action: 'entry deleted',
    },
    onSubmitEntry: {
      description: 'Callback when an entry is submitted',
      action: 'entry submitted',
    },
  },
};

export default meta;
type Story = StoryObj<typeof OverTimeEntry>;

// Empty state story
export const Empty: Story = {
  args: {
    data: [],
  }
};

// Story with sample data
export const WithData: Story = {
  args: {
    data: OverTimeEntryData,
    onAddEntries: (entries) => {
      console.log('Adding entries:', entries);
      // In a real app, you would update your state/database here
    },
    onEditEntry: (id, entry) => {
      console.log('Editing entry:', id, entry);
    },
    onDeleteEntry: (id) => {
      console.log('Deleting entry:', id);
    },
    onSubmitEntry: (id) => {
      console.log('Submitting entry:', id);
    },
  }
};

// Story with many entries for testing pagination
export const WithManyEntries: Story = {
  args: {
    data: Array.from({ length: 50 }, (_, index) => ({
      id: `entry-${index + 1}`,
      date: `2025-07-${String((index % 30) + 1).padStart(2, '0')}`,
      hours: Math.floor(Math.random() * 8) + 1,
      status: ['Pending', 'Approved', 'Rejected', 'Inserted'][index % 4] as any,
      statusId: `STATUS-${String(index + 1).padStart(3, '0')}`,
      comment: `Sample overtime work ${index + 1}`,
      employee: `Employee ${index + 1}`,
      rejectComment: index % 7 === 0 ? 'Not approved by manager' : undefined,
    })),
    onAddEntries: (entries) => console.log('Adding entries:', entries),
    onEditEntry: (id, entry) => console.log('Editing:', id, entry),
    onDeleteEntry: (id) => console.log('Deleting:', id),
    onSubmitEntry: (id) => console.log('Submitting:', id),
  }
};

// Story showing only specific status types
export const OnlyInsertedEntries: Story = {
  args: {
    data: OverTimeEntryData.filter(entry => entry.status === 'Inserted'),
    onAddEntries: (entries) => console.log('Adding entries:', entries),
    onEditEntry: (id, entry) => console.log('Editing:', id, entry),
    onDeleteEntry: (id) => console.log('Deleting:', id),
    onSubmitEntry: (id) => console.log('Submitting:', id),
  }
};

export const OnlyApprovedEntries: Story = {
  args: {
    data: OverTimeEntryData.filter(entry => entry.status === 'Approved'),
  }
};