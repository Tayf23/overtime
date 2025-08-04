'use client';

import React from 'react';
import {
  Card,
  CardBody,
  Flex,
  FlexItem,
  Title
} from '@patternfly/react-core';

export interface StatsCardProps {
  actualHours?: number;
  plannedHours?: number;
  hoursRatio?: number;
  emptyStateTitle?: string;
  emptyStateMessage?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  actualHours,
  plannedHours,
  hoursRatio,
  emptyStateTitle = "No data available",
  emptyStateMessage = "Hours data is not available at this time."
}) => {
  // Check if all data is undefined
  const hasData = actualHours !== undefined || plannedHours !== undefined || hoursRatio !== undefined;

  // Empty state
  if (!hasData) {
    return (
      <Card style={{ height: '100%' }}>
        <CardBody>
          <div style={{ 
            minHeight: '250px',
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
          direction={{ default: 'column' }}
          spaceItems={{ default: 'spaceItemsLg' }}
          style={{ height: '100%' }}
          justifyContent={{ default: 'justifyContentCenter' }}
        >
          {actualHours !== undefined && (
            <FlexItem>
              <Flex direction={{ default: 'column' }} spaceItems={{ default: 'spaceItemsXs' }}>
                <FlexItem>
                  <Title 
                    headingLevel="h3" 
                    size="md" 
                    style={{ 
                      color: '#6A6E73',
                      fontWeight: 'normal',
                      fontSize: '14px'
                    }}
                  >
                    Actual hours until today
                  </Title>
                </FlexItem>
                <FlexItem>
                  <Title 
                    headingLevel="h2" 
                    size="2xl" 
                    style={{ 
                      color: '#151515',
                      fontWeight: 'bold',
                      fontSize: '28px'
                    }}
                  >
                    {actualHours.toLocaleString()}
                  </Title>
                </FlexItem>
              </Flex>
            </FlexItem>
          )}

          {plannedHours !== undefined && (
            <FlexItem>
              <Flex direction={{ default: 'column' }} spaceItems={{ default: 'spaceItemsXs' }}>
                <FlexItem>
                  <Title 
                    headingLevel="h3" 
                    size="md" 
                    style={{ 
                      color: '#6A6E73',
                      fontWeight: 'normal',
                      fontSize: '14px'
                    }}
                  >
                    Planned hours until today
                  </Title>
                </FlexItem>
                <FlexItem>
                  <Title 
                    headingLevel="h2" 
                    size="2xl" 
                    style={{ 
                      color: '#151515',
                      fontWeight: 'bold',
                      fontSize: '28px'
                    }}
                  >
                    {plannedHours.toLocaleString()}
                  </Title>
                </FlexItem>
              </Flex>
            </FlexItem>
          )}

          {hoursRatio !== undefined && (
            <FlexItem>
              <Flex direction={{ default: 'column' }} spaceItems={{ default: 'spaceItemsXs' }}>
                <FlexItem>
                  <Title 
                    headingLevel="h3" 
                    size="md" 
                    style={{ 
                      color: '#6A6E73',
                      fontWeight: 'normal',
                      fontSize: '14px'
                    }}
                  >
                    Hours ratio
                  </Title>
                </FlexItem>
                <FlexItem>
                  <Title 
                    headingLevel="h2" 
                    size="2xl" 
                    style={{ 
                      color: '#151515',
                      fontWeight: 'bold',
                      fontSize: '28px'
                    }}
                  >
                    {hoursRatio}%
                  </Title>
                </FlexItem>
              </Flex>
            </FlexItem>
          )}
        </Flex>
      </CardBody>
    </Card>
  );
};

export default StatsCard;



//with mock data
// 'use client';

// import React from 'react';
// import {
//   Card,
//   CardBody,
//   Flex,
//   FlexItem,
//   Title
// } from '@patternfly/react-core';

// interface StatsCardProps {
//   actualHours?: number;
//   plannedHours?: number;
//   hoursRatio?: number;
// }

// const StatsCard: React.FC<StatsCardProps> = ({ 
//   actualHours = 21807, 
//   plannedHours = 23667, 
//   hoursRatio = 92 
// }) => {
//   return (
//     <Card style={{ height: '100%' }}>
//       <CardBody>
//         <Flex 
//           direction={{ default: 'column' }}
//           spaceItems={{ default: 'spaceItemsLg' }}
//           style={{ height: '100%' }}
//           justifyContent={{ default: 'justifyContentCenter' }}
//         >
//           <FlexItem>
//             <Flex direction={{ default: 'column' }} spaceItems={{ default: 'spaceItemsXs' }}>
//               <FlexItem>
//                 <Title 
//                   headingLevel="h3" 
//                   size="md" 
//                   style={{ 
//                     color: '#6A6E73',
//                     fontWeight: 'normal',
//                     fontSize: '14px'
//                   }}
//                 >
//                   Actual hours until today
//                 </Title>
//               </FlexItem>
//               <FlexItem>
//                 <Title 
//                   headingLevel="h2" 
//                   size="2xl" 
//                   style={{ 
//                     color: '#151515',
//                     fontWeight: 'bold',
//                     fontSize: '28px'
//                   }}
//                 >
//                   {actualHours.toLocaleString()}
//                 </Title>
//               </FlexItem>
//             </Flex>
//           </FlexItem>

//           <FlexItem>
//             <Flex direction={{ default: 'column' }} spaceItems={{ default: 'spaceItemsXs' }}>
//               <FlexItem>
//                 <Title 
//                   headingLevel="h3" 
//                   size="md" 
//                   style={{ 
//                     color: '#6A6E73',
//                     fontWeight: 'normal',
//                     fontSize: '14px'
//                   }}
//                 >
//                   Planned hours until today
//                 </Title>
//               </FlexItem>
//               <FlexItem>
//                 <Title 
//                   headingLevel="h2" 
//                   size="2xl" 
//                   style={{ 
//                     color: '#151515',
//                     fontWeight: 'bold',
//                     fontSize: '28px'
//                   }}
//                 >
//                   {plannedHours.toLocaleString()}
//                 </Title>
//               </FlexItem>
//             </Flex>
//           </FlexItem>

//           <FlexItem>
//             <Flex direction={{ default: 'column' }} spaceItems={{ default: 'spaceItemsXs' }}>
//               <FlexItem>
//                 <Title 
//                   headingLevel="h3" 
//                   size="md" 
//                   style={{ 
//                     color: '#6A6E73',
//                     fontWeight: 'normal',
//                     fontSize: '14px'
//                   }}
//                 >
//                   Hours ratio
//                 </Title>
//               </FlexItem>
//               <FlexItem>
//                 <Title 
//                   headingLevel="h2" 
//                   size="2xl" 
//                   style={{ 
//                     color: '#151515',
//                     fontWeight: 'bold',
//                     fontSize: '28px'
//                   }}
//                 >
//                   {hoursRatio}%
//                 </Title>
//               </FlexItem>
//             </Flex>
//           </FlexItem>
//         </Flex>
//       </CardBody>
//     </Card>
//   );
// };

// export default StatsCard;