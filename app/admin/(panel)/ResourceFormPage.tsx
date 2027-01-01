"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import type { FieldConfig, ResourceConfig } from "@/lib/admin-resources";

type RelationOptions = Record<string, Array<{ value: string; label: string }>>;

function toDateInputValue(val: unknown): string {
  if (!val) return "";
  const d = new Date(String(val));
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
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

export default function ResourceFormPage({
  config,
  recordId,
}: {
  config: ResourceConfig;
  recordId?: string;
}) {
  const router = useRouter();
  const isEdit = Boolean(recordId);

  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [relations, setRelations] = useState<RelationOptions>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadInitial() {
      setLoading(true);
      setError("");
      try {
        // Fetch relation dropdown options
        const listRes = await fetch(
          `/api/admin/${config.slug}?page=1&pageSize=1`,
          { cache: "no-store" }
        );
        if (listRes.ok) {
          const listData = (await listRes.json()) as {
            relations?: RelationOptions;
          };
          if (!cancelled) setRelations(listData.relations || {});
        }

        if (isEdit && recordId) {
          const res = await fetch(`/api/admin/${config.slug}/${recordId}`, {
            cache: "no-store",
          });
          const data = (await res.json()) as {
            row?: Record<string, unknown>;
            error?: string;
          };
          if (!res.ok || !data.row) {
            if (!cancelled) {
              setError(data.error || `${config.singular} not found.`);
            }
            return;
          }
          const initial: Record<string, unknown> = {};
          for (const f of config.fields) {
            if (f.type === "password") {
              initial[f.name] = "";
            } else if (f.type === "checkbox") {
              initial[f.name] = data.row[f.name] === 1 || data.row[f.name] === true;
            } else if (f.type === "date") {
              initial[f.name] = toDateInputValue(data.row[f.name]);
            } else {
              initial[f.name] = data.row[f.name] ?? "";
            }
          }
          if (!cancelled) setFormData(initial);
        } else {
          const initial: Record<string, unknown> = {};
          for (const f of config.fields) {
            if (f.type === "checkbox") {
              initial[f.name] = Boolean(f.defaultValue);
            } else if (f.defaultValue !== undefined) {
              initial[f.name] = f.defaultValue;
            } else {
              initial[f.name] = "";
            }
          }
          if (!cancelled) setFormData(initial);
        }
      } catch {
        if (!cancelled) setError("Network error while loading form data.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitial();
    return () => {
      cancelled = true;
    };
  }, [config, isEdit, recordId]);

  useEffect(() => {
    window.feather?.replace();
  }, [loading]);

  async function handleImageUpload(
    field: FieldConfig,
    file: File | undefined
  ) {
    if (!file) return;
    setUploadingField(field.name);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", field.uploadFolder || "uploads");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || "Failed to upload image.");
        return;
      }
      setFormData((prev) => ({ ...prev, [field.name]: data.url }));
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploadingField(null);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const url = isEdit
        ? `/api/admin/${config.slug}/${recordId}`
        : `/api/admin/${config.slug}`;
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Failed to save changes.");
        setSaving(false);
        return;
      }
      router.push(
        `/admin/${config.slug}?saved=${isEdit ? "updated" : "created"}`
      );
      router.refresh();
    } catch {
      setError("Network error while saving.");
      setSaving(false);
    }
  }

  // Group fields by optional section
  const sections: Array<{ name: string; fields: FieldConfig[] }> = [];
  for (const field of config.fields) {
    const secName = field.section || "Details";
    let sec = sections.find((s) => s.name === secName);
    if (!sec) {
      sec = { name: secName, fields: [] };
      sections.push(sec);
    }
    sec.fields.push(field);
  }

  return (
    <>
      {/* Page title */}
      <div className="row">
        <div className="col-12">
          <div className="page-title-box">
            <h4 className="page-title">
              {isEdit ? `Edit ${config.singular}` : `Add ${config.singular}`}
            </h4>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">
                  <Link href="/admin/dashboard">Admin</Link>
                </li>
                <li className="breadcrumb-item">
                  <Link href={`/admin/${config.slug}`}>{config.label}</Link>
                </li>
                <li className="breadcrumb-item active">
                  {isEdit ? "Edit" : "Add"}
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                <p className="text-muted mb-0 fs-13">
                  {isEdit
                    ? `Update details for ${config.singular.toLowerCase()} #${recordId}.`
                    : `Create a new ${config.singular.toLowerCase()} in the database.`}
                </p>
                <Link
                  href={`/admin/${config.slug}`}
                  className="btn btn-sm btn-light"
                >
                  <i
                    data-feather="arrow-left"
                    className="icon-dual icon-xs me-1"
                  ></i>
                  Back to {config.label}
                </Link>
              </div>

              {error && (
                <div className="alert alert-danger py-2 fs-13" role="alert">
                  {error}
                </div>
              )}

              {loading ? (
                <div className="text-center py-5 text-muted">
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Loading form...
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {sections.map((sec) => (
                    <div key={sec.name} className="mb-4">
                      {sections.length > 1 && (
                        <h6 className="text-uppercase text-muted fs-12 fw-bold border-bottom pb-1 mb-3">
                          {sec.name}
                        </h6>
                      )}
                      <div className="row g-3">
                        {sec.fields.map((field) => {
                          const colClass =
                            field.colSpan === 12 ? "col-12" : "col-md-6";
                          const val = formData[field.name];

                          return (
                            <div className={colClass} key={field.name}>
                              {field.type === "checkbox" ? (
                                <div className="form-check mt-3">
                                  <input
                                    id={`fld-${field.name}`}
                                    type="checkbox"
                                    className="form-check-input"
                                    checked={Boolean(val)}
                                    onChange={(e) =>
                                      setFormData((prev) => ({
                                        ...prev,
                                        [field.name]: e.target.checked,
                                      }))
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor={`fld-${field.name}`}
                                  >
                                    {field.label}
                                  </label>
                                </div>
                              ) : (
                                <>
                                  <label
                                    className="form-label"
                                    htmlFor={`fld-${field.name}`}
                                  >
                                    {field.label}
                                    {field.required && (
                                      <span className="text-danger ms-1">*</span>
                                    )}
                                  </label>

                                  {field.type === "textarea" ? (
                                    <textarea
                                      id={`fld-${field.name}`}
                                      className="form-control"
                                      rows={field.rows || 3}
                                      required={field.required}
                                      placeholder={field.placeholder}
                                      value={String(val ?? "")}
                                      onChange={(e) =>
                                        setFormData((prev) => ({
                                          ...prev,
                                          [field.name]: e.target.value,
                                        }))
                                      }
                                    />
                                  ) : field.type === "select" ? (
                                    <select
                                      id={`fld-${field.name}`}
                                      className="form-select"
                                      required={field.required}
                                      value={String(val ?? "")}
                                      onChange={(e) =>
                                        setFormData((prev) => ({
                                          ...prev,
                                          [field.name]: e.target.value,
                                        }))
                                      }
                                    >
                                      {!field.required && (
                                        <option value="">— Select —</option>
                                      )}
                                      {(field.options || []).map((opt) => (
                                        <option
                                          key={opt.value}
                                          value={opt.value}
                                        >
                                          {opt.label}
                                        </option>
                                      ))}
                                    </select>
                                  ) : field.type === "relation" ? (
                                    <select
                                      id={`fld-${field.name}`}
                                      className="form-select"
                                      required={field.required}
                                      value={String(val ?? "")}
                                      onChange={(e) =>
                                        setFormData((prev) => ({
                                          ...prev,
                                          [field.name]: e.target.value,
                                        }))
                                      }
                                    >
                                      <option value="">
                                        — Select {field.label} —
                                      </option>
                                      {(relations[field.name] || []).map(
                                        (opt) => (
                                          <option
                                            key={opt.value}
                                            value={opt.value}
                                          >
                                            {opt.label}
                                          </option>
                                        )
                                      )}
                                    </select>
                                  ) : field.type === "image" ? (
                                    <div>
                                      <div className="input-group">
                                        <input
                                          id={`fld-${field.name}`}
                                          type="text"
                                          className="form-control"
                                          required={field.required}
                                          placeholder={field.placeholder}
                                          value={String(val ?? "")}
                                          onChange={(e) =>
                                            setFormData((prev) => ({
                                              ...prev,
                                              [field.name]: e.target.value,
                                            }))
                                          }
                                        />
                                        <label
                                          htmlFor={`file-${field.name}`}
                                          className={`btn btn-outline-primary mb-0 ${
                                            uploadingField === field.name
                                              ? "disabled"
                                              : ""
                                          }`}
                                          style={{ cursor: "pointer" }}
                                        >
                                          {uploadingField === field.name ? (
                                            <>
                                              <span
                                                className="spinner-border spinner-border-sm me-1"
                                                role="status"
                                                aria-hidden="true"
                                              ></span>
                                              Uploading...
                                            </>
                                          ) : (
                                            "Browse Image"
                                          )}
                                        </label>
                                        <input
                                          id={`file-${field.name}`}
                                          type="file"
                                          accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                                          className="d-none"
                                          disabled={
                                            uploadingField === field.name
                                          }
                                          onChange={(e) => {
                                            const f = e.target.files?.[0];
                                            handleImageUpload(field, f);
                                            e.target.value = "";
                                          }}
                                        />
                                        {Boolean(val) && (
                                          <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() =>
                                              setFormData((prev) => ({
                                                ...prev,
                                                [field.name]: "",
                                              }))
                                            }
                                          >
                                            Clear
                                          </button>
                                        )}
                                      </div>
                                      {normalizeImageSrc(val) && (
                                        <div className="mt-2 p-2 border rounded bg-light d-inline-block">
                                          <img
                                            src={normalizeImageSrc(val) || ""}
                                            alt="Preview"
                                            className="rounded"
                                            style={{
                                              maxHeight: 180,
                                              maxWidth: 420,
                                              objectFit: "cover",
                                            }}
                                          />
                                        </div>
                                      )}
                                    </div>
                                  ) : (
                                    <input
                                      id={`fld-${field.name}`}
                                      type={field.type}
                                      className="form-control"
                                      required={
                                        field.type === "password"
                                          ? !isEdit
                                          : field.required
                                      }
                                      placeholder={field.placeholder}
                                      value={String(val ?? "")}
                                      onChange={(e) =>
                                        setFormData((prev) => ({
                                          ...prev,
                                          [field.name]: e.target.value,
                                        }))
                                      }
                                    />
                                  )}
                                  {field.help && (
                                    <small className="text-muted">
                                      {field.help}
                                    </small>
                                  )}
                                </>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  <div className="d-flex gap-2 pt-3 border-top">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={saving || uploadingField !== null}
                    >
                      {saving
                        ? "Saving..."
                        : isEdit
                          ? `Update ${config.singular}`
                          : `Save ${config.singular}`}
                    </button>
                    <Link
                      href={`/admin/${config.slug}`}
                      className="btn btn-light"
                    >
                      Cancel
                    </Link>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
