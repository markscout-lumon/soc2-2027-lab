"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { evidenceKindsForControl } from "@/lib/control-utils";
import type { Control } from "@/lib/schema";

type SortKey =
  | "id"
  | "title"
  | "nistFamily"
  | "maps"
  | "type"
  | "evidence"
  | "status"
  | "owner"
  | "frequency";

type SortDir = "asc" | "desc";

function compareValues(a: string | number, b: string | number) {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

export function ControlsLibraryTable({ controls }: { controls: Control[] }) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [familyFilter, setFamilyFilter] = useState("all");
  const [labelFilter, setLabelFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const families = useMemo(
    () =>
      [...new Set(controls.map((c) => c.nistFamily ?? c.id.split("-")[0]))].sort(),
    [controls],
  );
  const labels = useMemo(
    () => [...new Set(controls.flatMap((c) => c.labels))].sort(),
    [controls],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = controls.filter((control) => {
      if (typeFilter !== "all" && control.type !== typeFilter) return false;
      if (statusFilter !== "all" && control.status !== statusFilter) return false;
      if (
        familyFilter !== "all" &&
        (control.nistFamily ?? "") !== familyFilter
      ) {
        return false;
      }
      if (labelFilter !== "all" && !control.labels.includes(labelFilter)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        control.id,
        control.title,
        control.language,
        control.owner,
        control.frequency,
        control.nistFamily ?? "",
        control.type,
        control.status,
        control.maps.soc2.join(" "),
        control.labels.join(" "),
        evidenceKindsForControl(control).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...filtered].sort((a, b) => {
      const kindsA = evidenceKindsForControl(a).join(", ");
      const kindsB = evidenceKindsForControl(b).join(", ");
      const left =
        sortKey === "maps"
          ? a.maps.soc2.join(", ")
          : sortKey === "evidence"
            ? kindsA
            : sortKey === "nistFamily"
              ? (a.nistFamily ?? "")
              : a[sortKey];
      const right =
        sortKey === "maps"
          ? b.maps.soc2.join(", ")
          : sortKey === "evidence"
            ? kindsB
            : sortKey === "nistFamily"
              ? (b.nistFamily ?? "")
              : b[sortKey];
      const result = compareValues(left, right);
      return sortDir === "asc" ? result : -result;
    });

    return sorted;
  }, [
    controls,
    query,
    typeFilter,
    statusFilter,
    familyFilter,
    labelFilter,
    sortKey,
    sortDir,
  ]);

  const onSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setSortDir("asc");
  };

  const sortMark = (key: SortKey) =>
    sortKey === key ? (sortDir === "asc" ? " ↑" : " ↓") : "";

  return (
    <div className="stack-sm">
      <div className="library-filters">
        <label className="library-filter">
          <span>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by text, ID, criteria, labels…"
          />
        </label>
        <label className="library-filter">
          <span>Type</span>
          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="all">All</option>
            <option value="preventive">Preventive</option>
            <option value="detective">Detective</option>
          </select>
        </label>
        <label className="library-filter">
          <span>Status</span>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">All</option>
            <option value="operating">Operating</option>
            <option value="designed">Designed</option>
            <option value="gap">Gap</option>
          </select>
        </label>
        <label className="library-filter">
          <span>NIST family</span>
          <select
            value={familyFilter}
            onChange={(event) => setFamilyFilter(event.target.value)}
          >
            <option value="all">All</option>
            {families.map((family) => (
              <option key={family} value={family}>
                {family}
              </option>
            ))}
          </select>
        </label>
        <label className="library-filter">
          <span>Label</span>
          <select
            value={labelFilter}
            onChange={(event) => setLabelFilter(event.target.value)}
          >
            <option value="all">All</option>
            {labels.map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="muted text-sm" style={{ margin: 0 }}>
        Showing {rows.length} of {controls.length} controls
      </p>

      {controls.length === 0 ? (
        <p className="panel muted" style={{ margin: 0 }}>
          Control library is empty. We will add NIST SP 800-53 Rev. 5 controls
          criterion by criterion.
        </p>
      ) : (
        <table className="data-table library-table">
          <thead>
            <tr>
              {(
                [
                  ["id", "ID"],
                  ["title", "Title"],
                  ["nistFamily", "NIST family"],
                  ["maps", "Mapped criteria"],
                  ["type", "Type"],
                  ["evidence", "Evidence kind"],
                  ["status", "Status"],
                  ["owner", "Owner"],
                  ["frequency", "Frequency"],
                ] as const
              ).map(([key, label]) => (
                <th key={key}>
                  <button
                    type="button"
                    className="table-sort"
                    onClick={() => onSort(key)}
                  >
                    {label}
                    {sortMark(key)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((control) => (
              <tr key={control.id}>
                <td>
                  <Link href={`/controls/${control.id}/`} className="mono">
                    {control.id}
                  </Link>
                </td>
                <td>
                  <div>{control.title}</div>
                  <div className="muted text-sm library-row-labels">
                    {control.labels.join(" · ")}
                  </div>
                </td>
                <td className="mono text-sm">{control.nistFamily}</td>
                <td className="mono text-sm">{control.maps.soc2.join(", ")}</td>
                <td>
                  <StatusBadge value={control.type} />
                </td>
                <td className="text-sm">
                  {evidenceKindsForControl(control).join(", ") || "—"}
                </td>
                <td>
                  <StatusBadge value={control.status} />
                </td>
                <td>{control.owner}</td>
                <td>{control.frequency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
