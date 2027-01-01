"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { ResourceConfig } from "@/lib/admin-resources";

type Row = Record<string, unknown> & { id: number | string };

function statusBadge(val: unknown): string {
  const s = String(val || "").toUpperCase();
  if (
    ["ACTIVE", "PUBLISHED", "CONFIRMED", "COMPLETED", "RESOLVED", "SUPER_ADMIN"].includes(s)
  ) {
    return "badge bg-soft-success text-success";
  }
  if (
    ["PENDING", "NEW", "IN_PROGRESS", "SCHEDULED", "DRAFT", "ADMIN", "WEB"].includes(s)
  ) {
    return "badge bg-soft-warning text-warning";
  }
  if (["MOBILE", "BOTH", "ALL", "OPD", "IPD", "EDITOR", "MEGAMENU", "DROPDOWN"].includes(s)) {
    return "badge bg-soft-primary text-primary";
  }
  return "badge bg-soft-danger text-danger";
}

function formatDateDisplay(val: unknown): string {
  if (!val) return "—";
  const d = new Date(String(val));
  if (Number.isNaN(d.getTime())) return String(val);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function normalizeImageSrc(src: unknown): string | null {
  if (!src) return null;
  const s = String(src).trim();
  if (!s) return null;
  if (
    s.startsWith("http://") ||
    s.startsWith("https://") ||
    s.startsWith("/") ||
    s.startsWith("data:")
  ) {
    return s;
  }
  return `/${s}`;
}

export default function ResourceManager({
  config,
}: {
  config: ResourceConfig;
}) {
  const searchParams = useSearchParams();
  const [rows, setRows] = useState<Row[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 15;
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  // Delete confirmation modal
  const [deletingRow, setDeletingRow] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const saved = searchParams.get("saved");
    if (saved === "created") {
      setToast(`${config.singular} created successfully.`);
    } else if (saved === "updated") {
      setToast(`${config.singular} updated successfully.`);
    }
  }, [searchParams, config.singular]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const qs = new URLSearchParams({
        page: String(page),
        pageSize: String(pageSize),
      });
      if (search) qs.set("q", search);
      const res = await fetch(`/api/admin/${config.slug}?${qs.toString()}`, {
        cache: "no-store",
      });
      const data = (await res.json()) as {
        rows?: Row[];
        total?: number;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Failed to load records.");
        setRows([]);
        return;
      }
      setRows(data.rows || []);
      setTotal(data.total || 0);
    } catch {
      setError("Network error while loading records.");
    } finally {
      setLoading(false);
    }
  }, [config.slug, page, search]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    window.feather?.replace();
  }, [rows, deletingRow]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(t);
  }, [toast]);

  async function handleDelete() {
    if (!deletingRow) return;
    setDeleting(true);
    try {
      const res = await fetch(
        `/api/admin/${config.slug}/${deletingRow.id}`,
        { method: "DELETE" }
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Failed to delete record.");
      } else {
        setToast(`${config.singular} deleted.`);
        await loadData();
      }
    } catch {
      setError("Network error while deleting.");
    } finally {
      setDeleting(false);
      setDeletingRow(null);
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <>
      {/* Page title */}
      <div className="row">
        <div className="col-12">
          <div className="page-title-box">
            <h4 className="page-title">{config.label}</h4>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">
                  <Link href="/admin/dashboard">Admin</Link>
                </li>
                <li className="breadcrumb-item active">{config.label}</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div
          className="alert alert-success alert-dismissible fade show"
          role="alert"
        >
          {toast}
          <button
            type="button"
            className="btn-close"
            onClick={() => setToast("")}
            aria-label="Close"
          ></button>
        </div>
      )}

      {error && (
        <div
          className="alert alert-danger alert-dismissible fade show"
          role="alert"
        >
          {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError("")}
            aria-label="Close"
          ></button>
        </div>
      )}

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <div className="row g-2 align-items-center mb-3">
                <div className="col-md-5">
                  <p className="text-muted mb-0 fs-13">{config.description}</p>
                </div>
                <div className="col-md-7">
                  <div className="d-flex flex-wrap gap-2 justify-content-md-end">
                    <form
                      className="d-flex gap-1"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setPage(1);
                        setSearch(searchInput.trim());
                      }}
                    >
                      <input
                        type="search"
                        className="form-control form-control-sm"
                        placeholder={`Search ${config.label.toLowerCase()}...`}
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                      />
                      <button
                        type="submit"
                        className="btn btn-sm btn-soft-secondary"
                      >
                        Search
                      </button>
                    </form>
                    <Link
                      href={`/admin/${config.slug}/create`}
                      className="btn btn-sm btn-primary"
                    >
                      + Add {config.singular}
                    </Link>
                  </div>
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-hover table-centered align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      {config.columns.map((col) => (
                        <th key={col.key}>{col.label}</th>
                      ))}
                      <th className="text-end" style={{ width: 140 }}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td
                          colSpan={config.columns.length + 1}
                          className="text-center py-5 text-muted"
                        >
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Loading {config.label.toLowerCase()}...
                        </td>
                      </tr>
                    ) : rows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={config.columns.length + 1}
                          className="text-center py-5 text-muted"
                        >
                          No {config.label.toLowerCase()} found.
                        </td>
                      </tr>
                    ) : (
                      rows.map((row) => (
                        <tr key={row.id}>
                          {config.columns.map((col) => {
                            const raw = col.relationAlias
                              ? row[col.relationAlias] ?? row[col.key]
                              : row[col.key];
                            if (col.type === "image") {
                              const imgSrc = normalizeImageSrc(raw);
                              return (
                                <td key={col.key}>
                                  {imgSrc ? (
                                    <img
                                      src={imgSrc}
                                      alt=""
                                      className="rounded border"
                                      style={{
                                        width: 48,
                                        height: 36,
                                        objectFit: "cover",
                                      }}
                                    />
                                  ) : (
                                    <span className="text-muted">—</span>
                                  )}
                                </td>
                              );
                            }
                            if (col.type === "badge") {
                              return (
                                <td key={col.key}>
                                  <span className={statusBadge(raw)}>
                                    {String(raw || "—")}
                                  </span>
                                </td>
                              );
                            }
                            if (col.type === "date") {
                              return (
                                <td key={col.key}>
                                  {formatDateDisplay(raw)}
                                </td>
                              );
                            }
                            if (col.type === "boolean") {
                              const yes = raw === 1 || raw === true;
                              return (
                                <td key={col.key}>
                                  <span
                                    className={
                                      yes
                                        ? "badge bg-soft-success text-success"
                                        : "badge bg-soft-secondary text-secondary"
                                    }
                                  >
                                    {yes ? "Yes" : "No"}
                                  </span>
                                </td>
                              );
                            }
                            if (col.type === "truncate") {
                              const s = String(raw || "—");
                              return (
                                <td
                                  key={col.key}
                                  style={{ maxWidth: 260 }}
                                  className="text-truncate"
                                  title={s}
                                >
                                  {s}
                                </td>
                              );
                            }
                            return (
                              <td key={col.key}>
                                {raw === null || raw === undefined || raw === ""
                                  ? "—"
                                  : String(raw)}
                              </td>
                            );
                          })}
                          <td className="text-end text-nowrap">
                            <Link
                              href={`/admin/${config.slug}/${row.id}/edit`}
                              className="btn btn-sm btn-soft-primary me-1"
                            >
                              Edit
                            </Link>
                            <button
                              type="button"
                              className="btn btn-sm btn-soft-danger"
                              onClick={() => setDeletingRow(row)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="d-flex justify-content-between align-items-center mt-3">
                <small className="text-muted">
                  Showing {rows.length} of {total} record
                  {total === 1 ? "" : "s"}
                </small>
                <div className="btn-group btn-group-sm">
                  <button
                    type="button"
                    className="btn btn-light"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Prev
                  </button>
                  <span className="btn btn-light disabled">
                    Page {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    className="btn btn-light"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deletingRow && (
        <>
          <div className="modal-backdrop fade show"></div>
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setDeletingRow(null);
            }}
          >
            <div className="modal-dialog modal-dialog-centered modal-sm">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Delete {config.singular}?</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setDeletingRow(null)}
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body">
                  This action cannot be undone. Are you sure you want to delete
                  this record?
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-light btn-sm"
                    onClick={() => setDeletingRow(null)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    disabled={deleting}
                    onClick={handleDelete}
                  >
                    {deleting ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
