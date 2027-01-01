export default function PatientFeedbackSection() {
  return (
    <>
          {/* Patient Feedback */}
          <section
              className="relative pt-6 lg:pt-8 2xl:pt-12 pb-12 lg:pb-16 2xl:pb-24 xl:px-3 space-y-4 lg:space-y-6 bg-white bg-[url('/assets/images/testimonial_bg.webp')] bg-cover bg-center bg-no-repeat after:absolute after:inset-0 after:bg-white/50 after:content-['']">
              <div className="max-w-xl mx-auto space-y-2 lg:space-y-4 text-center relative z-10">
                  {/* Content for specialities */}
                  <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-center text-sky-600 leading-tight">Voices of
                      Trust, Stories of Care</h2>
                  <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                      Real patient experiences reflecting our commitment to excellence in healthcare.
                  </p>
              </div>
              <div className="mx-auto w-[90%] relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 xl:gap-8 items-end">
                  <div className="grid grid-cols-2 gap-4 lg:gap-6 items-start [&>.videoCard:nth-child(even)]:translate-y-10">
                      <div className="videoCard bg-white p-1.5 relative">
                          <div className="aspect-[3/4] overflow-hidden relative">
                              <img src="/assets/images/testimonail/video/vt1.jpg" alt="testimonial"
                                  className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                          </div>
                          <div className="absolute inset-0 flex flex-col p-4 items-center justify-between top-1/3">
                              <a href="https://www.youtube.com/watch?v=ysz5S6PUM-U"
                                  className="border border-white text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white transition-all duration-300"
                                  target="_blank">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                                      fill="currentColor"
                                      className="icon icon-tabler icons-tabler-filled icon-tabler-player-play">
                                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                      <path
                                          d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" />
                                  </svg>
                              </a>
                              <p className="text-sm text-white text-center mt-2">Mauritian Patient Treated For Esophageal Cancer
                              </p>
                          </div>
                      </div>
                      <div className="videoCard bg-white p-1.5 relative">
                          <div className="aspect-[3/4] overflow-hidden relative">
                              <img src="/assets/images/testimonail/video/vt2.jpg" alt="testimonial"
                                  className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                          </div>
                          <div className="absolute inset-0 flex flex-col p-4 items-center justify-between top-1/3">
                              <a href="https://www.youtube.com/watch?v=ysz5S6PUM-U"
                                  className="border border-white text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white transition-all duration-300"
                                  target="_blank">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                                      fill="currentColor"
                                      className="icon icon-tabler icons-tabler-filled icon-tabler-player-play">
                                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                      <path
                                          d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" />
                                  </svg>
                              </a>
                              <p className="text-sm text-white text-center mt-2">Mauritian Patient Treated For Esophageal Cancer
                              </p>
                          </div>
                      </div>
                      <div className="videoCard bg-white p-1.5 relative">
                          <div className="aspect-[3/4] overflow-hidden relative">
                              <img src="/assets/images/testimonail/video/vt3.jpg" alt="testimonial"
                                  className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                          </div>
                          <div className="absolute inset-0 flex flex-col p-4 items-center justify-between top-1/3">
                              <a href="https://www.youtube.com/watch?v=ysz5S6PUM-U"
                                  className="border border-white text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white transition-all duration-300"
                                  target="_blank">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                                      fill="currentColor"
                                      className="icon icon-tabler icons-tabler-filled icon-tabler-player-play">
                                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                      <path
                                          d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" />
                                  </svg>
                              </a>
                              <p className="text-sm text-white text-center mt-2">Mauritian Patient Treated For Esophageal Cancer
                              </p>
                          </div>
                      </div>
                      <div className="videoCard bg-white p-1.5 relative">
                          <div className="aspect-[3/4] overflow-hidden relative">
                              <img src="/assets/images/testimonail/video/vt4.jpg" alt="testimonial"
                                  className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                          </div>
                          <div className="absolute inset-0 flex flex-col p-4 items-center justify-between top-1/3">
                              <a href="https://www.youtube.com/watch?v=ysz5S6PUM-U"
                                  className="border border-white text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white transition-all duration-300"
                                  target="_blank">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                                      fill="currentColor"
                                      className="icon icon-tabler icons-tabler-filled icon-tabler-player-play">
                                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                      <path
                                          d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" />
                                  </svg>
                              </a>
                              <p className="text-sm text-white text-center mt-2">Mauritian Patient Treated For Esophageal Cancer
                              </p>
                          </div>
                      </div>
                  </div>

                  {/* Video Panel */}
                  <div className="space-y-4 lg:space-y-6 translate-y-10">
                      {/* View All Button */}
                      <div className="flex justify-center">
                          <a href="#"
                              className="inline-flex items-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium lg:px-6 px-4 py-3 transition-all duration-300">
                              View All stories <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                      <div className="bg-white relative">
                          <div className="aspect-[4/3] overflow-hidden relative">
                              <img src="/assets/images/testimonail/text/vt1.jpg" alt="testimonial"
                                  className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                          </div>
                          {/* Heading */}
                          <div
                              className="lg:w-[80%] w-full absolute inset-0 flex flex-col p-4 items-center justify-end left-1/2 -translate-x-1/2 bottom-0">
                              <p className="text-sm text-white text-center mt-2">Successful Laparoscopic Treatment for Choledochal
                                  Cyst</p>
                          </div>
                          {/* Content */}
                          <div className="p-4 lg:p-6 text-black text-center">
                              <p>From admission to discharge, the entire experience was smooth and well-organized. The medical
                                  team explained every step clearly, and the facilities were clean and comfortable. I am
                                  grateful for the excellent care I received.</p>
                          </div>
                      </div>
                  </div>
                  {/* // Video Panel */}

                  <div className="grid grid-cols-2 gap-4 lg:gap-6 items-start [&>.videoCard:nth-child(odd)]:translate-y-10">
                      <div className="videoCard bg-white p-1.5 relative">
                          <div className="aspect-[3/4] overflow-hidden relative">
                              <img src="/assets/images/testimonail/video/vt5.jpg" alt="testimonial"
                                  className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                          </div>
                          <div className="absolute inset-0 flex flex-col p-4 items-center justify-between top-1/3">
                              <a href="https://www.youtube.com/watch?v=ysz5S6PUM-U"
                                  className="border border-white text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white transition-all duration-300"
                                  target="_blank">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                                      fill="currentColor"
                                      className="icon icon-tabler icons-tabler-filled icon-tabler-player-play">
                                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                      <path
                                          d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" />
                                  </svg>
                              </a>
                              <p className="text-sm text-white text-center mt-2">Mauritian Patient Treated For Esophageal Cancer
                              </p>
                          </div>
                      </div>
                      <div className="videoCard bg-white p-1.5 relative">
                          <div className="aspect-[3/4] overflow-hidden relative">
                              <img src="/assets/images/testimonail/video/vt6.jpg" alt="testimonial"
                                  className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                          </div>
                          <div className="absolute inset-0 flex flex-col p-4 items-center justify-between top-1/3">
                              <a href="https://www.youtube.com/watch?v=ysz5S6PUM-U"
                                  className="border border-white text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white transition-all duration-300"
                                  target="_blank">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                                      fill="currentColor"
                                      className="icon icon-tabler icons-tabler-filled icon-tabler-player-play">
                                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                      <path
                                          d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" />
                                  </svg>
                              </a>
                              <p className="text-sm text-white text-center mt-2">Mauritian Patient Treated For Esophageal Cancer
                              </p>
                          </div>
                      </div>
                      <div className="videoCard bg-white p-1.5 relative">
                          <div className="aspect-[3/4] overflow-hidden relative">
                              <img src="/assets/images/testimonail/video/vt7.jpg" alt="testimonial"
                                  className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                          </div>
                          <div className="absolute inset-0 flex flex-col p-4 items-center justify-between top-1/3">
                              <a href="https://www.youtube.com/watch?v=ysz5S6PUM-U"
                                  className="border border-white text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white transition-all duration-300"
                                  target="_blank">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                                      fill="currentColor"
                                      className="icon icon-tabler icons-tabler-filled icon-tabler-player-play">
                                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                      <path
                                          d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" />
                                  </svg>
                              </a>
                              <p className="text-sm text-white text-center mt-2">Mauritian Patient Treated For Esophageal Cancer
                              </p>
                          </div>
                      </div>
                      <div className="videoCard bg-white p-1.5 relative">
                          <div className="aspect-[3/4] overflow-hidden relative">
                              <img src="/assets/images/testimonail/video/vt1.jpg" alt="testimonial"
                                  className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                          </div>
                          <div className="absolute inset-0 flex flex-col p-4 items-center justify-between top-1/3">
                              <a href="https://www.youtube.com/watch?v=ysz5S6PUM-U"
                                  className="border border-white text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-white transition-all duration-300"
                                  target="_blank">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                                      fill="currentColor"
                                      className="icon icon-tabler icons-tabler-filled icon-tabler-player-play">
                                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                      <path
                                          d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" />
                                  </svg>
                              </a>
                              <p className="text-sm text-white text-center mt-2">Mauritian Patient Treated For Esophageal Cancer
                              </p>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Patient Feedback */}
    </>
  );
}
