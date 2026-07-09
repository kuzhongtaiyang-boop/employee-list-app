import type { Employee } from "../types/types";
import type { EmployeeCreateRequest } from "../types/types";

// jsonplaceholderのAPIから社員情報を取得する関数
export async function fetchEmployees(): Promise<Employee[]> {
  // APIから社員情報を取得する
  try {
    const response = await fetch("http://localhost:8080/api/employees");

    // APIのレスポンスが正常でない場合、エラーをスローする
    if (!response.ok) {
      throw new Error("Failed to fetch employees");
    }

    const data = (await response.json()) as Employee[];

    return data;

    // APIのレスポンスが正常でない場合、取得したデータを返す
  } catch (error) {
    console.error("Error fetching employees:", error);
    throw error;
  }
}

// Jsonから社員IDを指定して社員情報を取得する関数
export async function fetchEmployeeById(id: number): Promise<Employee | null> {
  try {
    const response = await fetch(`http://localhost:8080/api/employees/${id}`);

    if (!response.ok) {
      throw new Error("Failed to fetch employee detail");
    }

    const employee = (await response.json()) as Employee;

    return employee;
  } catch (error) {
    console.error("Error fetching employee detail:", error);

    return null;
  }
}

// 社員情報詳細画面から社員情報を変更する
export async function updateEmployee(employee: Employee): Promise<Employee> {
  const response = await fetch(
    `http://localhost:8080/api/employees/${employee.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(employee),
    },
  );

  if (!response.ok) {
    throw new Error("Failed to update employee");
  }

  return await response.json();
}

export async function createEmployee(
  employee: EmployeeCreateRequest,
): Promise<Employee> {
  const response = await fetch("http://localhost:8080/api/employees", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  });

  if (!response.ok) {
    throw new Error("Failed to create employee");
  }

  return await response.json();
}

export async function deleteEmployee(id: number): Promise<void> {
  const response = await fetch(`http://localhost:8080/api/employees/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete employee");
  }
}
