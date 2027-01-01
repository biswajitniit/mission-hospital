import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In | Shreyu - Admin Dashboard",
  description:
    "A fully featured admin theme which can be used to build CRM, CMS, etc.",
  icons: {
    icon: "/admin-assets/images/favicon.ico",
  },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en">
      <head>
        <link
          href="/admin-assets/css/bootstrap.min.css"
          rel="stylesheet"
          type="text/css"
          id="bs-default-stylesheet"
        />
        <link
          href="/admin-assets/css/app.min.css"
          rel="stylesheet"
          type="text/css"
          id="app-default-stylesheet"
        />
        <link
          href="/admin-assets/css/icons.min.css"
          rel="stylesheet"
          type="text/css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
