import type { EmployeeStatus } from "../types/types";

export function getStatusClass(status: EmployeeStatus): string {
  switch (status) {
    case "在籍中":
      return "bg-green-100 text-green-800";

    case "休職中":
      return "bg-yellow-100 text-yellow-800";

    case "退職":
      return "bg-red-100 text-red-800";

    default:
      return "bg-slate-100 text-slate-800";
  }
}
