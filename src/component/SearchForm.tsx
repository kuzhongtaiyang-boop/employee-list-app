import type { Employee, EmployeeSearchField } from "../types/types";

// 社員一覧テーブルのカラム定義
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

// 検索機能のプロップス
type SearchFormProps = {
  searchField: EmployeeSearchField;
  searchTerm: string;
  onSearchFieldChange: (field: EmployeeSearchField) => void;
  onSearchTermChange: (term: string) => void;
};

// 検索コンポーネント
export default function SearchForm({
  searchField,
  searchTerm,
  onSearchFieldChange,
  onSearchTermChange,
}: SearchFormProps) {
  return (
    <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center">
      <select
        className="rounded-lg bg-slate-50 border border-slate-300 px-3 py-2 text-slate-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        value={searchField}
        onChange={(event) =>
          onSearchFieldChange(event.target.value as keyof Employee)
        }
      >
        {employeeColumns.map((column) => (
          <option key={column.key} value={column.key}>
            {column.label}
          </option>
        ))}
      </select>

      <input
        type="text"
        value={searchTerm}
        placeholder="検索条件を入力"
        className="w-150 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        onChange={(event) => onSearchTermChange(event.target.value)}
      />
    </div>
  );
}
