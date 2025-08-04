import type { components } from './types/td-types';

// Type definitions for common API responses
export type ApiError = components['schemas']['ErrorResponse'];
export type Employee = components['schemas']['Employee'];
export type EmployeesResponse = components['schemas']['EmployeesResponse'];
export type Task = components['schemas']['Task'];
export type Skill = components['schemas']['Skill'];
export type TasksResponse = components['schemas']['TasksResponse'];
export type SkillsResponse = components['schemas']['SkillsResponse'];
export type TaskCreateRequest = components['schemas']['TaskCreateRequest'];
export type SkillCreateRequest = components['schemas']['SkillCreateRequest'];
export type PlanCreateRequest = components['schemas']['PlanCreateRequest'];
export type PlanResponse = components['schemas']['PlanResponse'];
export type PlansListResponse = components['schemas']['PlansListResponse'];
export type StatusUpdateRequest = components['schemas']['StatusUpdateRequest'];

// API error handling utility
export class ApiErrorHandler {
  static getErrorMessage(error: unknown): string {
    // Handle ApiError type (components['schemas']['ErrorResponse'])
    if (error && typeof error === 'object') {
      const apiError = error as ApiError;
      
      // Handle detailed error object with message and additional info
      if (apiError.detail && typeof apiError.detail === 'object' && 'message' in apiError.detail) {
        return String(apiError.detail.message);
      }
      
      // Handle string detail
      if (typeof apiError.detail === 'string') {
        return apiError.detail;
      }
      
      // Handle generic message field
      if ('message' in error) {
        return String(error.message);
      }
    }
    
    if (typeof error === 'string') {
      return error;
    }
    
    return 'An unexpected error occurred';
  }

  static handleApiResponse<T>(response: { data?: T; error?: unknown }): T {
    if (response.error) {
      throw new Error(this.getErrorMessage(response.error));
    }
    
    if (!response.data) {
      throw new Error('No data received from server');
    }
    
    return response.data;
  }

  static getConflictInfo(error: unknown): { message?: string; existingPlanId?: string; employeeId?: string } | null {
    if (error && typeof error === 'object') {
      const apiError = error as ApiError;
      
      if (apiError.detail && typeof apiError.detail === 'object') {
        const detail = apiError.detail as {
          message?: string;
          existing_plan_sys_id?: string;
          employee_sys_id?: string;
        };
        
        return {
          message: detail.message,
          existingPlanId: detail.existing_plan_sys_id,
          employeeId: detail.employee_sys_id
        };
      }
    }
    
    return null;
  }

  static isConflictError(error: unknown): boolean {
    const conflictInfo = this.getConflictInfo(error);
    return conflictInfo !== null && !!conflictInfo.existingPlanId;
  }
}

// Common API response status handlers
export const ApiStatus = {
  isSuccess: (status: number): boolean => status >= 200 && status < 300,
  isClientError: (status: number): boolean => status >= 400 && status < 500,
  isServerError: (status: number): boolean => status >= 500,
  
  getStatusMessage: (status: number): string => {
    switch (status) {
      case 400: return 'Bad Request - Check your input data';
      case 401: return 'Unauthorized - Please log in again';
      case 403: return 'Forbidden - You don\'t have permission';
      case 404: return 'Not Found - Resource doesn\'t exist';
      case 409: return 'Conflict - Resource already exists';
      case 422: return 'Unprocessable Entity - Invalid data format';
      case 500: return 'Server Error - Please try again later';
      case 502: return 'Bad Gateway - Service temporarily unavailable';
      case 503: return 'Service Unavailable - Please try again later';
      default: return `HTTP Error ${status}`;
    }
  },

  getStatusCategory: (status: number): 'success' | 'client_error' | 'server_error' | 'unknown' => {
    if (status >= 200 && status < 300) return 'success';
    if (status >= 400 && status < 500) return 'client_error';
    if (status >= 500) return 'server_error';
    return 'unknown';
  },

  requiresRetry: (status: number): boolean => {
    return [502, 503, 504].includes(status);
  },

  requiresReauth: (status: number): boolean => {
    return status === 401;
  }
};

// Employee data utilities
export const EmployeeUtils = {
  getDisplayName: (employee: Employee): string => {
    return employee.name || 'Unknown Employee';
  },
  
  getDisplayId: (employee: Employee): string => {
    return employee.employee_id || employee.sys_id || 'N/A';
  },
  
  hasValidEmail: (employee: Employee): boolean => {
    return !!employee.u_email && employee.u_email.includes('@');
  },
  
  sortByName: (employees: Employee[]): Employee[] => {
    return [...employees].sort((a, b) => {
      const nameA = EmployeeUtils.getDisplayName(a).toLowerCase();
      const nameB = EmployeeUtils.getDisplayName(b).toLowerCase();
      return nameA.localeCompare(nameB);
    });
  }
};

// Task data utilities
export const TaskUtils = {
  getDisplayName: (task: Task): string => {
    return task.name || 'Unnamed Task';
  },
  
  getDisplayId: (task: Task): string => {
    return task.sys_id || 'N/A';
  },
  
  isActive: (task: Task): boolean => {
    return task.active === 'true';
  },
  
  getSourceLabel: (task: Task): string => {
    switch (task.source) {
      case 'job_title': return 'Job Title';
      case 'employee': return 'Employee Specific';
      default: return 'Unknown';
    }
  },
  
  sortByName: (tasks: Task[]): Task[] => {
    return [...tasks].sort((a, b) => {
      const nameA = TaskUtils.getDisplayName(a).toLowerCase();
      const nameB = TaskUtils.getDisplayName(b).toLowerCase();
      return nameA.localeCompare(nameB);
    });
  },
  
  filterBySource: (tasks: Task[], source: string): Task[] => {
    return tasks.filter(task => task.source === source);
  },
  
  filterActive: (tasks: Task[]): Task[] => {
    return tasks.filter(task => TaskUtils.isActive(task));
  }
};

// Skill data utilities
export const SkillUtils = {
  getDisplayName: (skill: Skill): string => {
    return skill.name || 'Unnamed Skill';
  },
  
  getDisplayId: (skill: Skill): string => {
    return skill.sys_id || 'N/A';
  },
  
  isActive: (skill: Skill): boolean => {
    return skill.active === 'true';
  },
  
  getSourceLabel: (skill: Skill): string => {
    switch (skill.source) {
      case 'job_title': return 'Job Title';
      case 'employee': return 'Employee Specific';
      default: return 'Unknown';
    }
  },
  
  sortByName: (skills: Skill[]): Skill[] => {
    return [...skills].sort((a, b) => {
      const nameA = SkillUtils.getDisplayName(a).toLowerCase();
      const nameB = SkillUtils.getDisplayName(b).toLowerCase();
      return nameA.localeCompare(nameB);
    });
  },
  
  filterBySource: (skills: Skill[], source: string): Skill[] => {
    return skills.filter(skill => skill.source === source);
  },
  
  filterActive: (skills: Skill[]): Skill[] => {
    return skills.filter(skill => SkillUtils.isActive(skill));
  }
};

// Plan data utilities
export const PlanUtils = {
  getDisplayId: (plan: PlanResponse['plan']): string => {
    return plan?.sys_id || 'N/A';
  },
  
  isActive: (plan: PlanResponse['plan']): boolean => {
    return plan?.active === 'true';
  },
  
  getStatusLabel: (status?: string): string => {
    switch (status) {
      case 'active': return 'Active';
      case 'in_progress': return 'In Progress';
      case 'complete': return 'Complete';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  },
  
  getStatusVariant: (status?: string): 'success' | 'warning' | 'danger' | 'info' => {
    switch (status) {
      case 'complete': return 'success';
      case 'in_progress': return 'info';
      case 'cancelled': return 'danger';
      case 'active': return 'warning';
      default: return 'info';
    }
  },
  
  getTotalItems: (plan: PlanResponse): number => {
    const taskCount = plan.tasks?.count || 0;
    const skillCount = plan.skills?.count || 0;
    return taskCount + skillCount;
  },
  
  getCompletionPercentage: (plan: PlanResponse): number => {
    const totalItems = PlanUtils.getTotalItems(plan);
    if (totalItems === 0) return 0;
    
    const completedTasks = plan.tasks?.status_summary?.['complete'] || 0;
    const completedSkills = plan.skills?.status_summary?.['complete'] || 0;
    const totalCompleted = completedTasks + completedSkills;
    
    return Math.round((totalCompleted / totalItems) * 100);
  },
  
  formatPlanDate: (dateString?: string): string => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return 'Invalid Date';
    }
  },
  
  sortPlansByDate: (plans: PlansListResponse['plans']): PlansListResponse['plans'] => {
    if (!plans) return [];
    return [...plans].sort((a, b) => {
      const dateA = new Date(a.created_on || 0).getTime();
      const dateB = new Date(b.created_on || 0).getTime();
      return dateB - dateA; // Most recent first
    });
  }
};

// Status management utilities
export const StatusUtils = {
  isValidStatus: (status: string): status is StatusUpdateRequest['status'] => {
    return ['complete', 'cancelled', 'in_progress', 'active'].includes(status);
  },
  
  getStatusOptions: () => [
    { value: 'active', label: 'Active' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'complete', label: 'Complete' },
    { value: 'cancelled', label: 'Cancelled' }
  ],
  
  canTransitionTo: (currentStatus: string, newStatus: string): boolean => {
    const transitions: Record<string, string[]> = {
      'active': ['in_progress', 'cancelled'],
      'in_progress': ['complete', 'cancelled', 'active'],
      'complete': [], // Complete items cannot be changed
      'cancelled': ['active', 'in_progress'] // Cancelled items can be reactivated
    };
    
    return transitions[currentStatus]?.includes(newStatus) || false;
  },
  
  getNextStatusOptions: (currentStatus: string) => {
    const allOptions = StatusUtils.getStatusOptions();
    return allOptions.filter(option => 
      StatusUtils.canTransitionTo(currentStatus, option.value)
    );
  }
};

// Form validation utilities
export const ValidationUtils = {
  validateTaskCreate: (data: Partial<TaskCreateRequest>): string[] => {
    const errors: string[] = [];
    
    if (!data.name?.trim()) {
      errors.push('Task name is required');
    }
    
    if (!data.required_level?.trim()) {
      errors.push('Required level is required');
    }
    
    if (data.active === undefined || data.active === null) {
      errors.push('Active status is required');
    }
    
    return errors;
  },
  
  validateSkillCreate: (data: Partial<SkillCreateRequest>): string[] => {
    const errors: string[] = [];
    
    if (!data.name?.trim()) {
      errors.push('Skill name is required');
    }
    
    if (!data.required_level?.trim()) {
      errors.push('Required level is required');
    }
    
    if (data.active === undefined || data.active === null) {
      errors.push('Active status is required');
    }
    
    return errors;
  },
  
  validatePlanCreate: (data: Partial<PlanCreateRequest>): string[] => {
    const errors: string[] = [];
    
    if (!data.employee?.trim()) {
      errors.push('Employee is required');
    }
    
    if (!data.manager?.trim()) {
      errors.push('Manager is required');
    }
    
    if (!data.tasks?.length && !data.skills?.length) {
      errors.push('At least one task or skill is required');
    }
    
    data.tasks?.forEach((task, index) => {
      if (!task.task?.trim()) {
        errors.push(`Task ${index + 1}: Task ID is required`);
      }
      if (!task.status?.trim()) {
        errors.push(`Task ${index + 1}: Status is required`);
      }
    });
    
    data.skills?.forEach((skill, index) => {
      if (!skill.skill?.trim()) {
        errors.push(`Skill ${index + 1}: Skill ID is required`);
      }
      if (!skill.status?.trim()) {
        errors.push(`Skill ${index + 1}: Status is required`);
      }
    });
    
    return errors;
  },
  
  validateEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },
  
  validateDate: (dateString: string): boolean => {
    const date = new Date(dateString);
    return !isNaN(date.getTime()) && date >= new Date();
  }
};

// Data transformation utilities
export const TransformUtils = {
  transformTasksResponse: (response: TasksResponse) => ({
    employee: {
      sys_id: response.employee_sys_id,
      name: response.employee_info?.name,
      employee_id: response.employee_info?.employee_id,
      occupation: response.employee_info?.occupation,
      occupation_id: response.employee_info?.occupation_id
    },
    summary: {
      total: response.tasks_count || 0,
      employeeSpecific: response.employee_tasks_count || 0,
      jobTitle: response.job_title_tasks_count || 0
    },
    tasks: response.tasks || []
  }),
  
  transformSkillsResponse: (response: SkillsResponse) => ({
    employee: {
      sys_id: response.employee_sys_id,
      info: response.employee_info
    },
    summary: {
      total: response.skills_count || 0,
      employeeSpecific: response.employee_skills_count || 0,
      jobTitle: response.job_title_skills_count || 0
    },
    skills: response.skills || []
  }),
  
  transformPlanResponse: (response: PlanResponse) => ({
    plan: response.plan,
    employee: response.employee_info,
    tasks: {
      count: response.tasks?.count || 0,
      statusSummary: response.tasks?.status_summary || {},
      items: response.tasks?.items || []
    },
    skills: {
      count: response.skills?.count || 0,
      statusSummary: response.skills?.status_summary || {},
      items: response.skills?.items || []
    },
    summary: response.summary
  }),
  
  createTaskRequest: (data: {
    name: string;
    description?: string;
    guide?: string;
    required_level: string;
    active?: boolean;
  }): TaskCreateRequest => ({
    name: data.name.trim(),
    description: data.description?.trim(),
    guide: data.guide?.trim(),
    required_level: data.required_level.trim(),
    active: String(data.active ?? true)
  }),
  
  createSkillRequest: (data: {
    name: string;
    description?: string;
    guide?: string;
    required_level: string;
    active?: boolean;
  }): SkillCreateRequest => ({
    name: data.name.trim(),
    description: data.description?.trim(),
    guide: data.guide?.trim(),
    required_level: data.required_level.trim(),
    active: String(data.active ?? true)
  })
};
