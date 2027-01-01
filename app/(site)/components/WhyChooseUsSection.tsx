export default function WhyChooseUsSection() {
  return (
    <>
          {/* Why Choose Us */}
          <section className="py-8 lg:py-12 2xl:py-16 relative overflow-hidden bg-primary text-white xl:px-3">
              {/* decorative hexagon patterns */}
              <img src="/assets/images/left-top.png" className="pointer-events-none absolute left-0 top-0 w-40 md:w-64" />
              <img src="/assets/images/right-bottom.png" className="pointer-events-none absolute bottom-0 right-0 w-40 md:w-64" />

              <div className="mx-auto w-[90%] relative">
                  <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
                      <div>
                          <div className="xl:aspect-[3/2] lg:aspect-square overflow-hidden">
                              <img src="/assets/images/Chairman.webp" alt="Dr. Satyajit Bose"
                                  className="w-full h-full object-cover" />
                          </div>
                          <div
                              className="relative bg-white text-slate-900 rounded-r-[50px] lg:pl-[calc(5%+3rem)] md:pl-6 pl-3 lg:hidden flex items-center justify-between">
                              <div className="sm:py-2">
                                  <div className="text-md md:text-xl lg:text-2xl font-bold leading-tight">Dr. Satyajit Bose
                                      <span className="text-[70%] font-[400] text-slate-500 block md:inline">(MS, MCh.,
                                          FIACS)</span>
                                  </div>
                                  <p className="text-xs md:text-sm">Chairman &amp; Senior Cardiac Surgeon</p>
                              </div>
                              <a href="#" aria-label="Learn more"
                                  className="flex h-[74px] w-[74px] shrink-0 items-center justify-center lg:rounded-full bg-secondary text-white">
                                  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                      strokeLinecap="round" strokeLinejoin="round">
                                      <path d="M5 12h14M13 6l6 6-6 6" />
                                  </svg>
                              </a>
                          </div>
                      </div>
                      {/* Right: copy */}
                      <div className="xl:pl-16 space-y-4 lg:space-y-6 2xl:space-y-8 mb-6">
                          <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold">Why Choose The Mission Hospital?</h2>
                          <p className="text-lg xl:text-xl 2xl:text-2xl font-thin lg:leading-relaxed leading-snug text-white/85">
                              Our clinic is committed to delivering high-quality medical care with experienced doctors and a
                              patient-focused approach.</p>
                          <div className="grid md:grid-cols-2 xl:gap-8 lg:gap-6 gap-4">
                              <div className="flex items-start gap-3">
                                  <img src="/assets/images/icons/why1.png" alt="Expert Doctors"
                                      className="xl:h-16 xl:w-16 w-10 h-10 shrink-0" />
                                  <div>
                                      <h4 className="text-xl xl:text-2xl">Expert Doctors</h4>
                                      <p className="mt-2 text-xs xl:text-base leading-snug text-white/75">Our skilled and
                                          experienced doctors provide trusted medical care.</p>
                                  </div>
                              </div>
                              <div className="flex items-start gap-3">
                                  <img src="/assets/images/icons/why2.png" alt="Modern Equipment"
                                      className="xl:h-16 xl:w-16 w-10 h-10 shrink-0" />
                                  <div>
                                      <h4 className="text-xl xl:text-2xl">Modern Equipment</h4>
                                      <p className="mt-2 text-xs xl:text-base leading-snug text-white/75">We use advanced medical
                                          technology to ensure safe, effective, and reliable treatments.</p>
                                  </div>
                              </div>
                              <div className="flex items-start gap-3">
                                  <img src="/assets/images/icons/why3.png" alt="Patient First"
                                      className="xl:h-16 xl:w-16 w-10 h-10 shrink-0" />
                                  <div>
                                      <h4 className="text-xl xl:text-2xl">Patient First</h4>
                                      <p className="mt-2 text-xs xl:text-base leading-snug text-white/75">Your comfort and health
                                          are our priority. We provide personalized care for every patient.</p>
                                  </div>
                              </div>
                              <div className="flex items-start gap-3">
                                  <img src="/assets/images/icons/why4.png" alt="Fast Service"
                                      className="xl:h-16 xl:w-16 w-10 h-10 shrink-0" />
                                  <div>
                                      <h4 className="text-xl xl:text-2xl">Fast Service</h4>
                                      <p className="mt-2 text-xs xl:text-base leading-snug text-white/75">Quick appointments and
                                          efficient treatment without long waiting times.</p>
                                  </div>
                              </div>
                          </div>
                          <div
                              className="lg:hidden flex items-center gap-3 md:gap-4 bg-white rounded-l-[50px] xl:pr-[20%] lg:pr-[calc(5%+3rem)] pr-3">
                              <span
                                  className="h-[72px] lg:w-[100px] w-[80px] lg:rounded-full bg-secondary text-white flex shrink-0 items-center justify-center text-xl lg:text-2xl xl:text-3xl font-bold">19+</span>
                              <p className="text-black text-xs md:text-lg xl:text-xl">19+ years diagnosing complex conditions with
                                  compassionate patient-focused care</p>
                          </div>
                      </div>
                  </div>
              </div>

              <div className="hidden lg:grid grid-cols-2 gap-4 md:gap-6 lg:gap-8 !-mx-3 lg:mt-0 md:mt-6">
                  <div
                      className="relative bg-white text-slate-900 rounded-r-[50px] pl-[calc(5%+3rem)] flex items-center justify-between">
                      <div className="py-2">
                          <div className="text-lg md:text-xl lg:text-2xl font-bold text-brand">Dr. Satyajit Bose
                              <span className="text-[70%] font-[400] text-slate-500">(MS, MCh., FIACS)</span>
                          </div>
                          <p>Chairman &amp; Senior Cardiac Surgeon</p>
                      </div>
                      <a href="#" aria-label="Learn more"
                          className="flex h-full w-[74px] shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                              strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                      </a>
                  </div>
                  <div className="flex items-center gap-4 bg-white rounded-l-[50px] xl:pr-[20%] lg:pr-[calc(5%+3rem)]">
                      <span
                          className="h-full w-[100px] rounded-full bg-secondary text-white flex shrink-0 items-center justify-center text-xl lg:text-2xl xl:text-3xl font-bold">19+</span>
                      <p className="text-black text-md xl:text-xl">19+ years diagnosing complex conditions with compassionate
                          patient-focused care</p>
                  </div>
              </div>

              {/* Stats */}
              <div className="mt-10 xl:mt-16">
                  <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-2 lg:grid-cols-4 md:gap-8">
                      <div className="pe-4 text-center md:border-r md:border-white/25">
                          <div className="text-3xl lg:text-4xl xl:text-6xl font-bold">25+</div>
                          <div className="mt-3 text-xl font-medium">Medical excellence</div>
                          <div className="mt-0.5 text-sm font-thin text-white/70">Quality-driven medical standards</div>
                      </div>
                      <div className="pe-4 text-center md:border-r md:border-white/25">
                          <div className="text-3xl lg:text-4xl xl:text-6xl font-bold">90%</div>
                          <div className="mt-3 text-xl font-medium">Successfully treated</div>
                          <div className="mt-0.5 text-sm font-thin text-white/70">Effective patient treatment results</div>
                      </div>
                      <div className="pe-4 text-center md:border-r md:border-white/25">
                          <div className="text-3xl lg:text-4xl xl:text-6xl font-bold">1.5 lac+</div>
                          <div className="mt-3 text-xl font-medium">Patients satisfaction</div>
                          <div className="mt-0.5 text-sm font-thin text-white/70">High patient satisfaction guaranteed</div>
                      </div>
                      <div className="px-4 py-2 text-center ">
                          <div className="text-3xl lg:text-4xl xl:text-6xl font-bold">48+</div>
                          <div className="mt-3 text-xl font-medium">Medical specialties</div>
                          <div className="mt-0.5 text-sm font-thin text-white/70">Comprehensive medical specialty care</div>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Why Choose Us */}
    </>
  );
}
