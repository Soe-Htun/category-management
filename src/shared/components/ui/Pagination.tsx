import Icons from './Icons';
import AppSelect from '../form/AppSelect';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
}

const Pagination = ({
  page,
  totalPages,
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
}: PaginationProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          className="h-9 rounded-full border border-slate-200 px-4 text-xs text-slate-600 disabled:opacity-50"
          disabled={page === 1}
        >
          <span className="flex items-center gap-1">
            <Icons name="caret-left" className="h-4 w-4" />
          </span>
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
      </div>
      <div className="flex items-center gap-3">
        {pageSizeOptions && onPageSizeChange && (
          <div className="flex items-center gap-2">
            <span>Rows</span>
            <div className="w-20">
              <AppSelect
                value={`${pageSize || pageSizeOptions[0]}`}
                onChange={(value) => onPageSizeChange(Number(value))}
                compact
                options={pageSizeOptions.map((size) => ({
                  value: `${size}`,
                  label: `${size}`,
                }))}
              />
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          className="h-9 rounded-full border border-slate-200 px-4 text-xs text-slate-600 disabled:opacity-50"
          disabled={page === totalPages}
        >
          <span className="flex items-center gap-1">
            <Icons name="caret-right" className="h-4 w-4" />
          </span>
        </button>
      </div>
    </div>
  );
};

export default Pagination;
