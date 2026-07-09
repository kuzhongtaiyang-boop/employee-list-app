import { deleteEmployee } from "../api/employees";

export function useEmployeeDelete(reloadEmployees: () => Promise<void>) {
  const handleDelete = async (employeeId: number, employeeName: string) => {
    const result = window.confirm(`${employeeName}さんの情報を削除しますか？`);

    if (!result) {
      return;
    }

    try {
      await deleteEmployee(employeeId);

      alert("社員情報を削除しました");

      await reloadEmployees();
    } catch (error) {
      console.error(error);

      alert("削除に失敗しました");
    }
  };

  return { handleDelete };
}
