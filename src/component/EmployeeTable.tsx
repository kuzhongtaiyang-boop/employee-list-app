import { Link } from "react-router-dom";
import type { Employee } from "../types/types";
import { getStatusClass } from "../utils/employeeUtils";

// テーブルカラム
const employeeColumns: Array<{
  key: keyof Employee;
  label: string;
}> = [
  { key: "name", label: "名前" },
  { key: "department", label: "部署" },
  { key: "position", label: "役職" },
  { key: "email", label: "メール" },
  { key: "status", label: "ステータス" },
];

// 社員一覧テーブルのプロップス
type EmployeeTableProps = {
  employees: Employee[];

  onDelete: (employeeId: number, employeeName: string) => Promise<void>;
};

export default function EmployeeTable({
  employees,
  onDelete,
}: EmployeeTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead>
          <tr>
            {employeeColumns.map((column) => (
              <th
                key={column.key}
                className="px-4 py-3 text-center font-semibold text-slate-700"
              >
                {column.label}
              </th>
            ))}
            <th className="px-4 py-3">削除</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr
              key={employee.id}
              className="odd:bg-white even:bg-slate-50 hover:bg-slate-100"
            >
              <td className="px-4 py-3">
                <Link
                  to={`/employees/${employee.id}`}
                  className="font-medium text-sky-700 hover:text-sky-900"
                >
                  {employee.name}
                </Link>
              </td>

              <td className="px-4 py-3">{employee.department}</td>

              <td className="px-4 py-3">{employee.position}</td>

              <td className="px-4 py-3">{employee.email}</td>

              <td className="px-4 py-3">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusClass(employee.status)}`}
                >
                  {employee.status}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <button
                  type="button"
                  title="削除"
                  className="transition hover:scale-110"
                  onClick={() => void onDelete(employee.id, employee.name)}
                >
                  🚮
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
