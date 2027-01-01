import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWidgets from "../components/FloatingWidgets";
import InnerPageScripts from "../components/InnerPageScripts";

export const metadata: Metadata = {
  title: "The Best Super-Specialty Hospital in Eastern India.",
  description: "The Best Super-Specialty Hospital in Eastern India. Best Hospital in Durgapur. Best Hospital in West Bengal.",
  keywords: "The Best Super-Specialty Hospital in Eastern India. Best Hospital in Durgapur. Best Hospital in West Bengal.",
};

export default function CareerPage() {
  return (
    <>
      <Header />
      <div className="bg-gray-50 py-2">
              <div className="w-[90%] mx-auto">
                  <nav className="flex" aria-label="Breadcrumb">
                      <ol className="inline-flex items-center space-x-1 md:space-x-2">
                          <li className="inline-flex items-center">
                              <a href="/" className="text-sm font-medium text-black hover:text-primary">Home</a>
                          </li>
                          <li>
                              <div className="flex items-center gap-2">
                                  <i className="ti ti-chevron-right text-gray-500"></i>
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">Career</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Hero Section */}
          <section className="relative isolate overflow-hidden bg-[url('/assets/images/career-hero.webp')] bg-cover bg-center py-12 lg:py-16 2xl:py-20">
              <div className="layer-tile opacity-25"></div>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" aria-hidden="true"></div>
              <div className="relative z-10 mx-auto grid w-[90%]">
                  <div className="max-w-3xl space-y-5">
                      <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                          <i className="ti ti-briefcase text-lg"></i> BUILD YOUR CAREER WITH US
                      </p>
                      <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">Make a Difference. Build a Meaningful Career.</h1>
                      <p className="max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                          Explore the possibilities. Whatever your specific goals or talents might be, a career at The Mission Hospital Durgapur is an opportunity to learn, grow and become a valued member of an extraordinary team at one of the world's great medical centers.
                      </p>
                  </div>
              </div>
          </section>
          {/* // Hero Section */}

          {/* Job List */}
          <section id="job-list" className="py-8 lg:py-12 2xl:py-16 relative">
              <div className="mx-auto w-[90%]">
                  <header className="mx-auto mb-8 max-w-3xl space-y-3 text-center lg:mb-10">
                      <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Opportunities Available</h2>
                      <p className="text-base leading-relaxed text-gray-600 md:text-lg">We are hiring doctors across multiple locations</p>
                  </header>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      <article className="flex min-h-[260px] flex-col overflow-hidden border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">
                          <div className="flex flex-1 flex-col p-5 lg:p-6">
                              <div className="flex items-start justify-between gap-4 mb-3">
                                  <h3 className="text-xl font-semibold text-gray-900">Fellowship in Arthroplasty &amp; Adult Reconstruction</h3>
                                  <span className="shrink-0 border border-gray-300 bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800">Doctors</span>
                              </div>
                              <p className="mt-2 leading-5 text-gray-600">You will build the core systems that keep the machine running without fail.</p>
                              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-blue-900">
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-map-pin"></i>Durgapur</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-briefcase"></i>Full Type</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-calendar"></i>12 Sep, 2026</span>
                              </div>
                              <button type="button" className="mt-auto mt-5 inline-flex w-fit items-center gap-1.5 bg-secondary px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-red-700" data-open-job-modal data-job-title="Fellowship in Arthroplasty &amp; Adult Reconstruction" data-employment-time="Full-time" data-job-location="Durgapur" data-job-experience="As per fellowship requirements" data-job-age-factor="As per fellowship requirements" aria-haspopup="dialog" aria-controls="job-application-modal">
                                  Job Role <i className="ti ti-arrow-right"></i>
                              </button>
                          </div>
                      </article>

                      <article className="flex min-h-[260px] flex-col overflow-hidden border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">
                          <div className="flex flex-1 flex-col p-5 lg:p-6">
                              <div className="flex items-start justify-between gap-4 mb-3">
                                  <h3 className="text-xl font-semibold text-gray-900">Billing Executive</h3>
                                  <span className="shrink-0 border border-gray-300 bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800">Medical Staff</span>
                              </div>
                              <p className="mt-2 leading-5 text-gray-600">You will build the core systems that keep the machine running without fail.</p>
                              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-blue-900">
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-map-pin"></i>Durgapur</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-briefcase"></i>Full Type</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-calendar"></i>20 Aug, 2026</span>
                              </div>
                              <button type="button" className="mt-auto mt-5 inline-flex w-fit items-center gap-1.5 bg-secondary px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-red-700" data-open-job-modal data-job-title="Billing Executive" data-employment-time="Full-time" data-job-location="Durgapur" data-job-experience="As per role requirements" data-job-age-factor="As per role requirements" aria-haspopup="dialog" aria-controls="job-application-modal">
                                  Job Role <i className="ti ti-arrow-right"></i>
                              </button>
                          </div>
                      </article>

                      <article className="flex min-h-[260px] flex-col overflow-hidden border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">
                          <div className="flex flex-1 flex-col p-5 lg:p-6">
                              <div className="flex items-start justify-between gap-4 mb-3">
                                  <h3 className="text-xl font-semibold text-gray-900">Cath Lab Technician</h3>
                                  <span className="shrink-0 border border-gray-300 bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800">Technical Staff</span>
                              </div>
                              <p className="mt-2 leading-5 text-gray-600">You will build the core systems that keep the machine running without fail.</p>
                              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-blue-900">
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-map-pin"></i>Durgapur</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-briefcase"></i>Full Type</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-calendar"></i>12 Aug, 2026</span>
                              </div>
                              <button type="button" className="mt-auto mt-5 inline-flex w-fit items-center gap-1.5 bg-secondary px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-red-700" data-open-job-modal data-job-title="Cath Lab Technician" data-employment-time="Full-time" data-job-location="Durgapur" data-job-experience="As per role requirements" data-job-age-factor="As per role requirements" aria-haspopup="dialog" aria-controls="job-application-modal">
                                  Job Role <i className="ti ti-arrow-right"></i>
                              </button>
                          </div>
                      </article>

                      <article className="flex min-h-[260px] flex-col overflow-hidden border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">
                          <div className="flex flex-1 flex-col p-5 lg:p-6">
                              <div className="flex items-start justify-between gap-4 mb-3">
                                  <h3 className="text-xl font-semibold text-gray-900">Marketing Executive</h3>
                                  <span className="shrink-0 border border-gray-300 bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800">Marketing</span>
                              </div>
                              <p className="mt-2 leading-5 text-gray-600">You will build the core systems that keep the machine running without fail.</p>
                              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-blue-900">
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-map-pin"></i>Durgapur, Asansol, Dumka, Dhanbad, Bankura</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-briefcase"></i>Full Type</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-calendar"></i>22 July, 2026</span>
                              </div>
                              <button type="button" className="mt-auto mt-5 inline-flex w-fit items-center gap-1.5 bg-secondary px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-red-700" data-open-job-modal data-job-title="Marketing Executive" data-employment-time="Full-time" data-job-location="Durgapur, Asansol, Dumka, Dhanbad, Bankura" data-job-experience="As per role requirements" data-job-age-factor="As per role requirements" aria-haspopup="dialog" aria-controls="job-application-modal">
                                  Job Role <i className="ti ti-arrow-right"></i>
                              </button>
                          </div>
                      </article>

                      <article className="flex min-h-[260px] flex-col overflow-hidden border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">
                          <div className="flex flex-1 flex-col p-5 lg:p-6">
                              <div className="flex items-start justify-between gap-4 mb-3">
                                  <h3 className="text-xl font-semibold text-gray-900">Orthopaedics - Doctor</h3>
                                  <span className="shrink-0 border border-gray-300 bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800">Doctors</span>
                              </div>
                              <p className="mt-2 leading-5 text-gray-600">You will build the core systems that keep the machine running without fail.</p>
                              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-blue-900">
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-map-pin"></i>Durgapur</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-briefcase"></i>Full Type</span>
                                  <span className="inline-flex items-center gap-2"><i className="ti ti-calendar"></i>12 Sep, 2026</span>
                              </div>
                              <button type="button" className="mt-auto mt-5 inline-flex w-fit items-center gap-1.5 bg-secondary px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-red-700" data-open-job-modal data-job-title="Orthopaedics - Doctor" data-employment-time="Full-time" data-job-location="Durgapur" data-job-experience="As per role requirements" data-job-age-factor="As per role requirements" aria-haspopup="dialog" aria-controls="job-application-modal">
                                  Job Role <i className="ti ti-arrow-right"></i>
                              </button>
                          </div>
                      </article>
                  </div>
              </div>
          </section>
          {/* // Job List */}

          {/* Job Application Modal */}
          <div id="job-application-modal" className="fixed inset-0 z-[100] hidden flex items-center justify-center" aria-hidden="true">
              <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" data-job-modal-backdrop></div>

              <section className="relative z-10 my-auto flex max-h-[90vh] w-[90%] max-w-none overflow-y-auto bg-white shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="job-modal-title">
                  <button type="button" className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl text-white transition hover:bg-secondary hover:text-white focus:outline-none focus:ring-2 focus:ring-white lg:bg-slate-900 lg:text-white lg:hover:bg-secondary" data-close-job-modal aria-label="Close job application form">
                      <i className="ti ti-x"></i>
                  </button>

                  <div className="grid w-full lg:grid-cols-2">
                      <aside className="bg-tertiary p-6 text-white sm:p-8 lg:p-10">
                          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Job details</p>
                          <h2 id="job-modal-title" className="mt-3 pr-10 text-2xl font-semibold leading-tight sm:text-3xl" data-job-title-output>Selected role</h2>

                          <dl className="mt-8 space-y-5 border-t border-white/20 pt-6">
                              <div>
                                  <dt className="text-sm font-medium text-white/65">Employment Time</dt>
                                  <dd className="mt-1 text-base font-semibold" data-job-employment-output>—</dd>
                              </div>
                              <div>
                                  <dt className="text-sm font-medium text-white/65">Job Location</dt>
                                  <dd className="mt-1 text-base font-semibold" data-job-location-output>—</dd>
                              </div>
                              <div>
                                  <dt className="text-sm font-medium text-white/65">Experience</dt>
                                  <dd className="mt-1 text-base font-semibold" data-job-experience-output>—</dd>
                              </div>
                              <div>
                                  <dt className="text-sm font-medium text-white/65">Age Factor</dt>
                                  <dd className="mt-1 text-base font-semibold" data-job-age-output>—</dd>
                              </div>
                          </dl>

                          <div className="mt-8 border-t border-white/20 pt-6">
                              <h3 className="text-lg font-semibold">Why join us?</h3>
                              <p className="mt-2 text-sm leading-6 text-white/80">Build a meaningful career in a collaborative hospital environment focused on patient care and professional growth.</p>
                              <ul className="mt-4 space-y-3 text-sm text-white/90">
                                  <li className="flex gap-2"><i className="ti ti-circle-check mt-0.5 text-base text-white" aria-hidden="true"></i><span>Work with experienced healthcare professionals.</span></li>
                                  <li className="flex gap-2"><i className="ti ti-circle-check mt-0.5 text-base text-white" aria-hidden="true"></i><span>Access learning and development opportunities.</span></li>
                                  <li className="flex gap-2"><i className="ti ti-circle-check mt-0.5 text-base text-white" aria-hidden="true"></i><span>Contribute to compassionate, high-quality care.</span></li>
                              </ul>
                          </div>
                      </aside>

                      <div className="p-6 sm:p-8 lg:p-10">
                          <h3 className="text-2xl font-semibold text-gray-900">Apply for this role</h3>
                          <p className="mt-2 text-sm text-gray-600">Please complete all required fields and attach your latest CV or resume.</p>

                          <form className="mt-6 space-y-5" method="post" encType="multipart/form-data">
                              <input type="hidden" name="job_role" data-job-role-input />

                              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                  <div>
                                      <label htmlFor="applicant-name" className="mb-2 block text-sm font-semibold text-gray-800">Name <span className="text-secondary">*</span></label>
                                      <input id="applicant-name" name="name" type="text" autoComplete="name" required className="w-full border border-gray-300 px-3 py-3 text-gray-900 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary" />
                                  </div>
                                  <div>
                                      <label htmlFor="applicant-dob" className="mb-2 block text-sm font-semibold text-gray-800">Date of Birth <span className="text-secondary">*</span></label>
                                      <input id="applicant-dob" name="date_of_birth" type="date" required className="w-full border border-gray-300 px-3 py-3 text-gray-900 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary" />
                                  </div>
                                  <div>
                                      <label htmlFor="applicant-qualifications" className="mb-2 block text-sm font-semibold text-gray-800">Qualifications <span className="text-secondary">*</span></label>
                                      <input id="applicant-qualifications" name="qualifications" type="text" required placeholder="e.g. B.Sc. Nursing" className="w-full border border-gray-300 px-3 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary" />
                                  </div>
                                  <div>
                                      <label htmlFor="applicant-experience" className="mb-2 block text-sm font-semibold text-gray-800">Experience (in years) <span className="text-secondary">*</span></label>
                                      <input id="applicant-experience" name="experience_years" type="number" min="0" step="0.5" required placeholder="e.g. 2" className="w-full border border-gray-300 px-3 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary" />
                                  </div>
                                  <div>
                                      <label htmlFor="applicant-industry" className="mb-2 block text-sm font-semibold text-gray-800">Industry <span className="text-secondary">*</span></label>
                                      <input id="applicant-industry" name="industry" type="text" required placeholder="e.g. Healthcare" className="w-full border border-gray-300 px-3 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary" />
                                  </div>
                                  <div>
                                      <label htmlFor="applicant-current-salary" className="mb-2 block text-sm font-semibold text-gray-800">Current Salary</label>
                                      <input id="applicant-current-salary" name="current_salary" type="number" min="0" step="any" placeholder="Annual amount" className="w-full border border-gray-300 px-3 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary" />
                                  </div>
                                  <div>
                                      <label htmlFor="applicant-expected-salary" className="mb-2 block text-sm font-semibold text-gray-800">Expected Salary <span className="text-secondary">*</span></label>
                                      <input id="applicant-expected-salary" name="expected_salary" type="number" min="0" step="any" required placeholder="Annual amount" className="w-full border border-gray-300 px-3 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary" />
                                  </div>
                                  <div>
                                      <label htmlFor="applicant-notice-period" className="mb-2 block text-sm font-semibold text-gray-800">Notice Period <span className="text-secondary">*</span></label>
                                      <select id="applicant-notice-period" name="notice_period" required className="w-full border border-gray-300 bg-white px-3 py-3 text-gray-900 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary" defaultValue="">
                                          <option value="" disabled>Select notice period</option>
                                          <option value="Immediate">Immediate</option>
                                          <option value="15 days">15 days</option>
                                          <option value="30 days">30 days</option>
                                          <option value="60 days">60 days</option>
                                          <option value="90 days">90 days</option>
                                      </select>
                                  </div>
                                  <div>
                                      <label htmlFor="applicant-contact" className="mb-2 block text-sm font-semibold text-gray-800">Contact Number <span className="text-secondary">*</span></label>
                                      <input id="applicant-contact" name="contact" type="tel" inputMode="tel" autoComplete="tel" required placeholder="Your contact number" className="w-full border border-gray-300 px-3 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary" />
                                  </div>
                                  <div>
                                      <label htmlFor="applicant-email" className="mb-2 block text-sm font-semibold text-gray-800">Email <span className="text-secondary">*</span></label>
                                      <input id="applicant-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="w-full border border-gray-300 px-3 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary" />
                                  </div>
                              </div>

                              <div>
                                  <label htmlFor="applicant-resume" className="mb-2 block text-sm font-semibold text-gray-800">Updated CV / Resume <span className="text-secondary">*</span></label>
                                  <input id="applicant-resume" name="resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required className="block w-full border border-dashed border-gray-400 bg-gray-50 px-3 py-3 text-sm text-gray-700 file:mr-4 file:border-0 file:bg-tertiary file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-primary" />
                                  <p className="mt-2 text-xs text-gray-500">Accepted formats: PDF, DOC, or DOCX.</p>
                              </div>

                              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 bg-secondary px-5 py-3.5 font-semibold text-white transition hover:bg-red-700 sm:w-auto">
                                  Submit Application <i className="ti ti-arrow-right"></i>
                              </button>
                          </form>
                      </div>
                  </div>
              </section>
          </div>
          {/* // Job Application Modal */}

          {/* Why Work With Us */}
          <section className="bg-[#F1EFEC] py-8 lg:py-12 2xl:py-16 relative space-y-8 xl:space-y-12">
              <div className="w-[90%] mx-auto grid lg:grid-cols-8">
                  <div className="lg:col-span-5 space-y-3 lg:space-y-4">
                      <span className="text-xl font-[300] text-secondary uppercase">Why Work With Us?</span>
                      <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold leading-tight">More Than a Job. A Purpose Worth Pursuing.</h2>
                      <p className="text-sm leading-relaxed md:text-base lg:text-lg">Build your professional journey in an environment that values patient care, collaboration, continuous learning, and personal growth.</p>
                  </div>
              </div>
              <div className="w-[90%] mx-auto">
                  {/* Benefits Grid */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">

                      {/* 1. Meaningful Work */}
                      <div className="customIcon bg-white p-6 transition-all duration-300 hover:shadow-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-heart-handshake">
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                              <path d="M12 6l-3.293 3.293a1 1 0 0 0 0 1.414l.543 .543c.69 .69 1.81 .69 2.5 0l1 -1a3.182 3.182 0 0 1 4.5 0l2.25 2.25" />
                              <path d="M12.5 15.5l2 2" />
                              <path d="M15 13l2 2" />
                          </svg>
                          <h3 className="text-xl lg:text-2xl tracking-wide font-[300] my-3">
                              Meaningful Work
                          </h3>
                          <p className="text-gray-600">
                              Make a positive impact on patients and families through
                              compassionate care and a commitment to better health.
                          </p>
                      </div>

                      {/* 2. Professional Growth */}
                      <div className="customIcon bg-white p-6 transition-all duration-300 hover:shadow-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-trending-up-3">
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <path d="M18 5l3 3l-3 3" />
                              <path d="M3 18h2.397a5 5 0 0 0 4.096 -2.133l4.014 -5.734a5 5 0 0 1 4.096 -2.133h3.397" />
                          </svg>
                          <h3 className="text-xl lg:text-2xl tracking-wide font-[300] my-3">
                              Professional Growth
                          </h3>
                          <p className="text-gray-600">
                              Build your expertise, strengthen your capabilities, and
                              explore opportunities to advance your professional journey.
                          </p>
                      </div>

                      {/* 3. Collaborative Culture */}
                      <div className="customIcon bg-white p-6 transition-all duration-300 hover:shadow-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-users-group">
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                              <path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" />
                              <path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                              <path d="M17 10h2a2 2 0 0 1 2 2v1" />
                              <path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                              <path d="M3 13v-1a2 2 0 0 1 2 -2h2" />
                          </svg>
                          <h3 className="text-xl lg:text-2xl tracking-wide font-[300] my-3">
                              Collaborative Culture
                          </h3>
                          <p className="text-gray-600">
                              Work alongside dedicated professionals who value teamwork,
                              mutual respect, and patient-centred healthcare.
                          </p>
                      </div>

                      {/* 4. Learning & Development */}
                      <div className="customIcon bg-white p-6 transition-all duration-300 hover:shadow-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-book-2">
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <path d="M19 4v16h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12" />
                              <path d="M19 16h-12a2 2 0 0 0 -2 2" />
                              <path d="M9 8h6" />
                          </svg>
                          <h3 className="text-xl lg:text-2xl tracking-wide font-[300] my-3">
                              Learning & Development
                          </h3>
                          <p className="text-gray-600">
                              Keep learning, share knowledge, and stay engaged with
                              evolving practices and advancements in healthcare.
                          </p>
                      </div>

                      {/* 5. Excellence & Innovation */}
                      <div className="customIcon bg-white p-6 transition-all duration-300 hover:shadow-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-award">
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <path d="M6 9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0" />
                              <path d="M12 15l3.4 5.89l1.598 -3.233l3.598 .232l-3.4 -5.889" />
                              <path d="M6.802 12l-3.4 5.89l3.598 -.233l1.598 3.232l3.4 -5.889" />
                          </svg>
                          <h3 className="text-xl lg:text-2xl tracking-wide font-[300] my-3">
                              Excellence in Care
                          </h3>
                          <p className="text-gray-600">
                              Contribute to a culture that values clinical responsibility,
                              quality standards, and continuous improvement.
                          </p>
                      </div>

                      {/* 6. Diverse Opportunities */}
                      <div className="customIcon bg-white p-6 transition-all duration-300 hover:shadow-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-stethoscope">
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <path d="M6 4h-1a2 2 0 0 0 -2 2v3.5a5.5 5.5 0 0 0 11 0v-3.5a2 2 0 0 0 -2 -2h-1" />
                              <path d="M8 15a6 6 0 1 0 12 0v-3" />
                              <path d="M11 3v2" />
                              <path d="M6 3v2" />
                              <path d="M18 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                          </svg>
                          <h3 className="text-xl lg:text-2xl tracking-wide font-[300] my-3">
                              Diverse Career Opportunities
                          </h3>
                          <p className="text-gray-600">
                              Explore career paths across medical, nursing, allied health,
                              and hospital administration roles.
                          </p>
                      </div>

                  </div>
              </div>
          </section>
          {/* // Why Work With Us */}

          {/* Team Testimonials */}
          <section className="bg-slate-50 py-8 lg:py-12 2xl:py-16">
              <div className="mx-auto w-[90%]">
                  <header className="mx-auto mb-8 max-w-3xl space-y-3 text-center lg:mb-10">
                      <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">Our Team's Stories</h2>
                      <p className="text-base leading-relaxed text-gray-600 md:text-lg">Get to know the people who make a difference at The Mission Hospital.</p>
                      <p className="text-sm text-secondary">Sample testimonials — replace with approved staff stories before publishing.</p>
                  </header>
                  <div className="-mx-3">
                      <div className="team-testimonial-slider">
                          <div className="px-3 pt-12">
                          <article className="group relative flex flex-col border border-gray-200 bg-white shadow-sm transition duration-300 hover:border-gray-400 hover:bg-slate-100">
                              <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&amp;fit=crop&amp;w=256&amp;q=80" alt="Sample portrait for team member 01" className="absolute left-[50px] top-0 z-10 h-24 w-24 -translate-y-1/2 rounded-full border-4 border-white object-cover shadow-md ring-1 ring-gray-200 transition duration-300 group-hover:brightness-90" loading="lazy" />
                              <div className="relative flex flex-1 flex-col p-6 pt-16">
                                  <span className="absolute right-6 top-4 text-6xl leading-none text-secondary/20" aria-hidden="true">“</span>
                                  <blockquote className="mt-5 flex-1 leading-relaxed text-gray-700">
                                      “Working with a supportive, multidisciplinary team helps me care for patients and continue growing professionally.”
                                  </blockquote>
                                  <div className="mt-5 border-t border-gray-100 pt-4">
                                      <h3 className="font-semibold text-gray-900">Team Member 01</h3>
                                      <p className="mt-1 text-sm text-tertiary">Senior Consultant, Orthopaedics</p>
                                      <p className="mt-2 inline-flex items-center gap-2 text-sm text-gray-500"><i className="ti ti-briefcase"></i>12 years of experience</p>
                                  </div>
                              </div>
                          </article>
                          </div>
                          <div className="px-3 pt-12">
                          <article className="group relative flex flex-col border border-gray-200 bg-white shadow-sm transition duration-300 hover:border-gray-400 hover:bg-slate-100">
                              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&amp;fit=crop&amp;w=256&amp;q=80" alt="Sample portrait for team member 02" className="absolute left-[50px] top-0 z-10 h-24 w-24 -translate-y-1/2 rounded-full border-4 border-white object-cover shadow-md ring-1 ring-gray-200 transition duration-300 group-hover:brightness-90" loading="lazy" />
                              <div className="relative flex flex-1 flex-col p-6 pt-16">
                                  <span className="absolute right-6 top-4 text-6xl leading-none text-secondary/20" aria-hidden="true">“</span>
                                  <blockquote className="mt-5 flex-1 leading-relaxed text-gray-700">
                                      “A culture of teamwork and continuous learning makes every day an opportunity to make a difference.”
                                  </blockquote>
                                  <div className="mt-5 border-t border-gray-100 pt-4">
                                      <h3 className="font-semibold text-gray-900">Team Member 02</h3>
                                      <p className="mt-1 text-sm text-tertiary">Nursing Professional</p>
                                      <p className="mt-2 inline-flex items-center gap-2 text-sm text-gray-500"><i className="ti ti-briefcase"></i>8 years of experience</p>
                                  </div>
                              </div>
                          </article>
                          </div>
                          <div className="px-3 pt-12">
                          <article className="group relative flex flex-col border border-gray-200 bg-white shadow-sm transition duration-300 hover:border-gray-400 hover:bg-slate-100">
                              <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&amp;fit=crop&amp;w=256&amp;q=80" alt="Sample portrait for team member 03" className="absolute left-[50px] top-0 z-10 h-24 w-24 -translate-y-1/2 rounded-full border-4 border-white object-cover shadow-md ring-1 ring-gray-200 transition duration-300 group-hover:brightness-90" loading="lazy" />
                              <div className="relative flex flex-1 flex-col p-6 pt-16">
                                  <span className="absolute right-6 top-4 text-6xl leading-none text-secondary/20" aria-hidden="true">“</span>
                                  <blockquote className="mt-5 flex-1 leading-relaxed text-gray-700">
                                      “I value the chance to work with dedicated colleagues and contribute to thoughtful, patient-focused care.”
                                  </blockquote>
                                  <div className="mt-5 border-t border-gray-100 pt-4">
                                      <h3 className="font-semibold text-gray-900">Team Member 03</h3>
                                      <p className="mt-1 text-sm text-tertiary">Cath Lab Technician</p>
                                      <p className="mt-2 inline-flex items-center gap-2 text-sm text-gray-500"><i className="ti ti-briefcase"></i>6 years of experience</p>
                                  </div>
                              </div>
                          </article>
                          </div>
                          <div className="px-3 pt-12">
                          <article className="group relative flex flex-col border border-gray-200 bg-white shadow-sm transition duration-300 hover:border-gray-400 hover:bg-slate-100">
                              <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&amp;fit=crop&amp;w=256&amp;q=80" alt="Sample portrait for team member 04" className="absolute left-[50px] top-0 z-10 h-24 w-24 -translate-y-1/2 rounded-full border-4 border-white object-cover shadow-md ring-1 ring-gray-200 transition duration-300 group-hover:brightness-90" loading="lazy" />
                              <div className="relative flex flex-1 flex-col p-6 pt-16">
                                  <span className="absolute right-6 top-4 text-6xl leading-none text-secondary/20" aria-hidden="true">“</span>
                                  <blockquote className="mt-5 flex-1 leading-relaxed text-gray-700">
                                      “Collaboration across departments helps us create a smoother experience for patients and their families.”
                                  </blockquote>
                                  <div className="mt-5 border-t border-gray-100 pt-4">
                                      <h3 className="font-semibold text-gray-900">Team Member 04</h3>
                                      <p className="mt-1 text-sm text-tertiary">Hospital Operations</p>
                                      <p className="mt-2 inline-flex items-center gap-2 text-sm text-gray-500"><i className="ti ti-briefcase"></i>10 years of experience</p>
                                  </div>
                              </div>
                          </article>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Team Testimonials */}

          {/* Faq Section */}
          <section className="py-8 lg:py-12 2xl:py-16 relative bg-white">
              <div className="mx-auto max-w-7xl relative">

                  <div className="2xl:space-y-4 space-y-3 relative">

                      {/* FAQ 1 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button" className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  How can I apply for a job at The Mission Hospital?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out rotate-45">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-[200px] opacity-100 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  You can explore current job openings on our Careers page and follow the application instructions provided for the position that matches your qualifications and experience.
                              </p>
                          </div>
                      </div>

                      {/* FAQ 2 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What career opportunities are available at The Mission Hospital?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">Career opportunities may include medical professionals and nursing roles (technical and non-technical), depending on current requirements.</p>
                          </div>
                      </div>

                      {/* FAQ 3 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What qualifications are required to apply?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">The required qualifications vary by position. Medical, nursing, and allied healthcare roles may require relevant degrees, registrations, certifications, or professional experience.</p>
                          </div>
                      </div>

                      {/* FAQ 4 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can freshers apply for positions at the hospital?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">Eligibility for freshers depends on the role and its requirements. Please review each vacancy carefully to check whether candidates with limited or no professional experience can apply.</p>
                          </div>
                      </div>

                      {/* FAQ 5 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Does The Mission Hospital offer internships?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">Candidates wishing to pursue an internship need to apply through their college.</p>
                          </div>
                      </div>

                      {/* FAQ 6 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Does The Mission Hospital offer fellowship programs?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">Yes, the hospital runs a six-month fellowship program in arthroplasty in collaboration with Johnson &amp; Johnson. For details, contact __________.</p>
                          </div>
                      </div>

                      {/* FAQ 7 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Does The Mission Hospital offer any technical courses?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">Yes, The Mission Hospital runs a one-year, full-time technician course in collaboration with the Sparsh Foundation. For details, contact __________.</p>
                          </div>
                      </div>

                  </div>

              </div>
          </section>
          {/* // Faq Section */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="career" />
    </>
  );
}
