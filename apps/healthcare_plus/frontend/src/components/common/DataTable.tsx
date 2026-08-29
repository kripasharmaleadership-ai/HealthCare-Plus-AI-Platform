import { useMemo, useState } from "react";
import { SearchIcon } from "../icons/SearchIcon";
import { ChevronUpDownIcon } from "../icons/ChevronUpDownIcon";

export type DataTableColumn<T> = {
  key: string;
  header: string;
  align?: "left" | "right" | "center";
  render: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
};

type DataTableProps<T> = {
  columns: Array<DataTableColumn<T>>;
  rows: T[];
  getRowKey: (row: T) => string;
  filterable?: boolean;
  filterPlaceholder?: string;
  filterRow?: (row: T, query: string) => boolean;
  emptyMessage?: string;
};

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  filterable = false,
  filterPlaceholder = "Filter...",
  filterRow,
  emptyMessage = "No results found.",
}: DataTableProps<T>) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const filtered = useMemo(() => {
    if (!filterable || !query.trim()) return rows;
    const q = query.trim().toLowerCase();
    return rows.filter((row) => (filterRow ? filterRow(row, q) : JSON.stringify(row).toLowerCase().includes(q)));
  }, [rows, query, filterable, filterRow]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const column = columns.find((c) => c.key === sortKey);
    if (!column?.sortValue) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = column.sortValue!(a);
      const bv = column.sortValue!(b);
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [filtered, sortKey, sortDir, columns]);

  function toggleSort(key: string) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  return (
    <div className="data-table-wrap">
      {filterable ? (
        <div className="data-table-filter">
          <SearchIcon size={16} />
          <input
            type="search"
            value={query}
            placeholder={filterPlaceholder}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={filterPlaceholder}
          />
        </div>
      ) : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} style={{ textAlign: column.align ?? "left" }}>
                  {column.sortValue ? (
                    <button type="button" className="table-sort-button" onClick={() => toggleSort(column.key)}>
                      {column.header}
                      <ChevronUpDownIcon
                        size={14}
                        className={`sort-indicator ${sortKey === column.key ? `sort-${sortDir}` : ""}`}
                      />
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="data-table-empty">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              sorted.map((row) => (
                <tr key={getRowKey(row)}>
                  {columns.map((column) => (
                    <td key={column.key} style={{ textAlign: column.align ?? "left" }}>
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
