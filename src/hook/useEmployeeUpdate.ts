import { updateEmployee } from "../api/employees";
import type { Employee } from "../types/types";

export function useEmployeeUpdate() {
  const handleUpdate = async (
    employee: Employee,
    onSuccess: (employee: Employee) => void,
  ) => {
    try {
      const updatedEmployee = await updateEmployee(employee);

      onSuccess(updatedEmployee);

      alert("社員情報を更新しました");
    } catch (error) {
      console.error(error);

      alert("更新に失敗しました");
    }
  };

  return {
    handleUpdate,
  };
}
