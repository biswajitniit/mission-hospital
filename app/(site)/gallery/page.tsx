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

export default function GalleryPage() {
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
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">Gallery</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Hero Section */}
          <section className="relative overflow-hidden py-8 lg:py-12 2xl:py-16">
              <div className="absolute inset-0 h-[100%] -z-[1] bg-[linear-gradient(to_right,#0E4681_0%,#0080C6_50%,#0E4681_100%)]"></div>
              <div className="layer-tile opacity-25"></div>
              <div className="w-[90%] lg:max-w-4xl text-center mx-auto space-y-4 md:space-y-6 text-white">
                  <h1 className="text-2xl md:text-4xl xl:text-5xl font-bold">Moments That
                      Reflect Our Care</h1>
                  <p className="text-sm md:text-base lg:text-lg xl:text-xl mx-auto">From advanced medical facilities
                      to compassionate patient care, explore the moments that define our commitment to making a difference in
                      people's lives.</p>
              </div>
          </section>
          {/* // Hero Section */}

          {/* Gallery */}
          <section className="bg-white relative py-8 lg:py-12 2xl:py-16">
              <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                  <article data-gallery-id="infrastructure" role="button" tabIndex={0} aria-haspopup="dialog"
                      aria-label="Open Hospital Infrastructure gallery"
                      className="group relative isolate aspect-[4/3] cursor-pointer overflow-hidden bg-gray-200 text-left shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/70">
                      <img src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&amp;fit=crop&amp;w=900&amp;q=85"
                          alt="Modern hospital building and facilities" loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <h2 className="text-lg font-bold md:text-xl">Hospital Infrastructure</h2>
                          <p className="mt-1 text-sm text-white/80">4 Photos</p>
                      </div>
                  </article>
                  <article data-gallery-id="patient-care" role="button" tabIndex={0} aria-haspopup="dialog"
                      aria-label="Open Patient Care gallery"
                      className="group relative isolate aspect-[4/3] cursor-pointer overflow-hidden bg-gray-200 text-left shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/70">
                      <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&amp;fit=crop&amp;w=900&amp;q=85"
                          alt="Doctor caring for a patient" loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <h2 className="text-lg font-bold md:text-xl">Patient Care</h2>
                          <p className="mt-1 text-sm text-white/80">4 Photos</p>
                      </div>
                  </article>
                  <article data-gallery-id="medical-team" role="button" tabIndex={0} aria-haspopup="dialog"
                      aria-label="Open Our Medical Team gallery"
                      className="group relative isolate aspect-[4/3] cursor-pointer overflow-hidden bg-gray-200 text-left shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/70">
                      <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&amp;fit=crop&amp;w=900&amp;q=85"
                          alt="Healthcare professionals at work" loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <h2 className="text-lg font-bold md:text-xl">Our Medical Team</h2>
                          <p className="mt-1 text-sm text-white/80">4 Photos</p>
                      </div>
                  </article>
                  <article data-gallery-id="events" role="button" tabIndex={0} aria-haspopup="dialog"
                      aria-label="Open Events and Celebrations gallery"
                      className="group relative isolate aspect-[4/3] cursor-pointer overflow-hidden bg-gray-200 text-left shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/70">
                      <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&amp;fit=crop&amp;w=900&amp;q=85"
                          alt="Community health event" loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <h2 className="text-lg font-bold md:text-xl">Events &amp; Celebrations</h2>
                          <p className="mt-1 text-sm text-white/80">4 Photos</p>
                      </div>
                  </article>
                  <article data-gallery-id="behind-the-scenes" role="button" tabIndex={0} aria-haspopup="dialog"
                      aria-label="Open Behind the Scenes gallery"
                      className="group relative isolate aspect-[4/3] cursor-pointer overflow-hidden bg-gray-200 text-left shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/70">
                      <img src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&amp;fit=crop&amp;w=900&amp;q=85"
                          alt="Hospital staff working together" loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <h2 className="text-lg font-bold md:text-xl">Behind the Scenes</h2>
                          <p className="mt-1 text-sm text-white/80">4 Photos</p>
                      </div>
                  </article>
                  <article data-gallery-id="community-outreach" role="button" tabIndex={0} aria-haspopup="dialog"
                      aria-label="Open Community Outreach gallery"
                      className="group relative isolate aspect-[4/3] cursor-pointer overflow-hidden bg-gray-200 text-left shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/70">
                      <img src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&amp;fit=crop&amp;w=900&amp;q=85"
                          alt="Community health awareness programme" loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <h2 className="text-lg font-bold md:text-xl">Community Outreach</h2>
                          <p className="mt-1 text-sm text-white/80">4 Photos</p>
                      </div>
                  </article>
                  <article data-gallery-id="facilities" role="button" tabIndex={0} aria-haspopup="dialog"
                      aria-label="Open Advanced Facilities gallery"
                      className="group relative isolate aspect-[4/3] cursor-pointer overflow-hidden bg-gray-200 text-left shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/70">
                      <img src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&amp;fit=crop&amp;w=900&amp;q=85"
                          alt="Modern hospital corridor" loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <h2 className="text-lg font-bold md:text-xl">Advanced Facilities</h2>
                          <p className="mt-1 text-sm text-white/80">4 Photos</p>
                      </div>
                  </article>
                  <article data-gallery-id="health-awareness" role="button" tabIndex={0} aria-haspopup="dialog"
                      aria-label="Open Health Awareness gallery"
                      className="group relative isolate aspect-[4/3] cursor-pointer overflow-hidden bg-gray-200 text-left shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/70">
                      <img src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&amp;fit=crop&amp;w=900&amp;q=85"
                          alt="Medical professionals discussing healthcare" loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <h2 className="text-lg font-bold md:text-xl">Health Awareness</h2>
                          <p className="mt-1 text-sm text-white/80">4 Photos</p>
                      </div>
                  </article>
              </div>
          </section>
          {/* // Gallery */}

          <dialog id="gallery-modal"
              aria-labelledby="gallery-modal-title"
              className="m-0 h-screen w-screen max-h-none max-w-none rounded-none bg-white p-0 text-left shadow-2xl backdrop:bg-black/75">
              <div className="flex h-full min-h-0 flex-col">
                  <div className="flex items-center justify-between gap-4 border-b border-gray-200 px-4 py-3 md:px-6">
                      <div>
                          <h2 id="gallery-modal-title" className="text-lg font-bold text-primary md:text-xl"></h2>
                          <p id="gallery-modal-count" className="text-sm text-slate-600"></p>
                      </div>
                      <button type="button" id="gallery-modal-close" aria-label="Close gallery"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600 transition hover:bg-secondary hover:text-white">
                          <i className="ti ti-x" aria-hidden="true"></i>
                      </button>
                  </div>
                  <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)_112px] md:grid-cols-[minmax(0,1fr)_280px] md:grid-rows-1">
                      <div className="flex min-h-0 items-center justify-center bg-black p-2 md:p-4">
                          <img id="gallery-modal-image" className="h-full w-full object-contain" alt="" />
                      </div>
                      <div id="gallery-modal-thumbnails" aria-label="Gallery thumbnails"
                          className="flex min-h-0 gap-2 overflow-x-auto bg-gray-100 p-3 md:grid md:auto-rows-max md:grid-cols-2 md:content-start md:gap-3 md:overflow-y-auto md:overflow-x-hidden">
                      </div>
                  </div>
              </div>
          </dialog>
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="gallery" />
    </>
  );
}
