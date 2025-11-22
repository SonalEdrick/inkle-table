import React, { useEffect, useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import { fetchTaxes, fetchCountries, updateTax } from "../api";
import EditModal from "./EditModal";

export default function TaxesTable() {
  const [data, setData] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingRow, setEditingRow] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [taxes, countryList] = await Promise.all([
          fetchTaxes(),
          fetchCountries(),
        ]);
        setData(taxes);
        setCountries(countryList);
      } catch (e) {
        console.error(e);
        alert("Could not load data");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const columns = useMemo(
    () => [
      { accessorKey: "id", header: "ID" },
      { accessorKey: "name", header: "Name" },
      { accessorKey: "country", header: "Country" },
      { accessorKey: "rate", header: "Rate" },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <button
            className="icon-btn"
            onClick={() => setEditingRow(row.original)}
          >
            <svg
              className="icon-pencil"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#555"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
            </svg>
          </button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  async function handleSave(updatedFields) {
    if (!editingRow) return;
    setSaving(true);
    try {
      const payload = { ...editingRow, ...updatedFields };
      const updated = await updateTax(editingRow.id, payload);

      setData(prev =>
        prev.map(row => (row.id === updated.id ? updated : row))
      );

      setEditingRow(null);
    } catch (e) {
      console.error(e);
      alert("Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id}>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editingRow && (
        <EditModal
          row={editingRow}
          countries={countries}
          onClose={() => setEditingRow(null)}
          onSave={handleSave}
          saving={saving}
        />
      )}
    </>
  );
}
