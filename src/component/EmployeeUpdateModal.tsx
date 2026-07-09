import { useState } from "react";
import { updateEmployee } from "../api/employees";
import type { Employee, EmployeeStatus } from "../types/types";

type Props = {
  employee: Employee;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export default function EmployeeUpdateModal({
  employee,
  isOpen,
  onClose,
  onSuccess,
}: Props) {
  const [id] = useState(employee.id);
  const [name, setName] = useState(employee.name);
  const [department, setDepartment] = useState(employee.department);
  const [position, setPosition] = useState(employee.position);
  const [email, setEmail] = useState(employee.email);
  const [status, setStatus] = useState<EmployeeStatus>(employee.status);

  const [errors, setErrors] = useState({
    name: "",
    department: "",
    position: "",
    email: "",
  });

  const resetForm = () => {
    setName(employee.name);
    setDepartment(employee.department);
    setPosition(employee.position);
    setEmail(employee.email);
    setStatus(employee.status);

    setErrors({
      name: "",
      department: "",
      position: "",
      email: "",
    });
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleUpdateEmployee = async () => {
    const newErrors = {
      name: "",
      department: "",
      position: "",
      email: "",
    };

    if (!name.trim()) {
      newErrors.name = "氏名を入力してください";
    }

    if (!department) {
      newErrors.department = "部署を選択してください";
    }

    if (!position) {
      newErrors.position = "役職を選択してください";
    }

    if (!email.trim()) {
      newErrors.email = "メールアドレスを入力してください";
    }

    const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (email && !emailPattern.test(email)) {
      newErrors.email = "メールアドレスの形式が正しくありません";
    }

    setErrors(newErrors);

    if (Object.values(newErrors).some((error) => error !== "")) {
      return;
    }

    try {
      await updateEmployee({
        id,
        name,
        department,
        position,
        email,
        status,
      });

      alert("社員情報を更新しました");

      onSuccess();
      handleClose();

    } catch (error) {
      console.error(error);

      alert("更新に失敗しました");
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl rounded-xl bg-white p-8 shadow-xl">
        <h3 className="mb-6 text-lg font-semibold">
          更新する社員の情報を入力してください。
        </h3>
        <div className="flex flex-col gap-5">
          {/* 氏名 */}
          <div className="flex items-start gap-4">
            <label className="w-32 pt-2 font-medium">
              氏名<span className="ml-1 text-red-500">*</span>
            </label>

            <div className="flex-1">
              <input
                className={`w-full rounded-lg border px-3 py-2 ${
                  errors.name ? "border-red-500" : "border-slate-300"
                }`}
                type="text"
                placeholder="氏名を入力"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);

                  setErrors((prev) => ({
                    ...prev,
                    name: "",
                  }));
                }}
              />

              {errors.name && (
                <p className="mt-1 text-left text-sm text-red-500">
                  {errors.name}
                </p>
              )}
            </div>
          </div>

          {/* 部署 */}
          <div className="flex items-start gap-4">
            <label className="w-32 pt-2 font-medium">
              部署<span className="ml-1 text-red-500">*</span>
            </label>

            <div className="flex-1">
              <select
                className={`w-full rounded-lg border px-3 py-2 ${
                  errors.department ? "border-red-500" : "border-slate-300"
                }`}
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);

                  setErrors((prev) => ({
                    ...prev,
                    department: "",
                  }));
                }}
              >
                <option value="" disabled>
                  部署の選択
                </option>
                <option value="営業部">営業部</option>
                <option value="開発部">開発部</option>
                <option value="人事部">人事部</option>
                <option value="総務部">総務部</option>
              </select>

              {errors.department && (
                <p className="mt-1 text-left text-sm text-red-500">
                  {errors.department}
                </p>
              )}
            </div>
          </div>

          {/* 役職 */}
          <div className="flex items-start gap-4">
            <label className="w-32 pt-2 font-medium">
              役職<span className="ml-1 text-red-500">*</span>
            </label>

            <div className="flex-1">
              <select
                className={`w-full rounded-lg border px-3 py-2 ${
                  errors.position ? "border-red-500" : "border-slate-300"
                }`}
                value={position}
                onChange={(e) => {
                  setPosition(e.target.value);

                  setErrors((prev) => ({
                    ...prev,
                    position: "",
                  }));
                }}
              >
                <option value="" disabled>
                  役職の選択
                </option>
                <option value="一般社員">一般社員</option>
                <option value="主任">主任</option>
                <option value="課長">課長</option>
                <option value="部長">部長</option>
              </select>
              {errors.position && (
                <p className="mt-1 text-left text-sm text-red-500">
                  {errors.position}
                </p>
              )}{" "}
            </div>
          </div>

          {/* メールアドレス */}
          <div className="flex items-start gap-4">
            <label className="w-32 pt-2 font-medium">
              メールアドレス
              <span className="ml-1 text-red-500">*</span>
            </label>

            <div className="flex-1">
              <input
                className={`w-full rounded-lg border px-3 py-2 ${
                  errors.email ? "border-red-500" : "border-slate-300"
                }`}
                type="email"
                placeholder="メールアドレスを入力"
                value={email}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^\x20-\x7E]/g, "");

                  setEmail(value);

                  setErrors((prev) => ({
                    ...prev,
                    email: "",
                  }));
                }}
              />

              {errors.email && (
                <p className="mt-1 text-left text-sm text-red-500">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* 在籍状態 */}
          <div className="flex items-center gap-4">
            <label className="w-32 font-medium">
              在籍状態<span className="ml-1 text-red-500">*</span>
            </label>

            <select
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2"
              value={status}
              onChange={(e) => setStatus(e.target.value as EmployeeStatus)}
            >
              <option value="在籍中">在籍中</option>
              <option value="休職中">休職中</option>
              <option value="退職">退職</option>
            </select>
          </div>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <button
            className="rounded-lg bg-sky-600 px-6 py-2 text-white hover:bg-sky-700"
            onClick={handleUpdateEmployee}
          >
            更新
          </button>

          <button
            className="rounded-lg bg-slate-500 px-6 py-2 text-white hover:bg-slate-600"
            onClick={handleClose}
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
