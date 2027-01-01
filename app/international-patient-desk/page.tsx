import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWidgets from "../components/FloatingWidgets";
import InnerPageScripts from "../components/InnerPageScripts";

export const metadata: Metadata = {
  title: "International Patient Care | The Mission Hospital",
  description: "International patient support at The Mission Hospital, Durgapur. Get help with appointments, treatment enquiries, travel planning and more.",
  keywords: "International patient care, international patient services, medical treatment in India, The Mission Hospital Durgapur",
};

export default function InternationalPatientDeskPage() {
  return (
    <>
      <Header />
      {/* Breadcrumb */}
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
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">International Patient Desk</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* International patient hero */}
          <section className="relative isolate overflow-hidden bg-[url('/assets/images/international_bg.webp')] bg-cover bg-center py-12 lg:py-16">
              {/* <div className="absolute inset-0 h-full -z-[1] bg-[linear-gradient(to_right,#0E4681_0%,#0080C6_50%,#0E4681_100%)]"></div> */}
              <div className="layer-tile opacity-25"></div>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" aria-hidden="true"></div>
              <div className="relative z-10 mx-auto grid w-[90%]">
                  <div className="max-w-3xl space-y-5">
                      <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                          <i className="ti ti-world text-lg"></i> INTERNATIONAL PATIENT DESK
                      </p>
                      <h1 className="text-4xl font-bold leading-tight  text-white sm:text-5xl lg:text-6xl">Expert care. A smoother journey.</h1>
                      <p className="max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                          From your first question to planning your visit, our team helps you connect with the right care at The Mission Hospital, Durgapur.
                      </p>
                      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                          <a href="#international-enquiry"
                              className="inline-flex items-center justify-center gap-2 bg-secondary px-6 py-3.5 font-semibold text-white transition hover:bg-red-700">
                              Talk to our team <i className="ti ti-arrow-right"></i>
                          </a>
                          <a href="#patient-journey"
                              className="inline-flex items-center justify-center gap-2 border border-white/70 px-6 py-3.5 font-semibold text-white transition hover:bg-white hover:text-tertiary">
                              See how it works <i className="ti ti-chevron-down"></i>
                          </a>
                      </div>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-sm text-white/90">
                          <span className="inline-flex items-center gap-2"><i className="ti ti-check text-lg text-cyan-200"></i> One point of contact</span>
                          <span className="inline-flex items-center gap-2"><i className="ti ti-check text-lg text-cyan-200"></i> Coordinated care planning</span>
                      </div>
                  </div>
                  {/* <aside className="ml-auto w-full max-w-md rounded-2xl border border-white/30 bg-white/95 p-6 text-gray-800 shadow-2xl backdrop-blur sm:p-8">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary">
                          <i className="ti ti-message-circle"></i>
                      </span>
                      <h2 className="mt-4 text-2xl font-bold text-tertiary">Planning care from abroad?</h2>
                      <p className="mt-2">Share a few details and our team can guide you on the next steps. For urgent medical needs, please call the hospital directly.</p>
                      <a href="#international-enquiry" className="mt-5 inline-flex items-center gap-2 font-bold text-secondary hover:text-red-700">
                          Send an enquiry <i className="ti ti-arrow-right"></i>
                      </a>
                      <div className="mt-6 border-t border-gray-200 pt-5">
                          <p className="text-xs font-bold uppercase tracking-[.16em] text-gray-500">Call the hospital</p>
                          <a href="tel:+918687500500" className="mt-1 inline-flex items-center gap-2 text-xl font-bold text-tertiary">
                              <i className="ti ti-phone text-primary"></i> +91 86875 00500
                          </a>
                      </div>
                  </aside> */}
              </div>
          </section>

          {/* Introduction */}
          <section className="bg-[#F3F6F7] py-12 lg:py-20">
              <div className="mx-auto w-[90%] max-w-7xl">
                  <div className="mb-8 max-w-3xl space-y-4 lg:mb-10">
                      <h2 className="text-3xl font-bold leading-tight text-tertiary sm:text-4xl">Comprehensive international patient services</h2>
                      <p className="max-w-2xl leading-relaxed text-gray-600">
                          From your first consultation to the practical details of your stay, our international patient support team is here to help make your care journey easier to navigate.
                      </p>
                  </div>
                  <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
                      <div className="relative min-h-[320px] overflow-hidden rounded-2xl shadow-lg sm:min-h-[420px] lg:col-span-5">
                          <img src="/assets/images/hospital-img.jpg" alt="The Mission Hospital campus in Durgapur"
                              className="absolute inset-0 h-full w-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#062745]/90 via-[#0E4681]/20 to-transparent"></div>
                          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                              <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                                  <i className="ti ti-world"></i> International patient desk
                              </span>
                              <h3 className="mt-4 max-w-sm text-2xl font-bold leading-tight sm:text-3xl">Care coordination that goes beyond your appointment</h3>
                              <p className="mt-2 max-w-md leading-relaxed text-white/85">One team to help you prepare, arrive and feel supported during your visit.</p>
                          </div>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                          <article className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-2xl text-primary"><i className="ti ti-video"></i></span>
                              <div>
                                  <h3 className="font-bold text-lg leading-5 text-tertiary">Pre-arrival tele-consultation</h3>
                                  <p className="mt-1.5 leading-relaxed">Request a virtual consultation or second opinion with a doctor before travelling.</p>
                              </div>
                          </article>
                          <article className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-2xl text-secondary"><i className="ti ti-passport"></i></span>
                              <div>
                                  <h3 className="font-bold text-lg leading-5 text-tertiary">Medical visa assistance</h3>
                                  <p className="mt-1.5 leading-relaxed">Guidance with Visa Invitation Letters (VIL) and coordination with the relevant embassy.</p>
                              </div>
                          </article>
                          <article className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-2xl text-primary"><i className="ti ti-plane-arrival"></i></span>
                              <div>
                                  <h3 className="font-bold text-lg leading-5 text-tertiary">Airport pickup &amp; transfer</h3>
                                  <p className="mt-1.5 leading-relaxed">Complimentary airport reception, transfer and local transport support for your visit.</p>
                              </div>
                          </article>
                          <article className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-2xl text-secondary"><i className="ti ti-user-heart"></i></span>
                              <div>
                                  <h3 className="font-bold text-lg leading-5 text-tertiary">Dedicated relationship manager</h3>
                                  <p className="mt-1.5 leading-relaxed">A single point of contact to guide you and coordinate support through each step.</p>
                              </div>
                          </article>
                          <article className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-2xl text-primary"><i className="ti ti-language"></i></span>
                              <div>
                                  <h3 className="font-bold text-lg leading-5 text-tertiary">Language interpretation</h3>
                                  <p className="mt-1.5 leading-relaxed">Interpreter support in languages including Arabic, French, Russian, Bengali and Swahili.</p>
                              </div>
                          </article>
                          <article className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-2xl text-secondary"><i className="ti ti-bed"></i></span>
                              <div>
                                  <h3 className="font-bold text-lg leading-5 text-tertiary">Accommodation &amp; dining</h3>
                                  <p className="mt-1.5 leading-relaxed">Help with nearby partner hotel or guest-house bookings and international dietary options.</p>
                              </div>
                          </article>
                          <article className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:col-span-2 sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-2xl text-primary"><i className="ti ti-cash-banknote"></i></span>
                              <div>
                                  <h3 className="font-bold text-lg leading-5 text-tertiary">Financial &amp; insurance services</h3>
                                  <p className="mt-1.5 leading-relaxed">Guidance on foreign currency exchange, wire transfers and coordination with international health insurance providers.</p>
                              </div>
                          </article>
                      </div>
                  </div>
              </div>
          </section>

          {/* Why choose us */}
          <section className="relative overflow-hidden bg-[#F3F6F7] py-12 lg:py-20">
              <div className="pointer-events-none absolute -right-20 top-8 h-64 w-64 rounded-full bg-primary/5"></div>
              <div className="mx-auto w-[90%] max-w-7xl">
                  <div className="mx-auto mb-9 max-w-3xl space-y-3 text-center lg:mb-12">
                      <p className="text-sm font-bold uppercase tracking-[.18em] text-secondary">Why Choose Us</p>
                      <h2 className="text-3xl font-bold leading-tight text-tertiary sm:text-4xl">A smoother care journey for international patients</h2>
                      <p className="mx-auto max-w-2xl leading-relaxed text-gray-600">From your first conversation to planning your visit, discover the support available at every step.</p>
                  </div>
                  <div className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(260px,.9fr)_minmax(0,1fr)] lg:gap-5">
                      <div className="group relative min-h-[360px] overflow-hidden rounded-xl bg-gray-200 shadow-lg md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                          <img src="/assets/images/why_choose_us.webp"
                              alt="Doctor in a white coat using a smartphone" loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#062745]/70 via-transparent to-transparent"></div>
                          <div className="absolute inset-x-0 bottom-0 bg-secondary/90 p-5 text-white sm:p-6">
                              {/* <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-secondary" aria-hidden="true">
                                  <i className="ti ti-arrow-up-right"></i>
                              </span> */}
                              <p className="text-xs font-bold uppercase tracking-[.16em] text-white/80">International patient care</p>
                              <h3 className="mt-1 text-xl font-bold leading-snug sm:text-2xl">Support for every step of your care journey</h3>
                          </div>
                      </div>
                      <div className="grid gap-4 lg:col-start-1 lg:row-start-1">
                          <article className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-xl text-secondary"><i className="ti ti-user-heart" aria-hidden="true"></i></span>
                              <div><h3 className="font-bold leading-snug text-tertiary">Dedicated coordination</h3><p className="mt-1.5 text-sm leading-relaxed text-gray-600">A clear contact for enquiries, appointments and visit planning.</p></div>
                          </article>
                          <article className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-xl text-secondary"><i className="ti ti-stethoscope" aria-hidden="true"></i></span>
                              <div><h3 className="font-bold leading-snug text-tertiary">Multispecialty care</h3><p className="mt-1.5 text-sm leading-relaxed text-gray-600">Access a range of clinical specialties and experienced medical professionals.</p></div>
                          </article>
                          <article className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-xl text-secondary"><i className="ti ti-language" aria-hidden="true"></i></span>
                              <div><h3 className="font-bold leading-snug text-tertiary">Language support</h3><p className="mt-1.5 text-sm leading-relaxed text-gray-600">Interpreter support in Arabic, French, Russian, Bengali and Swahili.</p></div>
                          </article>
                      </div>
                      <div className="grid gap-4 lg:col-start-3 lg:row-start-1">
                          <article className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-xl text-secondary"><i className="ti ti-microscope" aria-hidden="true"></i></span>
                              <div><h3 className="font-bold leading-snug text-tertiary">Connected diagnostics</h3><p className="mt-1.5 text-sm leading-relaxed text-gray-600">Diagnostic and treatment services coordinated around your clinician’s advice.</p></div>
                          </article>
                          <article className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-xl text-secondary"><i className="ti ti-video" aria-hidden="true"></i></span>
                              <div><h3 className="font-bold leading-snug text-tertiary">Pre-arrival consultation</h3><p className="mt-1.5 text-sm leading-relaxed text-gray-600">Request a virtual consultation or second opinion before travelling.</p></div>
                          </article>
                          <article className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5">
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-xl text-secondary"><i className="ti ti-map-pin-heart" aria-hidden="true"></i></span>
                              <div><h3 className="font-bold leading-snug text-tertiary">Travel &amp; visit guidance</h3><p className="mt-1.5 text-sm leading-relaxed text-gray-600">Ask about airport transfers, accommodation and local arrangements.</p></div>
                          </article>
                      </div>
                  </div>
              </div>
          </section>

          {/* Patient journey */}
          <section id="patient-journey" className="relative overflow-hidden bg-[#F1EFEC] py-12 lg:py-20">
              <div className="mx-auto w-[90%] max-w-7xl">
                  <div className="grid items-stretch gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
                      <div className="flex flex-col">
                          <div>
                              <span className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-[#3D2818]">Patient Journey</span>
                              <h2 className="mt-6 max-w-xl font-serif text-4xl font-normal uppercase leading-[1.05] tracking-tight text-[#3D2818] sm:text-5xl lg:text-6xl">Care that guides you at every step</h2>
                              <p className="mt-4 max-w-lg leading-relaxed text-[#6A5545]">From your first enquiry to planning your visit, our team helps you understand what to expect next.</p>
                          </div>
                          <div className="group relative mt-7 min-h-[230px] flex-1 overflow-hidden rounded-xl bg-gray-300 shadow-sm">
                              <img src="https://images.unsplash.com/photo-1631815587646-b85a1bb027e1?auto=format&amp;fit=crop&amp;w=1200&amp;h=675&amp;q=85"
                                  alt="A doctor checking a patient's blood pressure" loading="lazy"
                                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#3D2818]/75 via-transparent to-transparent"></div>
                              <p className="absolute inset-x-0 bottom-0 p-5 text-lg font-semibold leading-snug text-white sm:p-6 sm:text-xl">Personal guidance as you prepare for care</p>
                          </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                          <article className="group relative min-h-[190px] overflow-hidden bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6">
                              <div className="relative z-10">
                                  <h3 className="text-xl font-medium text-[#2E2118]">Get in touch</h3>
                                  <p className="mt-3 max-w-xs leading-relaxed text-[#6A5545]">Tell us about your enquiry and how we can reach you.</p>
                              </div>
                              <span className="pointer-events-none absolute -bottom-7 right-2 text-[112px] font-semibold leading-none text-[#F0EEEC]" aria-hidden="true">01</span>
                          </article>
                          <article className="group relative min-h-[190px] overflow-hidden bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6">
                              <div className="relative z-10">
                                  <h3 className="text-xl font-medium text-[#2E2118]">Share your reports</h3>
                                  <p className="mt-3 max-w-xs leading-relaxed text-[#6A5545]">Send relevant records securely when our team tells you how.</p>
                              </div>
                              <span className="pointer-events-none absolute -bottom-7 right-2 text-[112px] font-semibold leading-none text-[#F0EEEC]" aria-hidden="true">02</span>
                          </article>
                          <article className="group relative min-h-[190px] overflow-hidden bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6">
                              <div className="relative z-10">
                                  <h3 className="text-xl font-medium text-[#2E2118]">Discuss your options</h3>
                                  <p className="mt-3 max-w-xs leading-relaxed text-[#6A5545]">The appropriate clinical team can review your case and advise on next steps.</p>
                              </div>
                              <span className="pointer-events-none absolute -bottom-7 right-2 text-[112px] font-semibold leading-none text-[#F0EEEC]" aria-hidden="true">03</span>
                          </article>
                          <article className="group relative min-h-[190px] overflow-hidden bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6">
                              <div className="relative z-10">
                                  <h3 className="text-xl font-medium text-[#2E2118]">Plan your visit</h3>
                                  <p className="mt-3 max-w-xs leading-relaxed text-[#6A5545]">Coordinate appointments and ask about practical arrangements before you travel.</p>
                              </div>
                              <span className="pointer-events-none absolute -bottom-7 right-2 text-[112px] font-semibold leading-none text-[#F0EEEC]" aria-hidden="true">04</span>
                          </article>
                      </div>
                  </div>
              </div>
          </section>

          {/* Specialties and doctors */}
          <section className="bg-[#F3F6F7] py-12 lg:py-20">
              <div className="mx-auto w-[90%] max-w-7xl">
                  <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                      <div className="max-w-4xl space-y-3">
                          <h2 className="text-3xl font-bold text-tertiary sm:text-4xl">Care across key specialties</h2>
                          <p className="leading-relaxed text-gray-600">Explore selected specialties and meet members of our medical team. Your care team will depend on your individual needs.</p>
                      </div>
                      <a href="doctors.html" className="inline-flex w-fit items-center gap-2 font-bold text-primary hover:text-secondary">View all doctors <i className="ti ti-arrow-right"></i></a>
                  </div>
                  <div className="relative px-4 lg:px-0">
                      <div className="doctors-slider">
                          <div className="m-2 lg:m-3">
                              <article className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d1.jpg" alt="Dr. Arijit Ghosh" className="aspect-[4/3] w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base font-bold text-tertiary xl:text-xl">Dr. Arijit Ghosh</h3>
                                      <p className="mt-2 min-h-10 line-clamp-2 text-xs text-tertiary lg:text-sm xl:min-h-12 xl:text-base" title="Orthopaedics">Orthopaedics</p>
                                      <a href="/drArijit-ghosh" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 py-1.5 text-xs font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary lg:px-5 lg:py-2.5 lg:text-sm">
                                          VIEW PROFILE <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </article>
                          </div>
                          <div className="m-2 lg:m-3">
                              <article className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d2.jpg" alt="Dr. Shantanu Kumar Das" className="aspect-[4/3] w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base font-bold text-tertiary xl:text-xl">Dr. Shantanu Kumar Das</h3>
                                      <p className="mt-2 min-h-10 line-clamp-2 text-xs text-tertiary lg:text-sm xl:min-h-12 xl:text-base" title="Pulmonology &amp; Respiratory Medicine">Pulmonology &amp; Respiratory Medicine</p>
                                      <a href="doctors.html" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 py-1.5 text-xs font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary lg:px-5 lg:py-2.5 lg:text-sm">
                                          VIEW DOCTORS <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </article>
                          </div>
                          <div className="m-2 lg:m-3">
                              <article className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d3.jpg" alt="Dr. Urmi Sanyal" className="aspect-[4/3] w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base font-bold text-tertiary xl:text-xl">Dr. Urmi Sanyal</h3>
                                      <p className="mt-2 min-h-10 line-clamp-2 text-xs text-tertiary lg:text-sm xl:min-h-12 xl:text-base" title="Obstetrics &amp; Gynaecology">Obstetrics &amp; Gynaecology</p>
                                      <a href="doctors.html" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 py-1.5 text-xs font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary lg:px-5 lg:py-2.5 lg:text-sm">
                                          VIEW DOCTORS <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </article>
                          </div>
                          <div className="m-2 lg:m-3">
                              <article className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d4.jpg" alt="Dr. Rahul Bose" className="aspect-[4/3] w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base font-bold text-tertiary xl:text-xl">Dr. Rahul Bose</h3>
                                      <p className="mt-2 min-h-10 line-clamp-2 text-xs text-tertiary lg:text-sm xl:min-h-12 xl:text-base" title="Cardiothoracic &amp; Vascular Surgery">Cardiothoracic &amp; Vascular Surgery</p>
                                      <a href="doctors.html" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 py-1.5 text-xs font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary lg:px-5 lg:py-2.5 lg:text-sm">
                                          VIEW DOCTORS <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </article>
                          </div>
                          <div className="m-2 lg:m-3">
                              <article className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d3.jpg" alt="Dr. Urmi Sanyal" className="aspect-[4/3] w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base font-bold text-tertiary xl:text-xl">Dr. Urmi Sanyal</h3>
                                      <p className="mt-2 min-h-10 line-clamp-2 text-xs text-tertiary lg:text-sm xl:min-h-12 xl:text-base" title="Obstetrics &amp; Gynaecology">Obstetrics &amp; Gynaecology</p>
                                      <a href="doctors.html" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 py-1.5 text-xs font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary lg:px-5 lg:py-2.5 lg:text-sm">
                                          VIEW DOCTORS <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </article>
                          </div>
                      </div>
                  </div>
              </div>
          </section>

          {/* Trust and credentials */}
          <section className="bg-white py-12 lg:py-16">
              <div className="relative isolate mx-auto grid w-[90%] max-w-7xl items-center gap-8 overflow-hidden rounded-2xl bg-gradient-to-r from-[#061326] via-[#0B2542] to-[#12395A] p-6 text-white sm:p-9 lg:grid-cols-[1fr_auto] lg:p-12">
                  <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                      <svg className="h-full w-full" viewBox="0 0 1200 420" preserveAspectRatio="none">
                          <g fill="none" stroke="#85B5E5" strokeOpacity=".18" strokeWidth="1.2">
                              <path d="M-40 300C150 280 260 195 420 205S680 300 830 250S1060 110 1240 165M-40 314C150 294 260 209 420 219S680 314 830 264S1060 124 1240 179M-40 328C150 308 260 223 420 233S680 328 830 278S1060 138 1240 193M-40 342C150 322 260 237 420 247S680 342 830 292S1060 152 1240 207M-40 356C150 336 260 251 420 261S680 356 830 306S1060 166 1240 221M-40 370C150 350 260 265 420 275S680 370 830 320S1060 180 1240 235M-40 384C150 364 260 279 420 289S680 384 830 334S1060 194 1240 249M-40 398C150 378 260 293 420 303S680 398 830 348S1060 208 1240 263" />
                          </g>
                      </svg>
                  </div>
                  <div className="relative z-10 max-w-3xl">
                      <p className="text-sm font-bold uppercase tracking-[.18em] text-white/80">Trust &amp; transparency</p>
                      <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Accreditations, certifications &amp; standards</h2>
                      <p className="mt-4 leading-relaxed text-white/90">We believe patients should be able to make informed decisions. For details about our current accreditations, certifications and quality standards, please contact our team or speak with your coordinator.</p>
                      <a href="#international-enquiry" className="mt-5 inline-flex items-center gap-2 font-bold text-white underline decoration-white/60 underline-offset-4 transition hover:text-white/80">Ask our team <i className="ti ti-arrow-right"></i></a>
                  </div>
                  <div className="relative z-10 flex min-h-36 items-center justify-center rounded-xl bg-white p-5 shadow-sm">
                      <img src="/assets/images/certified_logo.webp" alt="The Mission Hospital certification and accreditation marks" className="max-h-28 w-auto object-contain" />
                  </div>
              </div>
          </section>

          {/* Enquiry and contact */}
          <section id="international-enquiry" className="bg-white pb-12 lg:pb-20">
              <div className="mx-auto grid w-[90%] max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
                  <div className="space-y-5">
                      <h2 className="text-3xl font-bold leading-tight text-tertiary sm:text-4xl">Start a conversation with our team</h2>
                      <p className="leading-relaxed">Send a general enquiry and let us know how to contact you. Please do not include sensitive medical records or urgent medical information in this form.</p>
                      <div className="space-y-5 rounded-xl border border-primary/10 bg-gray-100 p-6 sm:p-7">
                          <a href="tel:+918687500500" className="group flex items-center gap-4 text-tertiary">
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary transition group-hover:bg-primary group-hover:text-white">
                                  <i className="ti ti-phone"></i>
                              </span>
                              <span>
                                  <small className="block text-xs font-bold uppercase tracking-wider text-gray-500">Call the hospital</small>
                                  <strong className="mt-1 block text-xl font-bold text-primary transition group-hover:text-secondary sm:text-2xl">+91 86875 00500</strong>
                              </span>
                          </a>
                          <a href="mailto:info@themissionhospital.com" className="group flex items-center gap-4 border-t border-gray-100 pt-5 text-tertiary">
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary transition group-hover:bg-primary group-hover:text-white">
                                  <i className="ti ti-mail"></i>
                              </span>
                              <span className="min-w-0">
                                  <small className="block text-xs font-bold uppercase tracking-wider text-gray-500">Email</small>
                                  <strong className="mt-1 block break-all text-base font-bold text-primary transition group-hover:text-secondary sm:text-lg">info@themissionhospital.com</strong>
                              </span>
                          </a>
                          <div className="flex items-start gap-4 border-t border-gray-100 pt-5 text-tertiary">
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-2xl text-secondary">
                                  <i className="ti ti-map-pin"></i>
                              </span>
                              <span>
                                  <small className="block text-xs font-bold uppercase tracking-wider text-gray-500">Visit us</small>
                                  <strong className="mt-1 block text-base font-semibold leading-relaxed text-tertiary sm:text-lg">Immon Kalyan Sarani, Sector IIC Bidhan Nagar, Durgapur – 713212, West Bengal, India</strong>
                              </span>
                          </div>
                      </div>
                      <p className="text-sm leading-relaxed text-gray-600">For medical emergencies, call the hospital directly. This enquiry form is not monitored as an emergency service.</p>
                  </div>
                  <form action="contact-us.html" method="post" className="relative">
                      <h3 className="text-2xl font-bold text-tertiary">International patient enquiry</h3>
                      <p className="mt-2 text-sm text-gray-600">Fields marked with * are required.</p>
                      <div className="mt-6 grid gap-5 sm:grid-cols-2">
                          <div>
                              <label htmlFor="international-name" className="mb-1 block font-medium uppercase font-secondary text-sm">Full name *</label>
                              <input id="international-name" name="name" type="text" autoComplete="name" required
                                  className="w-full border border-[#b8b8b2] bg-transparent px-4 py-3 outline-none placeholder:text-[#8a8a84] placeholder:font-[300] focus:border-[#222]" />
                          </div>
                          <div>
                              <label htmlFor="international-email" className="mb-1 block font-medium uppercase font-secondary text-sm">Email address *</label>
                              <input id="international-email" name="email" type="email" autoComplete="email" required
                                  className="w-full border border-[#b8b8b2] bg-transparent px-4 py-3 outline-none placeholder:text-[#8a8a84] placeholder:font-[300] focus:border-[#222]" />
                          </div>
                          <div>
                              <label htmlFor="international-phone" className="mb-1 block font-medium uppercase font-secondary text-sm">Phone / WhatsApp *</label>
                              <input id="international-phone" name="phone" type="tel" autoComplete="tel" required
                                  className="w-full border border-[#b8b8b2] bg-transparent px-4 py-3 outline-none placeholder:text-[#8a8a84] placeholder:font-[300] focus:border-[#222]" />
                          </div>
                          <div>
                              <label htmlFor="international-country" className="mb-1 block font-medium uppercase font-secondary text-sm">Country of residence</label>
                              <input id="international-country" name="country" type="text" autoComplete="country-name"
                                  className="w-full border border-[#b8b8b2] bg-transparent px-4 py-3 outline-none placeholder:text-[#8a8a84] placeholder:font-[300] focus:border-[#222]" />
                          </div>
                          <div className="sm:col-span-2">
                              <label htmlFor="international-specialty" className="mb-1 block font-medium uppercase font-secondary text-sm">Specialty or service of interest</label>
                              <select id="international-specialty" name="specialty"
                                  className="w-full border border-[#b8b8b2] bg-transparent px-4 py-3 outline-none placeholder:text-[#8a8a84] placeholder:font-[300] focus:border-[#222]">
                                  <option value="">Please select (optional)</option>
                                  <option>Cardiology</option>
                                  <option>Cardiothoracic Surgery</option>
                                  <option>Orthopaedics</option>
                                  <option>Oncology</option>
                                  <option>Neurology</option>
                                  <option>Pulmonology</option>
                                  <option>Other / Not sure</option>
                              </select>
                          </div>
                          <div className="sm:col-span-2">
                              <label htmlFor="international-message" className="mb-1 block font-medium uppercase font-secondary text-sm">How can we help?</label>
                              <textarea id="international-message" name="message" rows={4} placeholder="Please share a brief, non-sensitive description of your enquiry."
                                  className="w-full border border-[#b8b8b2] bg-transparent px-4 py-3 outline-none placeholder:text-[#8a8a84] placeholder:font-[300] focus:border-[#222]"></textarea>
                          </div>
                      </div>
                      <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-secondary px-6 py-3.5 font-bold text-white transition hover:bg-red-700 sm:w-auto">
                          Send enquiry <i className="ti ti-arrow-right"></i>
                      </button>
                  </form>
              </div>
          </section>

          {/* Frequently asked questions */}
          <section className="relative bg-slate-200 py-8 lg:py-12 2xl:py-16">
              <div className="relative z-10 mx-auto grid w-[90%] max-w-7xl grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6 xl:gap-8">
                  <div className="space-y-6 lg:sticky lg:top-36 lg:col-span-5 lg:space-y-8 xl:space-y-12">
                      <div className="space-y-2 text-left lg:space-y-4 xl:space-y-6">
                          <h2 className="text-2xl font-bold leading-tight text-sky-600 md:text-3xl xl:text-4xl">Frequently Asked Questions</h2>
                          <p className="text-sm leading-relaxed text-gray-700 md:text-base lg:text-lg">
                              Find answers to common questions about planning your visit, consultations, medical visa support and services for international patients.
                          </p>
                      </div>
                      <div className="flex flex-col space-y-3 border-2 border-white bg-white/50 p-5 backdrop-blur-md lg:space-y-4 xl:space-y-6 lg:p-7 xl:p-10">
                          <div className="h-16 w-16 overflow-hidden rounded-full border border-white shadow-[0_0_20px_rgba(255,0,0,0.25)]">
                              <img src="/assets/images/author.jpg" alt="" aria-hidden="true" className="h-full w-full object-cover" />
                          </div>
                          <h3 className="text-xl font-bold text-tertiary lg:text-2xl">International patient support</h3>
                          <p className="text-base leading-relaxed text-gray-700 lg:text-lg">Need help planning your care journey? Send our team an enquiry and we’ll guide you on the next steps.</p>
                          <a href="#international-enquiry" className="inline-flex items-center justify-center gap-3 bg-secondary px-4 py-3 font-medium uppercase text-white transition-all duration-300 hover:bg-red-700 lg:px-6">
                              Send an enquiry <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>

                  <div className="space-y-3 lg:col-span-7 lg:pl-6 2xl:space-y-4 2xl:pl-10">
                      <details name="international-patient-faq" open className="group overflow-hidden border-2 border-white bg-white/50 backdrop-blur-md">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left sm:px-6">
                              <span className="text-base font-semibold text-gray-900 lg:text-xl">Can I speak with a doctor before travelling?</span>
                              <span className="shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out group-open:rotate-45"><i className="ti ti-plus"></i></span>
                          </summary>
                          <div className="px-5 pb-5 text-gray-600 sm:px-6">
                              <p>Pre-arrival tele-consultations or second-opinion requests can be made through the International Patient Desk. The team can explain the process and help coordinate a request with the appropriate doctor.</p>
                          </div>
                      </details>

                      <details name="international-patient-faq" className="group overflow-hidden border-2 border-white bg-white/50 backdrop-blur-md">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left sm:px-6">
                              <span className="text-base font-semibold text-gray-900 lg:text-xl">What medical records should I share?</span>
                              <span className="shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out group-open:rotate-45"><i className="ti ti-plus"></i></span>
                          </summary>
                          <div className="px-5 pb-5 text-gray-600 sm:px-6">
                              <p>Share relevant reports, investigation results, prescriptions and a brief medical history when requested. The team will guide you on how to provide records securely; please do not send sensitive medical documents through an unsecured enquiry form.</p>
                          </div>
                      </details>

                      <details name="international-patient-faq" className="group overflow-hidden border-2 border-white bg-white/50 backdrop-blur-md">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left sm:px-6">
                              <span className="text-base font-semibold text-gray-900 lg:text-xl">Can you help with a medical visa invitation letter?</span>
                              <span className="shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out group-open:rotate-45"><i className="ti ti-plus"></i></span>
                          </summary>
                          <div className="px-5 pb-5 text-gray-600 sm:px-6">
                              <p>Contact the International Patient Desk to ask about a Visa Invitation Letter (VIL) and supporting documentation. Visa decisions are made by the relevant authorities, and patients should confirm current requirements with the appropriate embassy or consulate.</p>
                          </div>
                      </details>

                      <details name="international-patient-faq" className="group overflow-hidden border-2 border-white bg-white/50 backdrop-blur-md">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left sm:px-6">
                              <span className="text-base font-semibold text-gray-900 lg:text-xl">Is airport pickup available for international patients?</span>
                              <span className="shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out group-open:rotate-45"><i className="ti ti-plus"></i></span>
                          </summary>
                          <div className="px-5 pb-5 text-gray-600 sm:px-6">
                              <p>Airport reception and transfer support may be arranged for international patients. Please confirm availability, eligibility, pickup details and any booking requirements with the team before finalizing your travel plans.</p>
                          </div>
                      </details>

                      <details name="international-patient-faq" className="group overflow-hidden border-2 border-white bg-white/50 backdrop-blur-md">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left sm:px-6">
                              <span className="text-base font-semibold text-gray-900 lg:text-xl">Can I get language interpretation during my visit?</span>
                              <span className="shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out group-open:rotate-45"><i className="ti ti-plus"></i></span>
                          </summary>
                          <div className="px-5 pb-5 text-gray-600 sm:px-6">
                              <p>Interpretation support can be requested in advance. Tell the team your preferred language—such as Arabic, French, Russian, Bengali or Swahili—so they can confirm what support is available for your visit.</p>
                          </div>
                      </details>

                      <details name="international-patient-faq" className="group overflow-hidden border-2 border-white bg-white/50 backdrop-blur-md">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left sm:px-6">
                              <span className="text-base font-semibold text-gray-900 lg:text-xl">Can you help arrange accommodation and special meals?</span>
                              <span className="shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out group-open:rotate-45"><i className="ti ti-plus"></i></span>
                          </summary>
                          <div className="px-5 pb-5 text-gray-600 sm:px-6">
                              <p>The team can guide you about nearby partner accommodation and available dietary options. Please share your preferences early and confirm current availability and arrangements directly with the hospital.</p>
                          </div>
                      </details>

                      <details name="international-patient-faq" className="group overflow-hidden border-2 border-white bg-white/50 backdrop-blur-md">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left sm:px-6">
                              <span className="text-base font-semibold text-gray-900 lg:text-xl">How do payments and international insurance work?</span>
                              <span className="shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out group-open:rotate-45"><i className="ti ti-plus"></i></span>
                          </summary>
                          <div className="px-5 pb-5 text-gray-600 sm:px-6">
                              <p>Contact the team to discuss accepted payment arrangements, foreign currency or wire transfer guidance, and coordination with your insurer. Coverage and reimbursement depend on your insurance policy and provider; please verify them before treatment.</p>
                          </div>
                      </details>

                      <details name="international-patient-faq" className="group overflow-hidden border-2 border-white bg-white/50 backdrop-blur-md">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left sm:px-6">
                              <span className="text-base font-semibold text-gray-900 lg:text-xl">What should I do if I need urgent medical attention?</span>
                              <span className="shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out group-open:rotate-45"><i className="ti ti-plus"></i></span>
                          </summary>
                          <div className="px-5 pb-5 text-gray-600 sm:px-6">
                              <p>Do not use this enquiry form for emergencies. Contact local emergency services or call The Mission Hospital directly at <a href="tel:+918687500500" className="font-semibold text-primary underline">+91 86875 00500</a>.</p>
                          </div>
                      </details>
                  </div>
              </div>
          </section>
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="international-patient-desk" />
    </>
  );
}
