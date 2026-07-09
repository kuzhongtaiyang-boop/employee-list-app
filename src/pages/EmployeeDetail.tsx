import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { fetchEmployeeById } from "../api/employees";

import { getStatusClass } from "../utils/employeeUtils";

import EmployeeUpdateModal from "../component/EmployeeUpdateModal";

import type { Employee } from "../types/types";

// 社員の詳細情報を表示するコンポーネント
export default function EmployeeDetail() {
  const { id } = useParams<{ id: string }>();

  const [employee, setEmployee] = useState<Employee | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [isOpen, setIsOpen] = useState(false);

  const loadEmployee = async () => {
    setIsLoading(true);

    const employeeId = Number(id);

    const data = await fetchEmployeeById(employeeId);

    setEmployee(data);

    setIsLoading(false);
  };

  // 社員情報を取得する
  useEffect(() => {
    const loadEmployee = async () => {
      setIsLoading(true);

      const employeeId = Number(id);

      const data = await fetchEmployeeById(employeeId);

      setEmployee(data);

      setIsLoading(false);
    };

    void loadEmployee();
  }, [id]);

  // ロード中
  if (isLoading) {
    return (
      <section className="employee-detail employee-detail-empty">
        <p>読み込み中...</p>
      </section>
    );
  }

  // 社員が存在しない場合
  if (!employee) {
    return (
      <section className="employee-detail employee-detail-empty">
        <p className="py-10 text-center text-sm text-rose-600">
          社員情報が見つかりませんでした。
        </p>

        <Link to="/" className="employee-detail-link">
          一覧へ戻る
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-20 shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            社員詳細
          </p>

          <h2 className="text-2xl font-semibold text-slate-800">
            {employee.name}
          </h2>

          <div className="mt-2 flex flex-wrap gap-2">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
              {employee.department}
            </span>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
              {employee.position}
            </span>
          </div>
        </div>

        <span
          className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getStatusClass(
            employee.status,
          )}`}
        >
          {employee.status}
        </span>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-8">
        <dl className="divide-y divide-slate-200">
          <div className="flex py-5">
            <dt className="w-20 font-medium text-slate-700">部署</dt>
            <dd className="flex-1 text-slate-900">{employee.department}</dd>
          </div>

          <div className="flex py-5">
            <dt className="w-20 font-medium text-slate-700">役職</dt>
            <dd className="flex-1 text-slate-900">{employee.position}</dd>
          </div>

          <div className="flex py-5">
            <dt className="w-20 font-medium text-slate-700">メール</dt>
            <dd className="flex-1 text-slate-900">{employee.email}</dd>
          </div>

          <div className="flex py-5">
            <dt className="w-20 font-medium text-slate-700">ステータス</dt>
            <dd className="flex-1 text-slate-900">{employee.status}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 flex justify-center gap-4">
        <button
          className="rounded-lg bg-amber-600 px-4 py-2 text-white hover:bg-amber-700"
          onClick={() => setIsOpen(true)}
        >
          社員情報更新
        </button>

        <Link
          to="/"
          className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700"
        >
          一覧へ戻る
        </Link>
      </div>

      <EmployeeUpdateModal
        employee={employee}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSuccess={loadEmployee}
      />
    </section>
  );
}
