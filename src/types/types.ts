export type EmployeeStatus = "在籍中" | "休職中" | "退職";

export type Employee = {
  id: number;
  name: string;
  department: string;
  position: string;
  email: string;
  status: EmployeeStatus;
};

export type EmployeeSearchField =
  | "id"
  | "name"
  | "department"
  | "position"
  | "email"
  | "status";

export type EmployeeCreateRequest = {
  name: string;
  department: string;
  position: string;
  email: string;
  status: EmployeeStatus;
};
