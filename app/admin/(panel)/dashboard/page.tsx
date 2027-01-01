import Link from "next/link";
import { query } from "@/lib/db";
import { ADMIN_RESOURCES } from "@/lib/admin-resources";

export const dynamic = "force-dynamic";

type RecentAppointment = {
  id: number;
  tokenNumber: string;
  patientName: string | null;
  doctorName: string | null;
  departmentName: string | null;
  appointmentDate: string | Date;
  status: string;
};

type RecentInquiry = {
  id: number;
  name: string;
  type: string;
  phone: string;
  status: string;
  createdAt: string | Date;
};

function badgeClass(status: string): string {
  const s = status.toUpperCase();
  if (["ACTIVE", "PUBLISHED", "CONFIRMED", "COMPLETED", "RESOLVED"].includes(s)) {
    return "badge bg-soft-success text-success";
  }
  if (["PENDING", "NEW", "IN_PROGRESS", "SCHEDULED"].includes(s)) {
    return "badge bg-soft-warning text-warning";
  }
  return "badge bg-soft-danger text-danger";
}

function fmtDate(val: string | Date | null): string {
  if (!val) return "—";
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return String(val);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function AdminDashboardPage() {
  const countMap: Record<string, number> = {};
  for (const r of ADMIN_RESOURCES) {
    try {
      const rows = await query<Array<{ total: number }>>(
        `SELECT COUNT(*) AS total FROM \`${r.table}\``
      );
      countMap[r.slug] = Number(rows[0]?.total || 0);
    } catch {
      countMap[r.slug] = 0;
    }
  }

  let recentAppointments: RecentAppointment[] = [];
  let recentInquiries: RecentInquiry[] = [];
  try {
    recentAppointments = await query<RecentAppointment[]>(
      `SELECT a.id, a.tokenNumber, p.name AS patientName, d.name AS doctorName,
              dep.name AS departmentName, a.appointmentDate, a.status
       FROM \`appointments\` a
       LEFT JOIN \`patients\` p ON a.patientId = p.id
       LEFT JOIN \`doctors\` d ON a.doctorId = d.id
       LEFT JOIN \`departments\` dep ON a.departmentId = dep.id
       ORDER BY a.createdAt DESC LIMIT 5`
    );
    recentInquiries = await query<RecentInquiry[]>(
      `SELECT id, name, type, phone, status, createdAt
       FROM \`inquiries\` ORDER BY createdAt DESC LIMIT 5`
    );
  } catch {
    // Keep empty arrays on connection error
  }

  const featured = [
    "doctors",
    "departments",
    "patients",
    "appointments",
    "blog-posts",
    "career-jobs",
    "health-packages",
    "inquiries",
  ]
    .map((slug) => ADMIN_RESOURCES.find((r) => r.slug === slug)!)
    .filter(Boolean);

  return (
    <>
      {/* start page title */}
      <div className="row">
        <div className="col-12">
          <div className="page-title-box">
            <h4 className="page-title">Dashboard</h4>
            <div className="page-title-right">
              <ol className="breadcrumb m-0">
                <li className="breadcrumb-item">
                  <Link href="/admin/dashboard">Admin</Link>
                </li>
                <li className="breadcrumb-item active">Dashboard</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
      {/* end page title */}

      {/* KPI cards */}
      <div className="row">
        {featured.map((res) => (
          <div className="col-md-6 col-xl-3" key={res.slug}>
            <Link
              href={`/admin/${res.slug}`}
              className="text-decoration-none"
            >
              <div className="card">
                <div className="card-body">
                  <div className="d-flex">
                    <div className="flex-grow-1">
                      <span className="text-muted text-uppercase fs-12 fw-bold">
                        {res.label}
                      </span>
                      <h3 className="mb-0 mt-1 text-dark">
                        {countMap[res.slug] ?? 0}
                      </h3>
                    </div>
                    <div className="align-self-center flex-shrink-0">
                      <span className="avatar-sm rounded-circle bg-soft-primary d-inline-flex align-items-center justify-content-center">
                        <i
                          data-feather={res.icon}
                          className="text-primary icon-dual"
                        ></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Recent tables */}
      <div className="row">
        <div className="col-xl-7">
          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title mb-0">Recent Appointments</h5>
                <Link
                  href="/admin/appointments"
                  className="btn btn-sm btn-soft-primary"
                >
                  View All
                </Link>
              </div>
              <div className="table-responsive">
                <table className="table table-hover table-nowrap mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Token</th>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentAppointments.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center text-muted py-4">
                          No appointments yet.
                        </td>
                      </tr>
                    ) : (
                      recentAppointments.map((a) => (
                        <tr key={a.id}>
                          <td className="fw-semibold">{a.tokenNumber}</td>
                          <td>{a.patientName || "—"}</td>
                          <td>{a.doctorName || "—"}</td>
                          <td>{fmtDate(a.appointmentDate)}</td>
                          <td>
                            <span className={badgeClass(a.status)}>
                              {a.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-5">
          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title mb-0">Recent Inquiries</h5>
                <Link
                  href="/admin/inquiries"
                  className="btn btn-sm btn-soft-primary"
                >
                  View All
                </Link>
              </div>
              <div className="table-responsive">
                <table className="table table-hover table-nowrap mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentInquiries.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="text-center text-muted py-4">
                          No inquiries yet.
                        </td>
                      </tr>
                    ) : (
                      recentInquiries.map((inq) => (
                        <tr key={inq.id}>
                          <td>
                            <div className="fw-semibold">{inq.name}</div>
                            <small className="text-muted">{inq.phone}</small>
                          </td>
                          <td>{inq.type}</td>
                          <td>
                            <span className={badgeClass(inq.status)}>
                              {inq.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Database Tables Summary */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-3">Database Modules</h5>
              <div className="row g-2">
                {ADMIN_RESOURCES.map((res) => (
                  <div className="col-6 col-md-4 col-xl-3" key={res.slug}>
                    <Link
                      href={`/admin/${res.slug}`}
                      className="d-flex align-items-center justify-content-between border rounded p-2 px-3 text-dark text-decoration-none"
                    >
                      <span className="text-truncate">{res.label}</span>
                      <span className="badge bg-light text-dark">
                        {countMap[res.slug] ?? 0}
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
