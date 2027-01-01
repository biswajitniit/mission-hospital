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

export default function HealthPackagesPage() {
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
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">Health Packages</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          <section className="relative isolate overflow-hidden bg-[url('/assets/images/health_package_bg.webp')] bg-cover bg-center py-12 lg:py-16">
              {/* <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(14,70,129,0.82)_0%,rgba(0,128,198,0.72)_50%,rgba(14,70,129,0.82)_100%)]"></div> */}
              <div className="layer-tile opacity-50"></div>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" aria-hidden="true"></div>
              <div className="mx-auto w-[90%] space-y-4 text-white">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]">
                      <i className="ti ti-heart-rate-monitor" aria-hidden="true"></i>
                      Preventive care
                  </span>
                  <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Health Packages</h1>
                  <p className="max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
                      Thoughtful health check-ups to help you understand your wellbeing, assess important risk factors and plan your next steps with your care team.
                  </p>
                  <a href="#packages" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">
                      Explore packages <i className="ti ti-arrow-down" aria-hidden="true"></i>
                  </a>
              </div>
          </section>

          {/* Categories Wise Section */}
          <section className="bg-gray-50 py-10 lg:py-16">
              <div className="mx-auto w-[90%]">
                  {/* Section Heading */}
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
                      Condition Health Packages
                  </h2>

                  {/* Packages Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">

                      {/* Package 01 */}
                      <div className="group">
                          <div className="relative overflow-hidden rounded-2xl aspect-square border">
                              <img src="https://assets.afcdn.com/story/20241003/2270142_w1280h960c1cx640cy400cxt0cyt0cxb1280cyb800.jpg"
                                  alt="Vitamin Profile"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          </div>

                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 my-4">
                              Vitamin Profile
                          </h3>

                          <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-400 line-through">₹ 870</span>
                              <span className="bg-secondary text-white text-base font-semibold px-3 py-1 rounded-lg">
                                  ₹ 765 onwards
                              </span>
                          </div>
                      </div>

                      {/* Package 02 */}
                      <div className="group">
                          <div className="relative overflow-hidden rounded-2xl aspect-square border">
                              <img src="https://static.wixstatic.com/media/e1a4cd_f88ac546f0c64d41aa2cebd2d7ed1e62~mv2.png/v1/fill/w_1000%2Ch_667%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01/e1a4cd_f88ac546f0c64d41aa2cebd2d7ed1e62~mv2.png"
                                  alt="Thyroid Profile"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          </div>

                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 my-4">
                              Thyroid Profile
                          </h3>

                          <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-400 line-through">₹ 400</span>
                              <span className="bg-secondary text-white text-base font-semibold px-3 py-1 rounded-lg">
                                  ₹ 349 onwards
                              </span>
                          </div>
                      </div>

                      {/* Package 03 */}
                      <div className="group">
                          <div className="relative overflow-hidden rounded-2xl aspect-square border">
                              <img src="https://dft2fymcn9opj.cloudfront.net/Pictures/600xany/4/1/2/11412_Doctor-check-diabetes-from-finger-blood-sugar-level-with-finger-lancet.jpg"
                                  alt="Diabetes Screening"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                              {/* Offer Badge */}
                              <div className="absolute bottom-5 left-0 flex items-center text-white shadow-lg">
                                  <span className="bg-sky-600 text-lg font-bold px-3 py-2">
                                      30% OFF +
                                  </span>
                                  <span className="bg-sky-800 text-xs font-semibold uppercase px-3 py-2 leading-tight">
                                      Additional<br />10% OFF
                                  </span>
                              </div>
                          </div>

                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 my-4">
                              Diabetes Screening
                          </h3>

                          <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-400 line-through">₹ 330</span>
                              <span className="bg-secondary text-white text-base font-semibold px-3 py-1 rounded-lg">
                                  ₹ 290 onwards
                              </span>
                          </div>
                      </div>

                      {/* Package 04 */}
                      <div className="group">
                          <div className="relative overflow-hidden rounded-2xl aspect-square border">
                              <img src="https://www.drozdogan.com/images/news/polikistik-over-sendromu-pcos-belirtiler-tedavi-ve-yasam-tarzi-onerileri-694379-966-544.jpg"
                                  alt="PCOD Test"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                              {/* Offer Badge */}
                              <div className="absolute bottom-5 right-0 bg-sky-600 text-white text-xs font-medium px-3 py-2 rounded-l-lg">
                                  Only for 2nd or 3rd day<br />
                                  of menstrual cycle
                              </div>
                          </div>

                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 my-4">
                              PCOD Test
                          </h3>

                          <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-400 line-through">₹ 1490</span>
                              <span className="bg-secondary text-white text-base font-semibold px-3 py-1 rounded-lg">
                                  ₹ 1299 onwards
                              </span>
                          </div>
                      </div>

                      {/* Package 05 */}
                      <div className="group">
                          <div className="relative overflow-hidden rounded-2xl aspect-square border">
                              <img src="https://www.oxfordgutandliver.co.uk/media/hy5dubte/abnormal-liver-blood-tests.jpg?anchor=center&height=604&mode=crop&rnd=132410522278600000&width=960"
                                  alt="Liver Function Test"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          </div>

                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 my-4">
                              Liver Function Test
                          </h3>

                          <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-400 line-through">₹ 570</span>
                              <span className="bg-secondary text-white text-base font-semibold px-3 py-1 rounded-lg">
                                  ₹ 499 onwards
                              </span>
                          </div>
                      </div>

                      {/* Package 06 */}
                      <div className="group">
                          <div className="relative overflow-hidden rounded-2xl aspect-square border">
                              <img src="https://images.news18.com/news18marathi/uploads/2026/03/kidney-7-2026-03-3878531c78202bd97af86f46f04144e1-1200x800.jpg?im=Resize%2Cwidth%3D3840%2Caspect%3Dfit%2Ctype%3Dnormal"
                                  alt="Kidney Function Test"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          </div>

                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 my-4">
                              Kidney Function Test
                          </h3>

                          <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-400 line-through">₹ 400</span>
                              <span className="bg-secondary text-white text-base font-semibold px-3 py-1 rounded-lg">
                                  ₹ 350 onwards
                              </span>
                          </div>
                      </div>

                      {/* Package 07 */}
                      <div className="group">
                          <div className="relative overflow-hidden rounded-2xl aspect-square border">
                              <img src="https://static.wixstatic.com/media/e1a4cd_f88ac546f0c64d41aa2cebd2d7ed1e62~mv2.png/v1/fill/w_1000%2Ch_667%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01/e1a4cd_f88ac546f0c64d41aa2cebd2d7ed1e62~mv2.png"
                                  alt="Advanced Thyroid Care"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          </div>

                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 my-4">
                              Advanced Thyroid Care
                          </h3>

                          <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-400 line-through">₹ 560</span>
                              <span className="bg-secondary text-white text-base font-semibold px-3 py-1 rounded-lg">
                                  ₹ 493 onwards
                              </span>
                          </div>
                      </div>

                      {/* Package 08 */}
                      <div className="group">
                          <div className="relative overflow-hidden rounded-2xl aspect-square border">
                              <img src="https://www.netpharmacy.co.nz/cdn/shop/products/nutralife-fish-oil-1500mg-plus-vitamin-d-300-capsules.png?v=1748232509&width=1200"
                                  alt="Vitamin D Test"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          </div>

                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 my-4">
                              Vitamin D Test
                          </h3>

                          <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-400 line-through">₹ 1610</span>
                              <span className="bg-secondary text-white text-base font-semibold px-3 py-1 rounded-lg">
                                  ₹ 1400 onwards
                              </span>
                          </div>
                      </div>

                  </div>
              </div>
          </section>

          <section id="packages" className="bg-white py-10 lg:py-16">
              <div className="mx-auto w-[90%]">
                  <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                      <div className="max-w-2xl">
                          <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Choose your check-up</span>
                          <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Explore our health packages</h2>
                          <p className="mt-2 leading-7">Package scope, recommended tests and current pricing can vary. Open a package to review its focus areas and send an enquiry.</p>
                      </div>
                      <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                          <i className="ti ti-info-circle text-lg" aria-hidden="true"></i>
                          Ask us for current pricing and offers
                      </p>
                  </div>

                  <div id="package-card-grid" className="grid gap-5 lg:gap-8 sm:grid-cols-2 lg:grid-cols-4" aria-label="Health package options">
                      <article className="flex h-full flex-col overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-package-description="Heart-focused screening to assess key risk markers and support better understanding of your heart health." data-package-original-price="₹2,499" data-package-price="₹1,999">
                          <img src="https://images.unsplash.com/photo-1460672985063-6764ac8b9c74?auto=format&amp;fit=crop&amp;w=800&amp;h=600&amp;q=80" alt="Anatomical heart model" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                          <div className="flex flex-1 flex-col gap-4 p-5">
                              <div>
                                  <span className="text-xs font-bold uppercase tracking-wider text-primary">Cardiac wellness</span>
                                  <h3 className="mt-1 min-h-14 text-xl font-bold text-gray-900">Healthy Heart Package</h3>
                              </div>
                              <ul className="hidden" aria-label="Package focus areas">
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Heart health assessment</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Key cardiac risk markers</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Screening focus tailored to heart wellness</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Cardiovascular risk discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Heart-health follow-up guidance</span></li>
                              </ul>
                              <div className="mt-auto border-t border-gray-100 pt-4">
                                  <div className="flex items-end justify-between gap-3">
                                      <div><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Price*</p><p className="text-sm text-gray-500 line-through">₹2,499</p></div>
                                      <div className="text-right"><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Discount price*</p><p className="font-bold text-primary">₹1,999</p></div>
                                  </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-medium p-2 transition-all duration-300" data-package="heart">View Details <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 border border-tertiary p-2 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" data-package="heart">Book Now <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                              </div>
                          </div>
                      </article>
                      <article className="flex h-full flex-col overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-package-description="A comprehensive health assessment to review overall wellbeing and identify potential health risks." data-package-original-price="₹1,999" data-package-price="₹1,599">
                          <img src="https://images.unsplash.com/photo-1631815587646-b85a1bb027e1?auto=format&amp;fit=crop&amp;w=800&amp;h=600&amp;q=80" alt="Blood pressure screening during a health check" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                          <div className="flex flex-1 flex-col gap-4 p-5">
                              <div><span className="text-xs font-bold uppercase tracking-wider text-primary">Whole-body wellness</span><h3 className="mt-1 min-h-14 text-xl font-bold text-gray-900">Wellness 360 Health Check Package</h3></div>
                              <ul className="hidden" aria-label="Package focus areas">
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Overall wellbeing assessment</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Preventive health review</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Potential health risk assessment</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>General health priorities</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Preventive care guidance</span></li>
                              </ul>
                              <div className="mt-auto border-t border-gray-100 pt-4"><div className="flex items-end justify-between gap-3"><div><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Price*</p><p className="text-sm text-gray-500 line-through">₹1,999</p></div><div className="text-right"><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Discount price*</p><p className="font-bold text-primary">₹1,599</p></div></div></div>
                              <div className="grid grid-cols-2 gap-2">
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-medium p-2 transition-all duration-300" data-package="wellness">View Details <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 border border-tertiary p-2 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" data-package="wellness">Book Now <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                              </div>
                          </div>
                      </article>
                      <article className="flex h-full flex-col overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-package-description="Focused screening options across selected specialties and health concerns. Ask the hospital team which screening option best matches your needs." data-package-original-price="₹1,499" data-package-price="₹1,199">
                          <img src="https://images.unsplash.com/photo-1614935151651-0bea6508db6b?auto=format&amp;fit=crop&amp;w=800&amp;h=600&amp;q=80" alt="Laboratory screening and sample analysis" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                          <div className="flex flex-1 flex-col gap-4 p-5">
                              <div><span className="text-xs font-bold uppercase tracking-wider text-primary">Focused screening</span><h3 className="mt-1 min-h-14 text-xl font-bold text-gray-900">Special Screening Packages</h3></div>
                              <ul className="hidden" aria-label="Package focus areas">
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Renal / kidney screening</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Diabetes screening</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Rheumatology screening</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Urology screening</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Liver screening</span></li>
                                  <li data-package-item className="hidden"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Spine screening</span></li>
                                  <li data-package-item className="hidden"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Stroke-risk screening</span></li>
                                  <li><button type="button" className="package-details-button text-xs uppercase font-semibold text-primary hover:text-secondary hover:underline" data-package="screening">+2 more</button></li>
                              </ul>
                              <div className="mt-auto border-t border-gray-100 pt-4"><div className="flex items-end justify-between gap-3"><div><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Price*</p><p className="text-sm text-gray-500 line-through">₹1,499</p></div><div className="text-right"><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Discount price*</p><p className="font-bold text-primary">₹1,199</p></div></div></div>
                              <div className="grid grid-cols-2 gap-2">
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-medium p-2 transition-all duration-300" data-package="screening">View Details <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 border border-tertiary p-2 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" data-package="screening">Book Now <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                              </div>
                          </div>
                      </article>
                      <article className="flex h-full flex-col overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-package-description="Ask the hospital team about the availability of diabetes-focused screening and which options may suit your health needs." data-package-original-price="₹1,299" data-package-price="₹999">
                          <img src="https://images.unsplash.com/photo-1684156486280-ff59f07fc5bb?auto=format&amp;fit=crop&amp;w=800&amp;h=600&amp;q=80" alt="Blood glucose testing with a glucometer" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                          <div className="flex flex-1 flex-col gap-4 p-5">
                              <div><span className="text-xs font-bold uppercase tracking-wider text-primary">Diabetes health</span><h3 className="mt-1 min-h-14 text-xl font-bold text-gray-900">Diabetes Screening Enquiry</h3></div>
                              <ul className="hidden" aria-label="Package focus areas">
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Diabetes risk screening discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Relevant health history review</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Clinician-guided screening needs</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Risk-factor and prevention discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Follow-up guidance</span></li>
                              </ul>
                              <div className="mt-auto border-t border-gray-100 pt-4"><div className="flex items-end justify-between gap-3"><div><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Price*</p><p className="text-sm text-gray-500 line-through">₹1,299</p></div><div className="text-right"><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Discount price*</p><p className="font-bold text-primary">₹999</p></div></div></div>
                              <div className="grid grid-cols-2 gap-2">
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-medium p-2 transition-all duration-300" data-package="diabetes">View Details <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 border border-tertiary p-2 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" data-package="diabetes">Book Now <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                              </div>
                          </div>
                      </article>
                      <article className="flex h-full flex-col overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-package-description="Enquire about kidney-health screening options and discuss appropriate next steps with the hospital team." data-package-original-price="₹1,599" data-package-price="₹1,299">
                          <img src="https://images.unsplash.com/photo-1559757175-053139280de2?auto=format&amp;fit=crop&amp;w=800&amp;h=600&amp;q=80" alt="Kidney anatomy model" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                          <div className="flex flex-1 flex-col gap-4 p-5">
                              <div><span className="text-xs font-bold uppercase tracking-wider text-primary">Kidney health</span><h3 className="mt-1 min-h-14 text-xl font-bold text-gray-900">Kidney Health Screening Enquiry</h3></div>
                              <ul className="hidden" aria-label="Package focus areas">
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Kidney health screening discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Relevant health history review</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Clinician-guided screening needs</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Risk-factor discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Follow-up guidance</span></li>
                              </ul>
                              <div className="mt-auto border-t border-gray-100 pt-4"><div className="flex items-end justify-between gap-3"><div><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Price*</p><p className="text-sm text-gray-500 line-through">₹1,599</p></div><div className="text-right"><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Discount price*</p><p className="font-bold text-primary">₹1,299</p></div></div></div>
                              <div className="grid grid-cols-2 gap-2">
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-medium p-2 transition-all duration-300" data-package="kidney">View Details <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 border border-tertiary p-2 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" data-package="kidney">Book Now <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                              </div>
                          </div>
                      </article>
                      <article className="flex h-full flex-col overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-package-description="Ask whether a rheumatology-focused screening option is available and suitable for you." data-package-original-price="₹1,899" data-package-price="₹1,499">
                          <img src="https://images.unsplash.com/photo-1768839722722-b1b2cb93c71d?auto=format&amp;fit=crop&amp;w=800&amp;h=600&amp;q=80" alt="Person experiencing elbow joint pain" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                          <div className="flex flex-1 flex-col gap-4 p-5">
                              <div><span className="text-xs font-bold uppercase tracking-wider text-primary">Joint and autoimmune health</span><h3 className="mt-1 min-h-14 text-xl font-bold text-gray-900">Rheumatology Screening Enquiry</h3></div>
                              <ul className="hidden" aria-label="Package focus areas">
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Joint and mobility concerns</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Relevant health history review</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Clinician-guided screening needs</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Symptoms and risk discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Follow-up guidance</span></li>
                              </ul>
                              <div className="mt-auto border-t border-gray-100 pt-4"><div className="flex items-end justify-between gap-3"><div><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Price*</p><p className="text-sm text-gray-500 line-through">₹1,899</p></div><div className="text-right"><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Discount price*</p><p className="font-bold text-primary">₹1,499</p></div></div></div>
                              <div className="grid grid-cols-2 gap-2">
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-medium p-2 transition-all duration-300" data-package="rheumatology">View Details <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 border border-tertiary p-2 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" data-package="rheumatology">Book Now <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                              </div>
                          </div>
                      </article>
                      <article className="flex h-full flex-col overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-package-description="Enquire about urology screening options and discuss your concerns with the hospital team." data-package-original-price="₹1,799" data-package-price="₹1,399">
                          <img src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&amp;fit=crop&amp;w=800&amp;h=600&amp;q=80" alt="Doctor consulting with a patient" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                          <div className="flex flex-1 flex-col gap-4 p-5">
                              <div><span className="text-xs font-bold uppercase tracking-wider text-primary">Urological health</span><h3 className="mt-1 min-h-14 text-xl font-bold text-gray-900">Urology Screening Enquiry</h3></div>
                              <ul className="hidden" aria-label="Package focus areas">
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Urological health discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Relevant health history review</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Clinician-guided screening needs</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Symptoms and risk discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Follow-up guidance</span></li>
                              </ul>
                              <div className="mt-auto border-t border-gray-100 pt-4"><div className="flex items-end justify-between gap-3"><div><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Price*</p><p className="text-sm text-gray-500 line-through">₹1,799</p></div><div className="text-right"><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Discount price*</p><p className="font-bold text-primary">₹1,399</p></div></div></div>
                              <div className="grid grid-cols-2 gap-2">
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-medium p-2 transition-all duration-300" data-package="urology">View Details <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 border border-tertiary p-2 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" data-package="urology">Book Now <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                              </div>
                          </div>
                      </article>
                      <article className="flex h-full flex-col overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" data-package-description="Ask the hospital team about liver-focused screening availability and appropriate care options." data-package-original-price="₹1,699" data-package-price="₹1,299">
                          <img src="https://images.unsplash.com/photo-1615461066159-fea0960485d5?auto=format&amp;fit=crop&amp;w=800&amp;h=600&amp;q=80" alt="Blood sample collection for liver screening" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                          <div className="flex flex-1 flex-col gap-4 p-5">
                              <div><span className="text-xs font-bold uppercase tracking-wider text-primary">Liver health</span><h3 className="mt-1 min-h-14 text-xl font-bold text-gray-900">Liver Health Screening Enquiry</h3></div>
                              <ul className="hidden" aria-label="Package focus areas">
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Liver health screening discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Relevant health history review</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Clinician-guided screening needs</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Risk-factor discussion</span></li>
                                  <li data-package-item className="flex items-start gap-2"><i className="ti ti-arrow-right mt-0.5 shrink-0 text-primary" aria-hidden="true"></i><span>Follow-up guidance</span></li>
                              </ul>
                              <div className="mt-auto border-t border-gray-100 pt-4"><div className="flex items-end justify-between gap-3"><div><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Price*</p><p className="text-sm text-gray-500 line-through">₹1,699</p></div><div className="text-right"><p className="text-xs font-medium uppercase tracking-wide text-gray-500">Discount price*</p><p className="font-bold text-primary">₹1,299</p></div></div></div>
                              <div className="grid grid-cols-2 gap-2">
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white font-medium p-2 transition-all duration-300" data-package="liver">View Details <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                                  <button type="button" className="package-details-button text-xs uppercase flex items-center justify-center gap-1 border border-tertiary p-2 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" data-package="liver">Book Now <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i></button>
                              </div>
                          </div>
                      </article>
                  </div>
                  <button type="button" id="load-more-packages" className="mx-auto mt-8 flex w-fit items-center justify-center gap-2 rounded-lg bg-secondary px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2" aria-controls="package-card-grid" hidden>
                      Load More <i className="ti ti-arrow-down" aria-hidden="true"></i>
                  </button>
                  <p id="package-load-status" className="sr-only" role="status" aria-live="polite"></p>
                  <div className="mt-8 rounded-xl border border-blue-100 bg-white p-5 leading-6">
                      <p><strong className="text-gray-900">Please note:</strong> The prices and discounts shown are editable sample placeholders and are not confirmed hospital prices. These cards show health-screening areas to enquire about and are not confirmation that each is currently offered as a package. Listed focus areas are not a guaranteed test list. Please confirm availability, inclusions, clinical suitability, price and any current discount with the hospital before booking.</p>
                  </div>
              </div>
          </section>

          {/* Health Package FAQs */}
          <section className="py-8 lg:py-12 2xl:py-16 relative bg-slate-100">
              <div className="mx-auto w-[90%] relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 xl:gap-8 items-start">
                  <div className="lg:col-span-5 space-y-6 lg:space-y-8 xl:space-y-12 sticky top-36">
                      <div className="space-y-2 lg:space-y-4 xl:space-y-6 text-left">
                          <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-sky-600 leading-tight">Health Package FAQs</h2>
                          <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                              Find answers about package prices, screening options, inclusions, preparation and booking.
                          </p>
                      </div>
                      <div className="bg-white/50 backdrop-blur-md border-2 border-white p-5 lg:p-7 xl:p-10 space-y-3 lg:space-y-4 xl:space-y-6 flex flex-col">
                          <div className="overflow-hidden w-16 h-16 rounded-full border border-white shadow-[0_0_20px_rgba(255,0,0,0.25)]">
                              <img src="/assets/images/author.jpg" alt="Health package support" className="w-full h-full object-cover" />
                          </div>
                          <h2 className="text-tertiary font-bold text-xl lg:text-2xl">Need help choosing?</h2>
                          <p className="text-lg">Call our team to confirm package availability, current pricing and booking details.</p>
                          <a href="tel:+918687500500" className="inline-flex items-center justify-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium lg:px-6 px-4 py-3 transition-all duration-300">
                              Call the hospital <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>

                  <div className="lg:col-span-7 2xl:space-y-4 space-y-3 2xl:pl-10 lg:pl-6">

                      {/* FAQ 1 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button" className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Are the prices shown on this page confirmed hospital prices?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out rotate-45">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-[200px] opacity-100 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  No. The prices shown are sample placeholders for editing and are not confirmed hospital prices. Please call the hospital team to check the current price and any available offers.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 2 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Are all the listed screening options available as packages?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Availability can vary. The screening cards are options to enquire about and do not confirm that each is currently offered as a package. Please check with the hospital before planning your visit.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 3 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Do the focus areas show every test included in a package?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  No. The focus areas are general descriptions, not a confirmed test list. Contact the hospital team to confirm the exact investigations and inclusions for the package you are considering.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 4 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  How do I know which health check is suitable for me?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Suitability depends on your health, history and needs. Discuss your options with a qualified clinician, who can advise whether a screening package or specific investigations are appropriate for you.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 5 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Do I need to prepare before a health check?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Preparation instructions depend on the package and investigations. Ask the hospital team for instructions, such as whether fasting is required, before your visit.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 6 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can I enquire about a specific screening option?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes. Call the hospital team and mention the screening option you are interested in. They can confirm whether it is available and explain the current inclusions.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 7 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Are discounts or offers available for health packages?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Offers may change over time and are not guaranteed by the sample prices on this page. Contact the hospital team for current offers and eligibility details.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 8 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  How can I confirm a package or arrange a booking?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Call the hospital team to confirm package availability, price, inclusions and booking arrangements before visiting.
                              </p>
                          </div>
                      </div>

                  </div>

              </div>
          </section>
          {/* // Health Package FAQs */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="health-packages" />
    </>
  );
}
