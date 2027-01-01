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

export default function BlogsPage() {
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
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">Blogs</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Latest blogs */}
          <section className="bg-white relative space-y-6 py-8 lg:space-y-8 lg:py-12 2xl:py-16">
              <div className="mx-auto w-[90%]">
                  <h1 className="text-2xl font-bold text-gray-900 md:text-3xl xl:text-4xl">Latest Blogs</h1>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600 md:text-base">
                      Health insights, expert guidance and the latest stories from The Mission Hospital.
                  </p>
              </div>
              <div className="mx-auto grid w-[90%] grid-cols-1 gap-5 xl:grid-cols-10 xl:gap-6">
                  <article className="overflow-hidden bg-[#f5f5f5] xl:col-span-4">
                      <img src="/assets/images/blog/b1.jpg"
                          alt="Health screening and preventive care at The Mission Hospital"
                          className="aspect-[4/3] w-full object-cover" loading="lazy" />
                      <div className="space-y-3 p-4 md:p-5">
                          <p className="flex items-center gap-2 text-sm text-gray-500">
                              <i className="ti ti-calendar-event text-secondary" aria-hidden="true"></i>
                              <time dateTime="2026-10-13">13 October 2026</time>
                          </p>
                          <h2 className="line-clamp-2 text-lg font-bold leading-snug text-gray-900 md:text-xl">
                              The Importance of Preventive Health Check-ups
                          </h2>
                          <p className="leading-relaxed">
                              Regular health screenings can help identify potential concerns early and support timely conversations with your doctor.
                          </p>
                          <a href="#"
                              className="inline-flex items-center text-sm font-medium uppercase text-secondary transition hover:text-primary hover:underline">
                              Read More <i className="ti ti-arrow-right ps-1" aria-hidden="true"></i>
                          </a>
                      </div>
                  </article>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:col-span-6 xl:gap-6">
                      <article className="overflow-hidden bg-[#f5f5f5]">
                          <img src="/assets/images/blog/b2.jpg" alt="Modern hospital technology supporting patient care"
                              className="aspect-[21/9] w-full object-cover" loading="lazy" />
                          <div className="space-y-3 p-4">
                              <p className="flex items-center gap-2 text-sm text-gray-500">
                                  <i className="ti ti-calendar-event text-secondary" aria-hidden="true"></i>
                                  <time dateTime="2026-10-08">8 October 2026</time>
                              </p>
                              <h2 className="line-clamp-1 text-base font-bold leading-snug text-gray-900 md:text-lg">
                                  How Modern Technology Is Transforming Patient Care
                              </h2>
                              <a href="#"
                                  className="inline-flex items-center text-sm font-medium uppercase text-secondary transition hover:text-primary hover:underline">
                                  Read More <i className="ti ti-arrow-right ps-1" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>

                      <article className="overflow-hidden bg-[#f5f5f5]">
                          <img src="/assets/images/blog/b3.jpg" alt="Heart health and cardiology care"
                              className="aspect-[21/9] w-full object-cover" loading="lazy" />
                          <div className="space-y-3 p-4">
                              <p className="flex items-center gap-2 text-sm text-gray-500">
                                  <i className="ti ti-calendar-event text-secondary" aria-hidden="true"></i>
                                  <time dateTime="2026-10-02">2 October 2026</time>
                              </p>
                              <h2 className="line-clamp-1 text-base font-bold leading-snug text-gray-900 md:text-lg">
                                  Everyday Steps for a Healthier Heart
                              </h2>
                              <a href="#"
                                  className="inline-flex items-center text-sm font-medium uppercase text-secondary transition hover:text-primary hover:underline">
                                  Read More <i className="ti ti-arrow-right ps-1" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>

                      <article className="overflow-hidden bg-[#f5f5f5]">
                          <img src="/assets/images/doctors/d1.jpg" alt="Doctor sharing expert health advice"
                              className="aspect-[21/9] w-full object-cover" loading="lazy" />
                          <div className="space-y-3 p-4">
                              <p className="flex items-center gap-2 text-sm text-gray-500">
                                  <i className="ti ti-calendar-event text-secondary" aria-hidden="true"></i>
                                  <time dateTime="2026-09-25">25 September 2026</time>
                              </p>
                              <h2 className="line-clamp-1 text-base font-bold leading-snug text-gray-900 md:text-lg">
                                  When Should You Speak to a Specialist?
                              </h2>
                              <a href="#"
                                  className="inline-flex items-center text-sm font-medium uppercase text-secondary transition hover:text-primary hover:underline">
                                  Read More <i className="ti ti-arrow-right ps-1" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>

                      <article className="overflow-hidden bg-[#f5f5f5]">
                          <img src="/assets/images/hospital-img.jpg" alt="The Mission Hospital in Durgapur"
                              className="aspect-[21/9] w-full object-cover" loading="lazy" />
                          <div className="space-y-3 p-4">
                              <p className="flex items-center gap-2 text-sm text-gray-500">
                                  <i className="ti ti-calendar-event text-secondary" aria-hidden="true"></i>
                                  <time dateTime="2026-09-18">18 September 2026</time>
                              </p>
                              <h2 className="line-clamp-1 text-base font-bold leading-snug text-gray-900 md:text-lg">
                                  A Patient-first Approach to Hospital Care
                              </h2>
                              <a href="#"
                                  className="inline-flex items-center text-sm font-medium uppercase text-secondary transition hover:text-primary hover:underline">
                                  Read More <i className="ti ti-arrow-right ps-1" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>
                  </div>
              </div>
          </section>
          {/* // Latest Blogs */}

          {/* Other Blogs */}
          <section className="py-8 lg:py-12 2xl:py-16 relative space-y-4 lg:space-y-6 bg-[#F3F6F7]">
              <div className="mx-auto grid w-[90%] grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 2xl:gap-12">
                  <div className="space-y-5 lg:col-span-2 lg:space-y-6">
                      <article className="grid overflow-hidden bg-white transition-shadow duration-300 hover:shadow-[0_4px_18px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/blog/b2.jpg" alt="Modern technology supporting patient care"
                              className="aspect-[5/3] h-full w-full object-cover md:aspect-[4/3]" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-3 p-5 md:p-6">
                              <span className="inline-flex rounded-2xl bg-gray-200 px-3 py-1.5 text-sm font-semibold text-primary">Hospital Care</span>
                              <h2 className="line-clamp-2 text-lg font-semibold text-gray-900 md:text-xl lg:text-2xl">How Modern Technology Is Transforming Patient Care</h2>
                              <p className="line-clamp-2">Explore how modern diagnostic tools help healthcare teams make informed decisions and support each patient's care journey.</p>
                              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                                  <span>By The Mission Hospital Editorial Team</span>
                                  <span aria-hidden="true">|</span>
                                  <time dateTime="2026-10-08">8 October 2026</time>
                              </div>
                              <a href="#" className="inline-flex items-center font-semibold text-secondary transition hover:text-primary hover:underline">
                                  READ MORE <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>

                      <article className="grid overflow-hidden bg-white transition-shadow duration-300 hover:shadow-[0_4px_18px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/blog/b3.jpg" alt="Heart health and cardiology care"
                              className="aspect-[5/3] h-full w-full object-cover md:aspect-[4/3]" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-3 p-5 md:p-6">
                              <span className="inline-flex rounded-2xl bg-gray-200 px-3 py-1.5 text-sm font-semibold text-primary">Cardiology</span>
                              <h2 className="line-clamp-2 text-lg font-semibold text-gray-900 md:text-xl lg:text-2xl">Everyday Steps for a Healthier Heart</h2>
                              <p className="line-clamp-2">Learn about everyday habits that support heart health and when it may be helpful to speak with a healthcare professional.</p>
                              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                                  <span>By The Cardiology Team</span>
                                  <span aria-hidden="true">|</span>
                                  <time dateTime="2026-10-02">2 October 2026</time>
                              </div>
                              <a href="#" className="inline-flex items-center font-semibold text-secondary transition hover:text-primary hover:underline">
                                  READ MORE <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>

                      <article className="grid overflow-hidden bg-white transition-shadow duration-300 hover:shadow-[0_4px_18px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/doctors/d1.jpg" alt="Doctor sharing expert health advice"
                              className="aspect-[5/3] h-full w-full object-cover md:aspect-[4/3]" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-3 p-5 md:p-6">
                              <span className="inline-flex rounded-2xl bg-gray-200 px-3 py-1.5 text-sm font-semibold text-primary">Health Tips</span>
                              <h2 className="line-clamp-2 text-lg font-semibold text-gray-900 md:text-xl lg:text-2xl">When Should You Speak to a Specialist?</h2>
                              <p className="line-clamp-2">Recognising when to seek specialist advice can help you get the right guidance for your health concerns.</p>
                              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                                  <span>By The Mission Hospital Medical Team</span>
                                  <span aria-hidden="true">|</span>
                                  <time dateTime="2026-09-25">25 September 2026</time>
                              </div>
                              <a href="#" className="inline-flex items-center font-semibold text-secondary transition hover:text-primary hover:underline">
                                  READ MORE <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>

                      <article className="grid overflow-hidden bg-white transition-shadow duration-300 hover:shadow-[0_4px_18px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/hospital-img.jpg" alt="The Mission Hospital in Durgapur"
                              className="aspect-[5/3] h-full w-full object-cover md:aspect-[4/3]" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-3 p-5 md:p-6">
                              <span className="inline-flex rounded-2xl bg-gray-200 px-3 py-1.5 text-sm font-semibold text-primary">Hospital Care</span>
                              <h2 className="line-clamp-2 text-lg font-semibold text-gray-900 md:text-xl lg:text-2xl">A Patient-first Approach to Hospital Care</h2>
                              <p className="line-clamp-2">Discover how compassionate communication and coordinated care can make a difference throughout a hospital visit.</p>
                              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                                  <span>By The Mission Hospital Editorial Team</span>
                                  <span aria-hidden="true">|</span>
                                  <time dateTime="2026-09-18">18 September 2026</time>
                              </div>
                              <a href="#" className="inline-flex items-center font-semibold text-secondary transition hover:text-primary hover:underline">
                                  READ MORE <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>

                      <article className="grid overflow-hidden bg-white transition-shadow duration-300 hover:shadow-[0_4px_18px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/blog/b1.jpg" alt="Preventive health screening"
                              className="aspect-[5/3] h-full w-full object-cover md:aspect-[4/3]" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-3 p-5 md:p-6">
                              <span className="inline-flex rounded-2xl bg-gray-200 px-3 py-1.5 text-sm font-semibold text-primary">Health Tips</span>
                              <h2 className="line-clamp-2 text-lg font-semibold text-gray-900 md:text-xl lg:text-2xl">Why Preventive Health Check-ups Matter</h2>
                              <p className="line-clamp-2">Regular check-ups are an opportunity to discuss your health and ask a qualified professional about recommended screening.</p>
                              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                                  <span>By The Mission Hospital Medical Team</span>
                                  <span aria-hidden="true">|</span>
                                  <time dateTime="2026-09-10">10 September 2026</time>
                              </div>
                              <a href="#" className="inline-flex items-center font-semibold text-secondary transition hover:text-primary hover:underline">
                                  READ MORE <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>

                      <article className="grid overflow-hidden bg-white transition-shadow duration-300 hover:shadow-[0_4px_18px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/specialities/icons/Cardiology.png" alt="Specialist healthcare services"
                              className="aspect-[5/3] h-full w-full bg-gray-50 object-contain p-5 md:aspect-[4/3]" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-3 p-5 md:p-6">
                              <span className="inline-flex rounded-2xl bg-gray-200 px-3 py-1.5 text-sm font-semibold text-primary">Specialist Care</span>
                              <h2 className="line-clamp-2 text-lg font-semibold text-gray-900 md:text-xl lg:text-2xl">Getting to Know Your Specialist Care Options</h2>
                              <p className="line-clamp-2">A guide to exploring specialist services and finding the right team to discuss your healthcare needs.</p>
                              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                                  <span>By The Mission Hospital Medical Team</span>
                                  <span aria-hidden="true">|</span>
                                  <time dateTime="2026-09-03">3 September 2026</time>
                              </div>
                              <a href="/specialities" className="inline-flex items-center font-semibold text-secondary transition hover:text-primary hover:underline">
                                  READ MORE <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>
                  </div>

                  <aside className="sticky top-36 h-fit bg-white p-5 md:p-6 shadow-[0_4px_10px_rgba(0,0,0,0.1)]">
                      <h2 className="border-b border-gray-200 pb-4 text-xl font-bold text-gray-900">SELECT CATEGORIES</h2>
                      <ul className="divide-y divide-gray-100">
                          <li>
                              <a href="#" className="flex items-center justify-between gap-4 py-4 text-gray-700 transition hover:text-primary">
                                  <b>Health Tips</b>
                                  <span className="rounded-full bg-gray-200 px-2.5 py-1 text-sm font-bold text-black">2</span>
                              </a>
                          </li>
                          <li>
                              <a href="#" className="flex items-center justify-between gap-4 py-4 text-gray-700 transition hover:text-primary">
                                  <b>Cardiology</b>
                                  <span className="rounded-full bg-gray-200 px-2.5 py-1 text-sm font-bold text-black">1</span>
                              </a>
                          </li>
                          <li>
                              <a href="#" className="flex items-center justify-between gap-4 py-4 text-gray-700 transition hover:text-primary">
                                  <b>Hospital Care</b>
                                  <span className="rounded-full bg-gray-200 px-2.5 py-1 text-sm font-bold text-black">2</span>
                              </a>
                          </li>
                          <li>
                              <a href="#" className="flex items-center justify-between gap-4 py-4 text-gray-700 transition hover:text-primary">
                                  <b>Specialist Care</b>
                                  <span className="rounded-full bg-gray-200 px-2.5 py-1 text-sm font-bold text-black">1</span>
                              </a>
                          </li>
                      </ul>
                  </aside>
              </div>
          </section>
          {/* // Other Blogs */}

          {/* CTA Section */}
          <section className="relative overflow-hidden bg-zinc-200 py-10 text-gray-900 lg:py-14 2xl:py-16">
              <img src="/assets/images/left-top.png" alt="" aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 w-32 md:w-48" />
              <img src="/assets/images/right-bottom.png" alt="" aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 w-32 md:w-48" />
              <div className="relative mx-auto flex w-[90%] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-3xl space-y-3">
                      <h2 className="text-2xl font-bold md:text-3xl xl:text-4xl">Looking for trusted healthcare guidance?</h2>
                      <p className="text-sm leading-relaxed text-gray-600 md:text-base lg:text-lg">
                          Explore our specialist services or get in touch with The Mission Hospital team to find the right next step for your care.
                      </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-3">
                      <a href="/specialities"
                          className="inline-flex items-center justify-center gap-2 bg-secondary px-5 py-3 font-medium text-white transition-all duration-300 hover:bg-red-700">
                          Explore Specialities <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i>
                      </a>
                      <a href="/contact-us"
                          className="inline-flex items-center justify-center gap-2 border border-primary px-5 py-3 font-medium text-primary transition-all duration-300 hover:bg-primary hover:text-white">
                          Contact Us <i className="ti ti-arrow-right text-lg leading-none" aria-hidden="true"></i>
                      </a>
                  </div>
              </div>
          </section>
          {/* // CTA Section */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="blogs" />
    </>
  );
}
