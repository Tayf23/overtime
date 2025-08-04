'use client';

import React, { useState } from 'react';
import {
  PageSection,
  Title,
  Flex,
  FlexItem,
  Card,
  CardBody,
  Dropdown,
  DropdownItem,
  DropdownList,
  MenuToggle,
  MenuToggleElement
} from '@patternfly/react-core';
import { CalendarAltIcon } from '@patternfly/react-icons';

// Import your existing components
import TotalPlannedActualCharts from '../../components/DonutNestedChart';
import EmployeeHoursChart from '../../components/Barchart';
import PatternFlyEmployeeTable from '../../components/AproveEmployeeTable';
import StatsCard from '../../components/StatsCard';

// Import types
import type { EmployeeRecord } from '../../components/AproveEmployeeTable';
import type { ChartData } from '../../components/Barchart';
import type { ChartData as DonutChartData } from '../../components/DonutNestedChart';
import type { StatsCardProps } from '../../components/StatsCard';

interface EmployeeDashboardProps {
  employeeData?: EmployeeRecord[];
  totalItems?: number;
  chartData?: ChartData;
  plannedData?: DonutChartData;
  actualData?: DonutChartData;
  statsData?: StatsCardProps;
  defaultSelectedRows?: string[];
}

const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({
  employeeData,
  totalItems,
  chartData,
  plannedData,
  actualData,
  statsData,
  defaultSelectedRows
}) => {
  const [isMonthDropdownOpen, setIsMonthDropdownOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('Month');

  const monthDropdownItems = [
    <DropdownItem key="january" onClick={() => setSelectedMonth('January')}>
      January
    </DropdownItem>,
    <DropdownItem key="february" onClick={() => setSelectedMonth('February')}>
      February
    </DropdownItem>,
    <DropdownItem key="march" onClick={() => setSelectedMonth('March')}>
      March
    </DropdownItem>,
    <DropdownItem key="april" onClick={() => setSelectedMonth('April')}>
      April
    </DropdownItem>,
    <DropdownItem key="may" onClick={() => setSelectedMonth('May')}>
      May
    </DropdownItem>,
    <DropdownItem key="june" onClick={() => setSelectedMonth('June')}>
      June
    </DropdownItem>,
    <DropdownItem key="july" onClick={() => setSelectedMonth('July')}>
      July
    </DropdownItem>,
    <DropdownItem key="august" onClick={() => setSelectedMonth('August')}>
      August
    </DropdownItem>,
    <DropdownItem key="september" onClick={() => setSelectedMonth('September')}>
      September
    </DropdownItem>,
    <DropdownItem key="october" onClick={() => setSelectedMonth('October')}>
      October
    </DropdownItem>,
    <DropdownItem key="november" onClick={() => setSelectedMonth('November')}>
      November
    </DropdownItem>,
    <DropdownItem key="december" onClick={() => setSelectedMonth('December')}>
      December
    </DropdownItem>
  ];

  return (
    <>
      {/* Header Section */}
      <PageSection style={{ paddingBottom: '16px' }}>
        <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }}>
          <FlexItem>
            <Dropdown
              isOpen={isMonthDropdownOpen}
              onSelect={() => setIsMonthDropdownOpen(false)}
              onOpenChange={(isOpen: boolean) => setIsMonthDropdownOpen(isOpen)}
              toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                <MenuToggle
                  ref={toggleRef}
                  onClick={() => setIsMonthDropdownOpen(!isMonthDropdownOpen)}
                  isExpanded={isMonthDropdownOpen}
                  variant="primary"
                  icon={<CalendarAltIcon />}
                  style={{ minWidth: '120px' }}
                >
                  {selectedMonth}
                </MenuToggle>
              )}
              shouldFocusToggleOnSelect
            >
              <DropdownList>{monthDropdownItems}</DropdownList>
            </Dropdown>
          </FlexItem>
        </Flex>
      </PageSection>

      {/* Summary Section */}
      <PageSection style={{ paddingTop: '0', paddingBottom: '24px' }}>
        <Title headingLevel="h1" size="xl" style={{ marginBottom: '16px', fontWeight: 'bold' }}>
          Summary
        </Title>
        
        <Flex gap={{ default: 'gapLg' }} alignItems={{ default: 'alignItemsStretch' }}>
          <FlexItem flex={{ default: 'flex_2' }}>
            <TotalPlannedActualCharts 
              plannedData={plannedData}
              actualData={actualData}
            />
          </FlexItem>
          <FlexItem flex={{ default: 'flex_1' }}>
            <StatsCard 
              actualHours={statsData?.actualHours}
              plannedHours={statsData?.plannedHours}
              hoursRatio={statsData?.hoursRatio}
            />
          </FlexItem>
        </Flex>
      </PageSection>

      {/* Charts Section */}
      <PageSection style={{ paddingTop: '0', paddingBottom: '24px' }}>
        <Card>
          <CardBody style={{ padding: '24px' }}>
            <EmployeeHoursChart data={chartData} />
          </CardBody>
        </Card>
      </PageSection>

      {/* Table Section */}
      <PageSection style={{ paddingTop: '0' }}>
        <PatternFlyEmployeeTable 
          data={employeeData}
          totalItems={totalItems}
          defaultSelectedRows={defaultSelectedRows}
        />
      </PageSection>
    </>
  );
};

export default EmployeeDashboard;






// 'use client';

// import React, { useState } from 'react';
// import {
//   PageSection,
//   Title,
//   Flex,
//   FlexItem,
//   Card,
//   CardBody,
//   Dropdown,
//   DropdownItem,
//   DropdownList,
//   MenuToggle,
//   MenuToggleElement
// } from '@patternfly/react-core';
// import { CalendarAltIcon } from '@patternfly/react-icons';

// // Import your existing components
// import TotalPlannedActualCharts from '../../components/DonutNestedChart';
// import EmployeeHoursChart from '../../components/Barchart';
// import PatternFlyEmployeeTable from '../../components/AproveEmployeeTable';
// import StatsCard from '../../components/StatsCard';

// const EmployeeDashboard: React.FC = () => {
//   const [isMonthDropdownOpen, setIsMonthDropdownOpen] = useState(false);
//   const [selectedMonth, setSelectedMonth] = useState('Month');

//   const monthDropdownItems = [
//     <DropdownItem key="january" onClick={() => setSelectedMonth('January')}>
//       January
//     </DropdownItem>,
//     <DropdownItem key="february" onClick={() => setSelectedMonth('February')}>
//       February
//     </DropdownItem>,
//     <DropdownItem key="march" onClick={() => setSelectedMonth('March')}>
//       March
//     </DropdownItem>,
//     <DropdownItem key="april" onClick={() => setSelectedMonth('April')}>
//       April
//     </DropdownItem>,
//     <DropdownItem key="may" onClick={() => setSelectedMonth('May')}>
//       May
//     </DropdownItem>,
//     <DropdownItem key="june" onClick={() => setSelectedMonth('June')}>
//       June
//     </DropdownItem>,
//     <DropdownItem key="july" onClick={() => setSelectedMonth('July')}>
//       July
//     </DropdownItem>,
//     <DropdownItem key="august" onClick={() => setSelectedMonth('August')}>
//       August
//     </DropdownItem>,
//     <DropdownItem key="september" onClick={() => setSelectedMonth('September')}>
//       September
//     </DropdownItem>,
//     <DropdownItem key="october" onClick={() => setSelectedMonth('October')}>
//       October
//     </DropdownItem>,
//     <DropdownItem key="november" onClick={() => setSelectedMonth('November')}>
//       November
//     </DropdownItem>,
//     <DropdownItem key="december" onClick={() => setSelectedMonth('December')}>
//       December
//     </DropdownItem>
//   ];

//   return (
//     <>
//       {/* Header Section */}
//       <PageSection style={{ paddingBottom: '16px' }}>
//         <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }}>
//           <FlexItem>
//             <Dropdown
//               isOpen={isMonthDropdownOpen}
//               onSelect={() => setIsMonthDropdownOpen(false)}
//               onOpenChange={(isOpen: boolean) => setIsMonthDropdownOpen(isOpen)}
//               toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                 <MenuToggle
//                   ref={toggleRef}
//                   onClick={() => setIsMonthDropdownOpen(!isMonthDropdownOpen)}
//                   isExpanded={isMonthDropdownOpen}
//                   variant="primary"
//                   icon={<CalendarAltIcon />}
//                   style={{ minWidth: '120px' }}
//                 >
//                   {selectedMonth}
//                 </MenuToggle>
//               )}
//               shouldFocusToggleOnSelect
//             >
//               <DropdownList>{monthDropdownItems}</DropdownList>
//             </Dropdown>
//           </FlexItem>
//         </Flex>
//       </PageSection>

//       {/* Summary Section */}
//       <PageSection style={{ paddingTop: '0', paddingBottom: '24px' }}>
//         <Title headingLevel="h1" size="xl" style={{ marginBottom: '16px', fontWeight: 'bold' }}>
//           Summary
//         </Title>
        
//         <Flex gap={{ default: 'gapLg' }} alignItems={{ default: 'alignItemsStretch' }}>
//           <FlexItem flex={{ default: 'flex_2' }}>
//             <TotalPlannedActualCharts />
//           </FlexItem>
//           <FlexItem flex={{ default: 'flex_1' }}>
//             <StatsCard/>
//           </FlexItem>
//         </Flex>
//       </PageSection>

//       {/* Charts Section */}
//       <PageSection style={{ paddingTop: '0', paddingBottom: '24px' }}>
//         <Card>
//           <CardBody style={{ padding: '24px' }}>
//             <EmployeeHoursChart />
//           </CardBody>
//         </Card>
//       </PageSection>

//       {/* Table Section */}
//       <PageSection style={{ paddingTop: '0' }}>
//         <PatternFlyEmployeeTable />
//       </PageSection>
//     </>
//   );
// };

// export default EmployeeDashboard;