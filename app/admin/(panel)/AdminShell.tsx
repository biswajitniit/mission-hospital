"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { ADMIN_RESOURCES, SIDEBAR_GROUPS } from "@/lib/admin-resources";
import AdminScripts from "../AdminScripts";

type AdminUser = {
  id: number | string;
  email: string;
  name: string;
  role: string;
  avatar: string | null;
};

export default function AdminShell({
  user,
  children,
}: {
  user: AdminUser;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.setAttribute(
      "data-layout",
      JSON.stringify({
        mode: "light",
        width: "fluid",
        menuPosition: "fixed",
        sidebar: { color: "light", size: "default", showuser: false },
        topbar: { color: "light" },
        showRightSidebarOnPageLoad: false,
      })
    );
    document.body.classList.remove("authentication-bg");
    if (sidebarOpen) {
      document.body.classList.add("sidebar-enable");
    } else {
      document.body.classList.remove("sidebar-enable");
    }
    return () => {
      document.body.classList.remove("sidebar-enable");
    };
  }, [sidebarOpen]);

  useEffect(() => {
    window.feather?.replace();
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  }

  const avatarSrc = user.avatar?.startsWith("/admin-assets/")
    ? user.avatar
    : "/admin-assets/images/users/avatar-1.jpg";

  return (
    <div id="wrapper">
      {/* Topbar Start */}
      <div className="navbar-custom">
        <div className="container-fluid">
          <ul className="list-unstyled topnav-menu float-end mb-0">
            <li className="d-none d-md-inline-block">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
                title="View Website"
              >
                <i data-feather="external-link" className="icon-dual icon-xs me-1"></i>
                <span className="align-middle fs-13">View Site</span>
              </a>
            </li>

            <li className="dropdown notification-list topbar-dropdown">
              <a
                className="nav-link dropdown-toggle nav-user me-0"
                data-bs-toggle="dropdown"
                href="#"
                role="button"
                aria-haspopup="false"
                aria-expanded="false"
              >
                <img
                  src={avatarSrc}
                  alt={user.name}
                  className="rounded-circle"
                />
                <span className="pro-user-name ms-1">
                  {user.name} <i className="uil uil-angle-down"></i>
                </span>
              </a>
              <div className="dropdown-menu dropdown-menu-end profile-dropdown">
                <div className="dropdown-header noti-title">
                  <h6 className="text-overflow m-0">Welcome!</h6>
                  <small className="text-muted d-block text-truncate">
                    {user.role.replace(/_/g, " ")}
                  </small>
                </div>

                <Link
                  href="/admin/admins"
                  className="dropdown-item notify-item"
                >
                  <i
                    data-feather="shield"
                    className="icon-dual icon-xs me-1"
                  ></i>
                  <span>Manage Admins</span>
                </Link>

                <div className="dropdown-divider"></div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="dropdown-item notify-item"
                >
                  <i
                    data-feather="log-out"
                    className="icon-dual icon-xs me-1"
                  ></i>
                  <span>Logout</span>
                </button>
              </div>
            </li>
          </ul>

          {/* LOGO */}
          <div className="logo-box">
            <Link href="/admin/dashboard" className="logo logo-dark">
              <span className="logo-sm">
                <img
                  src="/admin-assets/images/logo.webp"
                  alt="TMH"
                  height={28}
                  style={{ objectFit: "contain" }}
                />
              </span>
              <span className="logo-lg">
                <img
                  src="/admin-assets/images/logo.webp"
                  alt="The Mission Hospital"
                  width={190}
                  height={42}
                  style={{
                    objectFit: "contain",
                    objectPosition: "left center",
                  }}
                />
              </span>
            </Link>
          </div>

          <ul className="list-unstyled topnav-menu topnav-menu-left m-0">
            <li>
              <button
                type="button"
                className="button-menu-mobile"
                onClick={() => setSidebarOpen((open) => !open)}
                aria-label="Toggle Sidebar"
              >
                <i data-feather="menu"></i>
              </button>
            </li>
          </ul>
          <div className="clearfix"></div>
        </div>
      </div>
      {/* end Topbar */}

      {/* Left Sidebar Start */}
      <div className="left-side-menu">
        <div className="h-100" data-simplebar="">
          <div id="sidebar-menu">
            <ul id="side-menu">
              <li className="menu-title">Navigation</li>
              <li
                className={
                  pathname === "/admin/dashboard" ? "menuitem-active" : ""
                }
              >
                <Link
                  href="/admin/dashboard"
                  className={pathname === "/admin/dashboard" ? "active" : ""}
                  onClick={() => setSidebarOpen(false)}
                >
                  <i data-feather="home"></i>
                  <span> Dashboard </span>
                </Link>
              </li>

              {SIDEBAR_GROUPS.map((group) => {
                const items = ADMIN_RESOURCES.filter((r) => r.group === group);
                return (
                  <Fragment key={group}>
                    <li className="menu-title mt-2">{group}</li>
                    {items.map((item) => {
                      const href = `/admin/${item.slug}`;
                      const active = pathname === href;
                      return (
                        <li
                          key={item.slug}
                          className={active ? "menuitem-active" : ""}
                        >
                          <Link
                            href={href}
                            className={active ? "active" : ""}
                            onClick={() => setSidebarOpen(false)}
                          >
                            <i data-feather={item.icon}></i>
                            <span> {item.label} </span>
                          </Link>
                        </li>
                      );
                    })}
                  </Fragment>
                );
              })}

              <li className="menu-title mt-2">Session</li>
              <li>
                <a
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i data-feather="globe"></i>
                  <span> View Website </span>
                </a>
              </li>
              <li>
                <a
                  href="#logout"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLogout();
                  }}
                >
                  <i data-feather="log-out"></i>
                  <span> Logout </span>
                </a>
              </li>
            </ul>
          </div>
          <div className="clearfix"></div>
        </div>
      </div>
      {/* Left Sidebar End */}

      {/* Start Page Content here */}
      <div className="content-page">
        <div className="content">
          <div className="container-fluid">{children}</div>
        </div>

        <footer className="footer">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-6">
                &copy; {new Date().getFullYear()} The Mission Hospital, Durgapur
                — Admin Panel
              </div>
              <div className="col-md-6">
                <div className="text-md-end footer-links d-none d-sm-block">
                  <Link href="/admin/dashboard">Dashboard</Link>
                  <a href="/" target="_blank" rel="noopener noreferrer">
                    Public Website
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <AdminScripts />
    </div>
  );
}
