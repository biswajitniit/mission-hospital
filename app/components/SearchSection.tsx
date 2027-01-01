export default function SearchSection() {
  return (
    <>
          {/* Search Section */}
          <section className="z-10 xl:-mt-[45px] lg:-mt-[41px] relative">
              <div className="w-[90%] lg:max-w-7xl mx-auto">
                  <div className="flex justify-center whitespace-nowrap gap-x-1 pt-6 lg:pt-0">
                      <button
                          className="tab-btn xl:px-6 xl:py-2.5 lg:px-5 lg:py-2 px-4 py-1.5 lg:rounded-t-lg border lg:border-b-0 lg:border-white border-slate-100 font-semibold text-white bg-secondary"
                          type="button" data-tab="tab1">
                          Diseases
                      </button>
                      <button
                          className="tab-btn xl:px-6 xl:py-2.5 lg:px-5 lg:py-2 px-4 py-1.5 lg:rounded-t-lg border lg:border-b-0 lg:border-white border-slate-100 font-semibold text-black bg-white"
                          type="button" data-tab="tab2">
                          Specialties
                      </button>
                      <button
                          className="tab-btn xl:px-6 xl:py-2.5 lg:px-5 lg:py-2 px-4 py-1.5 lg:rounded-t-lg border lg:border-b-0 lg:border-white border-slate-100 font-semibold text-black bg-white"
                          type="button" data-tab="tab3">
                          Doctors
                      </button>
                  </div>
                  <div className="py-6 lg:py-8 2xl:py-12">
                      {/* Disease Cards */}
                      <div id="tab1" className="tab-content lg:px-6 space-y-4 lg:space-y-6">
                          {/* Upper Section */}
                          <div
                              className="grid grid-cols-1 lg:grid-cols-[220px_1fr] 2xl:grid-cols-[350px_1fr] gap-6 lg:gap-10 items-center">
                              {/* Heading */}
                              <div className="space-y-2">
                                  <h2 className="text-2xl font-bold text-sky-600 leading-tight">Search by</h2>
                                  <p className="text-gray-600">Explore diseases, specialties and doctors to find the right care
                                      for your health needs.</p>
                              </div>
                              {/* Alphabet */}
                              <div
                                  className="grid grid-cols-8 md:grid-cols-[repeat(13,minmax(0,1fr))] gap-2 justify-start lg:justify-center">
                                  <button
                                      className="w-full h-10 rounded-full bg-red-600 text-white text-sm lg:text-lg font-semibold">A</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">B</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">C</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">D</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">E</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">F</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">G</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">H</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">I</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">J</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">K</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">L</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">M</button>

                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">N</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">O</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">P</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">Q</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">R</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">S</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">T</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">U</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">V</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">W</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">X</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">Y</button>
                                  <button
                                      className="w-full h-10 rounded-full border border-gray-200 text-[#4B4B4B] text-sm lg:text-lg font-semibold">Z</button>
                              </div>
                          </div>

                          {/* Lower Section */}
                          <div className="relative px-4 lg:px-0">
                              <div className="search-slider">
                                  {/* Card 1 */}
                                  <div
                                      className="m-2 group rounded-xl border border-gray-200 bg-white p-3 lg:p-4 shadow hover:shadow-md transition-all duration-300">
                                      <h3 className="text-lg font-semibold text-gray-800 truncate">
                                          Abdominoplasty
                                      </h3>
                                      <p className="mt-1 text-gray-700 line-clamp-2">
                                          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sunt porro numquam illo
                                          dignissimos quos illum, quis praesentium similique dicta quas aliquam inventore
                                          eaque nulla eligendi doloremque. Eaque numquam voluptate asperiores?
                                      </p>
                                      <a href="#"
                                          className="mt-2 inline-flex items-center gap-1 font-medium text-secondary text-sm uppercase">
                                          Learn More <i className="ti ti-arrow-narrow-right"></i>
                                      </a>
                                  </div>
                                  {/* Card 2 */}
                                  <div
                                      className="m-2 group rounded-xl border border-gray-200 bg-white p-3 lg:p-4 shadow hover:shadow-md transition-all duration-300">
                                      <h3 className="text-lg font-semibold text-gray-800 truncate">
                                          Abdominoplasty
                                      </h3>
                                      <p className="mt-1 text-gray-700 line-clamp-2">
                                          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sunt porro numquam illo
                                          dignissimos quos illum, quis praesentium similique dicta quas aliquam inventore
                                          eaque nulla eligendi doloremque. Eaque numquam voluptate asperiores?
                                      </p>
                                      <a href="#"
                                          className="mt-2 inline-flex items-center gap-1 font-medium text-secondary text-sm uppercase">
                                          Learn More <i className="ti ti-arrow-narrow-right"></i>
                                      </a>
                                  </div>
                                  {/* Card 3 */}
                                  <div
                                      className="m-2 group rounded-xl border border-gray-200 bg-white p-3 lg:p-4 shadow hover:shadow-md transition-all duration-300">
                                      <h3 className="text-lg font-semibold text-gray-800 truncate">
                                          Augmentation Mammoplasty
                                      </h3>
                                      <p className="mt-1 text-gray-700 line-clamp-2">
                                          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae, sequi
                                          obcaecati. Facere et aliquid nemo possimus molestias, sit tempore totam!
                                      </p>
                                      <a href="#"
                                          className="mt-2 inline-flex items-center gap-1 font-medium text-secondary text-sm uppercase">
                                          Learn More <i className="ti ti-arrow-narrow-right"></i>
                                      </a>
                                  </div>
                                  {/* Card 4 */}
                                  <div
                                      className="m-2 group rounded-xl border border-gray-200 bg-white p-3 lg:p-4 shadow hover:shadow-md transition-all duration-300">
                                      <h3 className="text-lg font-semibold text-gray-800 truncate">
                                          Abnormal Kidney Function
                                      </h3>
                                      <p className="mt-1 text-gray-700 line-clamp-2">
                                          Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt amet vitae
                                          nesciunt veritatis fugit in repudiandae, odio et ipsum aliquam?
                                      </p>
                                      <a href="#"
                                          className="mt-2 inline-flex items-center gap-1 font-medium text-secondary text-sm uppercase">
                                          Learn More <i className="ti ti-arrow-narrow-right"></i>
                                      </a>
                                  </div>
                                  {/* Card 5 */}
                                  <div
                                      className="m-2 group rounded-xl border border-gray-200 bg-white p-3 lg:p-4 shadow hover:shadow-md transition-all duration-300">
                                      <h3 className="text-lg font-semibold text-gray-800 truncate">
                                          Abnormal Kidney Function
                                      </h3>
                                      <p className="mt-1 text-gray-700 line-clamp-2">
                                          Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt amet vitae
                                          nesciunt veritatis fugit in repudiandae, odio et ipsum aliquam?
                                      </p>
                                      <a href="#"
                                          className="mt-2 inline-flex items-center gap-1 font-medium text-secondary text-sm uppercase">
                                          Learn More <i className="ti ti-arrow-narrow-right"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>

                          {/* View All Button */}
                          <div className="flex justify-center">
                              <a href="#"
                                  className="inline-flex items-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium lg:px-6 px-4 py-3 transition-all duration-300">
                                  VIEW ALL DISEASES <i className="ti ti-arrow-right text-lg leading-none"></i>
                              </a>
                          </div>
                      </div>

                      <div id="tab2" className="tab-content lg:px-6 space-y-4 lg:space-y-6 hidden">
                          <div className="relative px-4 lg:px-8">
                              <div className="specialties-slider">

                                  {/* Cardiology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="cardiology.html" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Cardiology.png" alt="Cardiology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Cardiology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">12</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Accident & Emergency Medicine */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Accident-Emergency-Medicine.png"
                                                  alt="Accident & Emergency Medicine"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Accident &amp; Emergency Medicine</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Pediatric Cardiology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Pediatric-Cardiology.png"
                                                  alt="Pediatric Cardiology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Pediatric Cardiology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Plastic Reconstructive Surgery */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Plastic-Reconstructive-Surgery.png"
                                                  alt="Plastic Reconstructive Surgery"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Plastic Reconstructive Surgery</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Psychiatry */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Psychiatry.png" alt="Psychiatry"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Psychiatry</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Urology & Kidneys */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Urology-Kidneys.png"
                                                  alt="Urology & Kidneys"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Urology &amp; Kidneys</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* General & Minimally Surgery */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/general-minimally-surgery.png"
                                                  alt="General & Minimally Surgery"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  General &amp; Minimally Surgery</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Anesthesiology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/anesthesiology.png"
                                                  alt="Anesthesiology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Anesthesiology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Cardio Thoracic & Vascular Surgery */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/cardio-thoracic-vascular-surgery.png"
                                                  alt="Cardio Thoracic & Vascular Surgery"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Cardio Thoracic &amp; Vascular Surgery</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Dermatology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Dermatologist.png" alt="Dermatology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Dermatology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Radio-Diagnosis & Imaging Sciences */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Radio-Diagnosis.png"
                                                  alt="Radio-Diagnosis & Imaging Sciences"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Radio-Diagnosis &amp; Imaging</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Endocrinology & Metabolism */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Endocrinology-Metabolism.png"
                                                  alt="Endocrinology & Metabolism"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Endocrinology &amp; Metabolism</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Dentistry */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Dentistry.png" alt="Dentistry"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Dentistry</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* ENT */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/ENT.png" alt="ENT"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  ENT</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Gastroenterology & Gastrointestinal Surgery */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Gastroenterology.png"
                                                  alt="Gastroenterology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Gastroenterology &amp; GI Surgery</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* General Medicine */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/General-Medicine.png"
                                                  alt="General Medicine"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  General Medicine</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Obstetrics & Gynaecology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Obstetrics-Gynaecology.png"
                                                  alt="Obstetrics & Gynaecology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Obstetrics &amp; Gynaecology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Oncology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Oncology.png" alt="Oncology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Oncology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Orthopedics */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Orthopedics.png" alt="Orthopedics"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Orthopedics</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Paediatrics & Neonatology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Paediatrics-Neonatology.png"
                                                  alt="Paediatrics & Neonatology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Paediatrics &amp; Neonatology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Nephrology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Nephrology.png" alt="Nephrology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Nephrology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Gynaecological Oncology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Gynaecological-Oncology.png"
                                                  alt="Gynaecological Oncology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Gynaecological Oncology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Ophthalmology */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Ophthalmology.png"
                                                  alt="Ophthalmology"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Ophthalmology</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Pulmonology & Respiratory Medicine */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Pulmonology.png"
                                                  alt="Pulmonology & Respiratory Medicine"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Pulmonology &amp; Respiratory</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                                  {/* Interventional Pain Management */}
                                  <div
                                      className="m-2 bg-white rounded-xl p-4 border border-gray-200 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)] transition-all duration-300">
                                      <a href="#" className="dept-card group flex flex-col items-center gap-4">
                                          <div
                                              className="dept-icon-wrap flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 group-hover:bg-primary flex items-center justify-center transition-all duration-300 p-2">
                                              <img src="/assets/images/specialities/icons/Interventional-Pain-Management.png"
                                                  alt="Interventional Pain Management"
                                                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300" />
                                          </div>
                                          <div className="text-center">
                                              <h3
                                                  className="font-bold text-gray-800 text-base leading-tight group-hover:text-primary transition-colors duration-300">
                                                  Interventional Pain Management</h3>
                                              <p className="mt-1 text-xs text-gray-500"><span
                                                      className="font-semibold text-secondary">5</span> Doctors Available</p>
                                          </div>
                                      </a>
                                  </div>

                              </div>
                          </div>
                      </div>

                      <div id="tab3" className="tab-content lg:px-6 space-y-4 lg:space-y-6 hidden">
                          <div className="relative px-4 lg:px-8">
                              <div className="tab-doctors-slider">
                                  <div className="m-2">
                                      <article className="min-h-[250px] rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)]">
                                          <img src="/assets/images/doctors/d1.jpg" alt="Dr. Arijit Ghosh"
                                              className="mx-auto h-24 w-24 rounded-full object-cover object-center ring-4 ring-blue-50" />
                                          <h3 className="mt-4 text-base font-bold text-tertiary">Dr. Arijit Ghosh</h3>
                                          <p className="mt-1 text-sm font-medium text-gray-600">Orthopaedic Surgeon</p>
                                          <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
                                              <i className="ti ti-stethoscope"></i> Orthopaedics
                                          </p>
                                      </article>
                                  </div>
                                  <div className="m-2">
                                      <article className="min-h-[250px] rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)]">
                                          <img src="/assets/images/doctors/d2.jpg" alt="Dr. Shantanu Kumar Das"
                                              className="mx-auto h-24 w-24 rounded-full object-cover object-center ring-4 ring-blue-50" />
                                          <h3 className="mt-4 text-base font-bold text-tertiary">Dr. Shantanu Kumar Das</h3>
                                          <p className="mt-1 text-sm font-medium text-gray-600">Pulmonologist</p>
                                          <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
                                              <i className="ti ti-stethoscope"></i> Pulmonology &amp; Respiratory Medicine
                                          </p>
                                      </article>
                                  </div>
                                  <div className="m-2">
                                      <article className="min-h-[250px] rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)]">
                                          <img src="/assets/images/doctors/d3.jpg" alt="Dr. Urmi Sanyal"
                                              className="mx-auto h-24 w-24 rounded-full object-cover object-center ring-4 ring-blue-50" />
                                          <h3 className="mt-4 text-base font-bold text-tertiary">Dr. Urmi Sanyal</h3>
                                          <p className="mt-1 text-sm font-medium text-gray-600">Obstetrician &amp; Gynaecologist</p>
                                          <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
                                              <i className="ti ti-stethoscope"></i> Obstetrics &amp; Gynaecology
                                          </p>
                                      </article>
                                  </div>
                                  <div className="m-2">
                                      <article className="min-h-[250px] rounded-xl border border-gray-200 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:border-primary hover:shadow-[0_3px_10px_rgba(19,99,184,0.15)]">
                                          <img src="/assets/images/doctors/d4.jpg" alt="Dr. Rahul Bose"
                                              className="mx-auto h-24 w-24 rounded-full object-cover object-center ring-4 ring-blue-50" />
                                          <h3 className="mt-4 text-base font-bold text-tertiary">Dr. Rahul Bose</h3>
                                          <p className="mt-1 text-sm font-medium text-gray-600">Cardiothoracic Surgeon</p>
                                          <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
                                              <i className="ti ti-stethoscope"></i> CTVS
                                          </p>
                                      </article>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Search */}
    </>
  );
}
