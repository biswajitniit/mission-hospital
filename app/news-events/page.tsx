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

export default function NewsEventsPage() {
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
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">News & Events</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Hero Section */}
          <section className="pt-8 lg:pt-12 2xl:pt-16 relative space-y-8 xl:space-y-12">
              <div className="w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 xl:gap-8">
                  <div className="space-y-6">
                      <span className="text-xl font-[300] text-secondary">NEWS &amp; EVENTS AT THE MISSION HOSPITAL</span>
                      <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800">Stories of Care, Innovation &amp; Community</h1>
                  </div>
                  <div className="space-y-6">
                      <p className="text-gray-700 text-xl italic mx-auto">Stay up to date with the latest from The Mission Hospital Durgapur. Explore hospital news, medical advancements, community outreach programmes and events that reflect our commitment to compassionate, patient-focused care.</p>
                  </div>
              </div>
          </section>
          {/* // Hero Section */}

          {/* Content Section */}
          <section className="relative space-y-8 py-8 lg:py-12 2xl:py-16">
              <div className="mx-auto w-[90%] 2xl:max-w-6xl space-y-6 lg:space-y-8">
                  <div className="flex flex-nowrap justify-start gap-2 overflow-x-auto border-b border-gray-200 pb-3 lg:gap-4 md:justify-center" role="tablist"
                      aria-label="Hospital news and media">
                      <button id="latest-news-tab" type="button" role="tab" aria-controls="latest-news" aria-selected="true"
                          className="tab-btn shrink-0 whitespace-nowrap border border-primary bg-primary 1x-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary hover:text-white md:px-6 md:text-base" data-tab="latest-news">Latest News</button>
                      <button id="press-releases-tab" type="button" role="tab" aria-controls="press-releases"
                          aria-selected="false"
                          className="tab-btn shrink-0 whitespace-nowrap border border-slate-300 bg-slate-100 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-primary hover:text-white md:px-6 md:text-base" data-tab="press-releases">Press Release</button>
                      <button id="events-tab" type="button" role="tab" aria-controls="events" aria-selected="false"
                          className="tab-btn shrink-0 whitespace-nowrap border border-slate-300 bg-slate-100 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-primary hover:text-white md:px-6 md:text-base" data-tab="events">Events</button>
                      <button id="videos-tab" type="button" role="tab" aria-controls="videos" aria-selected="false"
                          className="tab-btn shrink-0 whitespace-nowrap border border-slate-300 bg-slate-100 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-primary hover:text-white md:px-6 md:text-base" data-tab="videos">Videos</button>
                  </div>

                  <div id="latest-news" className="tab-content space-y-5 lg:space-y-6" role="tabpanel"
                      aria-labelledby="latest-news-tab">
                      <article className="grid overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/blog/b1.jpg" alt="Specialist medical care at The Mission Hospital"
                              className="aspect-[5/3] h-full w-full object-cover" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-4 p-5 md:p-7 lg:p-9">
                              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-gray-500">
                                  <span><i className="ti ti-calendar-event me-1 text-secondary" aria-hidden="true"></i>13 October 2026</span>
                                  <span><i className="ti ti-clock me-1 text-secondary" aria-hidden="true"></i>10:00 AM</span>
                              </p>
                              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Specialist Care, Close to Home</h2>
                              <p className="text-sm leading-relaxed text-gray-600 md:text-base">Discover how experienced specialists and coordinated hospital teams support patients with care across a wide range of medical needs.</p>
                              <a href="/specialities"
                                  className="inline-flex items-center font-semibold text-secondary transition hover:text-primary">
                                  Explore Our Specialities <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>
                      <article className="grid overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/blog/b2.jpg" alt="Modern hospital technology supporting patient care"
                              className="aspect-[5/3] h-full w-full object-cover" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-4 p-5 md:p-7 lg:p-9">
                              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-gray-500">
                                  <span><i className="ti ti-calendar-event me-1 text-secondary" aria-hidden="true"></i>8 October 2026</span>
                                  <span><i className="ti ti-clock me-1 text-secondary" aria-hidden="true"></i>11:30 AM</span>
                              </p>
                              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Technology That Supports Better Care</h2>
                              <p className="text-sm leading-relaxed text-gray-600 md:text-base">Learn how modern diagnostic and treatment facilities help the hospital’s care teams make informed decisions for every patient.</p>
                              <a href="/"
                                  className="inline-flex items-center font-semibold text-secondary transition hover:text-primary">
                                  About The Mission Hospital <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>
                      <article className="grid overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/blog/b3.jpg" alt="Doctors and healthcare professionals working together"
                              className="aspect-[5/3] h-full w-full object-cover" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-4 p-5 md:p-7 lg:p-9">
                              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-gray-500">
                                  <span><i className="ti ti-calendar-event me-1 text-secondary" aria-hidden="true"></i>2 October 2026</span>
                                  <span><i className="ti ti-clock me-1 text-secondary" aria-hidden="true"></i>2:00 PM</span>
                              </p>
                              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">A Team Focused on Every Patient</h2>
                              <p className="text-sm leading-relaxed text-gray-600 md:text-base">Meet the collaborative approach behind compassionate, patient-focused care at The Mission Hospital, Durgapur.</p>
                              <a href="doctors.html"
                                  className="inline-flex items-center font-semibold text-secondary transition hover:text-primary">
                                  Meet Our Doctors <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>
                  </div>

                  <div id="press-releases" className="tab-content hidden space-y-5 lg:space-y-6" role="tabpanel"
                      aria-labelledby="press-releases-tab" aria-hidden="true">
                      <article className="grid overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/hospital-img.jpg" alt="The Mission Hospital building in Durgapur"
                              className="aspect-[5/3] h-full w-full object-cover" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-4 p-5 md:p-7 lg:p-9">
                              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-gray-500">
                                  <span><i className="ti ti-calendar-event me-1 text-secondary" aria-hidden="true"></i>10 October 2026</span>
                                  <span><i className="ti ti-clock me-1 text-secondary" aria-hidden="true"></i>9:00 AM</span>
                              </p>
                              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">The Mission Hospital Reaffirms Its Commitment to Patient-Focused Care</h2>
                              <p className="text-sm leading-relaxed text-gray-600 md:text-base">The hospital continues to bring together specialist expertise, modern facilities and dedicated teams to support patients and their families.</p>
                              <a href="/"
                                  className="inline-flex items-center font-semibold text-secondary transition hover:text-primary hover:underline">
                                  Read More <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>
                      <article className="grid overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/specialities/icons/Cardiology.png" alt="Cardiology services at The Mission Hospital"
                              className="aspect-[5/3] h-full w-full object-cover bg-gray-50 p-5" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-4 p-5 md:p-7 lg:p-9">
                              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-gray-500">
                                  <span><i className="ti ti-calendar-event me-1 text-secondary" aria-hidden="true"></i>5 October 2026</span>
                                  <span><i className="ti ti-clock me-1 text-secondary" aria-hidden="true"></i>12:00 PM</span>
                              </p>
                              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Specialist Services for Complex Healthcare Needs</h2>
                              <p className="text-sm leading-relaxed text-gray-600 md:text-base">From heart care to other specialist services, multidisciplinary teams work together to guide patients through their care journey.</p>
                              <a href="/specialities"
                                  className="inline-flex items-center font-semibold text-secondary transition hover:text-primary">
                                  View Specialities <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>
                  </div>

                  <div id="events" className="tab-content hidden space-y-5 lg:space-y-6" role="tabpanel"
                      aria-labelledby="events-tab" aria-hidden="true">
                      <article className="grid overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/blog/b1.jpg" alt="Community health awareness and screening"
                              className="aspect-[5/3] h-full w-full object-cover" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-4 p-5 md:p-7 lg:p-9">
                              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-gray-500">
                                  <span><i className="ti ti-calendar-event me-1 text-secondary" aria-hidden="true"></i>18 October 2026</span>
                                  <span><i className="ti ti-clock me-1 text-secondary" aria-hidden="true"></i>10:00 AM – 2:00 PM</span>
                              </p>
                              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Community Health Awareness</h2>
                              <p className="text-sm leading-relaxed text-gray-600 md:text-base">Explore practical guidance on preventive health and learn when to seek advice from a qualified healthcare professional.</p>
                              <a href="/contact-us"
                                  className="inline-flex items-center font-semibold text-secondary transition hover:text-primary">
                                  Contact Us for Details <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>
                      <article className="grid overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
                          <img src="/assets/images/blog/b2.jpg" alt="Doctors sharing health information with the community"
                              className="aspect-[5/3] h-full w-full object-cover" loading="lazy" />
                          <div className="flex flex-col items-start justify-center gap-4 p-5 md:p-7 lg:p-9">
                              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-gray-500">
                                  <span><i className="ti ti-calendar-event me-1 text-secondary" aria-hidden="true"></i>24 October 2026</span>
                                  <span><i className="ti ti-clock me-1 text-secondary" aria-hidden="true"></i>11:00 AM – 1:00 PM</span>
                              </p>
                              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Meet the Experts: Health Education Session</h2>
                              <p className="text-sm leading-relaxed text-gray-600 md:text-base">A community-focused session bringing healthcare information closer to families, with an emphasis on informed, timely care.</p>
                              <a href="/contact-us"
                                  className="inline-flex items-center font-semibold text-secondary transition hover:text-primary">
                                  Contact Us for Details <i className="ti ti-arrow-right ms-2" aria-hidden="true"></i>
                              </a>
                          </div>
                      </article>
                  </div>

                  <div id="videos" className="tab-content hidden" role="tabpanel" aria-labelledby="videos-tab"
                      aria-hidden="true">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 2xl:gap-8">
                          <article className="overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)]">
                              <div className="aspect-video">
                                  <iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/QYkAeA1fNYQ"
                                      title="Robotic Heart Surgery at The Mission Hospital, Durgapur"
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                      referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
                              </div>
                              <h2 className="p-4 text-base font-semibold text-gray-900">Robotic Heart Surgery at The Mission Hospital</h2>
                          </article>
                          <article className="overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)]">
                              <div className="aspect-video">
                                  <iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/ufJXdjZTOao"
                                      title="Mission Hospital - Taking Robotic Surgery to the Next Level"
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                      referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
                              </div>
                              <h2 className="p-4 text-base font-semibold text-gray-900">Taking Robotic Surgery to the Next Level</h2>
                          </article>
                          <article className="overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)]">
                              <div className="aspect-video">
                                  <iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/DFZkDeFaUpA"
                                      title="The Mission Hospital Durgapur - One Extraordinary Team"
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                      referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
                              </div>
                              <h2 className="p-4 text-base font-semibold text-gray-900">One Extraordinary Team</h2>
                          </article>
                          <article className="overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)]">
                              <div className="aspect-video">
                                  <iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/b3iHPyT50ls"
                                      title="Senior Cardiac Surgeon at The Mission Hospital"
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                      referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"></iframe>
                              </div>
                              <h2 className="p-4 text-base font-semibold text-gray-900">Meet Our Senior Cardiac Surgeon</h2>
                          </article>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Content Section */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="news-events" />
    </>
  );
}
