import { useEffect, useState } from "react";
import EmployeeCreateModal from "../component/EmployeeCreateModal";

type Props = {
  fetchEmployees: () => Promise<void>;
};

export function Header({ fetchEmployees }: Props) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="app-header mb-4 flex flex-col items-center gap-2 rounded-lg p-4 text-center text-slate-700">
      <h1>社員一覧</h1>

      <p>現在時刻：{currentTime.toLocaleTimeString("ja-JP")}</p>

      <p>所属社員の情報を一覧表示します。</p>

      <button
        className="rounded-lg bg-sky-600 px-4 py-2 text-white"
        onClick={() => setIsOpen(true)}
      >
        社員登録
      </button>

      <EmployeeCreateModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSuccess={fetchEmployees}
      />
    </header>
  );
}
