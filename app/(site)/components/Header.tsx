import type React from "react";

export default function Header() {
  return (
    <>
          {/* Header */}
          <header className="bg-white shadow-sm z-50 sticky top-0">
              <div className="mx-auto w-[90%] flex items-center justify-between gap-4 lg:gap-6 xl:gap-8 2xl:gap-10">
                  <a href="/" className="py-2 xl:py-0">
                      <img src="/assets/images/logo.webp" className="w-24 lg:w-32 xl:w-64" alt="" />
                  </a>
                  <div className="flex flex-col xl:w-full">
                      {/* Top Button Section */}
                      <ul className="hidden xl:flex justify-end gap-3 py-3 border-b border-gray-200">
                          <li>
                              <a href="#"
                                  className="group xl:[zoom:80%] 2xl:[zoom:100%] animate-pulse-shadow flex items-center gap-2 rounded-full border border-dashed border-[#DA2128] px-4 py-2 text-md hover:bg-secondary hover:text-white transition"
                                  title="Emergency Call">
                                  <img src="/assets/images/icons/emergency-call.svg" alt=""
                                      className="transition group-hover:brightness-0 group-hover:invert" />
                                  <div className="flex flex-col">
                                      <small
                                          className="block text-[10px] text-[#4B4B4B] transition group-hover:text-white">Emergency
                                          Call</small>
                                      <span
                                          className="font-bold text-[#DA2128] text-sm transition group-hover:text-white">9800881600</span>
                                  </div>
                              </a>
                          </li>
                          <li>
                              <a href="#"
                                  className="xl:[zoom:80%] 2xl:[zoom:100%] flex items-center gap-2 rounded-full bg-gradient-to-b from-[#0080C6] to-[#0E4681] hover:bg-gradient-to-t px-4 py-2 text-md transition-all duration-300"
                                  title="Ambulance Service">
                                  <img src="/assets/images/icons/ambulance.svg" alt="" />
                                  <div className="flex flex-col text-white">
                                      <small className="block text-[10px]">Ambulance</small>
                                      <span className="font-bold text-sm">9800885000</span>
                                  </div>
                              </a>
                          </li>
                          <li>
                              <a href="#"
                                  className="xl:[zoom:80%] 2xl:[zoom:100%] flex items-center gap-2 rounded-full px-4 py-1.5 text-md patient_btn overflow-hidden hover:bg-primary"
                                  style={{ "--gradient-border": "conic-gradient(from var(--border-angle), transparent 15%, #00B59C, #1df0d4 90%, transparent)", textAlign: "center" } as React.CSSProperties}
                                  title="Patient Portal">
                                  <img src="/assets/images/icons/medical-access.svg" alt="" />
                                  <div
                                      className="flex flex-col bg-gradient-to-r from-[#00B59C] to-[#0080C6] bg-clip-text text-transparent">
                                      <small className="block text-[10px]">Medical Access</small>
                                      <span className="font-bold text-sm">Patient Portal</span>
                                  </div>
                              </a>
                          </li>
                          <li>
                              <a href="/health-packages"
                                  className="xl:[zoom:80%] 2xl:[zoom:100%] package_btn p_btn rounded-full px-4 py-1.5 text-center flex"
                                  title="Book Your Health Packages">
                                  <span className="font-bold text-white text-sm">Book Your <br />Health Packages</span>
                              </a>
                          </li>
                          <li>
                              <a href="#"
                                  className="group xl:[zoom:80%] 2xl:[zoom:100%] flex items-center gap-2 rounded-full border border-[#0080C6] px-4 py-2 text-md hover:bg-primary hover:text-white transition"
                                  title="Trusted Partners">
                                  <img src="/assets/images/icons/partner.svg" alt=""
                                      className="transition group-hover:brightness-0 group-hover:invert" />
                                  <div className="flex flex-col">
                                      <small
                                          className="block text-[10px] text-[#3D6E89] transition group-hover:text-white">Trusted
                                          Partners</small>
                                      <span
                                          className="font-bold text-[#0080C6] text-sm transition group-hover:text-white">Empanelments</span>
                                  </div>
                              </a>
                          </li>
                      </ul>
                      {/* // Top Button Section */}

                      {/* Navigation */}
                      <nav className="hidden xl:flex items-center justify-center relative">
                          <div className="group h-full flex items-center">
                              <a href="#"
                                  className="flex items-center gap-1 text-black group-hover:text-primary font-medium h-full cursor-pointer transition duration-200 ease-in-out py-3">
                                  About Us <i className="ti ti-chevron-down transition-transform group-hover:rotate-180"></i>
                              </a>
                              <div
                                  className="w-[260px] absolute top-12 left-50 bg-gray-100 border-b border-gray-200 shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                                  <div className="p-5">
                                      <ul className="gap-4 flex flex-col">
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Overview</a>
                                          </li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Chairman’s
                                                  Message</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Managing
                                                  Director’s Message</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Mission &
                                                  Vision</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Awards &
                                                  Recognition</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Infrastructure
                                                  & Facilities</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">CSR
                                                  Activities</a></li>
                                      </ul>
                                  </div>
                              </div>
                          </div>
                          <div className="group h-full flex items-center">
                              <a href="/specialities"
                                  className="flex items-center gap-1 text-black group-hover:text-primary font-medium h-full cursor-pointer transition duration-200 ease-in-out py-3">
                                  Departments <i className="ti ti-chevron-down transition-transform group-hover:rotate-180"></i>
                              </a>
                              <div
                                  className="absolute top-12 left-0 w-full bg-gray-100 border-b border-gray-200 shadow-xl opacity-0 pointer-events-none translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                                  <ul className="max-w-7xl mx-auto grid grid-cols-4 gap-6 p-6">
                                      {/* Accident & Emergency Medicine */}
                                      <li>
                                          <a href="#" className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Accident-Emergency-Medicine.png" alt="Accident & Emergency Medicine" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Accident & Emergency Medicine</span>
                                          </a>
                                      </li>

                                      {/* Pediatric Cardiology */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Pediatric-Cardiology.png"
                                                      alt="Pediatric Cardiology"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Pediatric Cardiology</span>
                                          </a>
                                      </li>

                                      {/* Plastic Reconstructive Surgery */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Plastic-Reconstructive-Surgery.png"
                                                      alt="Plastic Reconstructive Surgery"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Plastic Reconstructive Surgery</span>
                                          </a>
                                      </li>

                                      {/* Psychiatry */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Psychiatry.png"
                                                      alt="Psychiatry" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Psychiatry</span>
                                          </a>
                                      </li>

                                      {/* Urology & Kidneys */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Urology-Kidneys.png"
                                                      alt="Urology & Kidneys"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Urology &amp; Kidneys</span>
                                          </a>
                                      </li>

                                      {/* General & Minimally Surgery Department */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/general-minimally-surgery.png"
                                                      alt="General & Minimally Surgery Department"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>General &amp; Minimally Surgery Department</span>
                                          </a>
                                      </li>

                                      {/* Anesthesiology */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/anesthesiology.png"
                                                      alt="Anesthesiology" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Anesthesiology</span>
                                          </a>
                                      </li>

                                      {/* Cardio Thoracic & Vascular Surgery */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/cardio-thoracic-vascular-surgery.png"
                                                      alt="Cardio Thoracic & Vascular Surgery"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Cardio Thoracic &amp; Vascular Surgery</span>
                                          </a>
                                      </li>

                                      {/* Cardiology */}
                                      <li>
                                          <a href="/cardiology"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/cardio-thoracic-vascular-surgery.png"
                                                      alt="Cardiology"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Cardiology</span>
                                          </a>
                                      </li>

                                      {/* Dermatologist */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Dermatologist.png"
                                                      alt="Dermatologist" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Dermatologist</span>
                                          </a>
                                      </li>

                                      {/* Radio-Diagnosis & Imaging Sciences */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Radio-Diagnosis.png"
                                                      alt="Radio-Diagnosis & Imaging Sciences"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Radio-Diagnosis &amp; Imaging Sciences</span>
                                          </a>
                                      </li>

                                      {/* Endocrinology & Metabolism */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Endocrinology-Metabolism.png"
                                                      alt="Endocrinology & Metabolism"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Endocrinology &amp; Metabolism</span>
                                          </a>
                                      </li>

                                      {/* Dentistry */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Dentistry.png"
                                                      alt="Dentistry" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Dentistry</span>
                                          </a>
                                      </li>

                                      {/* ENT */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/ENT.png"
                                                      alt="ENT" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>ENT</span>
                                          </a>
                                      </li>

                                      {/* Gastroenterology & Gastrointestinal Surgery */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Gastroenterology.png"
                                                      alt="Gastroenterology & Gastrointestinal Surgery"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Gastroenterology &amp; Gastrointestinal Surgery</span>
                                          </a>
                                      </li>

                                      {/* General Medicine */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/General-Medicine.png"
                                                      alt="General Medicine"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>General Medicine</span>
                                          </a>
                                      </li>

                                      {/* Obstetrics & Gynaecology */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Obstetrics-Gynaecology.png"
                                                      alt="Obstetrics & Gynaecology"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Obstetrics &amp; Gynaecology</span>
                                          </a>
                                      </li>

                                      {/* Oncology */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Oncology.png"
                                                      alt="Oncology" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Oncology</span>
                                          </a>
                                      </li>

                                      {/* Orthopedics */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Orthopedics.png"
                                                      alt="Orthopedics" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Orthopedics</span>
                                          </a>
                                      </li>

                                      {/* Paediatrics & Neonatology */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Paediatrics-Neonatology.png"
                                                      alt="Paediatrics & Neonatology"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Paediatrics &amp; Neonatology</span>
                                          </a>
                                      </li>

                                      {/* Pediatric and Preventive Dentistry */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Pediatric-Preventive-Dentistry.png"
                                                      alt="Pediatric and Preventive Dentistry"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Pediatric and Preventive Dentistry</span>
                                          </a>
                                      </li>

                                      {/* Infectious Disease */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Infectious-Disease.png"
                                                      alt="Infectious Disease"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Infectious Disease</span>
                                          </a>
                                      </li>

                                      {/* Neuroscience */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Neuroscience.png"
                                                      alt="Neuroscience" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Neuroscience</span>
                                          </a>
                                      </li>

                                      {/* Nephrology */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Nephrology.png"
                                                      alt="Nephrology" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Nephrology</span>
                                          </a>
                                      </li>

                                      {/* Gynaecological Oncology */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Gynaecological-Oncology.png"
                                                      alt="Gynaecological Oncology"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Gynaecological Oncology</span>
                                          </a>
                                      </li>

                                      {/* Ophthalmology */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Ophthalmology.png"
                                                      alt="Ophthalmology" className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Ophthalmology</span>
                                          </a>
                                      </li>

                                      {/* Pulmonology / Respiratory Medicine */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Pulmonology.png"
                                                      alt="Pulmonology / Respiratory Medicine"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Pulmonology / Respiratory Medicine</span>
                                          </a>
                                      </li>

                                      {/* Interventional Pain Management */}
                                      <li>
                                          <a href="#"
                                              className="group flex leading-4 items-center gap-3 text-sm text-gray-700 hover:text-primary font-medium transition">
                                              <div className="bg-primary p-0.5">
                                                  <img src="/assets/images/specialities/icons/Interventional-Pain-Management.png"
                                                      alt="Interventional Pain Management"
                                                      className="w-5 h-5 object-contain brightness-0 invert" />
                                              </div>
                                              <span>Interventional Pain Management</span>
                                          </a>
                                      </li>
                                  </ul>
                              </div>
                          </div>
                          <div className="group h-full flex items-center">
                              <a href="#"
                                  className="flex items-center gap-1 text-black group-hover:text-primary font-medium h-full cursor-pointer transition duration-200 ease-in-out py-3">
                                  Diagnostics <i className="ti ti-chevron-down transition-transform group-hover:rotate-180"></i>
                              </a>
                              <div
                                  className="w-[260px] absolute top-12 left-50 bg-gray-100 border-b border-gray-200 shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                                  <div className="p-5">
                                      <ul className="gap-4 flex flex-col">
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Pathology</a>
                                          </li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Radiology</a>
                                          </li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Nuclear
                                                  Medicine</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Laboratory
                                                  Services</a></li>
                                      </ul>
                                  </div>
                              </div>
                          </div>

                          <a href="/doctors"
                              className="text-black hover:text-primary font-medium transition duration-200 ease-in-out py-3">Doctors</a>

                          <div className="group h-full flex items-center">
                              <a href="#"
                                  className="flex items-center gap-1 text-black group-hover:text-primary font-medium h-full cursor-pointer transition duration-200 ease-in-out py-3">
                                  Patients Desk <i className="ti ti-chevron-down transition-transform group-hover:rotate-180"></i>
                              </a>
                              <div
                                  className="w-[260px] absolute top-12 left-50 bg-gray-100 border-b border-gray-200 shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                                  <div className="p-5">
                                      <ul className="gap-4 flex flex-col">
                                          <li><a href="/admission-process"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Admission
                                                  Process</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Discharge
                                                  Process</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Guidelines
                                                  for Visitors</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Patient
                                                  and Attendant rights</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Insurance</a>
                                          </li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Patient
                                                  Services</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Second
                                                  Opinion</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">24 x 7
                                                  Pharmacy</a></li>
                                      </ul>
                                  </div>
                              </div>
                          </div>
                          <div className="group h-full flex items-center">
                              <a href="#"
                                  className="flex items-center gap-1 text-black group-hover:text-primary font-medium h-full cursor-pointer transition duration-200 ease-in-out py-3">
                                  Services <i className="ti ti-chevron-down transition-transform group-hover:rotate-180"></i>
                              </a>
                              <div
                                  className="w-[260px] absolute top-12 left-50 bg-gray-100 border-b border-gray-200 shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                                  <div className="p-5">
                                      <ul className="gap-4 flex flex-col">
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Emergency
                                                  & Trauma (24x7)</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Ambulance
                                                  Service</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Blood
                                                  Bank</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Pharmacy
                                                  (24x7)</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Dialysis
                                                  Centre</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Health
                                                  Check-up</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Home Care
                                                  Services</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Physiotherapy
                                                  & Rehabilitation</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Organ
                                                  Transplant Services</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Pain
                                                  Management</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Vaccination
                                                  Centre</a></li>
                                      </ul>
                                  </div>
                              </div>
                          </div>

                          <a href="/international-patient-desk"
                              className="text-black hover:text-primary font-medium transition duration-200 ease-in-out py-3">International
                              Patients</a>

                          <div className="group h-full flex items-center">
                              <a href="#"
                                  className="flex items-center gap-1 text-black group-hover:text-primary font-medium h-full cursor-pointer transition duration-200 ease-in-out bg-gray-100 m-2 px-2 rounded">
                                  <i className="ti ti-menu-2 text-2xl"></i>
                              </a>
                              <div
                                  className="w-[260px] absolute top-12 right-0 bg-gray-100 border-b border-gray-200 shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                                  <div className="p-5">
                                      <ul className="gap-4 flex flex-col">
                                          <li><a href="/health-packages"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Health
                                                  Packages</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">TPA &
                                                  Insurance</a></li>
                                          <li><a href="/career"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Career</a>
                                          </li>
                                          <li><a href="/contact-us"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Contact
                                                  Us</a></li>
                                          <li><a href="/news-events"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">News &
                                                  Events</a></li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Press
                                                  Releases</a></li>
                                          <li><a href="/gallery"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Gallery</a>
                                          </li>
                                          <li><a href="/blogs"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">Blogs</a>
                                          </li>
                                          <li><a href="#"
                                                  className="block text-sm text-gray-700 hover:text-primary font-medium">FAQs</a>
                                          </li>
                                      </ul>
                                  </div>
                              </div>
                          </div>
                      </nav>
                      {/* // Navigation */}
                  </div>
                  <div className="flex items-center gap-4">
                      <img src="/assets/images/certified_logo.webp" className="w-24 lg:w-32 xl:w-48" alt=""
                          srcSet="/assets/images/certified_logo.webp" />
                      <button id="mobile-menu-open"
                          className="xl:hidden flex items-center bg-gray-100 h-[36px] text-gray-600 hover:text-gray-900 focus:outline-none p-1.5 leading-none rounded-md"
                          aria-label="Open Menu">
                          <i className="ti ti-menu-2 text-2xl"></i>
                      </button>
                  </div>
              </div>
          </header>
          {/* // Header */}

          <div id="mobile-sidebar" className="fixed inset-0 z-50 invisible transition-all duration-300" role="dialog"
              aria-modal="true">
              <div id="mobile-backdrop" className="fixed inset-0 bg-gray-900/50 opacity-0 transition-opacity duration-300"></div>
              <div id="sidebar-panel"
                  className="fixed inset-y-0 right-0 flex w-full max-w-xs translate-x-full flex-col justify-between bg-white p-4 shadow-2xl transition-transform duration-300 ease-in-out">
                  <div>
                      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                          <a href="#" className="text-xl font-bold text-indigo-600"><img src="/assets/images/logo.webp"
                                  className="w-32" alt="" /></a>
                          <button id="mobile-menu-close" className="text-gray-500 hover:text-gray-800 p-1"
                              aria-label="Close Menu">
                              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                      d="M6 18L18 6M6 6l12 12" />
                              </svg>
                          </button>
                      </div>

                      <div className="mt-6 space-y-4">
                          <a href="#" className="block text-base font-semibold text-gray-900 hover:text-indigo-600">Home</a>
                          <div>
                              <button
                                  className="mobile-mega-toggle w-full flex items-center justify-between text-base font-semibold text-gray-900 hover:text-indigo-600 cursor-pointer">
                                  Digital
                                  <svg id="accordion-arrow" className="w-5 h-5 transition-transform duration-200" fill="none"
                                      viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                          d="M19 9l-7 7-7-7" />
                                  </svg>
                              </button>
                              <ul
                                  className="mobile-mega-content max-h-0 overflow-hidden transition-all duration-300 ease-in-out pl-2 space-y-2">
                                  <li><a href="all-digital-marketing.html"
                                          className="block text-xs text-gray-700 hover:text-indigo-600 font-medium">All Digital
                                          Marketing</a></li>
                                  <li><a href="#"
                                          className="block text-xs text-gray-700 hover:text-indigo-600 font-medium">Digital
                                          Strategy</a></li>
                                  <li><a href="#"
                                          className="block text-xs text-gray-700 hover:text-indigo-600 font-medium">Affiliate
                                          Marketing</a></li>
                                  <li><a href="#"
                                          className="block text-xs text-gray-700 hover:text-indigo-600 font-medium">SEO</a></li>
                                  <li><a href="#" className="block text-xs text-gray-700 hover:text-indigo-600 font-medium">Social
                                          Media Marketing</a></li>
                                  <li><a href="#" className="block text-xs text-gray-700 hover:text-indigo-600 font-medium">Google
                                          My Business</a></li>
                                  <li><a href="#"
                                          className="block text-xs text-gray-700 hover:text-indigo-600 font-medium">Meta</a></li>
                                  <li><a href="#"
                                          className="block text-xs text-gray-700 hover:text-indigo-600 font-medium">YouTube Video
                                          Marketing</a></li>
                                  <li><a href="#"
                                          className="block text-xs text-gray-700 hover:text-indigo-600 font-medium">Graphic
                                          Design</a></li>
                              </ul>
                          </div>
                          <div>
                              <button
                                  className="mobile-mega-toggle w-full flex items-center justify-between text-base font-semibold text-gray-900 hover:text-indigo-600 cursor-pointer">
                                  Web & AI
                                  <svg id="accordion-arrow" className="w-5 h-5 transition-transform duration-200" fill="none"
                                      viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                          d="M19 9l-7 7-7-7" />
                                  </svg>
                              </button>
                              <ul
                                  className="mobile-mega-content max-h-0 overflow-hidden transition-all duration-300 ease-in-out pl-2 space-y-2">
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Web
                                          Development</a></li>
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">App
                                          Development</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Progressive
                                          Web App Development</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Software
                                          Development</a></li>
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">AI
                                          Agents</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">LLMs</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Generative
                                          AI</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Automation</a>
                                  </li>
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">AI
                                          APIs</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">ChatGPT</a>
                                  </li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">OpenAI</a>
                                  </li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Chatbot</a>
                                  </li>
                              </ul>
                          </div>
                          <div>
                              <button
                                  className="mobile-mega-toggle w-full flex items-center justify-between text-base font-semibold text-gray-900 hover:text-indigo-600 cursor-pointer">
                                  Business Communication
                                  <svg id="accordion-arrow" className="w-5 h-5 transition-transform duration-200" fill="none"
                                      viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                          d="M19 9l-7 7-7-7" />
                                  </svg>
                              </button>
                              <ul
                                  className="mobile-mega-content max-h-0 overflow-hidden transition-all duration-300 ease-in-out pl-2 space-y-2">
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">CPaaS
                                          & SaaS</a></li>
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Bulk
                                          SMS</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Promotional
                                          SMS</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Transactional
                                          SMS</a></li>
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">OTP
                                          SMS</a></li>
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">DLT
                                          Registration</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">WhatsApp
                                          Business API</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">WhatsApp
                                          Integration</a></li>
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Toll
                                          Free Number</a></li>
                                  <li><a href="#"
                                          className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">Telecommunication</a>
                                  </li>
                                  <li><a href="#" className="block text-sm text-gray-700 hover:text-indigo-600 font-medium">World
                                          Telecommunication Day</a></li>
                              </ul>
                          </div>
                          <div>
                              <button
                                  className="mobile-mega-toggle w-full flex items-center justify-between text-base font-semibold text-gray-900 hover:text-indigo-600 cursor-pointer">
                                  More
                                  <svg id="accordion-arrow" className="w-5 h-5 transition-transform duration-200" fill="none"
                                      viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                          d="M19 9l-7 7-7-7" />
                                  </svg>
                              </button>
                              <ul
                                  className="mobile-mega-content max-h-0 overflow-hidden transition-all duration-300 ease-in-out pl-2 space-y-2">

                              </ul>
                          </div>
                      </div>
                  </div>

                  <div className="pt-6 border-t border-gray-100 space-y-3">
                      <button type="button" id="login-modal"
                          className="block w-full text-center font-medium text-white bg-indigo-600 hover:bg-indigo-700 py-2.5 rounded-lg transition text-sm shadow-xs">Login</button>
                  </div>
              </div>
          </div>
    </>
  );
}
