
import React from "react";

interface TableHeaderProps {
  columns: string[];
}

export function TableHeader({ columns }: TableHeaderProps) {
  return (
    <thead className="table-header-modern">
      <tr>
        {columns.map((column, index) => (
          <th key={index} className="table-header-cell">
            {column}
          </th>
        ))}
      </tr>
    </thead>
  );
}
