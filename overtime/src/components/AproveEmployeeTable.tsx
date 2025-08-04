"use client"

import type React from "react"
import { useState } from "react"
import { Table, Thead, Tr, Th, Tbody, Td, type IAction, type ThProps } from "@patternfly/react-table"
import {
  Toolbar,
  ToolbarContent,
  ToolbarItem,
  ToolbarGroup,
  Button,
  ButtonVariant,
  Dropdown,
  DropdownItem,
  DropdownList,
  MenuToggle,
  type MenuToggleElement,
  SearchInput,
  Pagination,
  PaginationVariant,
  Label,
  Checkbox,
  Flex,
  FlexItem,
} from "@patternfly/react-core"
import { FilterIcon, EllipsisVIcon, CheckIcon, TimesIcon, UndoIcon } from "@patternfly/react-icons"

export interface EmployeeRecord {
  id: string
  employeeName: string
  date: string
  companyHours: number
  hoursInPlan: number
  requestedHours: number
  status: "Conflict" | "Partial Conflict" | "Matched"
  alert: "Return" | "Pending" | "Approved" | "Rejected"
}

interface PatternFlyEmployeeTableProps {
  data?: EmployeeRecord[]
  totalItems?: number
  defaultSelectedRows?: string[]
  emptyStateTitle?: string
  emptyStateMessage?: string
}

export default function PatternFlyEmployeeTable({ 
  data = [], 
  totalItems = 0,
  defaultSelectedRows = [],
  emptyStateTitle = "No requests found",
  emptyStateMessage = "You haven't submitted any time-off requests yet."
}: PatternFlyEmployeeTableProps) {
  const [selectedRows, setSelectedRows] = useState<string[]>(defaultSelectedRows)
  const [searchValue, setSearchValue] = useState("")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isKebabOpen, setIsKebabOpen] = useState(false)
  const [sortBy, setSortBy] = useState<{ index: number; direction: "asc" | "desc" } | undefined>()
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(20)

  const columnNames = {
    employeeName: "Employee Name",
    date: "Date",
    companyHours: "Company hours",
    hoursInPlan: "Hours in plan",
    requestedHours: "Requested Hours",
    status: "Status",
    alert: "Alert",
    action: "Action",
  }

  const getSortParams = (columnIndex: number): ThProps["sort"] => ({
    sortBy,
    onSort: (_event, index, direction) => setSortBy({ index, direction }),
    columnIndex,
  })

  const handleSelectAll = (isSelected: boolean) => {
    if (isSelected) {
      setSelectedRows(data.map((row) => row.id))
    } else {
      setSelectedRows([])
    }
  }

  const handleSelectRow = (rowId: string, isSelected: boolean) => {
    if (isSelected) {
      setSelectedRows((prev) => [...prev, rowId])
    } else {
      setSelectedRows((prev) => prev.filter((id) => id !== rowId))
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "Conflict":
        return (
          <Label
            color="red"
            icon={<div style={{ width: 8, height: 8, backgroundColor: "#C9190B", borderRadius: "50%" }} />}
          >
            Conflict
          </Label>
        )
      case "Partial Conflict":
        return (
          <Label
            color="orange"
            icon={<div style={{ width: 8, height: 8, backgroundColor: "#F0AB00", borderRadius: "50%" }} />}
          >
            Partial Conflict
          </Label>
        )
      case "Matched":
        return (
          <Label
            color="green"
            icon={<div style={{ width: 8, height: 8, backgroundColor: "#3E8635", borderRadius: "50%" }} />}
          >
            Matched
          </Label>
        )
      default:
        return <Label>{status}</Label>
    }
  }

  const getAlertLabel = (alert: string) => {
    switch (alert) {
      case "Return":
        return <Label color="blue">Return</Label>
      case "Pending":
        return <Label color="orange">Pending</Label>
      case "Approved":
        return <Label color="green">Approved</Label>
      case "Rejected":
        return <Label color="red">Rejected</Label>
      default:
        return <Label>{alert}</Label>
    }
  }

  const rowActions = (row: EmployeeRecord): IAction[] => [
    {
      title: <CheckIcon />,
      onClick: () => console.log("Approve", row.id),
    },
    {
      title: <TimesIcon />,
      onClick: () => console.log("Reject", row.id),
    },
    {
      title: <UndoIcon />,
      onClick: () => console.log("Return", row.id),
    },
  ]

  const isAllSelected = selectedRows.length === data.length && data.length > 0
  const isPartiallySelected = selectedRows.length > 0 && selectedRows.length < data.length

  // PatternFly 6 uses isChecked with null for indeterminate state
  const getSelectAllCheckboxState = () => {
    if (isAllSelected) return true
    if (isPartiallySelected) return null // This creates the indeterminate state
    return false
  }

  const filterDropdownItems = (
    <>
      <DropdownItem key="all">All Status</DropdownItem>
      <DropdownItem key="conflict">Conflict</DropdownItem>
      <DropdownItem key="partial">Partial Conflict</DropdownItem>
      <DropdownItem key="matched">Matched</DropdownItem>
    </>
  )

  const kebabDropdownItems = (
    <>
      <DropdownItem key="export">Export</DropdownItem>
      <DropdownItem key="print">Print</DropdownItem>
    </>
  )

  return (
    <div style={{ padding: "24px", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <div style={{ backgroundColor: "white", borderRadius: "4px", overflow: "hidden" }}>
        <Toolbar id="employee-table-toolbar">
          <ToolbarContent>
            <ToolbarGroup>
              <ToolbarItem>
                <Checkbox
                  isChecked={getSelectAllCheckboxState()}
                  onChange={(_event, checked) => handleSelectAll(checked)}
                  aria-label="Select all rows"
                  id="select-all"
                />
              </ToolbarItem>
              <ToolbarItem>
                <Dropdown
                  isOpen={isFilterOpen}
                  onSelect={() => setIsFilterOpen(false)}
                  onOpenChange={(isOpen: boolean) => setIsFilterOpen(isOpen)}
                  toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                    <MenuToggle
                      ref={toggleRef}
                      onClick={() => setIsFilterOpen(!isFilterOpen)}
                      isExpanded={isFilterOpen}
                      icon={<FilterIcon />}
                    >
                      Filter
                    </MenuToggle>
                  )}
                  shouldFocusToggleOnSelect
                >
                  <DropdownList>{filterDropdownItems}</DropdownList>
                </Dropdown>
              </ToolbarItem>
              <ToolbarItem>
                <SearchInput
                  placeholder="Find by name"
                  value={searchValue}
                  onChange={(_event, value) => setSearchValue(value)}
                  onClear={() => setSearchValue("")}
                />
              </ToolbarItem>
            </ToolbarGroup>
            <ToolbarGroup>
              <ToolbarItem>
                <Button variant={ButtonVariant.primary} icon={<CheckIcon />}>
                  Approve
                </Button>
              </ToolbarItem>
              <ToolbarItem>
                <Button variant={ButtonVariant.secondary} icon={<TimesIcon />}>
                  Reject
                </Button>
              </ToolbarItem>
              <ToolbarItem>
                <Button variant={ButtonVariant.secondary} icon={<UndoIcon />}>
                  Return
                </Button>
              </ToolbarItem>
              <ToolbarItem>
                <Dropdown
                  isOpen={isKebabOpen}
                  onSelect={() => setIsKebabOpen(false)}
                  onOpenChange={(isOpen: boolean) => setIsKebabOpen(isOpen)}
                  toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                    <MenuToggle
                      ref={toggleRef}
                      onClick={() => setIsKebabOpen(!isKebabOpen)}
                      isExpanded={isKebabOpen}
                      variant="plain"
                    >
                      <EllipsisVIcon />
                    </MenuToggle>
                  )}
                  shouldFocusToggleOnSelect
                >
                  <DropdownList>{kebabDropdownItems}</DropdownList>
                </Dropdown>
              </ToolbarItem>
              <ToolbarItem variant="pagination">
                <Pagination
                  itemCount={totalItems}
                  perPage={perPage}
                  page={page}
                  onSetPage={(_event, pageNumber) => setPage(pageNumber)}
                  onPerPageSelect={(_event, newPerPage) => {
                    setPerPage(newPerPage)
                    setPage(1)
                  }}
                  variant={PaginationVariant.top}
                  isCompact
                />
              </ToolbarItem>
            </ToolbarGroup>
          </ToolbarContent>
        </Toolbar>

        <Table aria-label="Employee hours table">
          <Thead>
            <Tr>
              <Th>
                <Checkbox
                  id="select-all-header"
                  isChecked={getSelectAllCheckboxState()}
                  onChange={(_event, checked) => handleSelectAll(checked)}
                  aria-label="Select all rows"
                />
              </Th>
              <Th>{columnNames.employeeName}</Th>
              <Th sort={getSortParams(1)}>{columnNames.date}</Th>
              <Th>{columnNames.companyHours}</Th>
              <Th>{columnNames.hoursInPlan}</Th>
              <Th>{columnNames.requestedHours}</Th>
              <Th>{columnNames.status}</Th>
              <Th>{columnNames.alert}</Th>
              <Th>{columnNames.action}</Th>
            </Tr>
          </Thead>
          <Tbody>
            {data.length === 0 ? (
              <Tr>
                <Td colSpan={9}>
                  <div style={{ 
                    textAlign: 'center', 
                    padding: '40px 20px',
                    color: '#6A6E73'
                  }}>
                    <div style={{ fontSize: '16px', marginBottom: '8px' }}>
                      {emptyStateTitle}
                    </div>
                    <div style={{ fontSize: '14px' }}>
                      {emptyStateMessage}
                    </div>
                  </div>
                </Td>
              </Tr>
            ) : (
              data.map((row, rowIndex) => (
                <Tr key={row.id} isRowSelected={selectedRows.includes(row.id)}>
                  <Td>
                    <Checkbox
                      id={`checkbox-${row.id}`}
                      isChecked={selectedRows.includes(row.id)}
                      onChange={(_event, checked) => handleSelectRow(row.id, checked)}
                      aria-label={`Select row ${rowIndex}`}
                    />
                  </Td>
                  <Td dataLabel={columnNames.employeeName}>{row.employeeName}</Td>
                  <Td dataLabel={columnNames.date}>{row.date}</Td>
                  <Td dataLabel={columnNames.companyHours}>{row.companyHours}</Td>
                  <Td dataLabel={columnNames.hoursInPlan}>{row.hoursInPlan}</Td>
                  <Td dataLabel={columnNames.requestedHours}>{row.requestedHours}</Td>
                  <Td dataLabel={columnNames.status}>{getStatusLabel(row.status)}</Td>
                  <Td dataLabel={columnNames.alert}>{getAlertLabel(row.alert)}</Td>
                  <Td isActionCell>
                    <Flex direction={{ default: 'row' }} spaceItems={{ default: 'spaceItemsSm' }} alignItems={{ default: 'alignItemsCenter' }} flexWrap={{ default: 'nowrap' }}>
                      <FlexItem>
                        <Button variant="plain" aria-label="Confirm">
                          <CheckIcon />
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant="plain" aria-label="Delete">
                          <TimesIcon />
                        </Button>
                      </FlexItem>
                      <FlexItem>
                        <Button variant="plain" aria-label="Undo">
                          <UndoIcon />
                        </Button>
                      </FlexItem>
                    </Flex>
                  </Td>
                </Tr>
              ))
            )}
          </Tbody>
        </Table>
      </div>
    </div>
  )
}








//empty data
// "use client"

// import type React from "react"
// import { useState } from "react"
// import { Table, Thead, Tr, Th, Tbody, Td, type IAction, type ThProps } from "@patternfly/react-table"
// import {
//   Toolbar,
//   ToolbarContent,
//   ToolbarItem,
//   ToolbarGroup,
//   Button,
//   ButtonVariant,
//   Dropdown,
//   DropdownItem,
//   DropdownList,
//   MenuToggle,
//   type MenuToggleElement,
//   SearchInput,
//   Pagination,
//   PaginationVariant,
//   Label,
//   Checkbox,
//   Flex,
//   FlexItem,
// } from "@patternfly/react-core"
// import { FilterIcon, EllipsisVIcon, CheckIcon, TimesIcon, UndoIcon } from "@patternfly/react-icons"

// export interface EmployeeRecord {
//   id: string
//   employeeName: string
//   date: string
//   companyHours: number
//   hoursInPlan: number
//   requestedHours: number
//   status: "Conflict" | "Partial Conflict" | "Matched"
//   alert: "Return" | "Pending" | "Approved" | "Rejected"
// }

// interface PatternFlyEmployeeTableProps {
//   data?: EmployeeRecord[]
//   totalItems?: number
//   defaultSelectedRows?: string[]
// }

// export default function PatternFlyEmployeeTable({ 
//   data = [], 
//   totalItems = 0,
//   defaultSelectedRows = []
// }: PatternFlyEmployeeTableProps) {
//   const [selectedRows, setSelectedRows] = useState<string[]>(defaultSelectedRows)
//   const [searchValue, setSearchValue] = useState("")
//   const [isFilterOpen, setIsFilterOpen] = useState(false)
//   const [isKebabOpen, setIsKebabOpen] = useState(false)
//   const [sortBy, setSortBy] = useState<{ index: number; direction: "asc" | "desc" } | undefined>()
//   const [page, setPage] = useState(1)
//   const [perPage, setPerPage] = useState(20)

//   const columnNames = {
//     employeeName: "Employee Name",
//     date: "Date",
//     companyHours: "Company hours",
//     hoursInPlan: "Hours in plan",
//     requestedHours: "Requested Hours",
//     status: "Status",
//     alert: "Alert",
//     action: "Action",
//   }

//   const getSortParams = (columnIndex: number): ThProps["sort"] => ({
//     sortBy,
//     onSort: (_event, index, direction) => setSortBy({ index, direction }),
//     columnIndex,
//   })

//   const handleSelectAll = (isSelected: boolean) => {
//     if (isSelected) {
//       setSelectedRows(data.map((row) => row.id))
//     } else {
//       setSelectedRows([])
//     }
//   }

//   const handleSelectRow = (rowId: string, isSelected: boolean) => {
//     if (isSelected) {
//       setSelectedRows((prev) => [...prev, rowId])
//     } else {
//       setSelectedRows((prev) => prev.filter((id) => id !== rowId))
//     }
//   }

//   const getStatusLabel = (status: string) => {
//     switch (status) {
//       case "Conflict":
//         return (
//           <Label
//             color="red"
//             icon={<div style={{ width: 8, height: 8, backgroundColor: "#C9190B", borderRadius: "50%" }} />}
//           >
//             Conflict
//           </Label>
//         )
//       case "Partial Conflict":
//         return (
//           <Label
//             color="orange"
//             icon={<div style={{ width: 8, height: 8, backgroundColor: "#F0AB00", borderRadius: "50%" }} />}
//           >
//             Partial Conflict
//           </Label>
//         )
//       case "Matched":
//         return (
//           <Label
//             color="green"
//             icon={<div style={{ width: 8, height: 8, backgroundColor: "#3E8635", borderRadius: "50%" }} />}
//           >
//             Matched
//           </Label>
//         )
//       default:
//         return <Label>{status}</Label>
//     }
//   }

//   const getAlertLabel = (alert: string) => {
//     switch (alert) {
//       case "Return":
//         return <Label color="blue">Return</Label>
//       case "Pending":
//         return <Label color="orange">Pending</Label>
//       case "Approved":
//         return <Label color="green">Approved</Label>
//       case "Rejected":
//         return <Label color="red">Rejected</Label>
//       default:
//         return <Label>{alert}</Label>
//     }
//   }

//   const rowActions = (row: EmployeeRecord): IAction[] => [
//     {
//       title: <CheckIcon />,
//       onClick: () => console.log("Approve", row.id),
//     },
//     {
//       title: <TimesIcon />,
//       onClick: () => console.log("Reject", row.id),
//     },
//     {
//       title: <UndoIcon />,
//       onClick: () => console.log("Return", row.id),
//     },
//   ]

//   const isAllSelected = selectedRows.length === data.length && data.length > 0
//   const isPartiallySelected = selectedRows.length > 0 && selectedRows.length < data.length

//   const filterDropdownItems = (
//     <>
//       <DropdownItem key="all">All Status</DropdownItem>
//       <DropdownItem key="conflict">Conflict</DropdownItem>
//       <DropdownItem key="partial">Partial Conflict</DropdownItem>
//       <DropdownItem key="matched">Matched</DropdownItem>
//     </>
//   )

//   const kebabDropdownItems = (
//     <>
//       <DropdownItem key="export">Export</DropdownItem>
//       <DropdownItem key="print">Print</DropdownItem>
//     </>
//   )

//   return (
//     <div style={{ padding: "24px", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
//       <div style={{ backgroundColor: "white", borderRadius: "4px", overflow: "hidden" }}>
//         <Toolbar id="employee-table-toolbar">
//           <ToolbarContent>
//             <ToolbarGroup>
//               <ToolbarItem>
//                 <Checkbox
//                   isChecked={isAllSelected}
//                   isIndeterminate={isPartiallySelected}
//                   onChange={(_event, checked) => handleSelectAll(checked)}
//                   aria-label="Select all rows"
//                   id="select-all"
//                 />
//               </ToolbarItem>
//               <ToolbarItem>
//                 <Dropdown
//                   isOpen={isFilterOpen}
//                   onSelect={() => setIsFilterOpen(false)}
//                   onOpenChange={(isOpen: boolean) => setIsFilterOpen(isOpen)}
//                   toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                     <MenuToggle
//                       ref={toggleRef}
//                       onClick={() => setIsFilterOpen(!isFilterOpen)}
//                       isExpanded={isFilterOpen}
//                       icon={<FilterIcon />}
//                     >
//                       Filter
//                     </MenuToggle>
//                   )}
//                   shouldFocusToggleOnSelect
//                 >
//                   <DropdownList>{filterDropdownItems}</DropdownList>
//                 </Dropdown>
//               </ToolbarItem>
//               <ToolbarItem>
//                 <SearchInput
//                   placeholder="Find by name"
//                   value={searchValue}
//                   onChange={(_event, value) => setSearchValue(value)}
//                   onClear={() => setSearchValue("")}
//                 />
//               </ToolbarItem>
//             </ToolbarGroup>
//             <ToolbarGroup>
//               <ToolbarItem>
//                 <Button variant={ButtonVariant.primary} icon={<CheckIcon />}>
//                   Approve
//                 </Button>
//               </ToolbarItem>
//               <ToolbarItem>
//                 <Button variant={ButtonVariant.secondary} icon={<TimesIcon />}>
//                   Reject
//                 </Button>
//               </ToolbarItem>
//               <ToolbarItem>
//                 <Button variant={ButtonVariant.secondary} icon={<UndoIcon />}>
//                   Return
//                 </Button>
//               </ToolbarItem>
//               <ToolbarItem>
//                 <Dropdown
//                   isOpen={isKebabOpen}
//                   onSelect={() => setIsKebabOpen(false)}
//                   onOpenChange={(isOpen: boolean) => setIsKebabOpen(isOpen)}
//                   toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                     <MenuToggle
//                       ref={toggleRef}
//                       onClick={() => setIsKebabOpen(!isKebabOpen)}
//                       isExpanded={isKebabOpen}
//                       variant="plain"
//                     >
//                       <EllipsisVIcon />
//                     </MenuToggle>
//                   )}
//                   shouldFocusToggleOnSelect
//                 >
//                   <DropdownList>{kebabDropdownItems}</DropdownList>
//                 </Dropdown>
//               </ToolbarItem>
//               <ToolbarItem variant="pagination">
//                 <Pagination
//                   itemCount={totalItems}
//                   perPage={perPage}
//                   page={page}
//                   onSetPage={(_event, pageNumber) => setPage(pageNumber)}
//                   onPerPageSelect={(_event, newPerPage) => {
//                     setPerPage(newPerPage)
//                     setPage(1)
//                   }}
//                   variant={PaginationVariant.top}
//                   isCompact
//                 />
//               </ToolbarItem>
//             </ToolbarGroup>
//           </ToolbarContent>
//         </Toolbar>

//         <Table aria-label="Employee hours table">
//           <Thead>
//             <Tr>
//               <Th>
//                 <Checkbox
//                   isChecked={isAllSelected}
//                   isIndeterminate={isPartiallySelected}
//                   onChange={(_event, checked) => handleSelectAll(checked)}
//                   aria-label="Select all rows"
//                 />
//               </Th>
//               <Th>{columnNames.employeeName}</Th>
//               <Th sort={getSortParams(1)}>{columnNames.date}</Th>
//               <Th>{columnNames.companyHours}</Th>
//               <Th>{columnNames.hoursInPlan}</Th>
//               <Th>{columnNames.requestedHours}</Th>
//               <Th>{columnNames.status}</Th>
//               <Th>{columnNames.alert}</Th>
//               <Th>{columnNames.action}</Th>
//             </Tr>
//           </Thead>
//           <Tbody>
//             {data.map((row, rowIndex) => (
//               <Tr key={row.id} isRowSelected={selectedRows.includes(row.id)}>
//                 <Td>
//                   <Checkbox
//                     isChecked={selectedRows.includes(row.id)}
//                     onChange={(_event, checked) => handleSelectRow(row.id, checked)}
//                     aria-label={`Select row ${rowIndex}`}
//                   />
//                 </Td>
//                 <Td dataLabel={columnNames.employeeName}>{row.employeeName}</Td>
//                 <Td dataLabel={columnNames.date}>{row.date}</Td>
//                 <Td dataLabel={columnNames.companyHours}>{row.companyHours}</Td>
//                 <Td dataLabel={columnNames.hoursInPlan}>{row.hoursInPlan}</Td>
//                 <Td dataLabel={columnNames.requestedHours}>{row.requestedHours}</Td>
//                 <Td dataLabel={columnNames.status}>{getStatusLabel(row.status)}</Td>
//                 <Td dataLabel={columnNames.alert}>{getAlertLabel(row.alert)}</Td>
//                 <Td isActionCell>
//                   <Flex direction={{ default: 'row' }}>
//                     <FlexItem><UndoIcon /></FlexItem>
//                     <FlexItem><TimesIcon /></FlexItem>
//                     <FlexItem><CheckIcon /></FlexItem>
//                   </Flex>
//                 </Td>
//               </Tr>
//             ))}
//           </Tbody>
//         </Table>
//       </div>
//     </div>
//   )
// }




//with mock data

// "use client"

// import type React from "react"
// import { useState } from "react"
// import { Table, Thead, Tr, Th, Tbody, Td, type IAction, type ThProps } from "@patternfly/react-table"
// import {
//   Toolbar,
//   ToolbarContent,
//   ToolbarItem,
//   ToolbarGroup,
//   Button,
//   ButtonVariant,
//   Dropdown,
//   DropdownItem,
//   DropdownList,
//   MenuToggle,
//   type MenuToggleElement,
//   SearchInput,
//   Pagination,
//   PaginationVariant,
//   Label,
//   Checkbox,
//   Flex,
//   FlexItem,
// } from "@patternfly/react-core"
// import { FilterIcon, EllipsisVIcon, CheckIcon, TimesIcon, UndoIcon } from "@patternfly/react-icons"

// interface EmployeeRecord {
//   id: string
//   employeeName: string
//   date: string
//   companyHours: number
//   hoursInPlan: number
//   requestedHours: number
//   status: "Conflict" | "Partial Conflict" | "Matched"
//   alert: "Return" | "Pending" | "Approved" | "Rejected"
// }

// const mockData: EmployeeRecord[] = [
//   {
//     id: "1",
//     employeeName: "####",
//     date: "23-07-2025",
//     companyHours: 9,
//     hoursInPlan: 8,
//     requestedHours: 7,
//     status: "Conflict",
//     alert: "Return",
//   },
//   {
//     id: "2",
//     employeeName: "####",
//     date: "23-07-2025",
//     companyHours: 9,
//     hoursInPlan: 7,
//     requestedHours: 7,
//     status: "Partial Conflict",
//     alert: "Pending",
//   },
//   {
//     id: "3",
//     employeeName: "####",
//     date: "23-07-2025",
//     companyHours: 9,
//     hoursInPlan: 9,
//     requestedHours: 9,
//     status: "Matched",
//     alert: "Approved",
//   },
//   {
//     id: "4",
//     employeeName: "####",
//     date: "23-07-2025",
//     companyHours: 9,
//     hoursInPlan: 9,
//     requestedHours: 9,
//     status: "Matched",
//     alert: "Rejected",
//   },
//   {
//     id: "5",
//     employeeName: "####",
//     date: "23-07-2025",
//     companyHours: 9,
//     hoursInPlan: 9,
//     requestedHours: 9,
//     status: "Matched",
//     alert: "Rejected",
//   },
// ]

// export default function PatternFlyEmployeeTable() {
//   const [selectedRows, setSelectedRows] = useState<string[]>(["2"]) // Second row pre-selected
//   const [searchValue, setSearchValue] = useState("")
//   const [isFilterOpen, setIsFilterOpen] = useState(false)
//   const [isKebabOpen, setIsKebabOpen] = useState(false)
//   const [sortBy, setSortBy] = useState<{ index: number; direction: "asc" | "desc" } | undefined>()
//   const [page, setPage] = useState(1)
//   const [perPage, setPerPage] = useState(20)

//   const columnNames = {
//     employeeName: "Employee Name",
//     date: "Date",
//     companyHours: "Company hours",
//     hoursInPlan: "Hours in plan",
//     requestedHours: "Requested Hours",
//     status: "Status",
//     alert: "Alert",
//     action: "Action",
//   }

//   const getSortParams = (columnIndex: number): ThProps["sort"] => ({
//     sortBy,
//     onSort: (_event, index, direction) => setSortBy({ index, direction }),
//     columnIndex,
//   })

//   const handleSelectAll = (isSelected: boolean) => {
//     if (isSelected) {
//       setSelectedRows(mockData.map((row) => row.id))
//     } else {
//       setSelectedRows([])
//     }
//   }

//   const handleSelectRow = (rowId: string, isSelected: boolean) => {
//     if (isSelected) {
//       setSelectedRows((prev) => [...prev, rowId])
//     } else {
//       setSelectedRows((prev) => prev.filter((id) => id !== rowId))
//     }
//   }

//   const getStatusLabel = (status: string) => {
//     switch (status) {
//       case "Conflict":
//         return (
//           <Label
//             color="red"
//             icon={<div style={{ width: 8, height: 8, backgroundColor: "#C9190B", borderRadius: "50%" }} />}
//           >
//             Conflict
//           </Label>
//         )
//       case "Partial Conflict":
//         return (
//           <Label
//             color="orange"
//             icon={<div style={{ width: 8, height: 8, backgroundColor: "#F0AB00", borderRadius: "50%" }} />}
//           >
//             Partial Conflict
//           </Label>
//         )
//       case "Matched":
//         return (
//           <Label
//             color="green"
//             icon={<div style={{ width: 8, height: 8, backgroundColor: "#3E8635", borderRadius: "50%" }} />}
//           >
//             Matched
//           </Label>
//         )
//       default:
//         return <Label>{status}</Label>
//     }
//   }

//   const getAlertLabel = (alert: string) => {
//     switch (alert) {
//       case "Return":
//         return <Label color="blue">Return</Label>
//       case "Pending":
//         return <Label color="orange">Pending</Label>
//       case "Approved":
//         return <Label color="green">Approved</Label>
//       case "Rejected":
//         return <Label color="red">Rejected</Label>
//       default:
//         return <Label>{alert}</Label>
//     }
//   }

//   const rowActions = (row: EmployeeRecord): IAction[] => [
//     {
//       title: <CheckIcon />,
//       onClick: () => console.log("Approve", row.id),
//     },
//     {
//       title: <TimesIcon />,
//       onClick: () => console.log("Reject", row.id),
//     },
//     {
//       title: <UndoIcon />,
//       onClick: () => console.log("Return", row.id),
//     },
//   ]

//   const isAllSelected = selectedRows.length === mockData.length && mockData.length > 0
//   const isPartiallySelected = selectedRows.length > 0 && selectedRows.length < mockData.length

//   const filterDropdownItems = (
//     <>
//       <DropdownItem key="all">All Status</DropdownItem>
//       <DropdownItem key="conflict">Conflict</DropdownItem>
//       <DropdownItem key="partial">Partial Conflict</DropdownItem>
//       <DropdownItem key="matched">Matched</DropdownItem>
//     </>
//   )

//   const kebabDropdownItems = (
//     <>
//       <DropdownItem key="export">Export</DropdownItem>
//       <DropdownItem key="print">Print</DropdownItem>
//     </>
//   )

//   return (
//     <div style={{ padding: "24px", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
//       <div style={{ backgroundColor: "white", borderRadius: "4px", overflow: "hidden" }}>
//         <Toolbar id="employee-table-toolbar">
//           <ToolbarContent>
//             <ToolbarGroup>
//               <ToolbarItem>
//                 <Checkbox
//                   isChecked={isAllSelected}
//                   isIndeterminate={isPartiallySelected}
//                   onChange={(_event, checked) => handleSelectAll(checked)}
//                   aria-label="Select all rows"
//                   id="select-all"
//                 />
//               </ToolbarItem>
//               <ToolbarItem>
//                 <Dropdown
//                   isOpen={isFilterOpen}
//                   onSelect={() => setIsFilterOpen(false)}
//                   onOpenChange={(isOpen: boolean) => setIsFilterOpen(isOpen)}
//                   toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                     <MenuToggle
//                       ref={toggleRef}
//                       onClick={() => setIsFilterOpen(!isFilterOpen)}
//                       isExpanded={isFilterOpen}
//                       icon={<FilterIcon />}
//                     >
//                       Filter
//                     </MenuToggle>
//                   )}
//                   shouldFocusToggleOnSelect
//                 >
//                   <DropdownList>{filterDropdownItems}</DropdownList>
//                 </Dropdown>
//               </ToolbarItem>
//               <ToolbarItem>
//                 <SearchInput
//                   placeholder="Find by name"
//                   value={searchValue}
//                   onChange={(_event, value) => setSearchValue(value)}
//                   onClear={() => setSearchValue("")}
//                 />
//               </ToolbarItem>
//             </ToolbarGroup>
//             <ToolbarGroup align={{ default: "alignRight" }}>
//               <ToolbarItem>
//                 <Button variant={ButtonVariant.primary} icon={<CheckIcon />}>
//                   Approve
//                 </Button>
//               </ToolbarItem>
//               <ToolbarItem>
//                 <Button variant={ButtonVariant.secondary} icon={<TimesIcon />}>
//                   Reject
//                 </Button>
//               </ToolbarItem>
//               <ToolbarItem>
//                 <Button variant={ButtonVariant.secondary} icon={<UndoIcon />}>
//                   Return
//                 </Button>
//               </ToolbarItem>
//               <ToolbarItem>
//                 <Dropdown
//                   isOpen={isKebabOpen}
//                   onSelect={() => setIsKebabOpen(false)}
//                   onOpenChange={(isOpen: boolean) => setIsKebabOpen(isOpen)}
//                   toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                     <MenuToggle
//                       ref={toggleRef}
//                       onClick={() => setIsKebabOpen(!isKebabOpen)}
//                       isExpanded={isKebabOpen}
//                       variant="plain"
//                     >
//                       <EllipsisVIcon />
//                     </MenuToggle>
//                   )}
//                   shouldFocusToggleOnSelect
//                 >
//                   <DropdownList>{kebabDropdownItems}</DropdownList>
//                 </Dropdown>
//               </ToolbarItem>
//               <ToolbarItem variant="pagination">
//                 <Pagination
//                   itemCount={523}
//                   perPage={perPage}
//                   page={page}
//                   onSetPage={(_event, pageNumber) => setPage(pageNumber)}
//                   onPerPageSelect={(_event, newPerPage) => {
//                     setPerPage(newPerPage)
//                     setPage(1)
//                   }}
//                   variant={PaginationVariant.top}
//                   isCompact
//                 />
//               </ToolbarItem>
//             </ToolbarGroup>
//           </ToolbarContent>
//         </Toolbar>

//         <Table aria-label="Employee hours table">
//           <Thead>
//             <Tr>
//               <Th>
//                 <Checkbox
//                   isChecked={isAllSelected}
//                   isIndeterminate={isPartiallySelected}
//                   onChange={(_event, checked) => handleSelectAll(checked)}
//                   aria-label="Select all rows"
//                 />
//               </Th>
//               <Th>{columnNames.employeeName}</Th>
//               <Th sort={getSortParams(1)}>{columnNames.date}</Th>
//               <Th>{columnNames.companyHours}</Th>
//               <Th>{columnNames.hoursInPlan}</Th>
//               <Th>{columnNames.requestedHours}</Th>
//               <Th>{columnNames.status}</Th>
//               <Th>{columnNames.alert}</Th>
//               <Th>{columnNames.action}</Th>
//             </Tr>
//           </Thead>
//           <Tbody>
//             {mockData.map((row, rowIndex) => (
//               <Tr key={row.id} isRowSelected={selectedRows.includes(row.id)}>
//                 <Td>
//                   <Checkbox
//                     isChecked={selectedRows.includes(row.id)}
//                     onChange={(_event, checked) => handleSelectRow(row.id, checked)}
//                     aria-label={`Select row ${rowIndex}`}
//                   />
//                 </Td>
//                 <Td dataLabel={columnNames.employeeName}>{row.employeeName}</Td>
//                 <Td dataLabel={columnNames.date}>{row.date}</Td>
//                 <Td dataLabel={columnNames.companyHours}>{row.companyHours}</Td>
//                 <Td dataLabel={columnNames.hoursInPlan}>{row.hoursInPlan}</Td>
//                 <Td dataLabel={columnNames.requestedHours}>{row.requestedHours}</Td>
//                 <Td dataLabel={columnNames.status}>{getStatusLabel(row.status)}</Td>
//                 <Td dataLabel={columnNames.alert}>{getAlertLabel(row.alert)}</Td>
//                 <Td isActionCell>
//                   <Flex   direction={{ default: 'row' }} >
//                     {/* <FlexItem>
//                       <Button variant="plain" aria-label="Approve" icon={<CheckIcon />} />
//                     </FlexItem>
//                     <FlexItem>
//                       <Button variant="plain" aria-label="Reject" icon={<TimesIcon />} />
//                     </FlexItem>
//                     <FlexItem>
//                       <Button variant="plain" aria-label="Return" icon={<UndoIcon />} />
//                     */}
//                     <FlexItem><UndoIcon /></FlexItem>
//                     <FlexItem><TimesIcon /></FlexItem>
//                     <FlexItem><CheckIcon /></FlexItem>
//                   </Flex>
//                 </Td>
//               </Tr>
//             ))}
//           </Tbody>
//         </Table>
//       </div>
//     </div>
//   )
// }
