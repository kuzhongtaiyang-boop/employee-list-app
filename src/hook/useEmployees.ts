import { useCallback, useState } from "react";
import { fetchEmployees } from "../api/employees";
import type { Employee } from "../types/types";

// API取得時のフック
export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadEmployees = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const data = await fetchEmployees();
      setEmployees(data);
    } catch {
      setErrorMessage("社員情報の取得に失敗しました。");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    employees,
    isLoading,
    errorMessage,
    loadEmployees,
  };
}
