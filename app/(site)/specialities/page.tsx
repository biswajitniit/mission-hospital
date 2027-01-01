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

export default function SpecialitiesPage() {
  return (
    <>
      <Header />
      {/* Breadcrumb */}
          <div className="bg-gray-50 py-2">
              <div className="w-[90%] mx-auto">
                  <nav className="flex" aria-label="Breadcrumb">
                      <ol className="inline-flex items-center space-x-1 md:space-x-2">
                          <li className="inline-flex items-center">
                              <a href="#" className="text-sm font-medium text-black hover:text-primary">Home</a>
                          </li>
                          <li>
                              <div className="flex items-center gap-2">
                                  <i className="ti ti-chevron-right text-gray-500"></i>
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">Specialities</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Hero Section */}
          <section className="relative isolate overflow-hidden bg-[url('/assets/images/specialities_hero.webp')] bg-cover bg-center py-12 lg:py-16">
              <div className="layer-tile opacity-50"></div>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" aria-hidden="true"></div>
              <div className="relative z-10 mx-auto w-[90%] text-white">
                  <div className="max-w-3xl space-y-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]">
                          <i className="ti ti-stethoscope" aria-hidden="true"></i>
                          Specialist care
                      </span>
                      <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Centres of Excellence</h1>
                      <p className="max-w-2xl text-base leading-7 text-white/90 sm:text-lg">Our specialist doctors provide advanced, patient-focused care across multiple disciplines, combining medical expertise, innovation, and compassion for better outcomes.</p>
                      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                          <a href="#" className="inline-flex items-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium lg:px-6 px-4 py-4 transition-all duration-300">
                              book appointment <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                          <a href="tel:8687500500" className="group flex items-center text-start gap-2 border border-primary bg-white px-4 py-2 text-md hover:bg-primary hover:text-white transition">
                              <i className="ti ti-phone-call text-2xl text-primary group-hover:text-white"></i>
                              <div className="flex flex-col">
                                  <small className="block text-[10px] text-primary/80 transition group-hover:text-white">Call to book an appointment</small>
                                  <span className="font-semibold tracking-wider text-primary transition group-hover:text-white">8687500500</span>
                              </div>
                          </a>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Hero Section */}

          {/* Speciality List */}
          <section className="bg-white relative py-8 lg:py-12 2xl:py-16">
              <div className="w-[80%] lg:max-w-3xl mx-auto space-y-2 lg:space-y-4 text-center mb-4">
                  {/* Content for specialities */}
                  <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-center text-sky-600 leading-tight">Find the Right Department</h2>
                  <p className="text-sm leading-relaxed md:text-base lg:text-lg">Search and discover our wide range of medical departments and speciality care services.</p>
              </div>
              <div className="w-[90%] mx-auto">
                  <div className="max-w-4xl mx-auto mb-10 lg:mb-16 flex flex-col md:flex-row gap-4">
                      <input type="search" placeholder="Search for specilities..." className="w-full border border-gray-300 text-black p-5 outline-none transition" />
                      <button className="bg-secondary px-7 text-xl font-medium text-white transition hover:bg-red-600">Search</button>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4 xl:gap-8">

                      {/* Speciality items will be dynamically generated here */}
                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Cardiology.png" alt="Cardiology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Cardiology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">12 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Accident-Emergency-Medicine.png" alt="Accident & Emergency Medicine" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Accident & Emergency Medicine</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Pediatric-Cardiology.png" alt="Pediatric Cardiology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Pediatric Cardiology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Plastic-Reconstructive-Surgery.png" alt="Plastic Reconstructive Surgery" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Plastic Reconstructive Surgery</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Psychiatry.png" alt="Psychiatry" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Psychiatry</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Urology-Kidneys.png" alt="Urology & Kidneys" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Urology & Kidneys</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/general-minimally-surgery.png" alt="General & Minimally Surgery Department" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">General & Minimally Surgery Department</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/anesthesiology.png" alt="Anesthesiology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Anesthesiology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Cardiology.png" alt="Cardio Thoracic & Vascular Surgery" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Cardio Thoracic & Vascular Surgery</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Dermatologist.png" alt="Dermatology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Dermatology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Radio-Diagnosis.png" alt="Radio-Diagnosis & Imaging Sciences" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Radio-Diagnosis &amp; Imaging Sciences</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Endocrinology-Metabolism.png" alt="Endocrinology & Metabolism" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Endocrinology &amp; Metabolism</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Dentistry.png" alt="Dentistry" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Dentistry</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/ENT.png" alt="ENT" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">ENT</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Gastroenterology.png" alt="Gastroenterology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Gastroenterology &amp; Gastrointestinal Surgery</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/General-Medicine.png" alt="General Medicine" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">General Medicine</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>


                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Obstetrics-Gynaecology.png" alt="Obstetrics & Gynaecology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Obstetrics &amp; Gynaecology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Oncology.png" alt="Oncology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Oncology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Orthopedics.png" alt="Orthopedics" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Orthopedics</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Paediatrics-Neonatology.png" alt="Paediatrics & Neonatology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Paediatrics &amp; Neonatology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Pediatric-Preventive-Dentistry.png" alt="Pediatric & Preventive Dentistry" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Pediatric &amp; Preventive Dentistry</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Infectious-Disease.png" alt="Infectious Disease" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Infectious Disease</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>


                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Neuroscience.png" alt="Neuroscience" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Neuroscience</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Nephrology.png" alt="Nephrology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Nephrology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Gynaecological-Oncology.png" alt="Gynaecological Oncology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Gynaecological Oncology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Ophthalmology.png" alt="Ophthalmology" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Ophthalmology</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Pulmonology.png" alt="Pulmonology & Respiratory Medicine" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Pulmonology &amp; Respiratory Medicine</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>

                      <a href="#" className="p-4 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:border-primary hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] transition">
                          <div className="flex flex-row items-center gap-3">
                              <img src="/assets/images/specialities/icons/Interventional-Pain-Management.png" alt="Interventional Pain Management" className="w-20 h-20 object-cover bg-slate-50" />
                              <div>
                                  <h3 className="text-lg leading-tight font-semibold">Interventional Pain Management</h3>
                                  <p className="opacity-50 text-xs tracking-wide mt-1">5 Doctors Available</p>
                              </div>
                          </div>
                      </a>


                  </div>
              </div>
          </section>
          {/* // Speciality List */}

          {/*  */}
          <section className="bg-[#F1EFEC] py-8 lg:py-10 2xl:py-12">
              <div className="w-[90%] mx-auto px-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                      {/* Expert Specialists */}
                      <div className="flex items-center gap-5 xl:border-r xl:border-gray-200 xl:pr-6">
                          <div className="w-[60px] h-[60px] shrink-0 rounded-full bg-white flex items-center justify-center text-[#E83255]">
                              <i className="ti ti-user-star text-3xl"></i>
                          </div>
                          <div>
                              <h3 className="text-xl font-semibold text-gray-700 leading-tight">
                                  Expert Specialists
                              </h3>
                              <p className="text-sm text-gray-500 mt-1">
                                  Highly qualified and experienced doctors.
                              </p>
                          </div>
                      </div>

                      {/* Comprehensive Care */}
                      <div className="flex items-center gap-5 xl:border-r xl:border-gray-200 xl:pr-6">
                          <div className="w-[60px] h-[60px] shrink-0 rounded-full bg-white flex items-center justify-center text-[#E83255]">
                              <i className="ti ti-shield-check text-3xl"></i>
                          </div>
                          <div>
                              <h3 className="text-xl font-semibold text-gray-700 leading-tight">
                                  Comprehensive Care
                              </h3>
                              <p className="text-sm text-gray-500 mt-1">
                                  Advanced treatments across all departments.
                              </p>
                          </div>
                      </div>

                      {/* Easy Appointments */}
                      <div className="flex items-center gap-5 xl:border-r xl:border-gray-200 xl:pr-6">
                          <div className="w-[60px] h-[60px] shrink-0 rounded-full bg-white flex items-center justify-center text-[#E83255]">
                              <i className="ti ti-calendar-event text-3xl"></i>
                          </div>
                          <div>
                              <h3 className="text-xl font-semibold text-gray-700 leading-tight">
                                  Easy Appointments
                              </h3>
                              <p className="text-sm text-gray-500 mt-1">
                                  Book appointments quickly and easily.
                              </p>
                          </div>
                      </div>

                      {/* Patient First */}
                      <div className="flex items-center gap-5">
                          <div className="w-[60px] h-[60px] shrink-0 rounded-full bg-white flex items-center justify-center text-[#E83255]">
                              <i className="ti ti-heart-handshake text-3xl"></i>
                          </div>
                          <div>
                              <h3 className="text-xl font-semibold text-gray-700 leading-tight">
                                  Patient First
                              </h3>
                              <p className="text-sm text-gray-500 mt-1">
                                  Your health and well-being are our top priority.
                              </p>
                          </div>
                      </div>

                  </div>
              </div>
          </section>

          {/* CTA Section */}
          <section className="bg-[#0e203f] px-4 py-16 md:py-20 text-center relative overflow-hidden">
              <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                  <svg className="h-full w-full" viewBox="0 0 1200 420" preserveAspectRatio="none">
                      <g fill="none" stroke="#85B5E5" strokeOpacity=".18" strokeWidth="1.2">
                          <path d="M-40 300C150 280 260 195 420 205S680 300 830 250S1060 110 1240 165M-40 314C150 294 260 209 420 219S680 314 830 264S1060 124 1240 179M-40 328C150 308 260 223 420 233S680 328 830 278S1060 138 1240 193M-40 342C150 322 260 237 420 247S680 342 830 292S1060 152 1240 207M-40 356C150 336 260 251 420 261S680 356 830 306S1060 166 1240 221M-40 370C150 350 260 265 420 275S680 370 830 320S1060 180 1240 235M-40 384C150 364 260 279 420 289S680 384 830 334S1060 194 1240 249M-40 398C150 378 260 293 420 303S680 398 830 348S1060 208 1240 263"></path>
                      </g>
                  </svg>
              </div>
              <div className="max-w-7xl mx-auto">

                  {/* Phone Icon */}
                  <div className="flex justify-center mb-6">
                      <div className="w-[90px] h-[90px] rounded-full border-2 border-red-600/70 bg-red-600/10 flex items-center justify-center">
                          <i className="ti ti-phone text-red-500 text-4xl" aria-hidden="true"></i>
                      </div>
                  </div>

                  {/* Small Heading */}
                  <p className="text-gray-300 text-xl md:text-2xl font-semibold mb-4">
                      Need Medical Care?
                  </p>

                  {/* Main Heading */}
                  <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-10">
                      Looking for Expert Healthcare at The Mission Hospital?
                  </h2>

                  {/* Features */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-12">

                      <div className="flex items-center gap-3 text-gray-300 text-lg md:text-xl">
                          <i className="ti ti-circle-check text-red-500" aria-hidden="true"></i>
                          <span>Advanced Medical Technology</span>
                      </div>

                      <div className="flex items-center gap-3 text-gray-300 text-lg md:text-xl">
                          <i className="ti ti-circle-check text-red-500" aria-hidden="true"></i>
                          <span>Compassionate Healthcare</span>
                      </div>

                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

                      {/* Appointment Button */}
                      <a href="#appointment"
                      className="inline-flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white font-semibold text-lg px-9 py-5 rounded-xl transition-all duration-300 w-full sm:w-auto">
                          Book Appointment
                          <i className="ti ti-arrow-right" aria-hidden="true"></i>
                      </a>

                      {/* Phone Button */}
                      <a href="tel:+919281048387"
                      className="inline-flex items-center justify-center gap-3 border-2 border-gray-500 hover:border-red-500 text-white font-semibold text-lg px-10 py-[18px] rounded-xl transition-all duration-300 w-full sm:w-auto">
                          <i className="ti ti-phone" aria-hidden="true"></i>
                          +91 9281048387
                      </a>

                  </div>

              </div>
          </section>


          {/* Faq Section */}
          <section className="relative bg-white py-8 lg:py-12 2xl:py-16">
              <div className="relative mx-auto max-w-7xl">
                  <div className="relative space-y-3 2xl:space-y-4" data-faq-accordion>
                      {/* FAQ 1 */}
                      <div className="faq-item overflow-hidden border border-slate-200">
                          <button type="button" className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded="true" aria-controls="specialities-faq-answer-1">
                              <span className="text-md lg:text-lg leading-tight font-semibold text-gray-900">
                                  How can I find the right doctor for my health condition?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out rotate-45" aria-hidden="true">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div id="specialities-faq-answer-1" className="faq-content max-h-[200px] opacity-100 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  You can browse our doctor list by department or specialty and choose a doctor based on their area of expertise, experience, and consultation availability.
                              </p>
                          </div>
                      </div>

                      {/* FAQ 2 */}
                      <div className="faq-item overflow-hidden border border-slate-200">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded="false" aria-controls="specialities-faq-answer-2">
                              <span className="text-md lg:text-lg leading-tight font-semibold text-gray-900">
                                  How can I book an appointment with a doctor?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out" aria-hidden="true">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div id="specialities-faq-answer-2" className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  You can book an appointment through our online appointment system
                                  or contact The Mission Hospital directly for assistance with scheduling your consultation.
                              </p>
                          </div>
                      </div>

                      {/* FAQ 03 */}
                      <div className="faq-item overflow-hidden border border-slate-200">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded="false" aria-controls="specialities-faq-answer-3">
                              <span className="text-md lg:text-lg leading-tight font-semibold text-gray-900">
                                  Can I choose a doctor based on their specialty?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out" aria-hidden="true">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div id="specialities-faq-answer-3" className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes. Our doctors are listed according to their respective departments
                                  and specialties, making it easier to find the right specialist for your healthcare needs.
                              </p>
                          </div>
                      </div>

                      {/* FAQ 04 */}
                      <div className="faq-item overflow-hidden border border-slate-200">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded="false" aria-controls="specialities-faq-answer-4">
                              <span className="text-md lg:text-lg leading-tight font-semibold text-gray-900">
                                  Can I book a doctor's appointment online?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out" aria-hidden="true">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div id="specialities-faq-answer-4" className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes, you can conveniently request an appointment online by selecting
                                  your preferred department, doctor, date, and available consultation time.
                              </p>
                          </div>
                      </div>

                      {/* FAQ 05 */}
                      <div className="faq-item overflow-hidden border border-slate-200">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded="false" aria-controls="specialities-faq-answer-5">
                              <span className="text-md lg:text-lg leading-tight font-semibold text-gray-900">
                                  What should I bring for my doctor consultation?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out" aria-hidden="true">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div id="specialities-faq-answer-5" className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Please carry your previous medical reports, prescriptions, diagnostic
                                  reports, medication details, and other relevant medical records for your consultation.
                              </p>
                          </div>
                      </div>

                      {/* FAQ 06 */}
                      <div className="faq-item overflow-hidden border border-slate-200">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left" aria-expanded="false" aria-controls="specialities-faq-answer-6">
                              <span className="text-md lg:text-lg leading-tight font-semibold text-gray-900">
                                  Can I consult the same doctor for a follow-up visit?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out" aria-hidden="true">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div id="specialities-faq-answer-6" className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes. You can request a follow-up appointment with the same doctor,
                                  subject to the doctor's availability and schedule.
                              </p>
                          </div>
                      </div>

                  </div>
              </div>
          </section>
          {/* // Faq Section */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="specialities" />
    </>
  );
}
