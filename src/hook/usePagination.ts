import { useState } from "react";

// ページネーションフック
export function usePagination<T>(items: T[], pageSize: number) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, items.length);

  const visibleItems = items.slice(startIndex, endIndex);

  // ページが切り替わった場合
  const changePage = (page: number) => {
    const nextPage = Math.min(Math.max(1, page), totalPages);

    setCurrentPage(nextPage);
    setPageInput(String(nextPage));
  };

  // ページ番号の入力フォームに値が入力された場合
  const handlePageInputSubmit = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key !== "Enter") {
      return;
    }

    const parsedPage = Number.parseInt(pageInput, 10);

    // 入力した文字を数値に変換可能化の判定
    if (Number.isNaN(parsedPage)) {
      setPageInput(String(currentPage));
      return;
    }

    changePage(parsedPage);
  };

  return {
    currentPage,
    pageInput,
    totalPages,
    startIndex,
    endIndex,
    visibleItems,
    setPageInput,
    changePage,
    handlePageInputSubmit,
  };
}
