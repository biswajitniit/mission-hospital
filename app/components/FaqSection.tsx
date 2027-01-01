export default function FaqSection() {
  return (
    <>
          {/* FAQ */}
          <section
              className="py-8 lg:py-12 2xl:py-16 relative relative bg-[url('/assets/images/faq_bg.webp')] bg-cover bg-center bg-no-repeat">
              <div className="mx-auto w-[90%] relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 xl:gap-8 items-start">
                  <div className="lg:col-span-5 space-y-6 lg:space-y-8 xl:space-y-12">
                      <div className="space-y-2 lg:space-y-4 xl:space-y-6 text-left">
                          {/* Content for specialities */}
                          <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-sky-600 leading-tight">Frequently Asked
                              Questions</h2>
                          <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                              Find quick answers to common questions about appointments, emergency care, insurance, medical
                              services, and patient support at The Mission Hospital.
                          </p>
                      </div>
                      <div
                          className="bg-white/50 backdrop-blur-md border-2 border-white p-5 lg:p-7 xl:p-10 space-y-3 lg:space-y-4 xl:space-y-6 flex flex-col">
                          <div
                              className="overflow-hidden w-16 h-16 rounded-full border border-white shadow-[0_0_20px_rgba(255,0,0,0.25)]">
                              <img src="/assets/images/author.jpg" alt="faq" className="w-full h-full object-cover" />
                          </div>
                          <h2 className="text-tertiary font-bold text-xl lg:text-2xl">Book a 15 min call</h2>
                          <p className="text-lg">If you any questions, just book a 15-minute call with us before any doubts.</p>
                          <a href="#"
                              className="inline-flex items-center justify-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium lg:px-6 px-4 py-3 transition-all duration-300">
                              Request a call back <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>

                  <div className="lg:col-span-7 2xl:space-y-4 space-y-3 2xl:pl-10 lg:pl-6">
                      {/* FAQ 1 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  How can I book an appointment at The Mission Hospital?
                              </span>
                              <span
                                  className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out rotate-45">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div
                              className="faq-content max-h-[200px] opacity-100 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  You can book an appointment online through our Patient Portal, call our helpline, or visit
                                  the hospital's registration desk to schedule a consultation with your preferred specialist.
                              </p>
                          </div>
                      </div>

                      {/* FAQ 2 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Does The Mission Hospital provide 24/7 emergency care?
                              </span>
                              <span
                                  className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes, The Mission Hospital provides emergency care services
                                  24 hours a day, 7 days a week.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 3 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Which medical specialties are available?
                              </span>
                              <span
                                  className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  The hospital offers a wide range of medical and surgical
                                  specialties with experienced doctors and clinical teams.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 4 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Are cashless insurance and corporate health plans accepted?
                              </span>
                              <span
                                  className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes, eligible cashless insurance and corporate health plans
                                  are accepted subject to the terms and conditions of the
                                  respective insurance provider.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 5 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can I access my medical reports online?
                              </span>
                              <span
                                  className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Patients may be able to access their medical reports online
                                  through the hospital's digital patient services.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 6 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Is international patient assistance available?
                              </span>
                              <span
                                  className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  International patients can contact the hospital's patient
                                  assistance team for support with appointments and treatment
                                  coordination.
                              </p>
                          </div>
                      </div>

                  </div>
              </div>
          </section>
          {/* // FAQ */}
    </>
  );
}
