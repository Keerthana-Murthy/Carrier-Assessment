import { useState } from "react";
import ResponsiveTable from "./ResponsiveTable";

interface Props {
  sectionName: string;
  sections?: { title: string; rows: Record<string, any>[] }[];
  rows?: Record<string, any>[];
}

// Filter out empty fields from rows
const filterEmptyFields = (
  rows: Record<string, any>[]
): Record<string, any>[] => {
  if (!rows || rows.length === 0) {
    return rows;
  }

  // Find all keys that have at least one non-empty value
  const keysWithValues = new Set<string>();
  rows.forEach((row) => {
    Object.entries(row).forEach(
      ([key, value]) => {
        if (value !== "" && value != null) {
          keysWithValues.add(key);
        }
      }
    );
  });

  // Return rows with only non-empty keys
  return rows.map((row) => {
    const filtered: Record<string, any> = {};
    keysWithValues.forEach((key) => {
      filtered[key] = row[key];
    });
    return filtered;
  });
};

export default function SectionCard({
  sectionName,
  sections,
  rows,
}: Props) {
  const [expanded, setExpanded] =
    useState(false);

  return (
    <div className="mb-4">
      <button
        onClick={() =>
          setExpanded(!expanded)
        }
        className="
          w-full
          bg-blue-600
          text-white
          rounded-lg
          p-4
          font-bold
          text-lg
          text-left
          hover:bg-blue-700
          transition
        "
      >
        <span className="flex justify-between items-center">
          <span>{sectionName}</span>
          <span>
            {expanded ? "▼" : "▶"}
          </span>
        </span>
      </button>

      {expanded && (
        <div className="mt-2 bg-white rounded-lg shadow p-4">
          {sections ? (
            <div className="space-y-4">
              {sections.map(
                (section, idx) => (
                  <div
                    key={idx}
                    className="border-t pt-4"
                  >
                    <h3 className="font-bold mb-2">
                      {section.title}
                    </h3>
                    <ResponsiveTable
                      title=""
                      rows={filterEmptyFields(
                        section.rows
                      )}
                    />
                  </div>
                )
              )}
            </div>
          ) : rows ? (
            <div>
              <ResponsiveTable
                title=""
                rows={filterEmptyFields(rows)}
              />
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
