// ページネーションのプロップス
type PaginationProps = {
  currentPage: number;
  totalPages: number;
  pageInput: string;
  onPageInputChange: (value: string) => void;
  onPageInputSubmit: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onPageChange: (page: number) => void;
};

// ページネーションのコンポーネント
export default function Pagination({
  currentPage,
  totalPages,
  pageInput,
  onPageInputChange,
  onPageInputSubmit,
  onPageChange,
}: PaginationProps) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm">
      <button
        type="button"
        className="rounded-lg border border-slate-300 px-3 py-2 disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        前へ
      </button>

      <input
        type="number"
        min="1"
        max={totalPages}
        value={pageInput}
        onChange={(event) => onPageInputChange(event.target.value)}
        onKeyDown={onPageInputSubmit}
        aria-label="ページ番号を入力"
        className="w-16 rounded border border-slate-300 px-2 py-1"
      />

      <span>/ {totalPages} ページ</span>

      <button
        type="button"
        className="rounded-lg border border-slate-300 px-3 py-2 disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        次へ
      </button>
    </div>
  );
}
