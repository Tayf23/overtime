'use client';

import React, { useState, useRef } from 'react';
import {
  Chart,
  ChartAxis,
  ChartBar,
  ChartLine,
  ChartGroup,
  ChartVoronoiContainer
} from '@patternfly/react-charts/victory';

export interface DataPoint {
  x: number;
  y: number;
}

interface TooltipData {
  day: number;
  x: number;
  y: number;
  visible: boolean;
}

export interface ChartData {
  actualEmployees: DataPoint[];
  plannedEmployees: DataPoint[];
  requestedHours: DataPoint[];
  planHours: DataPoint[];
  companyHours: DataPoint[];
}

interface EmployeeHoursChartProps {
  data?: ChartData;
  emptyStateTitle?: string;
  emptyStateMessage?: string;
}

// Custom Tooltip Component
const CustomTooltip: React.FC<{ tooltipData: TooltipData; data: any }> = ({ tooltipData, data }) => {
  if (!tooltipData.visible) return null;

  const { day, x, y } = tooltipData;
  const actualEmp = data.actualEmployees.find((d: DataPoint) => d.x === day)?.y || 0;
  const plannedEmp = data.plannedEmployees.find((d: DataPoint) => d.x === day)?.y || 0;
  const reqHours = data.requestedHours.find((d: DataPoint) => d.x === day)?.y || 0;
  const planHours = data.planHours.find((d: DataPoint) => d.x === day)?.y || 0;
  const companyHours = data.companyHours.find((d: DataPoint) => d.x === day)?.y || 0;

  // Calculate tooltip position to prevent cutoff
  const tooltipWidth = 170;
  const tooltipHeight = 151;
  let adjustedX = x;
  let adjustedY = y;

  // Prevent horizontal cutoff
  if (x + tooltipWidth / 2 > 1000) {
    adjustedX = 1000 - tooltipWidth / 2 - 10;
  } else if (x - tooltipWidth / 2 < 0) {
    adjustedX = tooltipWidth / 2 + 10;
  }

  // Prevent vertical cutoff
  if (y - tooltipHeight < 0) {
    adjustedY = tooltipHeight + 10;
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: adjustedX - tooltipWidth / 2,
        top: adjustedY - tooltipHeight - 10,
        width: tooltipWidth,
        height: tooltipHeight,
        background: 'white',
        border: '1px solid #939598',
        borderRadius: '9px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        padding: '12px',
        pointerEvents: 'none',
        zIndex: 1000,
        fontFamily: 'Red Hat Display, sans-serif'
      }}
    >
      {/* Day header */}
      <div style={{
        fontSize: '12px',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: '8px'
      }}>
        {day} July 2025
      </div>

      {/* Data rows */}
      <div style={{ fontSize: '12px' }}>
        {[
          { label: 'Actual Employees', value: actualEmp, color: '#0047BB', isSquare: true },
          { label: 'Planned Employees', value: plannedEmp, color: '#009FDF', isSquare: true },
          { label: 'Requested Hours', value: reqHours, color: '#0047BB', isSquare: false },
          { label: 'Plan Hours', value: planHours, color: '#009FDF', isSquare: false },
          { label: 'Company Hours', value: companyHours, color: '#FFCD00', isSquare: false }
        ].map((item, index) => (
          <div key={index} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '4px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: item.isSquare ? '10px' : '2px',
                  height: '10px',
                  backgroundColor: item.color,
                  transform: item.isSquare ? 'none' : 'rotate(90deg)'
                }}
              />
              <span>{item.label}</span>
            </div>
            <span style={{ fontWeight: 'bold' }}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const EmployeeHoursChart: React.FC<EmployeeHoursChartProps> = ({ 
  data,
  emptyStateTitle = "No data available",
  emptyStateMessage = "There is no employee hours data to display for this period."
}) => {
  const [tooltipData, setTooltipData] = useState<TooltipData>({
    day: 0,
    x: 0,
    y: 0,
    visible: false
  });
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Check if data is empty or not provided
  const isDataEmpty = !data || 
    (data.actualEmployees.length === 0 && 
     data.plannedEmployees.length === 0 && 
     data.requestedHours.length === 0 && 
     data.planHours.length === 0 && 
     data.companyHours.length === 0);

  // Generate all days 1-31 for X-axis
  const allDays = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleMouseOver = (event: any, datum: any) => {
    if (containerRef.current && data) {
      const rect = containerRef.current.getBoundingClientRect();
      const chartWidth = 1000;
      const dayWidth = chartWidth / 31;
      const x = (datum.x - 1) * dayWidth + dayWidth / 2;
      
      setTooltipData({
        day: datum.x,
        x: x,
        y: event.clientY - rect.top,
        visible: true
      });
    }
  };

  const handleMouseOut = () => {
    setTooltipData(prev => ({ ...prev, visible: false }));
  };

  // Empty state
  if (isDataEmpty) {
    return (
      <div style={{ 
        width: '100%', 
        height: '300px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: '4px',
        fontFamily: 'Red Hat Text, sans-serif'
      }}>
        <div style={{ 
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
      </div>
    );
  }

  return (
    <div ref={containerRef} style={{ width: '100%', position: 'relative' }}>
      {/* Shared Tooltip */}
      <CustomTooltip tooltipData={tooltipData} data={data} />

      {/* Line Chart - Hours (Top) */}
      <div style={{ marginTop: '60px' }}>
        <Chart
          ariaDesc="Hours data for July 2025"
          ariaTitle="Hours Line Chart"
          containerComponent={
            <ChartVoronoiContainer 
              labels={() => ''}
              voronoiDimension="x"
              onActivated={(points) => {
                if (points && points.length > 0) {
                  const event = points[0];
                  handleMouseOver(event, { x: Math.round(event.x) });
                }
              }}
              onPointerLeave={handleMouseOut}
            />
          }
          height={70}
          padding={{
            left: 20,
            right: 20,
            top: 10,
            bottom: 0
          }}
          width={1000}
          domain={{ x: [1, 31], y: [0, 12] }}
          scale={{ x: 'linear', y: 'linear' }}
        >
          {/* Y-axis with no labels */}
          <ChartAxis 
            dependentAxis 
            showGrid
            tickFormat={() => ""}
            style={{
              grid: { stroke: '#e6e6e6', strokeWidth: 0.5 },
              axis: { stroke: 'transparent' },
              tickLabels: { fill: 'transparent' }
            }}
          />
          {/* X-axis with no labels on top chart */}
          <ChartAxis 
            tickValues={allDays}
            tickFormat={() => ""}
            style={{
              axis: { stroke: 'transparent' },
              tickLabels: { fill: 'transparent' },
              ticks: { stroke: 'transparent' }
            }}
          />
          
          {/* Line Charts for Hours */}
          <ChartLine
            data={data.requestedHours}
            style={{
              data: { stroke: '#0047BB', strokeWidth: 2 }
            }}
          />
          <ChartLine
            data={data.planHours}
            style={{
              data: { stroke: '#009FDF', strokeWidth: 2 }
            }}
          />
          <ChartLine
            data={data.companyHours}
            style={{
              data: { stroke: '#FFCD00', strokeWidth: 2 }
            }}
          />
        </Chart>
      </div>

      {/* Bar Chart - Employees (Bottom) */}
      <div>
        <Chart
          ariaDesc="Employee data for July 2025"
          ariaTitle="Employee Bar Chart"
          containerComponent={
            <ChartVoronoiContainer 
              labels={() => ''}
              voronoiDimension="x"
              onActivated={(points) => {
                if (points && points.length > 0) {
                  const event = points[0];
                  handleMouseOver(event, { x: Math.round(event.x) });
                }
              }}
              onPointerLeave={handleMouseOut}
            />
          }
          height={70}
          padding={{
            bottom: 40,
            left: 20,
            right: 20,
            top: 0
          }}
          width={1000}
          domain={{ x: [1, 31], y: [0, 8] }}
          scale={{ x: 'linear', y: 'linear' }}
        >
          {/* Y-axis with no labels */}
          <ChartAxis 
            dependentAxis 
            tickFormat={() => ""}
            style={{
              axis: { stroke: 'transparent' },
              tickLabels: { fill: 'transparent' },
              ticks: { stroke: 'transparent' }
            }}
          />
          {/* X-axis with all 31 days */}
          <ChartAxis 
            tickValues={allDays}
            tickFormat={(x) => x.toString()}
            style={{
              axis: { stroke: '#939598' },
              tickLabels: { fontSize: 14, fill: '#151515', fontFamily: 'Red Hat Text, sans-serif' },
              ticks: { stroke: '#939598' }
            }}
          />
          
          {/* Bar Charts for Employees */}
          <ChartGroup offset={8}>
            <ChartBar 
              data={data.actualEmployees}
              style={{
                data: { fill: '#0047BB' }
              }}
            />
            <ChartBar 
              data={data.plannedEmployees}
              style={{
                data: { fill: '#009FDF' }
              }}
            />
          </ChartGroup>
        </Chart>
      </div>

      {/* Bottom Legend */}
      <div style={{ 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '16px',
        marginTop: '10px',
        fontFamily: 'Red Hat Text, sans-serif',
        fontSize: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '10px', height: '10px', backgroundColor: '#0047BB', display: 'inline-block' }}></span>
          <span>Actual Employees</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '10px', height: '10px', backgroundColor: '#009FDF', display: 'inline-block' }}></span>
          <span>Planned Employees</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '2px', height: '10px', backgroundColor: '#0047BB', display: 'inline-block', transform: 'rotate(90deg)' }}></span>
          <span>Requested Hours</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '2px', height: '10px', backgroundColor: '#009FDF', display: 'inline-block', transform: 'rotate(90deg)' }}></span>
          <span>Plan Hours</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '2px', height: '10px', backgroundColor: '#FFCD00', display: 'inline-block', transform: 'rotate(90deg)' }}></span>
          <span>Company Hours</span>
        </div>
      </div>
    </div>
  );
};

export default EmployeeHoursChart;





//with mock data
// 'use client';

// import React, { useState, useRef } from 'react';
// import {
//   Chart,
//   ChartAxis,
//   ChartBar,
//   ChartLine,
//   ChartGroup,
//   ChartVoronoiContainer
// } from '@patternfly/react-charts/victory';

// interface DataPoint {
//   x: number;
//   y: number;
// }

// interface TooltipData {
//   day: number;
//   x: number;
//   y: number;
//   visible: boolean;
// }

// // Custom Tooltip Component
// const CustomTooltip: React.FC<{ tooltipData: TooltipData; data: any }> = ({ tooltipData, data }) => {
//   if (!tooltipData.visible) return null;

//   const { day, x, y } = tooltipData;
//   const actualEmp = data.actualEmployees.find((d: DataPoint) => d.x === day)?.y || 0;
//   const plannedEmp = data.plannedEmployees.find((d: DataPoint) => d.x === day)?.y || 0;
//   const reqHours = data.requestedHours.find((d: DataPoint) => d.x === day)?.y || 0;
//   const planHours = data.planHours.find((d: DataPoint) => d.x === day)?.y || 0;
//   const companyHours = data.companyHours.find((d: DataPoint) => d.x === day)?.y || 0;

//   // Calculate tooltip position to prevent cutoff
//   const tooltipWidth = 170;
//   const tooltipHeight = 151;
//   let adjustedX = x;
//   let adjustedY = y;

//   // Prevent horizontal cutoff
//   if (x + tooltipWidth / 2 > 1000) {
//     adjustedX = 1000 - tooltipWidth / 2 - 10;
//   } else if (x - tooltipWidth / 2 < 0) {
//     adjustedX = tooltipWidth / 2 + 10;
//   }

//   // Prevent vertical cutoff
//   if (y - tooltipHeight < 0) {
//     adjustedY = tooltipHeight + 10;
//   }

//   return (
//     <div
//       style={{
//         position: 'absolute',
//         left: adjustedX - tooltipWidth / 2,
//         top: adjustedY - tooltipHeight - 10,
//         width: tooltipWidth,
//         height: tooltipHeight,
//         background: 'white',
//         border: '1px solid #939598',
//         borderRadius: '9px',
//         boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
//         padding: '12px',
//         pointerEvents: 'none',
//         zIndex: 1000,
//         fontFamily: 'Red Hat Display, sans-serif'
//       }}
//     >
//       {/* Day header */}
//       <div style={{
//         fontSize: '12px',
//         fontWeight: 'bold',
//         textAlign: 'center',
//         marginBottom: '8px'
//       }}>
//         {day} July 2025
//       </div>

//       {/* Data rows */}
//       <div style={{ fontSize: '12px' }}>
//         {[
//           { label: 'Actual Employees', value: actualEmp, color: '#0047BB', isSquare: true },
//           { label: 'Planned Employees', value: plannedEmp, color: '#009FDF', isSquare: true },
//           { label: 'Requested Hours', value: reqHours, color: '#0047BB', isSquare: false },
//           { label: 'Plan Hours', value: planHours, color: '#009FDF', isSquare: false },
//           { label: 'Company Hours', value: companyHours, color: '#FFCD00', isSquare: false }
//         ].map((item, index) => (
//           <div key={index} style={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             marginBottom: '4px'
//           }}>
//             <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//               <div
//                 style={{
//                   width: item.isSquare ? '10px' : '2px',
//                   height: '10px',
//                   backgroundColor: item.color,
//                   transform: item.isSquare ? 'none' : 'rotate(90deg)'
//                 }}
//               />
//               <span>{item.label}</span>
//             </div>
//             <span style={{ fontWeight: 'bold' }}>{item.value}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const EmployeeHoursChart: React.FC = () => {
//   const [tooltipData, setTooltipData] = useState<TooltipData>({
//     day: 0,
//     x: 0,
//     y: 0,
//     visible: false
//   });
  
//   const containerRef = useRef<HTMLDivElement>(null);

//   // Generate mock data for all 31 days of July 2025
//   const generateMockData = () => {
//     const actualEmployees: DataPoint[] = [];
//     const plannedEmployees: DataPoint[] = [];
//     const requestedHours: DataPoint[] = [];
//     const planHours: DataPoint[] = [];
//     const companyHours: DataPoint[] = [];

//     for (let day = 1; day <= 31; day++) {
//       // Generate realistic mock data with some variation
//       const baseActualEmployees = 3 + Math.sin(day * 0.2) * 0.5;
//       const basePlannedEmployees = 5 + Math.sin(day * 0.15) * 0.8;
//       const baseRequestedHours = 2 + Math.sin(day * 0.1) * 0.3;
//       const basePlanHours = 5 + Math.sin(day * 0.25) * 1;
//       const baseCompanyHours = 7 + Math.sin(day * 0.3) * 1.5;

//       actualEmployees.push({
//         x: day,
//         y: Math.max(1, Math.round(baseActualEmployees * 10) / 10)
//       });

//       plannedEmployees.push({
//         x: day,
//         y: Math.max(1, Math.round(basePlannedEmployees * 10) / 10)
//       });

//       requestedHours.push({
//         x: day,
//         y: Math.max(0.5, Math.round(baseRequestedHours * 10) / 10)
//       });

//       planHours.push({
//         x: day,
//         y: Math.max(1, Math.round(basePlanHours * 10) / 10)
//       });

//       companyHours.push({
//         x: day,
//         y: Math.max(2, Math.round(baseCompanyHours * 10) / 10)
//       });
//     }

//     return {
//       actualEmployees,
//       plannedEmployees,
//       requestedHours,
//       planHours,
//       companyHours
//     };
//   };

//   const data = generateMockData();

//   // Generate all days 1-31 for X-axis
//   const allDays = Array.from({ length: 31 }, (_, i) => i + 1);

//   const handleMouseOver = (event: any, datum: any) => {
//     if (containerRef.current) {
//       const rect = containerRef.current.getBoundingClientRect();
//       const chartWidth = 1000;
//       const dayWidth = chartWidth / 31;
//       const x = (datum.x - 1) * dayWidth + dayWidth / 2;
      
//       setTooltipData({
//         day: datum.x,
//         x: x,
//         y: event.clientY - rect.top,
//         visible: true
//       });
//     }
//   };

//   const handleMouseOut = () => {
//     setTooltipData(prev => ({ ...prev, visible: false }));
//   };

//   return (
//     <div ref={containerRef} style={{ width: '100%', position: 'relative' }}>
//       {/* Shared Tooltip */}
//       <CustomTooltip tooltipData={tooltipData} data={data} />

//       {/* Line Chart - Hours (Top) */}
//       <div style={{ marginTop: '60px' }}>
//         <Chart
//           ariaDesc="Hours data for July 2025"
//           ariaTitle="Hours Line Chart"
//           containerComponent={
//             <ChartVoronoiContainer 
//               labels={() => ''}
//               voronoiDimension="x"
//               onActivated={(points) => {
//                 if (points && points.length > 0) {
//                   const event = points[0];
//                   handleMouseOver(event, { x: Math.round(event.x) });
//                 }
//               }}
//               onPointerLeave={handleMouseOut}
//             />
//           }
//           height={70}
//           padding={{
//             left: 20,
//             right: 20,
//             top: 10,
//             bottom: 0
//           }}
//           width={1000}
//           domain={{ x: [1, 31], y: [0, 12] }}
//           scale={{ x: 'linear', y: 'linear' }}
//         >
//           {/* Y-axis with no labels */}
//           <ChartAxis 
//             dependentAxis 
//             showGrid
//             tickFormat={() => ""}
//             style={{
//               grid: { stroke: '#e6e6e6', strokeWidth: 0.5 },
//               axis: { stroke: 'transparent' },
//               tickLabels: { fill: 'transparent' }
//             }}
//           />
//           {/* X-axis with no labels on top chart */}
//           <ChartAxis 
//             tickValues={allDays}
//             tickFormat={() => ""}
//             style={{
//               axis: { stroke: 'transparent' },
//               tickLabels: { fill: 'transparent' },
//               ticks: { stroke: 'transparent' }
//             }}
//           />
          
//           {/* Line Charts for Hours */}
//           <ChartLine
//             data={data.requestedHours}
//             style={{
//               data: { stroke: '#0047BB', strokeWidth: 2 }
//             }}
//           />
//           <ChartLine
//             data={data.planHours}
//             style={{
//               data: { stroke: '#009FDF', strokeWidth: 2 }
//             }}
//           />
//           <ChartLine
//             data={data.companyHours}
//             style={{
//               data: { stroke: '#FFCD00', strokeWidth: 2 }
//             }}
//           />
//         </Chart>
//       </div>

//       {/* Bar Chart - Employees (Bottom) */}
//       <div>
//         <Chart
//           ariaDesc="Employee data for July 2025"
//           ariaTitle="Employee Bar Chart"
//           containerComponent={
//             <ChartVoronoiContainer 
//               labels={() => ''}
//               voronoiDimension="x"
//               onActivated={(points) => {
//                 if (points && points.length > 0) {
//                   const event = points[0];
//                   handleMouseOver(event, { x: Math.round(event.x) });
//                 }
//               }}
//               onPointerLeave={handleMouseOut}
//             />
//           }
//           height={70}
//           padding={{
//             bottom: 40,
//             left: 20,
//             right: 20,
//             top: 0
//           }}
//           width={1000}
//           domain={{ x: [1, 31], y: [0, 8] }}
//           scale={{ x: 'linear', y: 'linear' }}
//         >
//           {/* Y-axis with no labels */}
//           <ChartAxis 
//             dependentAxis 
//             tickFormat={() => ""}
//             style={{
//               axis: { stroke: 'transparent' },
//               tickLabels: { fill: 'transparent' },
//               ticks: { stroke: 'transparent' }
//             }}
//           />
//           {/* X-axis with all 31 days */}
//           <ChartAxis 
//             tickValues={allDays}
//             tickFormat={(x) => x.toString()}
//             style={{
//               axis: { stroke: '#939598' },
//               tickLabels: { fontSize: 14, fill: '#151515', fontFamily: 'Red Hat Text, sans-serif' },
//               ticks: { stroke: '#939598' }
//             }}
//           />
          
//           {/* Bar Charts for Employees */}
//           <ChartGroup offset={8}>
//             <ChartBar 
//               data={data.actualEmployees}
//               style={{
//                 data: { fill: '#0047BB' }
//               }}
//             />
//             <ChartBar 
//               data={data.plannedEmployees}
//               style={{
//                 data: { fill: '#009FDF' }
//               }}
//             />
//           </ChartGroup>
//         </Chart>
//       </div>

//       {/* Bottom Legend */}
//       <div style={{ 
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         gap: '16px',
//         marginTop: '10px',
//         fontFamily: 'Red Hat Text, sans-serif',
//         fontSize: '12px'
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//           <span style={{ width: '10px', height: '10px', backgroundColor: '#0047BB', display: 'inline-block' }}></span>
//           <span>Actual Employees</span>
//         </div>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//           <span style={{ width: '10px', height: '10px', backgroundColor: '#009FDF', display: 'inline-block' }}></span>
//           <span>Planned Employees</span>
//         </div>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//           <span style={{ width: '2px', height: '10px', backgroundColor: '#0047BB', display: 'inline-block', transform: 'rotate(90deg)' }}></span>
//           <span>Requested Hours</span>
//         </div>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//           <span style={{ width: '2px', height: '10px', backgroundColor: '#009FDF', display: 'inline-block', transform: 'rotate(90deg)' }}></span>
//           <span>Plan Hours</span>
//         </div>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//           <span style={{ width: '2px', height: '10px', backgroundColor: '#FFCD00', display: 'inline-block', transform: 'rotate(90deg)' }}></span>
//           <span>Company Hours</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmployeeHoursChart;
