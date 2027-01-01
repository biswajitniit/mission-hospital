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

export default function ContactUsPage() {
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
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">Contact Us</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Contact Information */}
          <section className="relative overflow-hidden py-10 lg:py-14 2xl:py-16">
              {/* Background */}
              <img src="/assets/images/hospital-img.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-slate-900/40"></div>

              <div className="relative z-10 mx-auto w-[90%]">
                  {/* Heading */}
                  <div className="mx-auto mb-8 max-w-2xl text-center text-white lg:mb-10">
                      <h1 className="text-3xl font-bold lg:text-4xl">Contact Us</h1>
                      <p className="mt-4 text-sm font-medium leading-6 lg:text-base">We would love to hear from you! Please fill in the required details and our team will get in touch with you.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
                      {/* Contact Details Card */}
                      <div className="rounded-3xl bg-white/85 py-8 shadow-lg backdrop-blur-md lg:col-span-5">
                          <h2 className="px-6 text-2xl font-semibold text-gray-800 lg:px-8 lg:text-3xl">Contact Details</h2>

                          {/* Phone */}
                          <div className="mt-6 flex gap-4 border-b border-gray-300 px-6 pb-5 lg:px-8">
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-white"><i className="ti ti-phone-filled text-xl"></i></span>
                              <div>
                                  <h3 className="text-lg font-semibold text-gray-700">Phone Number</h3>
                                  <a href="tel:+918687500500" className="mt-1 block text-black hover:text-secondary">+91 86875 00500 <span className="text-xs">(Appointment)</span></a>
                                  <a href="tel:+919800881600" className="block text-black hover:text-secondary">+91 98008 81600 <span className="text-xs">(Emergency)</span></a>
                                  <a href="tel:+919800885000" className="block text-black hover:text-secondary">+91 98008 85000 <span className="text-xs">(Ambulance)</span></a>
                              </div>
                          </div>

                          {/* Email */}
                          <div className="flex gap-4 border-b border-gray-300 px-6 py-5 lg:px-8">
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-white"><i className="ti ti-mail-filled text-xl"></i></span>
                              <div className="min-w-0">
                                  <h3 className="text-lg font-semibold text-gray-700">E-mail</h3>
                                  <a href="mailto:info@themissionhospital.com" className="mt-1 block break-all text-black hover:text-secondary">info@themissionhospital.com</a>
                              </div>
                          </div>

                          {/* Follow us */}
                          <div className="flex gap-4 px-6 pt-5 lg:px-8">
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-white"><i className="ti ti-share text-xl"></i></span>
                              <div>
                                  <h3 className="text-lg font-semibold text-gray-700">Follow us</h3>
                                  <div className="mt-1 flex gap-3 text-2xl text-black">
                                      <a href="#" aria-label="Facebook" className="text-black hover:text-secondary"><i className="ti ti-brand-facebook-filled"></i></a>
                                      <a href="#" aria-label="X" className="text-black hover:text-secondary"><i className="ti ti-brand-x"></i></a>
                                      <a href="#" aria-label="Instagram" className="text-black hover:text-secondary"><i className="ti ti-brand-instagram"></i></a>
                                      <a href="#" aria-label="YouTube" className="text-black hover:text-secondary"><i className="ti ti-brand-youtube-filled"></i></a>
                                  </div>
                              </div>
                          </div>
                      </div>

                      {/* Form Card */}
                      <div className="rounded-3xl bg-white/85 p-6 shadow-lg backdrop-blur-md sm:p-8 lg:col-span-7 lg:px-12">
                          {/* Tabs */}
                          <div className="mb-6 flex justify-center gap-3" role="tablist">
                              <button type="button" className="contact-tab rounded-full border border-secondary bg-secondary px-5 py-2.5 text-sm font-semibold text-white" data-tab="enquiry" role="tab" aria-selected="true">Enquiry</button>
                              <button type="button" className="contact-tab rounded-full border border-gray-800 px-5 py-2.5 text-sm font-semibold text-gray-800" data-tab="feedback" role="tab" aria-selected="false">Feedback</button>
                              <button type="button" className="contact-tab rounded-full border border-gray-800 px-5 py-2.5 text-sm font-semibold text-gray-800" data-tab="others" role="tab" aria-selected="false">Others</button>
                          </div>

                          {/* Enquiry */}
                          <form action="" method="post" className="contact-panel grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2" data-panel="enquiry">
                              <div>
                                  <label htmlFor="enq-name" className="block font-medium text-gray-700">Name *</label>
                                  <input id="enq-name" name="name" type="text" required placeholder="Enter Your Name" className="w-full border-b border-gray-500 bg-transparent py-2 text-sm outline-none placeholder:text-gray-500 focus:border-secondary" />
                              </div>
                              <div>
                                  <label htmlFor="enq-email" className="block font-medium text-gray-700">E-mail</label>
                                  <input id="enq-email" name="email" type="email" placeholder="Enter Your E-mail" className="w-full border-b border-gray-500 bg-transparent py-2 text-sm outline-none placeholder:text-gray-500 focus:border-secondary" />
                              </div>
                              <div>
                                  <label htmlFor="enq-phone" className="block font-medium text-gray-700">Mobile No. *</label>
                                  <div className="flex items-center border-b border-gray-500 focus-within:border-secondary">
                                      <select name="country_code" aria-label="Country code" className="bg-transparent py-2 pr-1 text-sm outline-none" defaultValue="+91">
                                          <option value="+91">🇮🇳 +91</option>
                                          <option value="+880">🇧🇩 +880</option>
                                          <option value="+977">🇳🇵 +977</option>
                                          <option value="+975">🇧🇹 +975</option>
                                          <option value="+971">🇦🇪 +971</option>
                                          <option value="+44">🇬🇧 +44</option>
                                          <option value="+1">🇺🇸 +1</option>
                                      </select>
                                      <input id="enq-phone" name="phone" type="tel" required placeholder="Enter Your Phone Number" className="w-full min-w-0 bg-transparent py-2 pl-2 text-sm outline-none placeholder:text-gray-500" />
                                  </div>
                              </div>
                              <div>
                                  <label htmlFor="enq-purpose" className="block font-medium text-gray-700">Purpose *</label>
                                  <select id="enq-purpose" name="purpose" required className="w-full border-b border-gray-500 bg-transparent py-2 text-sm outline-none focus:border-secondary" defaultValue="">
                                      <option value="" disabled>Select Purpose</option>
                                      <option>Normal Query</option>
                                      <option>Request An Appointment</option>
                                      <option>Request Your Bill</option>
                                      <option>Health Check-up Package</option>
                                      <option>International Patient Enquiry</option>
                                  </select>
                              </div>
                              <div className="sm:col-span-2">
                                  <label htmlFor="enq-message" className="mb-2 block font-medium text-gray-700">Your Message *</label>
                                  <textarea id="enq-message" name="message" rows={4} required placeholder="Enter Your Message Here" className="w-full resize-none rounded-xl border border-gray-500 bg-white px-5 py-3 text-sm outline-none placeholder:text-gray-500 focus:border-secondary"></textarea>
                              </div>
                              <div className="text-center sm:col-span-2">
                                  <button type="submit" className="rounded-full bg-secondary px-14 py-3 text-sm font-semibold text-white transition hover:bg-red-700">Submit</button>
                              </div>
                          </form>

                          {/* Feedback */}
                          <form action="" method="post" className="contact-panel hidden grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2" data-panel="feedback">
                              <div className="sm:col-span-2">
                                  <label htmlFor="fb-message" className="mb-2 block font-medium text-gray-700">Feedback *</label>
                                  <textarea id="fb-message" name="feedback" rows={4} required placeholder="Tell us about your experience" className="w-full resize-none rounded-xl border border-gray-500 bg-white px-5 py-3 text-sm outline-none placeholder:text-gray-500 focus:border-secondary"></textarea>
                              </div>
                              <label className="flex items-center gap-2 text-sm text-gray-700 sm:col-span-2">
                                  <input type="checkbox" name="respond" className="h-4 w-4 accent-secondary" /> I want The Mission Hospital team to respond to my feedback
                              </label>
                              <div>
                                  <label htmlFor="fb-name" className="block font-medium text-gray-700">Name *</label>
                                  <input id="fb-name" name="name" type="text" required placeholder="Enter Your Name" className="w-full border-b border-gray-500 bg-transparent py-2 text-sm outline-none placeholder:text-gray-500 focus:border-secondary" />
                              </div>
                              <div>
                                  <label htmlFor="fb-phone" className="block font-medium text-gray-700">Mobile No. *</label>
                                  <input id="fb-phone" name="phone" type="tel" required placeholder="Enter Your Phone Number" className="w-full border-b border-gray-500 bg-transparent py-2 text-sm outline-none placeholder:text-gray-500 focus:border-secondary" />
                              </div>
                              <div className="sm:col-span-2">
                                  <label htmlFor="fb-email" className="block font-medium text-gray-700">E-mail</label>
                                  <input id="fb-email" name="email" type="email" placeholder="Enter Your E-mail" className="w-full border-b border-gray-500 bg-transparent py-2 text-sm outline-none placeholder:text-gray-500 focus:border-secondary" />
                              </div>
                              <div className="text-center sm:col-span-2">
                                  <button type="submit" className="rounded-full bg-secondary px-14 py-3 text-sm font-semibold text-white transition hover:bg-red-700">Submit</button>
                              </div>
                          </form>

                          {/* Others */}
                          <form action="" method="post" className="contact-panel hidden grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2" data-panel="others">
                              <div>
                                  <label htmlFor="oth-name" className="block font-medium text-gray-700">Name *</label>
                                  <input id="oth-name" name="name" type="text" required placeholder="Enter Your Name" className="w-full border-b border-gray-500 bg-transparent py-2 text-sm outline-none placeholder:text-gray-500 focus:border-secondary" />
                              </div>
                              <div>
                                  <label htmlFor="oth-email" className="block font-medium text-gray-700">E-mail</label>
                                  <input id="oth-email" name="email" type="email" placeholder="Enter Your E-mail" className="w-full border-b border-gray-500 bg-transparent py-2 text-sm outline-none placeholder:text-gray-500 focus:border-secondary" />
                              </div>
                              <div className="sm:col-span-2">
                                  <label htmlFor="oth-phone" className="block font-medium text-gray-700">Mobile No. *</label>
                                  <input id="oth-phone" name="phone" type="tel" required placeholder="Enter Your Phone Number" className="w-full border-b border-gray-500 bg-transparent py-2 text-sm outline-none placeholder:text-gray-500 focus:border-secondary" />
                              </div>
                              <div className="sm:col-span-2">
                                  <label htmlFor="oth-message" className="mb-2 block font-medium text-gray-700">Your Message</label>
                                  <textarea id="oth-message" name="message" rows={4} placeholder="Enter Your Message Here" className="w-full resize-none rounded-xl border border-gray-500 bg-white px-5 py-3 text-sm outline-none placeholder:text-gray-500 focus:border-secondary"></textarea>
                              </div>
                              <div className="text-center sm:col-span-2">
                                  <button type="submit" className="rounded-full bg-secondary px-14 py-3 text-sm font-semibold text-white transition hover:bg-red-700">Submit</button>
                              </div>
                          </form>
                      </div>
                  </div>
              </div>
          </section>

          {/* // Contact Information */}

          {/* Location Map */}
          <section className="bg-white py-10 lg:py-14 2xl:py-16">
              <div className="mx-auto w-[90%]">
                  <h2 className="text-center text-2xl font-bold text-gray-800 lg:text-4xl">Find Us Here</h2>

                  {/* Location Tabs */}
                  <div id="location-tabs" className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3 lg:mt-8" role="tablist"></div>

                  <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-12">
                      {/* Address Card */}
                      <div className="relative lg:col-span-4">
                          <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg">
                              <div id="loc-media" className="aspect-[3/1] w-full lg:aspect-auto lg:min-h-[160px] lg:flex-1"></div>
                              <div className="p-5 lg:p-6">
                                  <p id="loc-region" className="text-xs font-semibold uppercase tracking-wider text-secondary"></p>
                                  <h3 id="loc-name" className="mt-1 text-xl font-bold text-gray-800 lg:text-2xl"></h3>
                                  <p id="loc-address" className="mt-2 text-gray-600"></p>
                                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                                      <div id="loc-phone" className="flex items-center gap-2 text-black"></div>
                                      <a id="loc-directions" href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-black hover:text-secondary">
                                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-white"><i className="ti ti-navigation-filled text-sm"></i></span>
                                          Get Directions
                                      </a>
                                  </div>
                                  <p id="loc-count" className="mt-4 text-sm text-gray-500"></p>
                              </div>
                          </div>
                          {/* Arrows */}
                          <button type="button" id="loc-prev" className="absolute left-0 top-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-white text-gray-700 shadow-md hover:text-secondary" aria-label="Previous location"><i className="ti ti-chevron-left text-xl"></i></button>
                          <button type="button" id="loc-next" className="absolute right-0 top-1/2 flex h-11 w-11 translate-x-1/2 items-center justify-center rounded-full bg-white text-gray-700 shadow-md hover:text-secondary" aria-label="Next location"><i className="ti ti-chevron-right text-xl"></i></button>
                      </div>

                      {/* Google Map */}
                      <div className="overflow-hidden rounded-2xl shadow-lg lg:col-span-8">
                          <iframe id="loc-map" title="Location map" className="block h-[320px] w-full border-0 sm:h-[400px] lg:h-full lg:min-h-[440px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen></iframe>
                      </div>
                  </div>
              </div>
          </section>

          {/* // Location Map */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="contact-us" />
    </>
  );
}
