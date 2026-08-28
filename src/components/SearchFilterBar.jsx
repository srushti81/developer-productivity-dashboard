import { Search, SlidersHorizontal, X } from 'lucide-react'

export function SearchFilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  filters = [],
  onClearAll,
  activeFilterCount = 0,
}) {
  return (
    <div className="card p-3.5 sm:p-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="input-field pl-10"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {filters.map((filter) => (
            <div key={filter.label} className="relative">
              <select
                value={filter.value}
                onChange={(e) => filter.onChange(e.target.value)}
                className="appearance-none input-field pr-8 py-2.5 cursor-pointer text-sm font-medium min-w-[130px]"
              >
                <option value="All">{filter.label}: All</option>
                {filter.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <SlidersHorizontal
                size={13}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          ))}

          {activeFilterCount > 0 && (
            <button
              onClick={onClearAll}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            >
              <X size={14} />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
