'use client';

import React from 'react';
import {
  Card,
  CardBody,
  Flex,
  FlexItem,
  Title
} from '@patternfly/react-core';
import { ChartDonut } from '@patternfly/react-charts/victory';

/*
  🎛️ HOW TO CUSTOMIZE CHART SIZES:
  
  1. Chart Size: Modify 'outerSize' and 'innerSize' variables
     - outerSize: Main donut chart size (currently 280px)
     - innerSize: Inner donut chart size (currently 180px)
     - containerHeight: Total container height (currently 320px)
  
  2. Container Width: Change maxWidth in TotalPlannedActualCharts
     - Currently set to '700px'
  
  3. Inner Radius: Adjust innerRadius values
     - Outer chart: currently 80
     - Inner chart: currently 45
     
  4. Gap between charts: Change gap prop (gapMd, gapLg, gapSm)
*/

export interface DonutDataPoint {
  x: string;
  y: number;
}

export interface ChartData {
  outerData: DonutDataPoint[];
  innerData: DonutDataPoint[];
  hours: number;
  headcount: number;
}

export interface TotalPlannedActualChartsProps {
  plannedData?: ChartData;
  actualData?: ChartData;
  emptyStateTitle?: string;
  emptyStateMessage?: string;
}

// Custom color scale matching the PDF
const greenColors = ['#00AC2B']; // Green
const orangeColors = ['#E35205']; // Orange  
const yellowColors = ['#FFCD00']; // Yellow
const colorScale = [greenColors, orangeColors, yellowColors];

// Single donut chart component with nested appearance
const NestedDonutChart: React.FC<{
  title: string;
  outerData: Array<{ x: string; y: number }>;
  innerData: Array<{ x: string; y: number }>;
  hours: number;
  headcount: number;
}> = ({ title, outerData, innerData, hours, headcount }) => {
  // Chart dimensions - adjust these to change size
  const outerSize = 280; // Main chart size
  const innerSize = 200; // Inner chart size
  const containerHeight = 320; // Total container height
  
  return (
    <Flex 
      direction={{ default: 'column' }}
      alignItems={{ default: 'alignItemsCenter' }} 
      justifyContent={{default: 'justifyContentCenter'}}
    >
      <FlexItem>
        <Title headingLevel="h2" size="lg" style={{ marginBottom: '1rem', fontWeight: 'bold' }}>
          {title}
        </Title>
      </FlexItem>
      <FlexItem>
        <div style={{ 
          position: 'relative', 
          height: `${containerHeight}px`, 
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {/* Outer donut chart */}
          <ChartDonut
            ariaDesc={`${title} outer ring`}
            ariaTitle={`${title} distribution`}
            constrainToVisibleArea={true}
            data={outerData}
            height={outerSize}
            width={outerSize}
            innerRadius={100}
            padAngle={2}
            colorScale={colorScale}
            padding={{
              bottom: 20,
              left: 20,
              right: 20,
              top: 20
            }}
          />
          
          {/* Inner donut chart - perfectly centered */}
          <div style={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)',
            width: `${innerSize}px`,
            height: `${innerSize}px`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <ChartDonut
              ariaDesc={`${title} inner ring`}
              ariaTitle={`${title} inner distribution`}
              constrainToVisibleArea={true}
              data={innerData}
              height={innerSize}
              width={innerSize}
              innerRadius={70}
              padAngle={2}
              colorScale={colorScale}
              padding={{
                bottom: 10,
                left: 10,
                right: 10,
                top: 10
              }}
            />
          </div>
          
          {/* Center text - perfectly centered */}
          <div 
            style={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              fontSize: '18px',
              fontWeight: '600',
              lineHeight: '1.3',
              color: '#151515',
              zIndex: 10,
              pointerEvents: 'none' // Prevent blocking chart interactions
            }}
          >
            <div style={{ marginBottom: '2px' }}>H: {hours}</div>
            <div>HC: {headcount}</div>
          </div>
        </div>
      </FlexItem>
    </Flex>
  );
};

const TotalPlannedActualCharts: React.FC<TotalPlannedActualChartsProps> = ({ 
  plannedData,
  actualData,
  emptyStateTitle = "No data available",
  emptyStateMessage = "There is no planned or actual data to display."
}) => {
  // Check if both data sets are empty
  const isDataEmpty = !plannedData && !actualData;

  // Empty state
  if (isDataEmpty) {
    return (
      <Card style={{ height: '100%' }}>
        <CardBody>
          <div style={{ 
            minHeight: '320px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            color: '#6A6E73'
          }}>
            <div style={{ fontSize: '16px', marginBottom: '8px', fontWeight: 500 }}>
              {emptyStateTitle}
            </div>
            <div style={{ fontSize: '14px' }}>
              {emptyStateMessage}
            </div>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card style={{ height: '100%' }}>
      <CardBody>
        <Flex 
          direction={{ default: 'row' }} 
          gap={{ default: 'gapMd' }}
          style={{ width: '100%' }}
        >
          <FlexItem flex={{ default: 'flex_1' }}>
            {plannedData ? (
              <NestedDonutChart
                title="Total Planned"
                outerData={plannedData.outerData}
                innerData={plannedData.innerData}
                hours={plannedData.hours}
                headcount={plannedData.headcount}
              />
            ) : (
              <div style={{ 
                height: '320px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6A6E73'
              }}>
                No planned data
              </div>
            )}
          </FlexItem>
          
          <FlexItem flex={{ default: 'flex_1' }}>
            {actualData ? (
              <NestedDonutChart
                title="Total Actual"
                outerData={actualData.outerData}
                innerData={actualData.innerData}
                hours={actualData.hours}
                headcount={actualData.headcount}
              />
            ) : (
              <div style={{ 
                height: '320px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6A6E73'
              }}>
                No actual data
              </div>
            )}
          </FlexItem>
        </Flex>
      </CardBody>
    </Card>
  );
};

export default TotalPlannedActualCharts;



//with mockdata
// 'use client';

// import React from 'react';
// import {
//   Card,
//   CardBody,
//   Flex,
//   FlexItem,
//   Title
// } from '@patternfly/react-core';
// import { ChartDonut } from '@patternfly/react-charts/victory';

// /*
//   🎛️ HOW TO CUSTOMIZE CHART SIZES:
  
//   1. Chart Size: Modify 'outerSize' and 'innerSize' variables
//      - outerSize: Main donut chart size (currently 280px)
//      - innerSize: Inner donut chart size (currently 180px)
//      - containerHeight: Total container height (currently 320px)
  
//   2. Container Width: Change maxWidth in TotalPlannedActualCharts
//      - Currently set to '700px'
  
//   3. Inner Radius: Adjust innerRadius values
//      - Outer chart: currently 80
//      - Inner chart: currently 45
     
//   4. Gap between charts: Change gap prop (gapMd, gapLg, gapSm)
// */

// // Data for the charts - simplified for testing
// const plannedOuterData = [
//   { x: 'Completed', y: 70 },
//   { x: 'In Progress', y: 20 },
//   { x: 'Pending', y: 10 }
// ];

// const plannedInnerData = [
//   { x: 'Completed', y: 65 },
//   { x: 'In Progress', y: 25 },
//   { x: 'Pending', y: 10 }
// ];

// const actualOuterData = [
//   { x: 'Completed', y: 75 },
//   { x: 'In Progress', y: 15 },
//   { x: 'Pending', y: 10 }
// ];

// const actualInnerData = [
//   { x: 'Completed', y: 60 },
//   { x: 'In Progress', y: 30 },
//   { x: 'Pending', y: 10 }
// ];

// // Custom color scale matching the PDF
// const greenColors = ['#00AC2B']; // Green
// const orangeColors = ['#E35205']; // Orange  
// const yellowColors = ['#FFCD00']; // Yellow
// // const colorScale = ['#28a745', '#fd7e14', '#ffc107'];
// const colorScale = [greenColors, orangeColors, yellowColors];

// // Single donut chart component with nested appearance
// const NestedDonutChart: React.FC<{
//   title: string;
//   outerData: Array<{ x: string; y: number }>;
//   innerData: Array<{ x: string; y: number }>;
//   hours: number;
//   headcount: number;
// }> = ({ title, outerData, innerData, hours, headcount }) => {
//   // Chart dimensions - adjust these to change size
//   const outerSize = 280; // Main chart size
//   const innerSize = 200; // Inner chart size
//   const containerHeight = 320; // Total container height
  
//   return (
//     <Flex 
//       direction={{ default: 'column' }}
//       alignItems={{ default: 'alignItemsCenter' }} 
//       justifyContent={{default: 'justifyContentCenter'}}
//     >
//       <FlexItem>
//         <Title headingLevel="h2" size="lg" style={{ marginBottom: '1rem', fontWeight: 'bold' }}>
//           {title}
//         </Title>
//       </FlexItem>
//       <FlexItem>
//         <div style={{ 
//           position: 'relative', 
//           height: `${containerHeight}px`, 
//           width: '100%',
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center'
//         }}>
//           {/* Outer donut chart */}
//           <ChartDonut
//             ariaDesc={`${title} outer ring`}
//             ariaTitle={`${title} distribution`}
//             constrainToVisibleArea={true}
//             data={outerData}
//             height={outerSize}
//             width={outerSize}
//             innerRadius={100}
//             padAngle={2}
//             colorScale={colorScale}
//             padding={{
//               bottom: 20,
//               left: 20,
//               right: 20,
//               top: 20
//             }}
//           />
          
//           {/* Inner donut chart - perfectly centered */}
//           <div style={{ 
//             position: 'absolute', 
//             top: '50%', 
//             left: '50%', 
//             transform: 'translate(-50%, -50%)',
//             width: `${innerSize}px`,
//             height: `${innerSize}px`,
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center'
//           }}>
//             <ChartDonut
//               ariaDesc={`${title} inner ring`}
//               ariaTitle={`${title} inner distribution`}
//               constrainToVisibleArea={true}
//               data={innerData}
//               height={innerSize}
//               width={innerSize}
//               innerRadius={70}
//               padAngle={2}
//               colorScale={colorScale}
//               padding={{
//                 bottom: 10,
//                 left: 10,
//                 right: 10,
//                 top: 10
//               }}
//             />
//           </div>
          
//           {/* Center text - perfectly centered */}
//           <div 
//             style={{ 
//               position: 'absolute', 
//               top: '50%', 
//               left: '50%', 
//               transform: 'translate(-50%, -50%)',
//               textAlign: 'center',
//               fontSize: '18px',
//               fontWeight: '600',
//               lineHeight: '1.3',
//               color: '#151515',
//               zIndex: 10,
//               pointerEvents: 'none' // Prevent blocking chart interactions
//             }}
//           >
//             <div style={{ marginBottom: '2px' }}>H: {hours}</div>
//             <div>HC: {headcount}</div>
//           </div>
//         </div>
//       </FlexItem>
//     </Flex>
//   );
// };

// const TotalPlannedActualCharts: React.FC = () => {
//   return (
//     <Card style={{ height: '100%' }}>
//       <CardBody>
//         <Flex 
//           direction={{ default: 'row' }} 
//           gap={{ default: 'gapMd' }}
//           style={{ width: '100%' }}
//         >
//           <FlexItem flex={{ default: 'flex_1' }}>
//             <NestedDonutChart
//               title="Total Planned"
//               outerData={plannedOuterData}
//               innerData={plannedInnerData}
//               hours={3000}
//               headcount={50}
//             />
//           </FlexItem>
          
//           <FlexItem flex={{ default: 'flex_1' }}>
//             <NestedDonutChart
//               title="Total Actual"
//               outerData={actualOuterData}
//               innerData={actualInnerData}
//               hours={3000}
//               headcount={50}
//             />
//           </FlexItem>
//         </Flex>
//       </CardBody>
//     </Card>
//   );
// };

// export default TotalPlannedActualCharts;

