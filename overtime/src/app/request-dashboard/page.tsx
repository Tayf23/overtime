// // "use client"
// // import { useEffect, useState, useCallback, useMemo } from "react"
// // import {
// //   PageSection,
// //   Title,
// //   EmptyState,
// //   EmptyStateVariant,
// //   Spinner,
// //   Alert,
// //   AlertVariant,
// //   Button,
// //   AlertActionCloseButton,
// //   Breadcrumb,
// //   BreadcrumbItem,
// //   Content,
// //   Drawer,
// //   DrawerContent,
// //   DrawerContentBody,
// //   DrawerPanelContent,
// //   DrawerPanelBody,
// //   Toolbar,
// //   ToolbarContent,
// //   ToolbarGroup,
// //   ToolbarItem,
// //   Tabs,
// //   Tab,
// //   TabTitleText,
// //   TabTitleIcon,
// //   Pagination,
// //   SearchInput,
// //   Modal,
// //   Form,
// //   FormGroup,
// //   TextInput,
// //   TextArea,
// //   Dropdown,
// //   DropdownList,
// //   DropdownItem,
// //   MenuToggle,
// //   Select,
// //   SelectList,
// //   SelectOption,
// //   DrawerCloseButton,
// // } from "@patternfly/react-core"
// // import { UsersIcon, SyncAltIcon, PlusCircleIcon, BoxIcon } from "@patternfly/react-icons"
// // import { useRouter } from "next/navigation"
// // import { useAuth } from "../../contexts/AuthContext"
// // import { apiClient, setAuthToken } from "../../api/client"
// // import type { components } from "../../api/types/td-types"

// // type Employee = components["schemas"]["Employee"]
// // type EmployeesResponse = components["schemas"]["EmployeesResponse"]

// // // Employee Card Component
// // const EmployeeCard = ({
// //   employee,
// //   selected,
// //   onClick,
// // }: {
// //   employee: Employee
// //   selected: boolean
// //   onClick: () => void
// // }) => {
// //   return (
// //     <div
// //       className={`pf-v6-u-display-flex pf-v6-u-align-items-center pf-v6-u-gap-md pf-v6-u-p-md pf-v6-u-border-bottom pf-v6-u-border-width-sm pf-v6-u-border-color-200 pf-v6-u-cursor-pointer ${
// //         selected ? "pf-v6-u-background-color-100" : ""
// //       }`}
// //       onClick={onClick}
// //     >
// //       <div className="pf-v6-u-flex-grow-1">
// //         <div className="pf-v6-u-display-flex pf-v6-u-align-items-center pf-v6-u-gap-sm pf-v6-u-mb-sm">
// //           <img
// //             src="/employee.jpg"
// //             alt=""
// //             className="pf-v6-u-w-2xl pf-v6-u-h-2xl pf-v6-u-border-radius-50"
// //             style={{ objectFit: "cover" }}
// //           />
// //           <Title headingLevel="h4" size="md" className="pf-v6-u-mb-0">
// //             {employee.name || "N/A"}
// //           </Title>
// //         </div>
// //         <p className="pf-v6-u-color-200 pf-v6-u-mb-sm pf-v6-u-font-size-sm">
// //           {employee.employee_id || "N/A"} · {employee.occupation || "N/A"}
// //         </p>
// //         <div className="pf-v6-u-display-flex pf-v6-u-flex-wrap pf-v6-u-gap-md pf-v6-u-font-size-sm">
// //           <div className="pf-v6-u-display-flex pf-v6-u-align-items-center pf-v6-u-gap-xs">
// //             <UsersIcon className="pf-v6-u-color-success" />
// //             <span>Active</span>
// //           </div>
// //           <div className="pf-v6-u-display-flex pf-v6-u-align-items-center pf-v6-u-gap-xs">
// //             <SyncAltIcon className="pf-v6-u-color-warning" />
// //             <span>{employee.profession || "N/A"}</span>
// //           </div>
// //           <div className="pf-v6-u-display-flex pf-v6-u-align-items-center pf-v6-u-gap-xs">
// //             <span>Email: {employee.u_email || "N/A"}</span>
// //           </div>
// //           <div className="pf-v6-u-display-flex pf-v6-u-align-items-center pf-v6-u-gap-xs">
// //             <span>Occupation ID: {employee.occupation_id || "N/A"}</span>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // // Task Row Component
// // const TaskRow = ({
// //   item,
// //   onLevelChange,
// // }: {
// //   item: any
// //   onLevelChange?: (level: number) => void
// // }) => {
// //   return (
// //     <tr>
// //       <td className="pf-v6-u-p-md">
// //         <div>
// //           <Title headingLevel="h5" size="md" className="pf-v6-u-mb-xs">
// //             {item.task || item.name}
// //           </Title>
// //           {item.description && (
// //             <p className="pf-v6-u-mb-0 pf-v6-u-font-size-sm pf-v6-u-color-200">{item.description}</p>
// //           )}
// //         </div>
// //       </td>
// //       <td className="pf-v6-u-text-align-center pf-v6-u-p-md">
// //         <div className="pf-v6-u-display-flex pf-v6-u-gap-xs pf-v6-u-justify-content-center">
// //           {[1, 2, 3, 4, 5].map((num) => (
// //             <Button
// //               key={num}
// //               variant={num === (item.requiredLevel || 1) ? "primary" : "secondary"}
// //               onClick={() => onLevelChange?.(num)}
// //               className="pf-v6-u-w-lg pf-v6-u-h-lg pf-v6-u-border-radius-50 pf-v6-u-font-size-xs pf-v6-u-font-weight-bold"
// //               style={{ minWidth: "24px", minHeight: "24px" }}
// //             >
// //               {num}
// //             </Button>
// //           ))}
// //         </div>
// //       </td>
// //     </tr>
// //   )
// // }

// // // Level Selector Component
// // const LevelSelector = ({
// //   label,
// //   value,
// //   onChange,
// // }: {
// //   label: string
// //   value: number
// //   onChange: (val: number) => void
// // }) => (
// //   <FormGroup label={label} fieldId={label}>
// //     <div className="pf-v6-u-display-flex pf-v6-u-gap-sm">
// //       {[1, 2, 3, 4, 5].map((num) => (
// //         <Button
// //           key={num}
// //           variant={num === value ? "primary" : "secondary"}
// //           onClick={() => onChange(num)}
// //           className="pf-v6-u-w-xl pf-v6-u-h-xl pf-v6-u-border-radius-50 pf-v6-u-font-weight-bold"
// //           aria-label={`${label} ${num}`}
// //         >
// //           {num}
// //         </Button>
// //       ))}
// //     </div>
// //   </FormGroup>
// // )

// // // Create Task Modal Component
// // const CreateTaskModal = ({
// //   isOpen,
// //   onClose,
// //   newItem,
// //   setNewItem,
// //   onAdd,
// // }: {
// //   isOpen: boolean
// //   onClose: () => void
// //   newItem: any
// //   setNewItem: (val: any) => void
// //   onAdd: () => void
// // }) => {
// //   const [isTypeOpen, setIsTypeOpen] = useState(false)

// //   return (
// //     <Modal isOpen={isOpen} onClose={onClose} title="Create Task/Skill" variant="medium" className="pf-v6-u-p-lg">
// //       <Form className="pf-v6-u-mt-md">
// //         <FormGroup label="Type" isRequired fieldId="itemType">
// //           <Select
// //             isOpen={isTypeOpen}
// //             selected={newItem.itemType}
// //             onSelect={(_, value) => {
// //               setNewItem({ ...newItem, itemType: value })
// //               setIsTypeOpen(false)
// //             }}
// //             onOpenChange={setIsTypeOpen}
// //             toggle={(toggleRef) => (
// //               <MenuToggle ref={toggleRef} onClick={() => setIsTypeOpen(!isTypeOpen)}>
// //                 {newItem.itemType || "Select Type"}
// //               </MenuToggle>
// //             )}
// //           >
// //             <SelectList>
// //               <SelectOption value="Task">Task</SelectOption>
// //               <SelectOption value="Skill">Skill</SelectOption>
// //             </SelectList>
// //           </Select>
// //         </FormGroup>
// //         <FormGroup label="Name" isRequired fieldId="itemName">
// //           <TextInput
// //             id="itemName"
// //             value={newItem.itemName}
// //             onChange={(_e, val) => setNewItem({ ...newItem, itemName: val })}
// //           />
// //         </FormGroup>
// //         <FormGroup label="Description" fieldId="itemDescription">
// //           <TextArea
// //             id="itemDescription"
// //             value={newItem.itemDescription}
// //             onChange={(_, val) => setNewItem({ ...newItem, itemDescription: val })}
// //             resizeOrientation="vertical"
// //             rows={5}
// //           />
// //         </FormGroup>
// //         <div className="pf-v6-u-display-flex pf-v6-u-gap-lg">
// //           <LevelSelector
// //             label="Required Level"
// //             value={newItem.requiredLevel}
// //             onChange={(val) => setNewItem({ ...newItem, requiredLevel: val })}
// //           />
// //         </div>
// //         <div className="pf-v6-u-display-flex pf-v6-u-justify-content-space-between pf-v6-u-mt-md">
// //           <div />
// //           <div className="pf-v6-u-display-flex pf-v6-u-gap-sm">
// //             <Button variant="primary" onClick={onAdd} isDisabled={!newItem.itemType || !newItem.itemName}>
// //               Add
// //             </Button>
// //             <Button variant="link" onClick={onClose}>
// //               Cancel
// //             </Button>
// //           </div>
// //         </div>
// //       </Form>
// //     </Modal>
// //   )
// // }

// // export default function EmployeesPage() {
// //   const { user, isAuthenticated, isLoading: authLoading } = useAuth()
// //   const router = useRouter()

// //   // Boss's original state
// //   const [employees, setEmployees] = useState<Employee[]>([])
// //   const [employeesResponse, setEmployeesResponse] = useState<EmployeesResponse | null>(null)
// //   const [isLoading, setIsLoading] = useState(false)
// //   const [error, setError] = useState<string | null>(null)
// //   const [isMounted, setIsMounted] = useState(false)

// //   // Your original UI state
// //   const [searchValue, setSearchValue] = useState("")
// //   const [selectedRowIndex, setSelectedRowIndex] = useState<number | null>(null)
// //   const [selectedJobTitle, setSelectedJobTitle] = useState("")
// //   const [isJobOpen, setIsJobOpen] = useState(false)
// //   const [page, setPage] = useState(1)
// //   const [perPage, setPerPage] = useState(10)
// //   const [activeTabKey, setActiveTabKey] = useState(0)
// //   const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false)

// //   // Task and skill management
// //   const [userTasks, setUserTasks] = useState<any[]>([
// //     {
// //       id: "1",
// //       task: "Complete Project Documentation",
// //       requiredLevel: 3,
// //       description: "Document all project requirements and specifications",
// //     },
// //     { id: "2", task: "Code Review", requiredLevel: 4, description: "Review team code submissions" },
// //   ])
// //   const [userSkills, setUserSkills] = useState<any[]>([
// //     { id: "1", task: "JavaScript", requiredLevel: 4, description: "Advanced JavaScript programming" },
// //     { id: "2", task: "React", requiredLevel: 3, description: "React framework development" },
// //   ])

// //   const [newItem, setNewItem] = useState({
// //     itemType: "",
// //     itemName: "",
// //     jobGroup: "",
// //     jobTitle: "",
// //     requiredLevel: 1,
// //     itemDescription: "",
// //   })

// //   // Boss's fetch function
// //   const fetchEmployees = useCallback(async () => {
// //     if (!user?.access_token) {
// //       setError("No access token available")
// //       return
// //     }

// //     setIsLoading(true)
// //     setError(null)

// //     try {
// //       setAuthToken(user.access_token)
// //       const { data, error: apiError } = await apiClient.GET("/td/employees")

// //       if (apiError) {
// //         console.error("API Error:", apiError)
// //         setError(`Failed to fetch employees: ${apiError.detail || "Unknown error"}`)
// //         return
// //       }

// //       if (data) {
// //         setEmployeesResponse(data)
// //         setEmployees(data.employees || [])
// //       }
// //     } catch (err) {
// //       console.error("Fetch error:", err)
// //       setError("Failed to connect to the server")
// //     } finally {
// //       setIsLoading(false)
// //     }
// //   }, [user])

// //   // Your filtering and pagination logic
// //   const jobTitles = useMemo(() => {
// //     const set = new Set<string>()
// //     employees.forEach((emp) => {
// //       if (emp.occupation && emp.occupation.trim()) {
// //         set.add(emp.occupation.trim())
// //       }
// //     })
// //     return Array.from(set).sort()
// //   }, [employees])

// //   const jobTitleOptions = [
// //     { label: "All Job Titles", value: "" },
// //     ...jobTitles.map((title) => ({ label: title, value: title })),
// //   ]

// //   const filteredEmployees = employees.filter(
// //     (emp) =>
// //       (selectedJobTitle === "" || emp.occupation === selectedJobTitle) &&
// //       (!searchValue ||
// //         emp.name?.toLowerCase().includes(searchValue.toLowerCase()) ||
// //         emp.employee_id?.toString().toLowerCase().includes(searchValue.toLowerCase()) ||
// //         emp.u_email?.toLowerCase().includes(searchValue.toLowerCase())),
// //   )

// //   const paginatedRows = filteredEmployees.slice((page - 1) * perPage, page * perPage)
// //   const selectedEmployee = selectedRowIndex !== null ? paginatedRows[selectedRowIndex] : null

// //   const handleAddItem = () => {
// //     const newEntry = {
// //       task: newItem.itemName,
// //       id: Math.random().toString(36),
// //       guideUrl: "#",
// //       requiredLevel: newItem.requiredLevel,
// //       description: newItem.itemDescription,
// //     }

// //     if (newItem.itemType === "Task") {
// //       setUserTasks((prev) => [...prev, newEntry])
// //     } else if (newItem.itemType === "Skill") {
// //       setUserSkills((prev) => [...prev, newEntry])
// //     }

// //     setNewItem({
// //       itemType: "",
// //       itemName: "",
// //       jobGroup: "",
// //       jobTitle: "",
// //       requiredLevel: 1,
// //       itemDescription: "",
// //     })
// //     setIsCreateTaskOpen(false)
// //   }

// //   useEffect(() => {
// //     setIsMounted(true)
// //   }, [])

// //   useEffect(() => {
// //     if (isAuthenticated && user) {
// //       fetchEmployees()
// //     }
// //   }, [isAuthenticated, user, fetchEmployees])

// //   // Prevent hydration mismatch
// //   if (!isMounted) {
// //     return null
// //   }

// //   // Show loading state during authentication
// //   if (authLoading) {
// //     return (
// //       <EmptyState variant={EmptyStateVariant.lg}>
// //         <Spinner size="xl" />
// //         <Title headingLevel="h4" size="lg">
// //           Loading...
// //         </Title>
// //       </EmptyState>
// //     )
// //   }

// //   // Show login prompt if not authenticated
// //   if (!isAuthenticated) {
// //     return (
// //       <EmptyState variant={EmptyStateVariant.lg}>
// //         <UsersIcon />
// //         <Title headingLevel="h4" size="lg">
// //           Authentication Required
// //         </Title>
// //         <p>Please log in to view your managed employees.</p>
// //       </EmptyState>
// //     )
// //   }

// //   const dashboardBreadcrumb = (
// //     <Breadcrumb className="pf-v6-u-mb-md">
// //       <BreadcrumbItem to="/employees" isActive>
// //         Home
// //       </BreadcrumbItem>
// //       <BreadcrumbItem to="#">Performance Management</BreadcrumbItem>
// //       <BreadcrumbItem to="/employees" isActive>
// //         Employee Management
// //       </BreadcrumbItem>
// //     </Breadcrumb>
// //   )

// //   return (
// //     <PageSection isFilled={true}>
// //       {/* Header Section */}
// //       <PageSection>
// //         <Content>
// //           <div className="pf-v6-u-mb-lg">
// //             {dashboardBreadcrumb}
// //             <div className="pf-v6-u-display-flex pf-v6-u-justify-content-space-between pf-v6-u-align-items-center pf-v6-u-mb-md">
// //               <div>
// //                 <Title headingLevel="h1" size="2xl" className="pf-v6-u-mb-xs">
// //                   Employee Management
// //                 </Title>
// //                 <p className="pf-v6-u-font-size-sm pf-v6-u-color-200">This is the Employee management page</p>
// //               </div>
// //               <Button
// //                 variant="secondary"
// //                 icon={<SyncAltIcon />}
// //                 onClick={fetchEmployees}
// //                 isLoading={isLoading}
// //                 isDisabled={isLoading}
// //               >
// //                 Refresh
// //               </Button>
// //             </div>
// //           </div>

// //           {employeesResponse && (
// //             <div className="pf-v6-u-mb-md">
// //               <Alert variant={AlertVariant.info} title="Manager Information" isInline>
// //                 <p>
// //                   <strong>Manager:</strong> {employeesResponse.manager_email}
// //                 </p>
// //                 <p>
// //                   <strong>Total Employees:</strong> {employeesResponse.employees_count}
// //                 </p>
// //               </Alert>
// //             </div>
// //           )}

// //           {error && (
// //             <div className="pf-v6-u-mb-md">
// //               <Alert
// //                 variant={AlertVariant.danger}
// //                 title="Error"
// //                 isInline
// //                 actionClose={<AlertActionCloseButton onClose={() => setError(null)} />}
// //               >
// //                 {error}
// //               </Alert>
// //             </div>
// //           )}
// //         </Content>
// //       </PageSection>

// //       {/* Main Content */}
// //       <PageSection isFilled>
// //         <Drawer isExpanded={!!selectedEmployee}>
// //           <DrawerContent
// //             panelContent={
// //               selectedEmployee && (
// //                 <DrawerPanelContent widths={{ default: "width_66" }}>
// //                   <DrawerPanelBody className="pf-v6-u-p-lg">
// //                     <div className="pf-v6-u-display-flex pf-v6-u-align-items-center pf-v6-u-justify-content-space-between pf-v6-u-mb-md">
// //                       <Title headingLevel="h2" size="xl">
// //                         {selectedEmployee.name}
// //                       </Title>
// //                       <DrawerCloseButton onClick={() => setSelectedRowIndex(null)} />
// //                     </div>
// //                     <p className="pf-v6-u-color-200 pf-v6-u-mb-md">
// //                       {selectedEmployee.employee_id} · {selectedEmployee.occupation || ""}
// //                     </p>
// //                     <div className="pf-v6-u-display-flex pf-v6-u-justify-content-space-between pf-v6-u-align-items-center pf-v6-u-mb-md pf-v6-u-p-md pf-v6-u-border-bottom">
// //                       <span className="pf-v6-u-font-size-sm">Email: {selectedEmployee.u_email}</span>
// //                       <div className="pf-v6-u-display-flex pf-v6-u-gap-md">
// //                         <Button
// //                           variant="link"
// //                           icon={<PlusCircleIcon />}
// //                           onClick={() => router.push(`/employees_plan/${selectedEmployee.employee_id}`)}
// //                         >
// //                           Add New Plan
// //                         </Button>
// //                         <Button variant="link" icon={<PlusCircleIcon />} onClick={() => setIsCreateTaskOpen(true)}>
// //                           Add Task/Skill
// //                         </Button>
// //                       </div>
// //                     </div>

// //                     <Tabs
// //                       activeKey={activeTabKey}
// //                       onSelect={(_, k) => setActiveTabKey(Number(k))}
// //                       isBox
// //                       className="pf-v6-u-mt-lg"
// //                     >
// //                       <Tab
// //                         eventKey={0}
// //                         title={
// //                           <>
// //                             <TabTitleIcon>
// //                               <UsersIcon />
// //                             </TabTitleIcon>
// //                             <TabTitleText>Tasks</TabTitleText>
// //                           </>
// //                         }
// //                       >
// //                         <div className="pf-v6-u-mt-md">
// //                           <table className="pf-v6-c-table pf-m-compact">
// //                             <thead>
// //                               <tr>
// //                                 <th className="pf-v6-u-p-lg pf-v6-u-background-color-100 pf-v6-u-font-weight-bold">
// //                                   Task
// //                                 </th>
// //                                 <th className="pf-v6-u-text-align-center pf-v6-u-background-color-100 pf-v6-u-font-weight-bold">
// //                                   Required Level
// //                                 </th>
// //                               </tr>
// //                             </thead>
// //                             <tbody>
// //                               {userTasks.map((task, i) => (
// //                                 <TaskRow
// //                                   key={task.id || i}
// //                                   item={task}
// //                                   onLevelChange={(level) =>
// //                                     setUserTasks((ts) =>
// //                                       ts.map((t, idx) => (idx === i ? { ...t, requiredLevel: level } : t)),
// //                                     )
// //                                   }
// //                                 />
// //                               ))}
// //                             </tbody>
// //                           </table>
// //                         </div>
// //                       </Tab>
// //                       <Tab
// //                         eventKey={1}
// //                         title={
// //                           <>
// //                             <TabTitleIcon>
// //                               <BoxIcon />
// //                             </TabTitleIcon>
// //                             <TabTitleText>Skills</TabTitleText>
// //                           </>
// //                         }
// //                       >
// //                         <div className="pf-v6-u-mt-md">
// //                           <table className="pf-v6-c-table pf-m-compact">
// //                             <thead>
// //                               <tr>
// //                                 <th className="pf-v6-u-p-lg pf-v6-u-background-color-100 pf-v6-u-font-weight-bold">
// //                                   Skill
// //                                 </th>
// //                                 <th className="pf-v6-u-text-align-center pf-v6-u-background-color-100 pf-v6-u-font-weight-bold">
// //                                   Required Level
// //                                 </th>
// //                               </tr>
// //                             </thead>
// //                             <tbody>
// //                               {userSkills.length === 0 ? (
// //                                 <tr>
// //                                   <td colSpan={2} className="pf-v6-u-p-md pf-v6-u-color-200 pf-v6-u-text-align-center">
// //                                     No skills data available.
// //                                   </td>
// //                                 </tr>
// //                               ) : (
// //                                 userSkills.map((skill, i) => (
// //                                   <TaskRow
// //                                     key={skill.id || i}
// //                                     item={skill}
// //                                     onLevelChange={(level) =>
// //                                       setUserSkills((ss) =>
// //                                         ss.map((s, idx) => (idx === i ? { ...s, requiredLevel: level } : s)),
// //                                       )
// //                                     }
// //                                   />
// //                                 ))
// //                               )}
// //                             </tbody>
// //                           </table>
// //                         </div>
// //                       </Tab>
// //                     </Tabs>
// //                   </DrawerPanelBody>
// //                 </DrawerPanelContent>
// //               )
// //             }
// //           >
// //             <DrawerContentBody>
// //               <Toolbar className="pf-v6-u-p-md">
// //                 <ToolbarContent>
// //                   <ToolbarGroup>
// //                     <ToolbarItem>
// //                       <Dropdown
// //                         isOpen={isJobOpen}
// //                         toggle={(toggleRef) => (
// //                           <MenuToggle
// //                             ref={toggleRef}
// //                             onClick={() => setIsJobOpen((p) => !p)}
// //                             className="pf-v6-u-min-width-200"
// //                           >
// //                             {selectedJobTitle
// //                               ? jobTitleOptions.find((opt) => opt.value === selectedJobTitle)?.label
// //                               : "Job Title"}
// //                           </MenuToggle>
// //                         )}
// //                         onSelect={(_, val) => {
// //                           setSelectedJobTitle(val as string)
// //                           setIsJobOpen(false)
// //                           setPage(1)
// //                         }}
// //                       >
// //                         <DropdownList>
// //                           {jobTitleOptions.map((job) => (
// //                             <DropdownItem key={job.value} value={job.value}>
// //                               {job.label}
// //                             </DropdownItem>
// //                           ))}
// //                         </DropdownList>
// //                       </Dropdown>
// //                     </ToolbarItem>
// //                     <ToolbarItem>
// //                       <SearchInput
// //                         placeholder="Search employee name, ID, or email"
// //                         value={searchValue}
// //                         onChange={(_, val) => setSearchValue(val)}
// //                         onClear={() => setSearchValue("")}
// //                       />
// //                     </ToolbarItem>
// //                   </ToolbarGroup>
// //                   <ToolbarItem variant="pagination" className="pf-v6-u-ml-auto">
// //                     <Pagination
// //                       itemCount={filteredEmployees.length}
// //                       page={page}
// //                       perPage={perPage}
// //                       onSetPage={(_, pg) => setPage(pg)}
// //                       onPerPageSelect={(_, count, newPage) => {
// //                         setPerPage(count)
// //                         setPage(newPage)
// //                       }}
// //                       isCompact
// //                     />
// //                   </ToolbarItem>
// //                 </ToolbarContent>
// //               </Toolbar>

// //               {isLoading ? (
// //                 <EmptyState variant={EmptyStateVariant.sm}>
// //                   <Spinner size="lg" />
// //                   <Title headingLevel="h4" size="md">
// //                     Loading employees...
// //                   </Title>
// //                 </EmptyState>
// //               ) : !paginatedRows.length ? (
// //                 <div className="pf-v6-u-h-100vh pf-v6-u-text-align-center pf-v6-u-pt-4xl">
// //                   {error ? "Error loading employees." : "No employees found."}
// //                 </div>
// //               ) : (
// //                 paginatedRows.map((employee, idx) => (
// //                   <EmployeeCard
// //                     key={employee.sys_id || idx}
// //                     employee={employee}
// //                     selected={selectedRowIndex === idx}
// //                     onClick={() => setSelectedRowIndex(idx)}
// //                   />
// //                 ))
// //               )}
// //             </DrawerContentBody>
// //           </DrawerContent>
// //         </Drawer>

// //         <CreateTaskModal
// //           isOpen={isCreateTaskOpen}
// //           onClose={() => setIsCreateTaskOpen(false)}
// //           newItem={newItem}
// //           setNewItem={setNewItem}
// //           onAdd={handleAddItem}
// //         />
// //       </PageSection>

// //       {/* Footer */}
// //       <PageSection>
// //         {filteredEmployees.length > 0 && (
// //           <div className="pf-v6-u-mt-md pf-v6-u-font-size-sm pf-v6-u-color-200">
// //             Showing {paginatedRows.length} of {filteredEmployees.length} employee
// //             {filteredEmployees.length !== 1 ? "s" : ""}
// //           </div>
// //         )}
// //       </PageSection>
// //     </PageSection>
// //   )
// // }

// "use client"

// import type React from "react"
// import { useState } from "react"
// import { Table, Thead, Tr, Th, Tbody, Td } from "@patternfly/react-table"
// import {
//   Page,
//   PageSection,
//   Card,
//   CardBody,
//   CardTitle,
//   Gallery,
//   GalleryItem,
//   Button,
//   Checkbox,
//   SearchInput,
//   Toolbar,
//   ToolbarContent,
//   ToolbarItem,
//   Select,
//   SelectOption,
//   SelectList,
//   MenuToggle,
//   type MenuToggleElement,
//   Badge,
//   ActionList,
//   ActionListItem,
//   Pagination,
//   Modal,
//   ModalVariant,
//   Form,
//   FormGroup,
//   TextInput,
//   NumberInput,
//   TextArea,
//   DatePicker,
//   CalendarMonth,
//   Split,
//   SplitItem,
//   Flex,
//   FlexItem,
// } from "@patternfly/react-core"
// import { EditIcon, TrashIcon, PlusIcon, FilterIcon } from "@patternfly/react-icons"
// import PlusCircleIcon from '@patternfly/react-icons/dist/esm/icons/plus-circle-icon';
// interface OvertimeEntry {
//   id: string
//   date: string
//   hours: number
//   status: "Pending" | "Approved" | "Rejected" | "Inserted"
//   statusId: string
//   comment: string
//   rejectComment?: string
//   employee: string
// }

// const mockData: OvertimeEntry[] = [
//   {
//     id: "1",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Inserted",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "John Doe",
//   },
//   {
//     id: "2",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Approved",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "Jane Smith",
//   },
//   {
//     id: "3",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Rejected",
//     statusId: "7",
//     comment: "Conflict",
//     rejectComment: "Not approved",
//     employee: "Bob Johnson",
//   },
//   {
//     id: "4",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Pending",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "Alice Brown",
//   },
//   {
//     id: "5",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Pending",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "Charlie Wilson",
//   },
//   {
//     id: "6",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Pending",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "Diana Davis",
//   },
// ]

// export default function OvertimePage() {
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
//   const [employee, setEmployee] = useState("")
//   const [overtimeHours, setOvertimeHours] = useState(0)
//   const [overtimeType, setOvertimeType] = useState("")
//   const [comment, setComment] = useState("")
//   const [searchValue, setSearchValue] = useState("")
//   const [isFilterOpen, setIsFilterOpen] = useState(false)
//   const [isTypeSelectOpen, setIsTypeSelectOpen] = useState(false)
//   const [selectedRows, setSelectedRows] = useState<string[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [perPage, setPerPage] = useState(20)

//   const totalHours = mockData.reduce((sum, entry) => sum + entry.hours, 0)
//   const pendingHours = mockData
//     .filter((entry) => entry.status === "Pending")
//     .reduce((sum, entry) => sum + entry.hours, 0)
//   const approvedHours = mockData
//     .filter((entry) => entry.status === "Approved")
//     .reduce((sum, entry) => sum + entry.hours, 0)
//   const rejectedHours = mockData
//     .filter((entry) => entry.status === "Rejected")
//     .reduce((sum, entry) => sum + entry.hours, 0)
//   const insertedHours = mockData
//     .filter((entry) => entry.status === "Inserted")
//     .reduce((sum, entry) => sum + entry.hours, 0)

//   const handleSubmit = () => {
//     console.log({
//       employee,
//       date: selectedDate,
//       overtimeHours,
//       overtimeType,
//       comment,
//     })
//     setIsModalOpen(false)
//     setEmployee("")
//     setOvertimeHours(0)
//     setOvertimeType("")
//     setComment("")
//   }

//   const handleSave = () => {
//     console.log("Saving as draft...")
//   }

//   const handleCancel = () => {
//     setIsModalOpen(false)
//     setEmployee("")
//     setOvertimeHours(0)
//     setOvertimeType("")
//     setComment("")
//   }

//   const getStatusBadge = (status: string) => {
//     const statusColors = {
//       Pending: "orange",
//       Approved: "green",
//       Rejected: "red",
//       Inserted: "grey",
//     }
//     return <Badge color={statusColors[status as keyof typeof statusColors] as any}>{status}</Badge>
//   }

//   const onSelectAll = (isSelected: boolean) => {
//     if (isSelected) {
//       setSelectedRows(mockData.map((entry) => entry.id))
//     } else {
//       setSelectedRows([])
//     }
//   }

//   const onSelect = (isSelected: boolean, rowId: string) => {
//     if (isSelected) {
//       setSelectedRows([...selectedRows, rowId])
//     } else {
//       setSelectedRows(selectedRows.filter((id) => id !== rowId))
//     }
//   }

//   return (
//     <Page>
//       <PageSection>
//         <Gallery hasGutter minWidths={{ default: "200px" }} style={{ marginBottom: "24px" }}>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Total Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold" }}>{totalHours.toFixed(2)}</span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Pending Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold", color: "#f0ab00" }}>
//                   {pendingHours.toFixed(2)}
//                 </span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Approved Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold", color: "#3e8635" }}>
//                   {approvedHours.toFixed(2)}
//                 </span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Rejected Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold", color: "#c9190b" }}>
//                   {rejectedHours.toFixed(2)}
//                 </span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Inserted Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold", color: "#6a6e73" }}>
//                   {insertedHours.toFixed(2)}
//                 </span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//         </Gallery>

//         <Toolbar>
//           <ToolbarContent>
//             <ToolbarItem>
//               <Checkbox
//                 isChecked={selectedRows.length === mockData.length}
//                 onChange={(_event, isSelected) => onSelectAll(isSelected)}
//                 aria-label="Select all rows"
//                 id="select-all"
//               />
//             </ToolbarItem>
//             <ToolbarItem>
//               <Select
//                 id="filter-select"
//                 isOpen={isFilterOpen}
//                 onSelect={() => setIsFilterOpen(false)}
//                 onOpenChange={(isOpen) => setIsFilterOpen(isOpen)}
//                 toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                   <MenuToggle ref={toggleRef} onClick={() => setIsFilterOpen(!isFilterOpen)}>
//                     <FilterIcon /> Filter
//                   </MenuToggle>
//                 )}
//               >
//                 <SelectList>
//                   <SelectOption value="all">All Status</SelectOption>
//                   <SelectOption value="pending">Pending</SelectOption>
//                   <SelectOption value="approved">Approved</SelectOption>
//                   <SelectOption value="rejected">Rejected</SelectOption>
//                   <SelectOption value="inserted">Inserted</SelectOption>
//                 </SelectList>
//               </Select>
//             </ToolbarItem>
//             <ToolbarItem>
//               <SearchInput
//                 placeholder="Find by name"
//                 value={searchValue}
//                 onChange={(_event, value) => setSearchValue(value)}
//                 onClear={() => setSearchValue("")}
//               />
//             </ToolbarItem>
//             <ToolbarItem>
//               {/* <Button variant="primary" icon={<PlusIcon />} onClick={() => setIsModalOpen(true)}>
//                 Add New Overtime Entry
//               </Button> */}
//               <Button variant="link" icon={<PlusCircleIcon />} onClick={() => setIsModalOpen(true)}>
//                 Add New Overtime Entry
//               </Button>
//             </ToolbarItem>
//           </ToolbarContent>
//         </Toolbar>

//         <Card>
//           <CardBody style={{ padding: 0 }}>
//             <Table aria-label="Overtime entries table">
//               <Thead>
//                 <Tr>
//                   <Th></Th>
//                   <Th>Date</Th>
//                   <Th>Overtime Hours</Th>
//                   <Th>Status</Th>
//                   <Th>Status ID</Th>
//                   <Th>Comment</Th>
//                   <Th>Reject Comment</Th>
//                   <Th>Action</Th>
//                   <Th>Submission</Th>
//                 </Tr>
//               </Thead>
//               <Tbody>
//                 {mockData.map((entry) => (
//                   <Tr key={entry.id}>
//                     <Td>
//                       <Checkbox
//                         isChecked={selectedRows.includes(entry.id)}
//                         onChange={(_event, isSelected) => onSelect(isSelected, entry.id)}
//                         aria-label={`Select row ${entry.id}`}
//                         id={`select-${entry.id}`}
//                       />
//                     </Td>
//                     <Td>{entry.date}</Td>
//                     <Td>{entry.hours}</Td>
//                     <Td>{getStatusBadge(entry.status)}</Td>
//                     <Td>{entry.statusId}</Td>
//                     <Td>{entry.comment}</Td>
//                     <Td>{entry.rejectComment || "-"}</Td>
//                     <Td>
//                       <ActionList>
//                         <ActionListItem>
//                           <Button variant="plain" aria-label="Edit">
//                             <EditIcon />
//                           </Button>
//                         </ActionListItem>
//                         <ActionListItem>
//                           <Button variant="plain" aria-label="Delete">
//                             <TrashIcon />
//                           </Button>
//                         </ActionListItem>
//                       </ActionList>
//                     </Td>
//                     <Td>
//                       {(entry.status === "Inserted" || entry.status === "Pending") && (
//                         <Button variant="link" size="sm">
//                           Submit
//                         </Button>
//                       )}
//                     </Td>
//                   </Tr>
//                 ))}
//               </Tbody>
//             </Table>
//           </CardBody>
//         </Card>

//         <Pagination
//           itemCount={mockData.length}
//           perPage={perPage}
//           page={currentPage}
//           onSetPage={(_event, pageNumber) => setCurrentPage(pageNumber)}
//           onPerPageSelect={(_event, perPage) => setPerPage(perPage)}
//           widgetId="pagination-options-menu-top"
//           style={{ marginTop: "16px" }}
//         />

//         <Modal
//           variant={ModalVariant.large}
//           title="Entry Overtime"
//           isOpen={isModalOpen}
//           onClose={handleCancel}
//         >
//                 <Button key="submit" variant="primary" onClick={handleSubmit}>
//                     Submit
//                 </Button>
//                 <Button key="save" variant="secondary" onClick={handleSave}>
//                     Save
//                 </Button>
//                 <Button key="cancel" variant="link" onClick={handleCancel}>
//                     Cancel
//                 </Button>
//           <Split hasGutter>
//             <SplitItem isFilled>
//               <Form>
//                 <FormGroup label="Employee" isRequired fieldId="employee">
//                   <TextInput
//                     isRequired
//                     type="text"
//                     id="employee"
//                     name="employee"
//                     value={employee}
//                     onChange={(_event, value) => setEmployee(value)}
//                     placeholder="Abc Xyz"
//                   />
//                 </FormGroup>

//                 <FormGroup label="Date" isRequired fieldId="date">
//                   <DatePicker
//                     value={selectedDate ? selectedDate.toISOString().split("T")[0] : ""}
//                     onChange={(_event, value, date) => setSelectedDate(date)}
//                     placeholder="YYYY-MM-DD"
//                   />
//                 </FormGroup>

//                 <Flex>
//                   <FlexItem flex={{ default: "flex_1" }}>
//                     <FormGroup label="Overtime Hours" isRequired fieldId="overtime-hours">
//                       <NumberInput
//                         value={overtimeHours}
//                         onMinus={() => setOvertimeHours(Math.max(0, overtimeHours - 1))}
//                         onChange={(event) => {
//                           const value = (event.target as HTMLInputElement).value
//                           setOvertimeHours(value === "" ? 0 : +value)
//                         }}
//                         onPlus={() => setOvertimeHours(overtimeHours + 1)}
//                         inputName="overtime-hours"
//                         inputAriaLabel="Overtime hours input"
//                         minusBtnAriaLabel="Minus"
//                         plusBtnAriaLabel="Plus"
//                         min={0}
//                       />
//                     </FormGroup>
//                   </FlexItem>
//                   <FlexItem flex={{ default: "flex_1" }}>
//                     <FormGroup label="Overtime Type" isRequired fieldId="overtime-type">
//                       <Select
//                         id="overtime-type-select"
//                         isOpen={isTypeSelectOpen}
//                         onSelect={(_event, value) => {
//                           setOvertimeType(value as string)
//                           setIsTypeSelectOpen(false)
//                         }}
//                         onOpenChange={(isOpen) => setIsTypeSelectOpen(isOpen)}
//                         toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                           <MenuToggle ref={toggleRef} onClick={() => setIsTypeSelectOpen(!isTypeSelectOpen)}>
//                             {overtimeType || "Select Type"}
//                           </MenuToggle>
//                         )}
//                       >
//                         <SelectList>
//                           <SelectOption value="regular">Regular Overtime</SelectOption>
//                           <SelectOption value="holiday">Holiday Overtime</SelectOption>
//                           <SelectOption value="weekend">Weekend Overtime</SelectOption>
//                           <SelectOption value="emergency">Emergency Overtime</SelectOption>
//                         </SelectList>
//                       </Select>
//                     </FormGroup>
//                   </FlexItem>
//                 </Flex>

//                 <FormGroup label="Comment" fieldId="comment">
//                   <TextArea
//                     id="comment"
//                     name="comment"
//                     value={comment}
//                     onChange={(_event, value) => setComment(value)}
//                     rows={5}
//                   />
//                 </FormGroup>
//               </Form>
//             </SplitItem>
//             <SplitItem>
//               <CalendarMonth
//                 date={selectedDate || new Date()}
//                 onChange={(_event: React.MouseEvent<HTMLButtonElement>, date: Date) => setSelectedDate(date)}
//               />
//             </SplitItem>
//           </Split>
//         </Modal>
//       </PageSection>
//     </Page>
//   )
// }

// "use client"
// import type React from "react"
// import { useState } from "react"
// import { Table, Thead, Tr, Th, Tbody, Td } from "@patternfly/react-table"
// import {
//   PageSection,
//   Card,
//   CardBody,
//   CardTitle,
//   Gallery,
//   GalleryItem,
//   Button,
//   Checkbox,
//   SearchInput,
//   Toolbar,
//   ToolbarContent,
//   ToolbarItem,
//   Select,
//   SelectOption,
//   SelectList,
//   MenuToggle,
//   type MenuToggleElement,
//   Badge,
//   ActionList,
//   ActionListItem,
//   Pagination,
//   Modal,
//   ModalVariant,
//   Form,
//   FormGroup,
//   TextInput,
//   NumberInput,
//   TextArea,
//   DatePicker,
//   Flex,
//   FlexItem,
//   InputGroup,
//   InputGroupItem,
// } from "@patternfly/react-core"
// import { EditIcon, TrashIcon, FilterIcon, CalendarAltIcon } from "@patternfly/react-icons"
// import PlusCircleIcon from "@patternfly/react-icons/dist/esm/icons/plus-circle-icon"

// interface OvertimeEntry {
//   id: string
//   date: string
//   hours: number
//   status: "Pending" | "Approved" | "Rejected" | "Inserted"
//   statusId: string
//   comment: string
//   rejectComment?: string
//   employee: string
// }

// const mockData: OvertimeEntry[] = [
//   {
//     id: "1",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Inserted",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "John Doe",
//   },
//   {
//     id: "2",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Approved",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "Jane Smith",
//   },
//   {
//     id: "3",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Rejected",
//     statusId: "7",
//     comment: "Conflict",
//     rejectComment: "Not approved",
//     employee: "Bob Johnson",
//   },
//   {
//     id: "4",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Pending",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "Alice Brown",
//   },
//   {
//     id: "5",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Pending",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "Charlie Wilson",
//   },
//   {
//     id: "6",
//     date: "23-07-2025",
//     hours: 9,
//     status: "Pending",
//     statusId: "7",
//     comment: "Conflict",
//     employee: "Diana Davis",
//   },
// ]

// export default function OvertimePage() {
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
//   const [employee, setEmployee] = useState("")
//   const [overtimeHours, setOvertimeHours] = useState(0)
//   const [overtimeType, setOvertimeType] = useState("")
//   const [comment, setComment] = useState("")
//   const [searchValue, setSearchValue] = useState("")
//   const [isFilterOpen, setIsFilterOpen] = useState(false)
//   const [isTypeSelectOpen, setIsTypeSelectOpen] = useState(false)
//   const [selectedRows, setSelectedRows] = useState<string[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [perPage, setPerPage] = useState(20)

//   const totalHours = mockData.reduce((sum, entry) => sum + entry.hours, 0)
//   const pendingHours = mockData
//     .filter((entry) => entry.status === "Pending")
//     .reduce((sum, entry) => sum + entry.hours, 0)
//   const approvedHours = mockData
//     .filter((entry) => entry.status === "Approved")
//     .reduce((sum, entry) => sum + entry.hours, 0)
//   const rejectedHours = mockData
//     .filter((entry) => entry.status === "Rejected")
//     .reduce((sum, entry) => sum + entry.hours, 0)
//   const insertedHours = mockData
//     .filter((entry) => entry.status === "Inserted")
//     .reduce((sum, entry) => sum + entry.hours, 0)

//   const handleSubmit = () => {
//     console.log({
//       employee,
//       date: selectedDate,
//       overtimeHours,
//       overtimeType,
//       comment,
//     })
//     setIsModalOpen(false)
//     setEmployee("")
//     setOvertimeHours(0)
//     setOvertimeType("")
//     setComment("")
//   }

//   const handleSave = () => {
//     console.log("Saving as draft...")
//   }

//   const handleCancel = () => {
//     setIsModalOpen(false)
//     setEmployee("")
//     setOvertimeHours(0)
//     setOvertimeType("")
//     setComment("")
//   }

//   const getStatusBadge = (status: string) => {
//     const statusColors = {
//       Pending: "orange",
//       Approved: "green",
//       Rejected: "red",
//       Inserted: "grey",
//     }
//     return <Badge color={statusColors[status as keyof typeof statusColors] as any}>{status}</Badge>
//   }

//   const onSelectAll = (isSelected: boolean) => {
//     if (isSelected) {
//       setSelectedRows(mockData.map((entry) => entry.id))
//     } else {
//       setSelectedRows([])
//     }
//   }

//   const onSelect = (isSelected: boolean, rowId: string) => {
//     if (isSelected) {
//       setSelectedRows([...selectedRows, rowId])
//     } else {
//       setSelectedRows(selectedRows.filter((id) => id !== rowId))
//     }
//   }

//   return (
//     <div style={{ padding: "24px", width: "100%", maxWidth: "100vw", margin: 0 }}>
//       <PageSection style={{ padding: 0 }}>
//         <Gallery hasGutter minWidths={{ default: "200px" }} style={{ marginBottom: "24px" }}>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Total Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold" }}>{totalHours.toFixed(2)}</span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Pending Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold", color: "#f0ab00" }}>
//                   {pendingHours.toFixed(2)}
//                 </span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Approved Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold", color: "#3e8635" }}>
//                   {approvedHours.toFixed(2)}
//                 </span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Rejected Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold", color: "#c9190b" }}>
//                   {rejectedHours.toFixed(2)}
//                 </span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//           <GalleryItem>
//             <Card>
//               <CardTitle>Inserted Hours</CardTitle>
//               <CardBody>
//                 <span style={{ fontSize: "24px", fontWeight: "bold", color: "#6a6e73" }}>
//                   {insertedHours.toFixed(2)}
//                 </span>
//               </CardBody>
//             </Card>
//           </GalleryItem>
//         </Gallery>

//         <Toolbar>
//           <ToolbarContent>
//             <ToolbarItem>
//               <Checkbox
//                 isChecked={selectedRows.length === mockData.length}
//                 onChange={(_event, isSelected) => onSelectAll(isSelected)}
//                 aria-label="Select all rows"
//                 id="select-all"
//               />
//             </ToolbarItem>
//             <ToolbarItem>
//               <Select
//                 id="filter-select"
//                 isOpen={isFilterOpen}
//                 onSelect={() => setIsFilterOpen(false)}
//                 onOpenChange={(isOpen) => setIsFilterOpen(isOpen)}
//                 toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                   <MenuToggle ref={toggleRef} onClick={() => setIsFilterOpen(!isFilterOpen)}>
//                     <FilterIcon /> Filter
//                   </MenuToggle>
//                 )}
//               >
//                 <SelectList>
//                   <SelectOption value="all">All Status</SelectOption>
//                   <SelectOption value="pending">Pending</SelectOption>
//                   <SelectOption value="approved">Approved</SelectOption>
//                   <SelectOption value="rejected">Rejected</SelectOption>
//                   <SelectOption value="inserted">Inserted</SelectOption>
//                 </SelectList>
//               </Select>
//             </ToolbarItem>
//             <ToolbarItem>
//               <SearchInput
//                 placeholder="Find by name"
//                 value={searchValue}
//                 onChange={(_event, value) => setSearchValue(value)}
//                 onClear={() => setSearchValue("")}
//               />
//             </ToolbarItem>
//             <ToolbarItem>
//               <Button variant="link" icon={<PlusCircleIcon />} onClick={() => setIsModalOpen(true)}>
//                 Add New Overtime Entry
//               </Button>
//             </ToolbarItem>
//           </ToolbarContent>
//         </Toolbar>

//         <Card>
//           <CardBody style={{ padding: 0 }}>
//             <Table aria-label="Overtime entries table">
//               <Thead>
//                 <Tr>
//                   <Th></Th>
//                   <Th>Date</Th>
//                   <Th>Overtime Hours</Th>
//                   <Th>Status</Th>
//                   <Th>Status ID</Th>
//                   <Th>Comment</Th>
//                   <Th>Reject Comment</Th>
//                   <Th>Action</Th>
//                   <Th>Submission</Th>
//                 </Tr>
//               </Thead>
//               <Tbody>
//                 {mockData.map((entry) => (
//                   <Tr key={entry.id}>
//                     <Td>
//                       <Checkbox
//                         isChecked={selectedRows.includes(entry.id)}
//                         onChange={(_event, isSelected) => onSelect(isSelected, entry.id)}
//                         aria-label={`Select row ${entry.id}`}
//                         id={`select-${entry.id}`}
//                       />
//                     </Td>
//                     <Td>{entry.date}</Td>
//                     <Td>{entry.hours}</Td>
//                     <Td>{getStatusBadge(entry.status)}</Td>
//                     <Td>{entry.statusId}</Td>
//                     <Td>{entry.comment}</Td>
//                     <Td>{entry.rejectComment || "-"}</Td>
//                     <Td>
//                       <ActionList>
//                         <ActionListItem>
//                           <Button variant="plain" aria-label="Edit">
//                             <EditIcon />
//                           </Button>
//                         </ActionListItem>
//                         <ActionListItem>
//                           <Button variant="plain" aria-label="Delete">
//                             <TrashIcon />
//                           </Button>
//                         </ActionListItem>
//                       </ActionList>
//                     </Td>
//                     <Td>
//                       {(entry.status === "Inserted" || entry.status === "Pending") && (
//                         <Button variant="link" size="sm">
//                           Submit
//                         </Button>
//                       )}
//                     </Td>
//                   </Tr>
//                 ))}
//               </Tbody>
//             </Table>
//           </CardBody>
//         </Card>

//         <Pagination
//           itemCount={mockData.length}
//           perPage={perPage}
//           page={currentPage}
//           onSetPage={(_event, pageNumber) => setCurrentPage(pageNumber)}
//           onPerPageSelect={(_event, perPage) => setPerPage(perPage)}
//           widgetId="pagination-options-menu-top"
//           style={{ marginTop: "16px" }}
//         />

//         <Modal
//           variant={ModalVariant.medium}
//           title="Entry Overtime"
//           isOpen={isModalOpen}
//           onClose={handleCancel}
//         >
//          <Form>
//             <FormGroup label="Employee" isRequired fieldId="employee">
//               <TextInput
//                 isRequired
//                 type="text"
//                 id="employee"
//                 name="employee"
//                 value={employee}
//                 onChange={(_event, value) => setEmployee(value)}
//                 placeholder="Abc Xyz"
//               />
//             </FormGroup>

//             <FormGroup label="Date" isRequired fieldId="date">
//               <InputGroup>
//                 <InputGroupItem isFill>
//                   <DatePicker
//                     value={selectedDate ? selectedDate.toISOString().split("T")[0] : ""}
//                     onChange={(_event, value, date) => setSelectedDate(date)}
//                     placeholder="YYYY-MM-DD"
//                   />
//                 </InputGroupItem>
//                 <InputGroupItem>
//                   <Button variant="control" aria-label="Select date">
//                     <CalendarAltIcon />
//                   </Button>
//                 </InputGroupItem>
//               </InputGroup>
//             </FormGroup>

//             <Flex>
//               <FlexItem flex={{ default: "flex_1" }}>
//                 <FormGroup label="Overtime Hours" isRequired fieldId="overtime-hours">
//                   <NumberInput
//                     value={overtimeHours}
//                     onMinus={() => setOvertimeHours(Math.max(0, overtimeHours - 1))}
//                     onChange={(event) => {
//                       const value = (event.target as HTMLInputElement).value
//                       setOvertimeHours(value === "" ? 0 : +value)
//                     }}
//                     onPlus={() => setOvertimeHours(overtimeHours + 1)}
//                     inputName="overtime-hours"
//                     inputAriaLabel="Overtime hours input"
//                     minusBtnAriaLabel="Minus"
//                     plusBtnAriaLabel="Plus"
//                     min={0}
//                   />
//                 </FormGroup>
//               </FlexItem>
//               <FlexItem flex={{ default: "flex_1" }}>
//                 <FormGroup label="Overtime Type" isRequired fieldId="overtime-type">
//                   <Select
//                     id="overtime-type-select"
//                     isOpen={isTypeSelectOpen}
//                     onSelect={(_event, value) => {
//                       setOvertimeType(value as string)
//                       setIsTypeSelectOpen(false)
//                     }}
//                     onOpenChange={(isOpen) => setIsTypeSelectOpen(isOpen)}
//                     toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                       <MenuToggle ref={toggleRef} onClick={() => setIsTypeSelectOpen(!isTypeSelectOpen)}>
//                         {overtimeType || "Select Type"}
//                       </MenuToggle>
//                     )}
//                   >
//                     <SelectList>
//                       <SelectOption value="regular">Regular Overtime</SelectOption>
//                       <SelectOption value="holiday">Holiday Overtime</SelectOption>
//                       <SelectOption value="weekend">Weekend Overtime</SelectOption>
//                       <SelectOption value="emergency">Emergency Overtime</SelectOption>
//                     </SelectList>
//                   </Select>
//                 </FormGroup>
//               </FlexItem>
//             </Flex>

//             <FormGroup label="Comment" fieldId="comment">
//               <TextArea
//                 id="comment"
//                 name="comment"
//                 value={comment}
//                 onChange={(_event, value) => setComment(value)}
//                 rows={6}
//                 style={{ minHeight: "120px" }}
//               />
//             </FormGroup>
//           </Form>
//           <Button key="submit" variant="primary" onClick={handleSubmit}>
//               Submit
//             </Button>,
//             <Button key="save" variant="secondary" onClick={handleSave}>
//               Save
//             </Button>,
//             <Button key="cancel" variant="link" onClick={handleCancel}>
//               Cancel
//             </Button>,
//         </Modal>
//       </PageSection>
//     </div>
//   )
// }


// "use client"
// import type React from "react"
// import { useState, useMemo } from "react"
// import { Table, Thead, Tr, Th, Tbody, Td } from "@patternfly/react-table"
// import {
//   PageSection,
//   Card,
//   CardBody,
//   CardTitle,
//   Gallery,
//   GalleryItem,
//   Button,
//   Checkbox,
//   SearchInput,
//   Toolbar,
//   ToolbarContent,
//   ToolbarItem,
//   Select,
//   SelectOption,
//   SelectList,
//   MenuToggle,
//   type MenuToggleElement,
//   Label,
//   ActionList,
//   ActionListItem,
//   Pagination,
//   Modal,
//   ModalVariant,
//   Form,
//   FormGroup,
//   TextInput,
//   NumberInput,
//   TextArea,
//   DatePicker,
//   Flex,
//   FlexItem,
//   InputGroup,
//   InputGroupItem,
// } from "@patternfly/react-core"
// import { EditIcon, TrashIcon, FilterIcon,PencilAltIcon, CalendarAltIcon } from "@patternfly/react-icons"
// import PlusCircleIcon from "@patternfly/react-icons/dist/esm/icons/plus-circle-icon"

// import data from '../data/mockData.json';
// // import storybookTest from "@storybook/addon-vitest/vitest-plugin";

// interface OvertimeEntry {
//   id: string
//   date: string
//   hours: number
//   status: "Pending" | "Approved" | "Rejected" | "Inserted"
//   statusId: string
//   comment: string
//   rejectComment?: string
//   employee: string
// } 

// const mockData = data.OvertimeEntry as OvertimeEntry[]

// const cardData = [
//   {
//     title: "Total Hours",
//     value: 50,
//     color: "#000000"
//   },
//   {
//     title: "Pending Hours", 
//     value: 23,
//     color: "#f0ab00"
//   },
//   {
//     title: "Approved Hours",
//     value: 22, 
//     color: "#3e8635"
//   },
//   {
//     title: "Rejected Hours",
//     value: 15,
//     color: "#c9190b" 
//   },
//   {
//     title: "Inserted Hours",
//     value: 30,
//     color: "#6a6e73"
//   }
// ]

// export default function OverTimeEntry() {
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
//   const [employee, setEmployee] = useState("")
//   const [overtimeHours, setOvertimeHours] = useState(0)
//   const [overtimeType, setOvertimeType] = useState("")
//   const [comment, setComment] = useState("")
//   const [searchValue, setSearchValue] = useState("")
//   const [selectedFilter, setSelectedFilter] = useState("all")
//   const [isFilterOpen, setIsFilterOpen] = useState(false)
//   const [isTypeSelectOpen, setIsTypeSelectOpen] = useState(false)
//   const [selectedRows, setSelectedRows] = useState<string[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [perPage, setPerPage] = useState(20)

//   // Filter and search the data
//   const filteredData = useMemo(() => {
//     let filtered = mockData

//     // Apply status filter
//     if (selectedFilter !== "all") {
//       filtered = filtered.filter((entry) => {
//         switch (selectedFilter) {
//           case "pending":
//             return entry.status === "Pending"
//           case "approved":
//             return entry.status === "Approved"
//           case "rejected":
//             return entry.status === "Rejected"
//           case "inserted":
//             return entry.status === "Inserted"
//           default:
//             return true
//         }
//       })
//     }

//     // Apply search filter
//     if (searchValue.trim()) {
//       filtered = filtered.filter((entry) =>
//         entry.employee.toLowerCase().includes(searchValue.toLowerCase())
//       )
//     }

//     return filtered
//   }, [selectedFilter, searchValue])

//   // Paginated data based on filtered results
//   const paginatedData = useMemo(() => {
//     const startIndex = (currentPage - 1) * perPage
//     const endIndex = startIndex + perPage
//     return filteredData.slice(startIndex, endIndex)
//   }, [filteredData, currentPage, perPage])

//   // Reset to first page when filter/search changes
//   const handleFilterChange = (value: string) => {
//     setSelectedFilter(value)
//     setCurrentPage(1)
//   }

//   const handleSearchChange = (value: string) => {
//     setSearchValue(value)
//     setCurrentPage(1)
//   }

//   const totalHours = mockData.reduce((sum, entry) => sum + entry.hours, 0)
//   const pendingHours = mockData
//     .filter((entry) => entry.status === "Pending")
//     .reduce((sum, entry) => sum + entry.hours, 0)
//   const approvedHours = mockData
//     .filter((entry) => entry.status === "Approved")
//     .reduce((sum, entry) => sum + entry.hours, 0)
//   const rejectedHours = mockData
//     .filter((entry) => entry.status === "Rejected")
//     .reduce((sum, entry) => sum + entry.hours, 0)
//   const insertedHours = mockData
//     .filter((entry) => entry.status === "Inserted")
//     .reduce((sum, entry) => sum + entry.hours, 0)

//   const handleSubmit = () => {
//     console.log({
//       employee,
//       date: selectedDate,
//       overtimeHours,
//       overtimeType,
//       comment,
//     })
//     setIsModalOpen(false)
//     setEmployee("")
//     setOvertimeHours(0)
//     setOvertimeType("")
//     setComment("")
//   }

//   const handleSave = () => {
//     console.log("Saving as draft...")
//   }

//   const handleCancel = () => {
//     setIsModalOpen(false)
//     setEmployee("")
//     setOvertimeHours(0)
//     setOvertimeType("")
//     setComment("")
//   }

// const getStatusLabel = (status: string) => {
//   const statusConfig = {
//     Pending: { color: "orange" },
//     Approved: { color: "green" },
//     Rejected: { color: "red" },
//     Inserted: { color: "grey" },
//   }
  
//   const config = statusConfig[status as keyof typeof statusConfig]
  
//   return (
//     <Label color={config?.color as any}>
//       {status}
//     </Label>
//   )
// }

//   const onSelect = (isSelected: boolean, rowId: string) => {
//     if (isSelected) {
//       setSelectedRows([...selectedRows, rowId])
//     } else {
//       setSelectedRows(selectedRows.filter((id) => id !== rowId))
//     }
//   }

//   const onSelectAll = (isSelected: boolean) => {
//     if (isSelected) {
//       setSelectedRows(paginatedData.map((entry) => entry.id))
//     } else {
//       setSelectedRows([])
//     }
//   }

//   const getFilterDisplayText = () => {
//     switch (selectedFilter) {
//       case "pending":
//         return "Pending"
//       case "approved":
//         return "Approved"
//       case "rejected":
//         return "Rejected"
//       case "inserted":
//         return "Inserted"
//       default:
//         return "All Status"
//     }
//   }

//   return (
//     <div style={{ padding: "24px", width: "100%", maxWidth: "100vw", margin: 0}}>
//       <PageSection style={{ padding: 0 }}>
// <Gallery 
//   hasGutter
//   // Remove minWidths and use this instead:
//   style={{ 
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
//     gap: "1rem",
//     marginBottom: "24px",
//     maxWidth: "1200px", // Optional: limit total width
//     margin: "0 auto 24px auto" // Center the grid
//   }}
// >
//   {cardData.map((card, index) => (
//     <GalleryItem key={index}>
//       <Card style={{ height: "100%" }}>
//         <CardTitle>{card.title}</CardTitle> 
//         <CardBody style={{ 
//           display: "flex", 
//           alignItems: "center", 
//           flexGrow: 1 
//         }}>
//           <span style={{ 
//             fontSize: "24px", 
//             fontWeight: "bold", 
//             color: card.color 
//           }}>
//             {card.value.toFixed(2)}
//           </span>
//         </CardBody>
//       </Card>
//     </GalleryItem>
//   ))}
// </Gallery>

//         <Toolbar>
//           <ToolbarContent>
//             <ToolbarItem>
//               <Checkbox
//                 isChecked={selectedRows.length === paginatedData.length && paginatedData.length > 0}
//                 onChange={(_event, isSelected) => onSelectAll(isSelected)}
//                 aria-label="Select all rows"
//                 id="select-all"
//               />
//             </ToolbarItem>
//             <ToolbarItem>
//               <Select
//                 id="filter-select"
//                 isOpen={isFilterOpen}
//                 onSelect={(_event, value) => {
//                   handleFilterChange(value as string)
//                   setIsFilterOpen(false)
//                 }}
//                 onOpenChange={(isOpen) => setIsFilterOpen(isOpen)}
//                 toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                   <MenuToggle ref={toggleRef} onClick={() => setIsFilterOpen(!isFilterOpen)}>
//                     <Flex columnGap={{ default: "columnGapSm"}}><FilterIcon /> {getFilterDisplayText()}</Flex>
//                   </MenuToggle>
//                 )}
//               >
//                 <SelectList>
//                   <SelectOption value="all">All Status</SelectOption>
//                   <SelectOption value="pending">Pending</SelectOption>
//                   <SelectOption value="approved">Approved</SelectOption>
//                   <SelectOption value="rejected">Rejected</SelectOption>
//                   <SelectOption value="inserted">Inserted</SelectOption>
//                 </SelectList>
//               </Select>
//             </ToolbarItem>
//             <ToolbarItem>
//               <SearchInput
//                 placeholder="Find by name"
//                 value={searchValue}
//                 onChange={(_event, value) => handleSearchChange(value)}
//                 onClear={() => handleSearchChange("")}
//               />
//             </ToolbarItem>
//             <ToolbarItem>
//               <Button variant="link" icon={<PlusCircleIcon />} onClick={() => setIsModalOpen(true)}>
//                 Add New Overtime Entry
//               </Button>
//             </ToolbarItem>
//             <ToolbarItem variant="pagination">
//                 <Pagination
//                 itemCount={filteredData.length}
//                 perPage={perPage}
//                 page={currentPage}
//                 onSetPage={(_event, pageNumber) => setCurrentPage(pageNumber)}
//                 onPerPageSelect={(_event, perPage) => {
//                   setPerPage(perPage)
//                   setCurrentPage(1)
//                 }}
//                 widgetId="pagination-options-menu-top"
//                 />
//             </ToolbarItem>
//           </ToolbarContent>
//         </Toolbar>

//         <Card>
//           <CardBody style={{ padding: 0 }}>
//             <Table aria-label="Overtime entries table">
//               <Thead>
//                 <Tr>
//                   <Th></Th>
//                   <Th>Date</Th>
//                   <Th>Overtime Hours</Th>
//                   <Th>Status</Th>
//                   <Th>Status ID</Th>
//                   <Th>Comment</Th>
//                   <Th>Reject Comment</Th>
//                   <Th>Action</Th>
//                   <Th>Submission</Th>
//                 </Tr>
//               </Thead>
//               <Tbody>
//                 {paginatedData.map((entry) => (
//                   <Tr key={entry.id}>
//                     <Td>
//                       <Checkbox
//                         isChecked={selectedRows.includes(entry.id)}
//                         onChange={(_event, isSelected) => onSelect(isSelected, entry.id)}
//                         aria-label={`Select row ${entry.id}`}
//                         id={`select-${entry.id}`}
//                       />
//                     </Td>
//                     <Td>{entry.date}</Td>
//                     <Td>{entry.hours}</Td>
//                     <Td>{getStatusLabel(entry.status)}</Td>
//                     <Td>{entry.statusId}</Td>
//                     <Td>{entry.comment}</Td>
//                     <Td>{entry.rejectComment || "-"}</Td>
//                     <Td>
//                       <Flex>
//                             {entry.status === "Inserted" && <PencilAltIcon />}
//                             {entry.status === "Inserted" && <TrashIcon />}
//                         </Flex>
//                     </Td>
//                     <Td>
//                       {/* {(entry.status === "Inserted" ) && (
//                         <Button variant="link" size="sm">
//                           Submit
//                         </Button>
//                       )} */}
//                         {entry.status === "Inserted" && <span 
//                         className="text-sm text-blue-600 hover:text-blue-800 underline cursor-pointer"
//                         onClick={() => {/* your click handler */}}
//                         >
//                         Submit
//                         </span>}
//                     </Td>
//                   </Tr>
//                 ))}
//               </Tbody>
//             </Table>
//           </CardBody>
//         </Card>



 
//       </PageSection>

//              <Modal
//           variant={ModalVariant.large}
//           title="Entry Overtime"
//           isOpen={isModalOpen}
//           onClose={handleCancel}
//         appendTo={() => document.body} // Add this line
//         >
//           <Form>
//             <Flex direction={{ default: "row" }} spaceItems={{ default: "spaceItemsLg" }}>
//               <FlexItem flex={{ default: "flex_1" }}>
//                 <FormGroup label="Employee" fieldId="employee">
//                   <TextInput
//                     type="text"
//                     id="employee"
//                     name="employee"
//                     value="Abc Xyz"
//                   />
//                 </FormGroup>
//               </FlexItem>
//               <FlexItem flex={{ default: "flex_1" }}>
//                 <FormGroup label="Date" isRequired fieldId="date">
//                   <InputGroup>
//                     <InputGroupItem isFill>
//                       <TextInput
//                         type="text"
//                         id="date"
//                         name="date"
//                         value={selectedDate ? selectedDate.toISOString().split("T")[0] : ""}
//                         placeholder="YYYY-MM-DD"
//                         onChange={(_event, value) => {
//                           const date = new Date(value);
//                           if (!isNaN(date.getTime())) {
//                             setSelectedDate(date);
//                           }
//                         }}
//                       />
//                     </InputGroupItem>
                    
//                     <InputGroupItem>
//                       <Button variant="control" aria-label="Select date">
//                         <CalendarAltIcon />
//                       </Button>
//                     </InputGroupItem>

//                   </InputGroup>
//                 </FormGroup>
//               </FlexItem>
//             </Flex>

//             <Flex direction={{ default: "row" }} spaceItems={{ default: "spaceItemsLg" }}>
//               <FlexItem flex={{ default: "flex_1" }}>
//                 <FormGroup label="Overtime Hours" isRequired fieldId="overtime-hours">
//                   <NumberInput
//                     value={overtimeHours}
//                     onMinus={() => setOvertimeHours(Math.max(0, overtimeHours - 0.5))}
//                     onChange={(event) => {
//                       const value = (event.target as HTMLInputElement).value
//                       setOvertimeHours(value === "" ? 0 : +value)
//                     }}
//                     onPlus={() => setOvertimeHours(overtimeHours + 0.5)}
//                     inputName="overtime-hours"
//                     inputAriaLabel="Overtime hours input"
//                     minusBtnAriaLabel="Minus"
//                     plusBtnAriaLabel="Plus"
//                     min={0}
//                     step={0.5}
//                   />
//                 </FormGroup>
//               </FlexItem>
//               <FlexItem flex={{ default: "flex_1" }}>
//                 <FormGroup label="Overtime Type" isRequired fieldId="overtime-type">
//                   <Select
//                     id="overtime-type-select"
//                     isOpen={isTypeSelectOpen}
//                     onSelect={(_event, value) => {
//                       setOvertimeType(value as string)
//                       setIsTypeSelectOpen(false)
//                     }}
//                     onOpenChange={(isOpen) => setIsTypeSelectOpen(isOpen)}
//                     toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                       <MenuToggle ref={toggleRef} onClick={() => setIsTypeSelectOpen(!isTypeSelectOpen)}>
//                         {overtimeType || "Select Type"}
//                       </MenuToggle>
//                     )}
//                   >
//                     <SelectList>
//                       <SelectOption value="regular">Regular Overtime</SelectOption>
//                       <SelectOption value="holiday">Holiday Overtime</SelectOption>
//                       <SelectOption value="weekend">Weekend Overtime</SelectOption>
//                       <SelectOption value="emergency">Emergency Overtime</SelectOption>
//                     </SelectList>
//                   </Select>
//                 </FormGroup>
//               </FlexItem>
//             </Flex>

//             <FormGroup label="Comment" fieldId="comment">
//               <TextArea
//                 id="comment"
//                 name="comment"
//                 value={comment}
//                 onChange={(_event, value) => setComment(value)}
//                 rows={8}
//                 style={{ minHeight: "180px", resize: "vertical" }}
//               />
//             </FormGroup>
//              <Button key="submit" variant="primary" onClick={handleSubmit}>
//               Submit
//             </Button>,
//             <Button key="save" variant="link" onClick={handleSave}>
//               Save
//             </Button>,
//             <Button key="cancel" variant="link" onClick={handleCancel}>
//               Cancel
//             </Button>
//           </Form>
//         </Modal>
//     </div>
//   )
// }


// "use client"
// import type React from "react"
// import { useState, useMemo } from "react"
// import { Table, Thead, Tr, Th, Tbody, Td } from "@patternfly/react-table"
// import {
//   PageSection,
//   Card,
//   CardBody,
//   CardTitle,
//   Gallery,
//   GalleryItem,
//   Button,
//   Checkbox,
//   SearchInput,
//   Toolbar,
//   ToolbarContent,
//   ToolbarItem,
//   Select,
//   SelectOption,
//   SelectList,
//   MenuToggle,
//   type MenuToggleElement,
//   Label,
//   ActionList,
//   ActionListItem,
//   Pagination,
//   Modal,
//   ModalVariant,
//   Form,
//   FormGroup,
//   TextInput,
//   NumberInput,
//   TextArea,
//   DatePicker,
//   Flex,
//   FlexItem,
//   InputGroup,
//   InputGroupItem,
// } from "@patternfly/react-core"
// import { EditIcon, TrashIcon, FilterIcon,PencilAltIcon, CalendarAltIcon } from "@patternfly/react-icons"
// import PlusCircleIcon from "@patternfly/react-icons/dist/esm/icons/plus-circle-icon"

// interface OvertimeEntry {
//   id: string
//   date: string
//   hours: number
//   status: "Pending" | "Approved" | "Rejected" | "Inserted"
//   statusId: string
//   comment: string
//   rejectComment?: string
//   employee: string
// } 

// interface OverTimeEntryProps {
//   data?: OvertimeEntry[]
//   onAddEntry?: (entry: Omit<OvertimeEntry, 'id'>) => void
//   onEditEntry?: (id: string, entry: Partial<OvertimeEntry>) => void
//   onDeleteEntry?: (id: string) => void
//   onSubmitEntry?: (id: string) => void
// }

// export default function OverTimeEntry({ 
//   data = [], 
//   onAddEntry, 
//   onEditEntry, 
//   onDeleteEntry, 
//   onSubmitEntry 
// }: OverTimeEntryProps) {
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
//   const [employee, setEmployee] = useState("")
//   const [overtimeHours, setOvertimeHours] = useState(0)
//   const [overtimeType, setOvertimeType] = useState("")
//   const [comment, setComment] = useState("")
//   const [searchValue, setSearchValue] = useState("")
//   const [selectedFilter, setSelectedFilter] = useState("all")
//   const [isFilterOpen, setIsFilterOpen] = useState(false)
//   const [isTypeSelectOpen, setIsTypeSelectOpen] = useState(false)
//   const [selectedRows, setSelectedRows] = useState<string[]>([])
//   const [currentPage, setCurrentPage] = useState(1)
//   const [perPage, setPerPage] = useState(20)

//   // Calculate card data dynamically based on provided data
//   const cardData = useMemo(() => {
//     const totalHours = data.reduce((sum, entry) => sum + entry.hours, 0)
//     const pendingHours = data
//       .filter((entry) => entry.status === "Pending")
//       .reduce((sum, entry) => sum + entry.hours, 0)
//     const approvedHours = data
//       .filter((entry) => entry.status === "Approved")
//       .reduce((sum, entry) => sum + entry.hours, 0)
//     const rejectedHours = data
//       .filter((entry) => entry.status === "Rejected")
//       .reduce((sum, entry) => sum + entry.hours, 0)
//     const insertedHours = data
//       .filter((entry) => entry.status === "Inserted")
//       .reduce((sum, entry) => sum + entry.hours, 0)

//     return [
//       {
//         title: "Total Hours",
//         value: totalHours,
//         color: "#000000"
//       },
//       {
//         title: "Pending Hours", 
//         value: pendingHours,
//         color: "#f0ab00"
//       },
//       {
//         title: "Approved Hours",
//         value: approvedHours, 
//         color: "#3e8635"
//       },
//       {
//         title: "Rejected Hours",
//         value: rejectedHours,
//         color: "#c9190b" 
//       },
//       {
//         title: "Inserted Hours",
//         value: insertedHours,
//         color: "#6a6e73"
//       }
//     ]
//   }, [data])

//   // Filter and search the data
//   const filteredData = useMemo(() => {
//     let filtered = data

//     // Apply status filter
//     if (selectedFilter !== "all") {
//       filtered = filtered.filter((entry) => {
//         switch (selectedFilter) {
//           case "pending":
//             return entry.status === "Pending"
//           case "approved":
//             return entry.status === "Approved"
//           case "rejected":
//             return entry.status === "Rejected"
//           case "inserted":
//             return entry.status === "Inserted"
//           default:
//             return true
//         }
//       })
//     }

//     // Apply search filter
//     if (searchValue.trim()) {
//       filtered = filtered.filter((entry) =>
//         entry.employee.toLowerCase().includes(searchValue.toLowerCase())
//       )
//     }

//     return filtered
//   }, [data, selectedFilter, searchValue])

//   // Paginated data based on filtered results
//   const paginatedData = useMemo(() => {
//     const startIndex = (currentPage - 1) * perPage
//     const endIndex = startIndex + perPage
//     return filteredData.slice(startIndex, endIndex)
//   }, [filteredData, currentPage, perPage])

//   // Reset to first page when filter/search changes
//   const handleFilterChange = (value: string) => {
//     setSelectedFilter(value)
//     setCurrentPage(1)
//   }

//   const handleSearchChange = (value: string) => {
//     setSearchValue(value)
//     setCurrentPage(1)
//   }

//   const handleSubmit = () => {
//     const newEntry = {
//       date: selectedDate ? selectedDate.toISOString().split("T")[0] : "",
//       hours: overtimeHours,
//       status: "Inserted" as const,
//       statusId: `STATUS_${Date.now()}`,
//       comment,
//       rejectComment: "",
//       employee,
//     }
    
//     console.log(newEntry)
    
//     // Call the onAddEntry callback if provided
//     if (onAddEntry) {
//       onAddEntry(newEntry)
//     }
    
//     setIsModalOpen(false)
//     setEmployee("")
//     setOvertimeHours(0)
//     setOvertimeType("")
//     setComment("")
//   }

//   const handleSave = () => {
//     console.log("Saving as draft...")
//   }

//   const handleCancel = () => {
//     setIsModalOpen(false)
//     setEmployee("")
//     setOvertimeHours(0)
//     setOvertimeType("")
//     setComment("")
//   }

//   const getStatusLabel = (status: string) => {
//     const statusConfig = {
//       Pending: { color: "orange" },
//       Approved: { color: "green" },
//       Rejected: { color: "red" },
//       Inserted: { color: "grey" },
//     }
    
//     const config = statusConfig[status as keyof typeof statusConfig]
    
//     return (
//       <Label color={config?.color as any}>
//         {status}
//       </Label>
//     )
//   }

//   const onSelect = (isSelected: boolean, rowId: string) => {
//     if (isSelected) {
//       setSelectedRows([...selectedRows, rowId])
//     } else {
//       setSelectedRows(selectedRows.filter((id) => id !== rowId))
//     }
//   }

//   const onSelectAll = (isSelected: boolean) => {
//     if (isSelected) {
//       setSelectedRows(paginatedData.map((entry) => entry.id))
//     } else {
//       setSelectedRows([])
//     }
//   }

//   const getFilterDisplayText = () => {
//     switch (selectedFilter) {
//       case "pending":
//         return "Pending"
//       case "approved":
//         return "Approved"
//       case "rejected":
//         return "Rejected"
//       case "inserted":
//         return "Inserted"
//       default:
//         return "All Status"
//     }
//   }

//   return (
//     <div style={{ padding: "24px", width: "100%", maxWidth: "100vw", margin: 0}}>
//       <PageSection style={{ padding: 0 }}>
//         <Gallery 
//           hasGutter
//           style={{ 
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
//             gap: "1rem",
//             marginBottom: "24px",
//             maxWidth: "1200px",
//             margin: "0 auto 24px auto"
//           }}
//         >
//           {cardData.map((card, index) => (
//             <GalleryItem key={index}>
//               <Card style={{ height: "100%" }}>
//                 <CardTitle>{card.title}</CardTitle> 
//                 <CardBody style={{ 
//                   display: "flex", 
//                   alignItems: "center", 
//                   flexGrow: 1 
//                 }}>
//                   <span style={{ 
//                     fontSize: "24px", 
//                     fontWeight: "bold", 
//                     color: card.color 
//                   }}>
//                     {card.value.toFixed(2)}
//                   </span>
//                 </CardBody>
//               </Card>
//             </GalleryItem>
//           ))}
//         </Gallery>

//         <Toolbar>
//           <ToolbarContent>
//             <ToolbarItem>
//               <Checkbox
//                 isChecked={selectedRows.length === paginatedData.length && paginatedData.length > 0}
//                 onChange={(_event, isSelected) => onSelectAll(isSelected)}
//                 aria-label="Select all rows"
//                 id="select-all"
//               />
//             </ToolbarItem>
//             <ToolbarItem>
//               <Select
//                 id="filter-select"
//                 isOpen={isFilterOpen}
//                 onSelect={(_event, value) => {
//                   handleFilterChange(value as string)
//                   setIsFilterOpen(false)
//                 }}
//                 onOpenChange={(isOpen) => setIsFilterOpen(isOpen)}
//                 toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                   <MenuToggle ref={toggleRef} onClick={() => setIsFilterOpen(!isFilterOpen)}>
//                     <Flex columnGap={{ default: "columnGapSm"}}><FilterIcon /> {getFilterDisplayText()}</Flex>
//                   </MenuToggle>
//                 )}
//               >
//                 <SelectList>
//                   <SelectOption value="all">All Status</SelectOption>
//                   <SelectOption value="pending">Pending</SelectOption>
//                   <SelectOption value="approved">Approved</SelectOption>
//                   <SelectOption value="rejected">Rejected</SelectOption>
//                   <SelectOption value="inserted">Inserted</SelectOption>
//                 </SelectList>
//               </Select>
//             </ToolbarItem>
//             <ToolbarItem>
//               <SearchInput
//                 placeholder="Find by name"
//                 value={searchValue}
//                 onChange={(_event, value) => handleSearchChange(value)}
//                 onClear={() => handleSearchChange("")}
//               />
//             </ToolbarItem>
//             <ToolbarItem>
//               <Button variant="link" icon={<PlusCircleIcon />} onClick={() => setIsModalOpen(true)}>
//                 Add New Overtime Entry
//               </Button>
//             </ToolbarItem>
//             <ToolbarItem variant="pagination">
//                 <Pagination
//                 itemCount={filteredData.length}
//                 perPage={perPage}
//                 page={currentPage}
//                 onSetPage={(_event, pageNumber) => setCurrentPage(pageNumber)}
//                 onPerPageSelect={(_event, perPage) => {
//                   setPerPage(perPage)
//                   setCurrentPage(1)
//                 }}
//                 widgetId="pagination-options-menu-top"
//                 />
//             </ToolbarItem>
//           </ToolbarContent>
//         </Toolbar>

//         <Card>
//           <CardBody style={{ padding: 0 }}>
//             {data.length === 0 ? (
//               <div style={{ 
//                 padding: "2rem", 
//                 textAlign: "center", 
//                 color: "#6a6e73" 
//               }}>
//                 <p>No overtime entries found. Click "Add New Overtime Entry" to get started.</p>
//               </div>
//             ) : (
//               <Table aria-label="Overtime entries table">
//                 <Thead>
//                   <Tr>
//                     <Th></Th>
//                     <Th>Date</Th>
//                     <Th>Overtime Hours</Th>
//                     <Th>Status</Th>
//                     <Th>Status ID</Th>
//                     <Th>Comment</Th>
//                     <Th>Reject Comment</Th>
//                     <Th>Action</Th>
//                     <Th>Submission</Th>
//                   </Tr>
//                 </Thead>
//                 <Tbody>
//                   {paginatedData.map((entry) => (
//                     <Tr key={entry.id}>
//                       <Td>
//                         <Checkbox
//                           isChecked={selectedRows.includes(entry.id)}
//                           onChange={(_event, isSelected) => onSelect(isSelected, entry.id)}
//                           aria-label={`Select row ${entry.id}`}
//                           id={`select-${entry.id}`}
//                         />
//                       </Td>
//                       <Td>{entry.date}</Td>
//                       <Td>{entry.hours}</Td>
//                       <Td>{getStatusLabel(entry.status)}</Td>
//                       <Td>{entry.statusId}</Td>
//                       <Td>{entry.comment}</Td>
//                       <Td>{entry.rejectComment || "-"}</Td>
//                       <Td>
//                         <Flex>
//                               {entry.status === "Inserted" && (
//                                 <>
//                                   <PencilAltIcon 
//                                     style={{ cursor: "pointer", marginRight: "8px" }}
//                                     onClick={() => onEditEntry?.(entry.id, entry)}
//                                   />
//                                   <TrashIcon 
//                                     style={{ cursor: "pointer" }}
//                                     onClick={() => onDeleteEntry?.(entry.id)}
//                                   />
//                                 </>
//                               )}
//                           </Flex>
//                       </Td>
//                       <Td>
//                           {entry.status === "Inserted" && (
//                             <span 
//                               className="text-sm text-blue-600 hover:text-blue-800 underline cursor-pointer"
//                               onClick={() => onSubmitEntry?.(entry.id)}
//                             >
//                               Submit
//                             </span>
//                           )}
//                       </Td>
//                     </Tr>
//                   ))}
//                 </Tbody>
//               </Table>
//             )}
//           </CardBody>
//         </Card>
//       </PageSection>

//       <Modal
//         variant={ModalVariant.large}
//         title="Entry Overtime"
//         isOpen={isModalOpen}
//         onClose={handleCancel}
//         appendTo={() => document.body}
//       >
//         <Form>
//           <Flex direction={{ default: "row" }} spaceItems={{ default: "spaceItemsLg" }}>
//             <FlexItem flex={{ default: "flex_1" }}>
//               <FormGroup label="Employee" fieldId="employee">
//                 <TextInput
//                   type="text"
//                   id="employee"
//                   name="employee"
//                   value={employee}
//                   onChange={(_event, value) => setEmployee(value)}
//                   placeholder="Enter employee name"
//                 />
//               </FormGroup>
//             </FlexItem>
//             <FlexItem flex={{ default: "flex_1" }}>
//               <FormGroup label="Date" isRequired fieldId="date">
//                 <InputGroup>
//                   <InputGroupItem isFill>
//                     <TextInput
//                       type="text"
//                       id="date"
//                       name="date"
//                       value={selectedDate ? selectedDate.toISOString().split("T")[0] : ""}
//                       placeholder="YYYY-MM-DD"
//                       onChange={(_event, value) => {
//                         const date = new Date(value);
//                         if (!isNaN(date.getTime())) {
//                           setSelectedDate(date);
//                         }
//                       }}
//                     />
//                   </InputGroupItem>
                  
//                   <InputGroupItem>
//                     <Button variant="control" aria-label="Select date">
//                       <CalendarAltIcon />
//                     </Button>
//                   </InputGroupItem>

//                 </InputGroup>
//               </FormGroup>
//             </FlexItem>
//           </Flex>

//           <Flex direction={{ default: "row" }} spaceItems={{ default: "spaceItemsLg" }}>
//             <FlexItem flex={{ default: "flex_1" }}>
//               <FormGroup label="Overtime Hours" isRequired fieldId="overtime-hours">
//                 <NumberInput
//                   value={overtimeHours}
//                   onMinus={() => setOvertimeHours(Math.max(0, overtimeHours - 0.5))}
//                   onChange={(event) => {
//                     const value = (event.target as HTMLInputElement).value
//                     setOvertimeHours(value === "" ? 0 : +value)
//                   }}
//                   onPlus={() => setOvertimeHours(overtimeHours + 0.5)}
//                   inputName="overtime-hours"
//                   inputAriaLabel="Overtime hours input"
//                   minusBtnAriaLabel="Minus"
//                   plusBtnAriaLabel="Plus"
//                   min={0}
//                   step={0.5}
//                 />
//               </FormGroup>
//             </FlexItem>
//             <FlexItem flex={{ default: "flex_1" }}>
//               <FormGroup label="Overtime Type" isRequired fieldId="overtime-type">
//                 <Select
//                   id="overtime-type-select"
//                   isOpen={isTypeSelectOpen}
//                   onSelect={(_event, value) => {
//                     setOvertimeType(value as string)
//                     setIsTypeSelectOpen(false)
//                   }}
//                   onOpenChange={(isOpen) => setIsTypeSelectOpen(isOpen)}
//                   toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
//                     <MenuToggle ref={toggleRef} onClick={() => setIsTypeSelectOpen(!isTypeSelectOpen)}>
//                       {overtimeType || "Select Type"}
//                     </MenuToggle>
//                   )}
//                 >
//                   <SelectList>
//                     <SelectOption value="regular">Regular Overtime</SelectOption>
//                     <SelectOption value="holiday">Holiday Overtime</SelectOption>
//                     <SelectOption value="weekend">Weekend Overtime</SelectOption>
//                     <SelectOption value="emergency">Emergency Overtime</SelectOption>
//                   </SelectList>
//                 </Select>
//               </FormGroup>
//             </FlexItem>
//           </Flex>

//           <FormGroup label="Comment" fieldId="comment">
//             <TextArea
//               id="comment"
//               name="comment"
//               value={comment}
//               onChange={(_event, value) => setComment(value)}
//               rows={8}
//               style={{ minHeight: "180px", resize: "vertical" }}
//             />
//           </FormGroup>
//            <Button key="submit" variant="primary" onClick={handleSubmit}>
//             Submit
//           </Button>
//           <Button key="save" variant="link" onClick={handleSave}>
//             Save
//           </Button>
//           <Button key="cancel" variant="link" onClick={handleCancel}>
//             Cancel
//           </Button>
//         </Form>
//       </Modal>
//     </div>
//   )
// }

"use client"
import type React from "react"
import { useState, useMemo } from "react"
import { Table, Thead, Tr, Th, Tbody, Td } from "@patternfly/react-table"
import {
  PageSection,
  Card,
  CardBody,
  CardTitle,
  Gallery,
  GalleryItem,
  Button,
  Checkbox,
  SearchInput,
  Toolbar,
  ToolbarContent,
  ToolbarItem,
  Select,
  SelectOption,
  SelectList,
  MenuToggle,
  type MenuToggleElement,
  Label,
  Pagination,
  Modal,
  ModalVariant,
  Form,
  FormGroup,
  TextInput,
  NumberInput,
  TextArea,
  Flex,
  FlexItem,
  InputGroup,
  InputGroupItem,
  Popover,
} from "@patternfly/react-core"
import { TrashIcon, FilterIcon, PencilAltIcon, CalendarAltIcon } from "@patternfly/react-icons"
import PlusCircleIcon from "@patternfly/react-icons/dist/esm/icons/plus-circle-icon"

interface OvertimeEntry {
  id: string
  date: string
  hours: number
  status: "Pending" | "Approved" | "Rejected" | "Inserted"
  statusId: string
  comment: string
  rejectComment?: string
  employee: string
}

interface CustomCalendarProps {
  selectedDates: Date[]
  onDateSelect: (date: Date) => void
}

const CustomCalendar: React.FC<CustomCalendarProps> = ({ selectedDates, onDateSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date())

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const dayNames = ["S", "M", "T", "W", "T", "F", "S"]

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevMonthDay = new Date(year, month, -startingDayOfWeek + i + 1)
      days.push({ date: prevMonthDay, isCurrentMonth: false })
    }

    // Add days of the current month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({ date: new Date(year, month, day), isCurrentMonth: true })
    }

    // Add days from next month to fill the grid
    const remainingCells = 42 - days.length // 6 rows × 7 days
    for (let day = 1; day <= remainingCells; day++) {
      days.push({ date: new Date(year, month + 1, day), isCurrentMonth: false })
    }

    return days
  }

  const isDateSelected = (date: Date) => {
    return selectedDates.some((selectedDate) => selectedDate.toDateString() === date.toDateString())
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const days = getDaysInMonth(currentDate)

  return (
    <div style={{ padding: "16px", width: "320px" }}>
      {/* Calendar Header */}
      <Flex
        justifyContent={{ default: "justifyContentSpaceBetween" }}
        alignItems={{ default: "alignItemsCenter" }}
        style={{ marginBottom: "16px" }}
      >
        <Button variant="plain" onClick={() => navigateMonth("prev")}>
          ←
        </Button>
        <Flex alignItems={{ default: "alignItemsCenter" }} spaceItems={{ default: "spaceItemsSm" }}>
          <span style={{ fontWeight: "bold", fontSize: "16px" }}>{monthNames[currentDate.getMonth()]}</span>
          <span style={{ fontWeight: "bold", fontSize: "16px" }}>{currentDate.getFullYear()}</span>
        </Flex>
        <Button variant="plain" onClick={() => navigateMonth("next")}>
          →
        </Button>
      </Flex>

      {/* Day Headers */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "4px",
          marginBottom: "8px",
          textAlign: "center",
        }}
      >
        {dayNames.map((day, index) => (
          <div
            key={index}
            style={{
              padding: "8px",
              fontWeight: "bold",
              fontSize: "14px",
              color: "#6a6e73",
            }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "4px",
        }}
      >
        {days.map((dayObj, index) => {
          const isSelected = isDateSelected(dayObj.date)
          const isToday = dayObj.date.toDateString() === new Date().toDateString()

          return (
            <Button
              key={index}
              variant="plain"
              onClick={() => dayObj.isCurrentMonth && onDateSelect(dayObj.date)}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                padding: "0",
                fontSize: "14px",
                fontWeight: isSelected ? "bold" : "normal",
                backgroundColor: isSelected ? "#0066cc" : isToday && !isSelected ? "#f0f0f0" : "transparent",
                color: isSelected ? "white" : dayObj.isCurrentMonth ? "#151515" : "#d2d2d2",
                border: isToday && !isSelected ? "1px solid #0066cc" : "1px solid transparent",
                cursor: dayObj.isCurrentMonth ? "pointer" : "default",
                opacity: dayObj.isCurrentMonth ? 1 : 0.5,
              }}
              isDisabled={!dayObj.isCurrentMonth}
            >
              {dayObj.date.getDate()}
            </Button>
          )
        })}
      </div>

      {/* Selected Dates Summary */}
      {selectedDates.length > 0 && (
        <div style={{ marginTop: "16px", padding: "12px", backgroundColor: "#f8f9fa", borderRadius: "4px" }}>
          <div style={{ fontSize: "14px", fontWeight: "bold", marginBottom: "8px" }}>
            Selected Dates ({selectedDates.length}):
          </div>
          <div style={{ fontSize: "12px", maxHeight: "80px", overflowY: "auto" }}>
            {selectedDates
              .sort((a, b) => a.getTime() - b.getTime())
              .map((date, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "4px",
                  }}
                >
                  <span>{date.toLocaleDateString()}</span>
                  <Button
                    variant="plain"
                    onClick={() => onDateSelect(date)}
                    style={{
                      padding: "2px 6px",
                      fontSize: "10px",
                      color: "#c9190b",
                    }}
                  >
                    ✕
                  </Button>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

interface OverTimePlanProps {
  data?: OvertimeEntry[]
  onAddEntries?: (entries: Omit<OvertimeEntry, 'id'>[]) => void
  onEditEntry?: (id: string, entry: Partial<OvertimeEntry>) => void
  onDeleteEntry?: (id: string) => void
  onSubmitEntry?: (id: string) => void
}

export default function OverTimeEntry({ 
  data = [], 
  onAddEntries, 
  onEditEntry, 
  onDeleteEntry, 
  onSubmitEntry 
}: OverTimePlanProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedDates, setSelectedDates] = useState<Date[]>([])
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [employee, setEmployee] = useState("")
  const [overtimeHours, setOvertimeHours] = useState(0)
  const [overtimeType, setOvertimeType] = useState("")
  const [comment, setComment] = useState("")
  const [searchValue, setSearchValue] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isTypeSelectOpen, setIsTypeSelectOpen] = useState(false)
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [perPage, setPerPage] = useState(20)

  // Calculate card data dynamically based on provided data
  const cardData = useMemo(() => {
    const totalHours = data.reduce((sum, entry) => sum + entry.hours, 0)
    const pendingHours = data
      .filter((entry) => entry.status === "Pending")
      .reduce((sum, entry) => sum + entry.hours, 0)
    const approvedHours = data
      .filter((entry) => entry.status === "Approved")
      .reduce((sum, entry) => sum + entry.hours, 0)
    const rejectedHours = data
      .filter((entry) => entry.status === "Rejected")
      .reduce((sum, entry) => sum + entry.hours, 0)
    const insertedHours = data
      .filter((entry) => entry.status === "Inserted")
      .reduce((sum, entry) => sum + entry.hours, 0)

    return [
      {
        title: "Total Hours",
        value: totalHours,
        color: "#000000",
      },
      {
        title: "Pending Hours",
        value: pendingHours,
        color: "#f0ab00",
      },
      {
        title: "Approved Hours",
        value: approvedHours,
        color: "#3e8635",
      },
      {
        title: "Rejected Hours",
        value: rejectedHours,
        color: "#c9190b",
      },
      {
        title: "Inserted Hours",
        value: insertedHours,
        color: "#6a6e73",
      },
    ]
  }, [data])

  // Filter and search the data
  const filteredData = useMemo(() => {
    let filtered = data

    // Apply status filter
    if (selectedFilter !== "all") {
      filtered = filtered.filter((entry) => {
        switch (selectedFilter) {
          case "pending":
            return entry.status === "Pending"
          case "approved":
            return entry.status === "Approved"
          case "rejected":
            return entry.status === "Rejected"
          case "inserted":
            return entry.status === "Inserted"
          default:
            return true
        }
      })
    }

    // Apply search filter
    if (searchValue.trim()) {
      filtered = filtered.filter((entry) => entry.employee.toLowerCase().includes(searchValue.toLowerCase()))
    }

    return filtered
  }, [data, selectedFilter, searchValue])

  // Paginated data based on filtered results
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * perPage
    const endIndex = startIndex + perPage
    return filteredData.slice(startIndex, endIndex)
  }, [filteredData, currentPage, perPage])

  // Reset to first page when filter/search changes
  const handleFilterChange = (value: string) => {
    setSelectedFilter(value)
    setCurrentPage(1)
  }

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    setCurrentPage(1)
  }

  const handleDateSelect = (date: Date) => {
    const dateExists = selectedDates.some((selectedDate) => selectedDate.toDateString() === date.toDateString())

    if (dateExists) {
      // Remove date if already selected
      setSelectedDates(selectedDates.filter((selectedDate) => selectedDate.toDateString() !== date.toDateString()))
    } else {
      // Add date if not selected
      setSelectedDates([...selectedDates, date])
    }
  }

  const formatSelectedDates = () => {
    if (selectedDates.length === 0) return ""
    if (selectedDates.length === 1) {
      return selectedDates[0].toLocaleDateString()
    }
    const sortedDates = selectedDates.sort((a, b) => a.getTime() - b.getTime())
    return `${sortedDates[0].toLocaleDateString()} + ${selectedDates.length - 1} more`
  }

  const handleSubmit = () => {
    if (selectedDates.length === 0 || overtimeHours === 0 || !overtimeType) {
      alert("Please fill in all required fields")
      return
    }

    // Create new entries for each selected date
    const newEntries = selectedDates.map((date, index) => ({
      date: date.toISOString().split("T")[0],
      hours: overtimeHours,
      status: "Inserted" as const,
      statusId: `INS-${Date.now()}-${index}`,
      comment: comment,
      employee: employee || "Abc Xyz",
    }))

    console.log("New entries:", newEntries)

    // Call the onAddEntries callback if provided
    if (onAddEntries) {
      onAddEntries(newEntries)
    }

    // Reset form and close modal
    setIsModalOpen(false)
    setEmployee("")
    setSelectedDates([])
    setOvertimeHours(0)
    setOvertimeType("")
    setComment("")
  }

  const handleSave = () => {
    console.log("Saving as draft...")
  }

  const handleCancel = () => {
    setIsModalOpen(false)
    setEmployee("")
    setSelectedDates([])
    setOvertimeHours(0)
    setOvertimeType("")
    setComment("")
  }

  const getStatusLabel = (status: string) => {
    const statusConfig = {
      Pending: { color: "orange" },
      Approved: { color: "green" },
      Rejected: { color: "red" },
      Inserted: { color: "grey" },
    }

    const config = statusConfig[status as keyof typeof statusConfig]
    return <Label color={config?.color as any}>{status}</Label>
  }

  const onSelect = (isSelected: boolean, rowId: string) => {
    if (isSelected) {
      setSelectedRows([...selectedRows, rowId])
    } else {
      setSelectedRows(selectedRows.filter((id) => id !== rowId))
    }
  }

  const onSelectAll = (isSelected: boolean) => {
    if (isSelected) {
      setSelectedRows(paginatedData.map((entry) => entry.id))
    } else {
      setSelectedRows([])
    }
  }

  const getFilterDisplayText = () => {
    switch (selectedFilter) {
      case "pending":
        return "Pending"
      case "approved":
        return "Approved"
      case "rejected":
        return "Rejected"
      case "inserted":
        return "Inserted"
      default:
        return "All Status"
    }
  }

  return (
    <div style={{ padding: "24px", width: "100%", maxWidth: "100vw", margin: 0 }}>
      <PageSection style={{ padding: 0 }}>
        <Gallery
          hasGutter
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginBottom: "24px",
            maxWidth: "1200px",
            margin: "0 auto 24px auto",
          }}
        >
          {cardData.map((card, index) => (
            <GalleryItem key={index}>
              <Card style={{ height: "100%" }}>
                <CardTitle>{card.title}</CardTitle>
                <CardBody
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexGrow: 1,
                  }}
                >
                  <span
                    style={{
                      fontSize: "24px",
                      fontWeight: "bold",
                      color: card.color,
                    }}
                  >
                    {card.value.toFixed(2)}
                  </span>
                </CardBody>
              </Card>
            </GalleryItem>
          ))}
        </Gallery>

        <Toolbar>
          <ToolbarContent>
            <ToolbarItem>
              <Checkbox
                isChecked={selectedRows.length === paginatedData.length && paginatedData.length > 0}
                onChange={(_event, isSelected) => onSelectAll(isSelected)}
                aria-label="Select all rows"
                id="select-all"
              />
            </ToolbarItem>
            <ToolbarItem>
              <Select
                id="filter-select"
                isOpen={isFilterOpen}
                onSelect={(_event, value) => {
                  handleFilterChange(value as string)
                  setIsFilterOpen(false)
                }}
                onOpenChange={(isOpen) => setIsFilterOpen(isOpen)}
                toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                  <MenuToggle ref={toggleRef} onClick={() => setIsFilterOpen(!isFilterOpen)}>
                    <Flex columnGap={{ default: "columnGapSm" }}>
                      <FilterIcon /> {getFilterDisplayText()}
                    </Flex>
                  </MenuToggle>
                )}
              >
                <SelectList>
                  <SelectOption value="all">All Status</SelectOption>
                  <SelectOption value="pending">Pending</SelectOption>
                  <SelectOption value="approved">Approved</SelectOption>
                  <SelectOption value="rejected">Rejected</SelectOption>
                  <SelectOption value="inserted">Inserted</SelectOption>
                </SelectList>
              </Select>
            </ToolbarItem>
            <ToolbarItem>
              <SearchInput
                placeholder="Find by name"
                value={searchValue}
                onChange={(_event, value) => handleSearchChange(value)}
                onClear={() => handleSearchChange("")}
              />
            </ToolbarItem>
            <ToolbarItem>
              <Button variant="link" icon={<PlusCircleIcon />} onClick={() => setIsModalOpen(true)}>
                Add New Overtime Entry
              </Button>
            </ToolbarItem>
            <ToolbarItem variant="pagination">
              <Pagination
                itemCount={filteredData.length}
                perPage={perPage}
                page={currentPage}
                onSetPage={(_event, pageNumber) => setCurrentPage(pageNumber)}
                onPerPageSelect={(_event, perPage) => {
                  setPerPage(perPage)
                  setCurrentPage(1)
                }}
                widgetId="pagination-options-menu-top"
              />
            </ToolbarItem>
          </ToolbarContent>
        </Toolbar>

        <Card>
          <CardBody style={{ padding: 0 }}>
            {data.length === 0 ? (
              <div style={{ 
                padding: "2rem", 
                textAlign: "center", 
                color: "#6a6e73" 
              }}>
                <p>No overtime entries found. Click "Add New Overtime Entry" to get started.</p>
              </div>
            ) : (
              <Table aria-label="Overtime entries table">
                <Thead>
                  <Tr>
                    <Th></Th>
                    <Th>Date</Th>
                    <Th>Overtime Hours</Th>
                    <Th>Status</Th>
                    <Th>Status ID</Th>
                    <Th>Comment</Th>
                    <Th>Reject Comment</Th>
                    <Th>Action</Th>
                    <Th>Submission</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {paginatedData.map((entry) => (
                    <Tr key={entry.id}>
                      <Td>
                        <Checkbox
                          isChecked={selectedRows.includes(entry.id)}
                          onChange={(_event, isSelected) => onSelect(isSelected, entry.id)}
                          aria-label={`Select row ${entry.id}`}
                          id={`select-${entry.id}`}
                        />
                      </Td>
                      <Td>{entry.date}</Td>
                      <Td>{entry.hours}</Td>
                      <Td>{getStatusLabel(entry.status)}</Td>
                      <Td>{entry.statusId}</Td>
                      <Td>{entry.comment}</Td>
                      <Td>{entry.rejectComment || "-"}</Td>
                      <Td>
                        <Flex>
                          {entry.status === "Inserted" && (
                            <>
                              <PencilAltIcon 
                                style={{ cursor: "pointer", marginRight: "8px" }}
                                onClick={() => onEditEntry?.(entry.id, entry)}
                              />
                              <TrashIcon 
                                style={{ cursor: "pointer" }}
                                onClick={() => onDeleteEntry?.(entry.id)}
                              />
                            </>
                          )}
                        </Flex>
                      </Td>
                      <Td>
                        {entry.status === "Inserted" && (
                          <span
                            className="text-sm text-blue-600 hover:text-blue-800 underline cursor-pointer"
                            onClick={() => onSubmitEntry?.(entry.id)}
                          >
                            Submit
                          </span>
                        )}
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            )}
          </CardBody>
        </Card>
      </PageSection>

      <Modal
        variant={ModalVariant.large}
        title="Entry Overtime"
        isOpen={isModalOpen}
        onClose={handleCancel}
        appendTo={() => document.body}
      >
        <Form>
          <Flex direction={{ default: "row" }} spaceItems={{ default: "spaceItemsLg" }}>
            <FlexItem flex={{ default: "flex_1" }}>
              <FormGroup label="Employee" fieldId="employee">
                <TextInput
                  type="text"
                  id="employee"
                  name="employee"
                  value={employee}
                  onChange={(_event, value) => setEmployee(value)}
                  placeholder="Enter employee name"
                />
              </FormGroup>
            </FlexItem>
            <FlexItem flex={{ default: "flex_1" }}>
              <FormGroup label="Date" isRequired fieldId="date">
                <InputGroup>
                  <InputGroupItem isFill>
                    <TextInput
                      type="text"
                      id="date"
                      name="date"
                      value={formatSelectedDates()}
                      placeholder="Select dates"
                      readOnly
                    />
                  </InputGroupItem>
                  <InputGroupItem>
                    <Popover
                      isVisible={isCalendarOpen}
                      shouldClose={() => setIsCalendarOpen(false)}
                      bodyContent={<CustomCalendar selectedDates={selectedDates} onDateSelect={handleDateSelect} />}
                      minWidth="320px"
                    >
                      <Button
                        variant="control"
                        aria-label="Select date"
                        onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                      >
                        <CalendarAltIcon />
                      </Button>
                    </Popover>
                  </InputGroupItem>
                </InputGroup>
              </FormGroup>
            </FlexItem>
          </Flex>
          <Flex direction={{ default: "row" }} spaceItems={{ default: "spaceItemsLg" }}>
            <FlexItem flex={{ default: "flex_1" }}>
              <FormGroup label="Overtime Hours" isRequired fieldId="overtime-hours">
                <NumberInput
                  value={overtimeHours}
                  onMinus={() => setOvertimeHours(Math.max(0, overtimeHours - 0.5))}
                  onChange={(event) => {
                    const value = (event.target as HTMLInputElement).value
                    setOvertimeHours(value === "" ? 0 : +value)
                  }}
                  onPlus={() => setOvertimeHours(overtimeHours + 0.5)}
                  inputName="overtime-hours"
                  inputAriaLabel="Overtime hours input"
                  minusBtnAriaLabel="Minus"
                  plusBtnAriaLabel="Plus"
                  min={0}
                  step={0.5}
                />
              </FormGroup>
            </FlexItem>
            <FlexItem flex={{ default: "flex_1" }}>
              <FormGroup label="Overtime Type" isRequired fieldId="overtime-type">
                <Select
                  id="overtime-type-select"
                  isOpen={isTypeSelectOpen}
                  onSelect={(_event, value) => {
                    setOvertimeType(value as string)
                    setIsTypeSelectOpen(false)
                  }}
                  onOpenChange={(isOpen) => setIsTypeSelectOpen(isOpen)}
                  toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                    <MenuToggle ref={toggleRef} onClick={() => setIsTypeSelectOpen(!isTypeSelectOpen)}>
                      {overtimeType || "Select Type"}
                    </MenuToggle>
                  )}
                >
                  <SelectList>
                    <SelectOption value="regular">Regular Overtime</SelectOption>
                    <SelectOption value="holiday">Holiday Overtime</SelectOption>
                    <SelectOption value="weekend">Weekend Overtime</SelectOption>
                    <SelectOption value="emergency">Emergency Overtime</SelectOption>
                  </SelectList>
                </Select>
              </FormGroup>
            </FlexItem>
          </Flex>
          <FormGroup label="Comment" fieldId="comment">
            <TextArea
              id="comment"
              name="comment"
              value={comment}
              onChange={(_event, value) => setComment(value)}
              rows={8}
              style={{ minHeight: "180px", resize: "vertical" }}
            />
          </FormGroup>
          <Button key="submit" variant="primary" onClick={handleSubmit}>
            Submit
          </Button>
          <Button key="save" variant="link" onClick={handleSave}>
            Save
          </Button>
          <Button key="cancel" variant="link" onClick={handleCancel}>
            Cancel
          </Button>
        </Form>
      </Modal>
    </div>
  )
}
