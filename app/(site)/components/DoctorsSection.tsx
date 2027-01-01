export default function DoctorsSection() {
  return (
    <>
          {/* Docotors */}
          <section className="py-8 lg:py-12 2xl:py-16 relative bg-white space-y-4 lg:space-y-6">
              <div className="w-[80%] lg:max-w-3xl mx-auto space-y-2 lg:space-y-4 text-center">
                  {/* Content for specialities */}
                  <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-center text-sky-600 leading-tight">Meet Our
                      Experts</h2>
                  <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                      Our medical team is made up of highly qualified doctors, nurses, and healthcare professionals who are
                      dedicated to providing exceptional patient care.
                  </p>
              </div>
              <div className="mx-auto w-[90%]">
                  <div className="relative space-y-4 lg:space-y-6 px-4 lg:px-0">
                      <div className="doctors-slider">
                          <div className="lg:m-3 m-2">
                              <div
                                  className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d1.jpg" alt=""
                                      className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Arijit Ghosh</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]"
                                          title="ORTHOPAEDICS(MBBS,MS,MRCS(ENGLAND),FRCS(TRAUMA & ORTHOPAEDICS))">
                                          ORTHOPAEDICS (MBBS, MS, MRCS(ENGLAND),FRCS (TRAUMA & ORTHOPAEDICS))
                                      </p>
                                      <a href="#"
                                          className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="lg:m-3 m-2">
                              <div
                                  className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d2.jpg" alt=""
                                      className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Shantanu Kumar Das</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]"
                                          title="Pulmonology (MD, FCCP, FCCS)">
                                          Pulmonology (MD, FCCP, FCCS)
                                      </p>
                                      <a href="#"
                                          className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="lg:m-3 m-2">
                              <div
                                  className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d3.jpg" alt=""
                                      className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Urmi Sanyal</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]"
                                          title="Obstetrics and Gynaecology(MBBS, MS, DNB,MRCOG,FMAS)">
                                          Obstetrics and Gynaecology(MBBS, MS, DNB,MRCOG,FMAS)
                                      </p>
                                      <a href="#"
                                          className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="lg:m-3 m-2">
                              <div
                                  className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d4.jpg" alt=""
                                      className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Rahul Bose</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]"
                                          title="CTVS (M.Ch)">
                                          CTVS (M.Ch)
                                      </p>
                                      <a href="#"
                                          className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="lg:m-3 m-2">
                              <div
                                  className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d4.jpg" alt=""
                                      className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Rahul Bose</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]"
                                          title="CTVS (M.Ch)">
                                          CTVS (M.Ch)
                                      </p>
                                      <a href="#"
                                          className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                      </div>
                      {/* View All Button */}
                      <div className="flex justify-center">
                          <a href="#"
                              className="inline-flex items-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium lg:px-6 px-4 py-3 transition-all duration-300">
                              View All Doctors <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Docotors */}
    </>
  );
}
