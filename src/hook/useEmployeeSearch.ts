import { useMemo } from "react";

import type { Employee, EmployeeSearchField } from "../types/types";

export function useEmployeeSearch(
  employees: Employee[],
  searchField: EmployeeSearchField,
  searchTerm: string,
): Employee[] {
  return useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    if (!keyword) {
      return employees;
    }

    return employees.filter((employee) => {
      const value = employee[searchField];

      return String(value).toLowerCase().includes(keyword);
    });
  }, [employees, searchField, searchTerm]);
}
