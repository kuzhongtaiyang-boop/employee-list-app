import { useEffect, useState } from "react";

import SearchForm from "../component/SearchForm";
import EmployeeTable from "../component/EmployeeTable";
import Pagination from "../component/Pagination";

import { useEmployees } from "../hook/useEmployees";
import { usePagination } from "../hook/usePagination";
import { useEmployeeDelete } from "../hook/useEmployeeDelete";
import { useEmployeeSearch } from "../hook/useEmployeeSearch";

import type { EmployeeSearchField } from "../types/types";

// 社員一覧画面の設定
export default function EmployeeList() {
  const { employees, isLoading, errorMessage, loadEmployees } = useEmployees();

  // 初期表示時のAPI取得
  useEffect(() => {
    void loadEmployees();
  }, [loadEmployees]);

  const [searchField, setSearchField] = useState<EmployeeSearchField>("name");

  const [searchTerm, setSearchTerm] = useState("");

  const { handleDelete } = useEmployeeDelete(loadEmployees);

  // 検索コンポーネント
  const filteredEmployees = useEmployeeSearch(
    employees,
    searchField,
    searchTerm,
  );

  // ページネーションの1ページあたりの表示件数
  const PAGE_SIZE = 10;

  // ページネーションコンポーネント
  const {
    currentPage,
    pageInput,
    totalPages,
    startIndex,
    endIndex,
    visibleItems: visibleEmployees,
    setPageInput,
    changePage,
    handlePageInputSubmit,
  } = usePagination(filteredEmployees, PAGE_SIZE);

  return (
    <section className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      {/* 入力フォーム */}
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center">
        <SearchForm
          searchField={searchField}
          searchTerm={searchTerm}
          onSearchFieldChange={(field) => {
            setSearchField(field);
            changePage(1);
          }}
          onSearchTermChange={(term) => {
            setSearchTerm(term);
            changePage(1);
          }}
        />
        {/* 更新ボタン */}
        <button
          type="button"
          onClick={() => void loadEmployees()}
          disabled={isLoading}
          className="rounded-lg mb-4 flex flex-col gap-3 md:flex-row md:items-centerrounded-lg 
                    bg-blue-100 px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-sky-200"
        >
          {isLoading ? "更新中..." : "更新"}
        </button>
      </div>
      {/* 社員一覧テーブル */}
      {isLoading ? (
        <p className="py-8 text-center text-sm text-slate-500">読み込み中...</p>
      ) : errorMessage ? (
        <p className="py-8 text-center text-sm text-rose-600">{errorMessage}</p>
      ) : (
        <>
          <EmployeeTable employees={visibleEmployees} onDelete={handleDelete} />
          {/* ページネーション */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageInput={pageInput}
            onPageInputChange={setPageInput}
            onPageInputSubmit={handlePageInputSubmit}
            onPageChange={changePage}
          />

          <div className="mt-2 text-center text-sm text-slate-600">
            {filteredEmployees.length > 0
              ? `${startIndex + 1}-${endIndex}`
              : "0"}
            {" / "}
            {filteredEmployees.length}件
          </div>
        </>
      )}
    </section>
  );
}
