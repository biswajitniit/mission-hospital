import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import AdminScripts from "./AdminScripts";
import LoginForm from "./LoginForm";

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session) {
    redirect("/admin/dashboard");
  }

  return (
    <div className="authentication-bg min-vh-100 d-flex align-items-center py-5">
      <div className="account-pages w-100">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10">
              <div className="card">
                <div className="card-body p-0">
                  <div className="row g-0">
                    <div className="col-lg-6 p-4">
                      <div className="mx-auto">
                        <a href="/">
                          <img
                            src="/admin-assets/images/logo.webp"
                            alt="The Mission Hospital"
                            width={217}
                            height={48}
                            style={{
                              objectFit: "contain",
                              objectPosition: "left center",
                            }}
                          />
                        </a>
                      </div>

                      <h6 className="h5 mb-0 mt-3">Welcome back!</h6>
                      <p className="text-muted mt-1 mb-4">
                        Enter your email address and password to access admin
                        panel.
                      </p>

                      <LoginForm />

                      <div className="py-3 text-center">
                        <span className="fs-16 fw-bold">OR</span>
                      </div>
                      <div className="row">
                        <div className="col-12 text-center">
                          <a
                            href="#"
                            className="btn btn-white mb-2 mb-sm-0 me-1"
                          >
                            <i className="uil uil-google icon-google me-2"></i>
                            With Google
                          </a>
                          <a href="#" className="btn btn-white mb-2 mb-sm-0">
                            <i className="uil uil-facebook me-2 icon-fb"></i>
                            With Facebook
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6 d-none d-md-inline-block">
                      <div className="auth-page-sidebar">
                        <div className="overlay"></div>
                        <div className="auth-user-testimonial">
                          <p className="fs-24 fw-bold text-white mb-1">
                            I simply love it!
                          </p>
                          <p className="lead">
                            &quot;It&apos;s a elegent templete. I love it very
                            much!&quot;
                          </p>
                          <p>- Admin User</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row mt-3">
                <div className="col-12 text-center">
                  <p className="text-muted">
                    Don&apos;t have an account?{" "}
                    <a href="#" className="text-primary fw-bold ms-1">
                      Sign Up
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AdminScripts />
    </div>
  );
}
