export default function HealthPackagesSection() {
  return (
    <>
          {/* Health Packages */}
          <section
              className="py-8 lg:py-12 2xl:py-16 relative space-y-4 lg:space-y-6 bg-[url('/assets/images/health_bg.webp')] bg-cover bg-center bg-no-repeat">
              <div className="w-[80%] lg:max-w-3xl mx-auto space-y-2 lg:space-y-4 text-center">
                  {/* Content for Health Packages */}
                  <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-center text-sky-600 leading-tight">Recommended
                      Health Packages</h2>
                  <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                      Comprehensive health checkups designed for early detection, prevention, and better long-term wellness.
                  </p>
              </div>
              <div className="mx-auto w-[90%]">
                  <div className="relative space-y-4 lg:space-y-6 px-4 lg:px-0">
                      <div className="health-slider">
                          <div className="m-3 bg-tertiary">
                              <div className="overflow-hidden aspect-square">
                                  <img src="/assets/images/healthpackage/h1.jpg" alt="health-package"
                                      className="w-full h-full object-cover" />
                              </div>
                              <div className="p-3 md:p-4 lg:p-5 text-white space-y-3">
                                  <h3 className="text-base lg:text-lg xl:text-xl font-semibold line-clamp-2">
                                      Healthy Heart Package
                                  </h3>
                                  <p className="line-clamp-2 text-white/70">Heart-focused screening to assess key risk markers and
                                      heart health</p>
                                  <a href="#" className="inline-flex items-center font-medium text-sm hover:text-yellow-400">
                                      LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                                  </a>
                              </div>
                          </div>
                          <div className="m-3 bg-tertiary">
                              <div className="overflow-hidden aspect-square">
                                  <img src="/assets/images/healthpackage/h2.jpg" alt="health-package"
                                      className="w-full h-full object-cover" />
                              </div>
                              <div className="p-3 md:p-4 lg:p-5 text-white space-y-3">
                                  <h3 className="text-base lg:text-lg xl:text-xl font-semibold line-clamp-2">
                                      Wellness 360 Health Check Package
                                  </h3>
                                  <p className="line-clamp-2 text-white/70">Comprehensive health assessment to evaluate overall
                                      well-being and identify potential health risks</p>
                                  <a href="#" className="inline-flex items-center font-medium text-sm hover:text-yellow-400">
                                      LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                                  </a>
                              </div>
                          </div>
                          <div className="m-3 bg-tertiary">
                              <div className="overflow-hidden aspect-square">
                                  <img src="/assets/images/healthpackage/h3.jpg" alt="health-package"
                                      className="w-full h-full object-cover" />
                              </div>
                              <div className="p-3 md:p-4 lg:p-5 text-white space-y-3">
                                  <h3 className="text-base lg:text-lg xl:text-xl font-semibold line-clamp-2">
                                      Special Screening Packages
                                  </h3>
                                  <p className="line-clamp-2 text-white/70">Renal/kidney, diabetes, rheumatology, urology, liver,
                                      spine and stroke-risk screening packages</p>
                                  <a href="#" className="inline-flex items-center font-medium text-sm hover:text-yellow-400">
                                      LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                                  </a>
                              </div>
                          </div>
                          <div className="m-3 bg-tertiary">
                              <div className="overflow-hidden aspect-square">
                                  <img src="/assets/images/healthpackage/h1.jpg" alt="health-package"
                                      className="w-full h-full object-cover" />
                              </div>
                              <div className="p-3 md:p-4 lg:p-5 text-white space-y-3">
                                  <h3 className="text-base lg:text-lg xl:text-xl font-semibold line-clamp-2">
                                      Healthy Heart Package Healthy Heart Package
                                  </h3>
                                  <p className="line-clamp-2 text-white/70">Heart-focused screening to assess key risk markers and
                                      heart health</p>
                                  <a href="#" className="inline-flex items-center font-medium text-sm hover:text-yellow-400">
                                      LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                                  </a>
                              </div>
                          </div>
                      </div>
                      {/* View All Button */}
                      <div className="flex justify-center">
                          <a href="#"
                              className="inline-flex items-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium lg:px-6 px-4 py-3 transition-all duration-300">
                              Request a call back <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Health Packages */}
    </>
  );
}
