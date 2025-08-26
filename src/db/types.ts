export type Employee = {
    id: number;
    name: string;
    position: string;
    avatarUrl?: string;
};

export type ActivitType = {
    id: number;
    name: string;
    color: string;
};

export type Activity = {
    id: number;
    start: string;
    finish: string;
    activityTypeId: number;
};

export type Shift = {
    id: number;
    start: string;
    end: string;
    activityTypeId: number;
    activities: Activity[];
};

export type EmployeeSchedule = {
    employeeId: number;
    shifts: Shift[];
};


export type DB = {
    employees: Employee[];
    activityTypes: ActivitType[];
    schedule: EmployeeSchedule[];
}