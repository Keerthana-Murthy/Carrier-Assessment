import { useMemo, useState } from "react";
import SearchBar from "./SearchBar";
import MobileCard from "./MobileCard";
import TableSection from "./TableSection";

interface Props {
  title: string;
  rows: Record<string, any>[];
}

export default function ResponsiveTable({
  title,
  rows,
}: Props) {
  const [search, setSearch] =
    useState("");

  const filteredRows = useMemo(() => {
    if (!search.trim()) {
      return rows;
    }

    return rows.filter((row) =>
      Object.values(row)
        .join(" ")
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );
  }, [search, rows]);

  const columns =
    rows.length > 0
      ? Object.keys(rows[0])
      : [];

  const isDisplayCode = (column: string) =>
    column === "DISPLAY";

  const renderDisplayCode = (value: string) => (
    <span className="font-led-digit">
      {value}
    </span>
  );

  const headerCells = [] as Array<{
    key: string;
    label: string;
    colSpan: number;
  }>;

  for (let index = 0; index < columns.length; ) {
    const column = columns[index];

    if (!column.startsWith("__EMPTY")) {
      headerCells.push({
        key: column,
        label: column,
        colSpan: 1,
      });
      index += 1;
      continue;
    }

    let span = 1;

    while (
      index + span < columns.length &&
      columns[index + span].startsWith("__EMPTY")
    ) {
      span += 1;
    }

    headerCells.push({
      key: `${column}-${index}`,
      label: "",
      colSpan: span,
    });
    index += span;
  }

  return (
    <TableSection title={title}>
      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <div className="hidden md:block overflow-x-auto mt-4">
        <table className="w-full border-collapse bg-white shadow">
          <thead>
            <tr>
              {headerCells.map((cell) => (
                <th
                  key={cell.key}
                  colSpan={cell.colSpan}
                  className="
                    border
                    bg-gray-100
                    p-3
                    text-left
                  "
                >
                  {cell.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredRows.map((row, index) => (
              <tr key={index}>
                {columns.map((column) => {
                  const value = String(row[column]);

                  return (
                    <td
                      key={column}
                      className={
                        "border p-3 " +
                        (isDisplayCode(column)
                          ? "text-black text-sm tracking-[0.25em]"
                          : "")
                      }
                    >
                      {isDisplayCode(column) ? (
                        <span className="inline-block min-w-[5rem] text-center">
                          {renderDisplayCode(value)}
                        </span>
                      ) : (
                        row[column]
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-4 mt-4">
        {filteredRows.map(
          (row, index) => (
            <MobileCard
              key={index}
              row={row}
            />
          )
        )}
      </div>
    </TableSection>
  );
}
