export default function DepartmentsSection() {
  return (
    <>
          {/* Departments */}
          <section className="py-8 lg:py-12 2xl:py-16 relative bg-[#F3F6F7] space-y-4 lg:space-y-6">
              <div className="w-[80%] lg:max-w-3xl mx-auto space-y-2 lg:space-y-4 text-center">
                  {/* Content for specialities */}
                  <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-center text-sky-600 leading-tight">Centres of
                      Excellence</h2>
                  <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                      Our specialist doctors provide advanced, patient-focused care across multiple disciplines, combining
                      medical expertise, innovation, and compassion for better outcomes.
                  </p>
              </div>
              <div className="mx-auto w-[90%]">
                  <div className="relative space-y-4 lg:space-y-6 px-4 lg:px-0">
                      <div className="departments-slider">
                          <div className="m-3">
                              <div
                                  className="grid grid-cols-1 lg:grid-cols-2 items-center gap-5 bg-white p-3 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/specialities/sp1.jpg" alt="Heart model"
                                      className="h-full w-full object-cover object-center" />
                                  <div className="pb-2 sm:pr-4">
                                      <h3 className="text-xl font-bold">Cardiology</h3>
                                      <p className="mt-3 line-clamp-2">
                                          Advanced diagnosis and treatment for heart diseases, circulation disorders, and
                                          cardiac care.
                                      </p>
                                      <a href="#"
                                          className="mt-4 inline-flex items-center font-medium text-sm text-secondary hover:underline">
                                          LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="m-3">
                              <div
                                  className="grid grid-cols-1 lg:grid-cols-2 items-center gap-5 bg-white p-3 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/specialities/sp2.jpg" alt="Heart model"
                                      className="h-full w-full object-cover object-center" />
                                  <div className="pb-2 sm:pr-4">
                                      <h3 className="text-xl font-bold">Orthopedic</h3>
                                      <p className="mt-3 line-clamp-2">
                                          Expert care for bones, joints, muscles, ligaments, fractures, and mobility issues.
                                      </p>
                                      <a href="#"
                                          className="mt-4 inline-flex items-center font-medium text-sm text-secondary hover:underline">
                                          LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="m-3">
                              <div
                                  className="grid grid-cols-1 lg:grid-cols-2 items-center gap-5 bg-white p-3 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/specialities/sp3.jpg" alt="Heart model"
                                      className="h-full w-full object-cover object-center" />
                                  <div className="pb-2 sm:pr-4">
                                      <h3 className="text-xl font-bold">Gastroenterology</h3>
                                      <p className="mt-3 line-clamp-2">
                                          Expert care for digestive system disorders, liver diseases, and gastrointestinal
                                          conditions.
                                      </p>
                                      <a href="#"
                                          className="mt-4 inline-flex items-center font-medium text-sm text-secondary hover:underline">
                                          LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="m-3">
                              <div
                                  className="grid grid-cols-1 lg:grid-cols-2 items-center gap-5 bg-white p-3 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/specialities/sp4.jpg" alt="Heart model"
                                      className="h-full w-full object-cover object-center" />
                                  <div className="pb-2 sm:pr-4">
                                      <h3 className="text-xl font-bold">Gynaecology</h3>
                                      <p className="mt-3 line-clamp-2">
                                          Expert care for reproductive health and women's medical conditions.
                                      </p>
                                      <a href="#"
                                          className="mt-4 inline-flex items-center font-medium text-sm text-secondary hover:underline">
                                          LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                      </div>
                      {/* View All Button */}
                      <div className="flex justify-center">
                          <a href="#"
                              className="inline-flex items-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium lg:px-6 px-4 py-3 transition-all duration-300">
                              View All Department <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Departments */}
    </>
  );
}
