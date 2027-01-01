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

export default function DrArijitGhoshPage() {
  return (
    <>
      <Header />
      {/* Breadcrumb */}
          <div className="bg-slate-100 py-4">
              <div className="w-[90%] mx-auto">
                  <nav className="flex" aria-label="Breadcrumb">
                      <ol className="inline-flex items-center space-x-1 md:space-x-2">
                          <li className="inline-flex items-center">
                              <a href="#" className="text-sm font-medium text-black hover:text-primary">Home</a>
                          </li>
                          <li>
                              <div className="flex items-center gap-2">
                                  <i className="ti ti-chevron-right text-gray-500"></i>
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">Doctors</a>
                              </div>
                          </li>
                          <li>
                              <div className="flex items-center gap-2">
                                  <i className="ti ti-chevron-right text-gray-500"></i>
                                  <span className="text-sm font-medium text-black">Dr. Arijit Ghosh</span>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Hero Section */}
          <section className="relative overflow-hidden py-6 lg:py-8 2xl:py-12 bg-primary">
              {/* <div className="absolute inset-[-15%_0%_0%] h-[100%] -z-[1] bg-[linear-gradient(#0080C6_0%,#fff_100%)]"></div> */}
              <div className="layer-tile"></div>

              <div className="w-[90%] mx-auto grid 2xl:grid-cols-12 lg:grid-cols-8 gap-4 md:gap-6 lg:gap-8 2xl:gap-12 items-center">
                  <div className="2xl:col-span-3 lg:col-span-2">
                      <div className="aspect-squre 2xl:p-2 lg:p-1.5 bg-white shadow-[0_0_15px_rgba(0,0,0,0.1)]">
                          <img src="/assets/images/doctors/d1.jpg" className="w-full object-cover" alt="" />
                      </div>
                  </div>
                  <div className="2xl:col-span-8 lg:col-span-6 text-white">
                      <p>Reg. No : WB-849613</p>
                      <h2 className="text-xl lg:text-2xl 2xl:text-4xl font-bold my-3">Dr. Arijit Ghosh</h2>
                      <p className="inline-flex bg-white/10 rounded-2xl px-3 py-1.5 border border-white/20">Orthopaedics</p>
                      <div className="2xl:space-y-3 flex flex-row gap-4 lg:gap-6 2xl:gap-8 my-6">
                          <div className="flex flex-col gap-1">
                              <span className="flex items-center gap-1 text-sm font-thin uppercase tracking-widest"><i className="ti ti-school text-md"></i> Qualification:</span>
                              <p>MBBS, MS (Orthopaedics), MRCS (England), FRCS ( Trauma & Orthopaedics)</p>
                          </div>
                          <div className="flex flex-col gap-1">
                              <span className="flex items-center gap-1 text-sm font-thin uppercase tracking-widest"><i className="ti ti-clipboard-list text-md"></i> Experience:</span>
                              <p className="truncate">15+ Years Of Experience </p>
                          </div>
                          <div className="flex flex-col gap-1">
                              <span className="flex items-center gap-1 text-sm font-thin uppercase tracking-widest"><i className="ti ti-language-hiragana text-md"></i> Language:</span>
                              <p>Bengali, English, Hindi</p>
                          </div>
                      </div>
                      <div className="flex">
                          <a href="#" className="flex items-center justify-center uppercase gap-3 bg-white text-black hover:bg-red-700 hover:text-white font-medium 2xl:px-6 px-4 py-3 transition-all duration-300">
                              Book Appointment <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                          <a href="tel:8687500500" className="group flex items-center gap-2 border border-white px-4 py-2 text-md bg-primary transition">
                              <i className="ti ti-phone-call text-2xl"></i>
                              <div className="flex flex-col">
                                  <small className="block text-[10px] text-white/70 transition group-hover:text-white">Call to book an appointment</small>
                                  <span className="font-semibold tracking-wider text-white transition group-hover:text-white">8687500500</span>
                              </div>
                          </a>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Hero Section */}

          {/* Doctor Profile */}
          <section className="bg-white relative py-8 lg:py-12 2xl:py-16">
              <div className="w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-5 gap-4 md:gap-6 lg:gap-8 xl:gap-12 items-start">
                  {/* Doctor Profile Content */}
                  <div className="lg:col-span-3 relative shadow bg-white">
                      {/* Tabs */}
                      <div className="flex bg-slate-50 whitespace-nowrap">
                          <button className="flex-1 tab-btn px-6 py-3 border last:border-l-0 border-gray-200 text-sm font-medium text-white bg-slate-500" data-tab="tab1">
                              Overview
                          </button>
                          <button className="flex-1 tab-btn px-6 py-3 border last:border-l-0 border-gray-200 text-sm font-medium text-gray-600" data-tab="tab2">
                              Area of Expertise
                          </button>
                          <button className="flex-1 tab-btn px-6 py-3 border last:border-l-0 border-gray-200 text-sm font-medium text-gray-600" data-tab="tab3">
                              Award & Recognition
                          </button>
                          <button className="flex-1 tab-btn px-6 py-3 border last:border-l-0 border-gray-200 text-sm font-medium text-gray-600" data-tab="tab4">
                              Memberships
                          </button>
                          <button className="flex-1 tab-btn px-6 py-3 border last:border-l-0 border-gray-200 text-sm font-medium text-gray-600" data-tab="tab5">
                              Talk & Publications
                          </button>
                      </div>
                      <div className="p-4 lg:p-6">
                          <div id="tab1" className="tab-content">
                              {/* Overview */}
                              <div className="space-y-3">
                                  <h2 className="text-lg lg:text-xl font-semibold text-primary mb-4">Overview</h2>
                                  <p className="opacity-75 leading-6">Dr. Arijit Ghosh is one of the Best Orthopedic and Joint Replacement Surgeons in Durgapur, West Bengal. He is a senior consultant Orthopedic Specialist in Mission Hospital, Durgapur. Dr. Ghosh has an experience of more than 15 Years in this field. His special field of interest includes Primary and Revision Joint Replacement, Complex trauma including Periprosthetic fractures, Sports Medicine and arthroscopy, Hand and wrist trauma and disorders as Best Bone & Joint Doctor in Durgapur. Dr. Ghosh is also trained in Advanced Trauma Life Support which makes him the Best Trauma Doctor in West Bengal. His other services include knee, shoulder and ankle arthroscopy and is the Best Arthroscopic Surgeon in Durgapur, West Bengal.</p>
                              </div>
                          </div>    
                          <div id="tab2" className="tab-content hidden">
                              {/* Area of Expertise */}
                              <h2 className="text-lg lg:text-xl font-semibold text-primary mb-4">Area of Expertise</h2>
                              <ul className="flex flex-wrap gap-2 lg:gap-3 text-base font-semibold">
                                  <li className="px-4 py-2 rounded-full text-sm bg-slate-50 border">Hip Replacement Surgery</li>
                                  <li className="px-4 py-2 rounded-full text-sm bg-slate-50 border">Knee Replacement Surgery</li>
                                  <li className="px-4 py-2 rounded-full text-sm bg-slate-50 border">Trauma & Fracture Management</li>
                                  <li className="px-4 py-2 rounded-full text-sm bg-slate-50 border">Pelvic Acetabular Surgery</li>
                                  <li className="px-4 py-2 rounded-full text-sm bg-slate-50 border">Spine Surgery</li>
                                  <li className="px-4 py-2 rounded-full text-sm bg-slate-50 border">Arthroscopy (Keyhole Surgery)</li>
                              </ul>
                          </div>    
                          <div id="tab3" className="tab-content hidden">
                              <h2 className="text-lg lg:text-xl font-semibold text-primary mb-4">Award & Recognition</h2>
                              <ul className="list-disc list-inside space-y-1.5">
                                  <li>Best Orthopedic Surgeon of the Year</li>
                                  <li>Outstanding Contribution to Orthopedic Surgery</li>
                                  <li>Excellence in Joint Replacement Surgery</li>
                              </ul>
                          </div>  
                          <div id="tab4" className="tab-content hidden">
                              <h2 className="text-lg lg:text-xl font-semibold text-primary mb-4">Memberships</h2>
                              <ul className="list-disc list-inside space-y-1.5">
                                  <li>Member, American Academy of Orthopaedic Surgeons</li>
                                  <li>Member, European Society of Orthopaedic Surgery</li>
                                  <li>Member, Indian Society of Orthopaedic Surgeons</li>
                              </ul>
                          </div>   
                          <div id="tab5" className="tab-content hidden">
                              <h2 className="text-lg lg:text-xl font-semibold text-primary mb-4">Talk & Publications</h2>
                              <ul className="list-disc list-inside space-y-1.5">
                                  <li>Best Orthopedic Surgeon of the Year</li>
                                  <li>Outstanding Contribution to Orthopedic Surgery</li>
                                  <li>Excellence in Joint Replacement Surgery</li>
                              </ul>
                          </div>   
                      </div>
                  </div>

                  {/* Sidebar Content */}
                  <div className="lg:col-span-2">
                      <div className="bg-white -mt-24 lg:-mt-36 shadow-[0_4px_10px_rgba(0,0,0,0.1)] sticky top-36">
                          <h3 className="text-lg lg:text-xl xl:text-2xl bg-[#0f253c] text-white p-4 text-center mb-4">Schedule Appointment</h3>
                          <small className="block text-center text-gray-800 mb-4">Select a time slot to book an appointment with Dr. Arijit Ghosh</small>
                          <div className="p-4 lg:p-6 xl:p-8 pt-0 lg:pt-0 xl:pt-0 space-y-4 lg:space-y-5 xl:space-y-6">
                              <div className="relative w-full max-w-2xl mx-auto px-8">

                                  {/* Left Arrow */}
                                  <button type="button" className="date-prev absolute left-0 top-1/2 z-10 -translate-y-1/2  flex h-8 w-8 items-center  justify-center text-gray-500 hover:text-gray-800">
                                      <i className="ti ti-chevron-left text-2xl"></i>
                                  </button>

                                  {/* Slider */}
                                  <div className="date-slider">

                                      {/* Date 1 */}
                                      <div className="px-2">
                                          <button type="button" className="date-card flex py-2 w-full flex-col items-center justify-center rounded-xl bg-gray-100 text-slate-700 transition-all duration-300">
                                              <span className="text-sm">Tue</span>
                                              <span className="text-xl font-semibold">06</span>
                                          </button>
                                      </div>

                                      {/* Active Date */}
                                      <div className="px-2">
                                          <button type="button" className="date-card active flex py-2 w-full flex-col items-center justify-center rounded-xl bg-secondary text-white transition-all duration-300">
                                              <span className="text-sm">Wed</span>
                                              <span className="text-xl font-semibold">07</span>
                                          </button>
                                      </div>

                                      {/* Date 3 */}
                                      <div className="px-2">
                                          <button type="button" className="date-card flex py-2 w-full flex-col items-center justify-center rounded-xl bg-gray-100 text-slate-700 transition-all duration-300">
                                              <span className="text-sm">Thu</span>
                                              <span className="text-xl font-semibold">08</span>
                                          </button>
                                      </div>

                                      {/* Date 4 */}
                                      <div className="px-2">
                                          <button type="button" className="date-card flex py-2 w-full flex-col items-center justify-center rounded-xl bg-gray-100 text-slate-700 transition-all duration-300">
                                              <span className="text-sm">Fri</span>
                                              <span className="text-xl font-semibold">09</span>
                                          </button>
                                      </div>

                                      {/* Date 5 */}
                                      <div className="px-2">
                                          <button type="button" className="date-card flex py-2 w-full flex-col items-center justify-center rounded-xl bg-gray-100 text-slate-700 transition-all duration-300">
                                              <span className="text-sm">Sat</span>
                                              <span className="text-xl font-semibold">10</span>
                                          </button>
                                      </div>

                                      {/* Date 6 */}
                                      <div className="px-2">
                                          <button type="button" className="date-card flex py-2 w-full flex-col items-center justify-center rounded-xl bg-gray-100 text-slate-700 transition-all duration-300">
                                              <span className="text-sm">Sun</span>
                                              <span className="text-xl font-semibold">11</span>
                                          </button>
                                      </div>

                                  </div>

                                  {/* Right Arrow */}
                                  <button type="button"
                                      className="date-next absolute right-0 top-1/2 z-10 -translate-y-1/2 flex h-8 w-8 items-center justify-center text-gray-500  hover:text-gray-800">
                                      <i className="ti ti-chevron-right text-2xl"></i>
                                  </button>

                              </div>
                              <div className="grid grid-cols-3 lg:grid-cols-4 gap-4">
                                  <button className="active border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">9:30 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">9:45 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">10:00 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">10:15 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">10:30 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">10:45 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">11:00 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">11:15 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">11:30 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">11:45 AM</button>
                                  <button className="border border-secondary/20 text-black/70 px-3 py-2 font-medium rounded hover:bg-secondary hover:text-white [&.active]:bg-secondary [&.active]:text-white [&.active]:border-secondary transition">12:00 PM</button>
                              </div>
                              <button className="w-full flex items-center justify-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium p-3 transition-all duration-300">
                                  BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                              </button>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Doctor Profile */}

          {/* Blog */}
          <section className="relative py-8 lg:py-12 2xl:py-16 bg-[#F3F6F7]">
              <div className="relative w-[90%] mx-auto">
                  <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-center text-sky-600 leading-tight mb-4">Articles by Dr. Arijit Ghosh</h2>
                  <div className="blog-slider">
                      <div className="m-3 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                          <div className="overflow-hidden aspect-[4/3]">
                              <img src="/assets/images/blog/b1.jpg" alt="health-package" className="w-full h-full object-cover" />
                          </div>    
                          <div className="p-3 lg:p-5 text-black space-y-3">
                              <p className="inline-flex rounded-2xl px-3 py-1.5 bg-gray-200 font-semibold text-primary text-sm">Health Tips</p>
                              <h3 className="text-lg leading-6 font-semibold line-clamp-2">
                                  The Future of Cancer Treatment: Latest Breakthroughs
                              </h3> 
                              <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-500">By Dr. Arijit Ghosh</span>
                                  <span className="text-sm text-gray-500">|</span>
                                  <span className="text-sm text-gray-500">Jan 15, 2026</span>
                              </div>
                              <a href="#" className="inline-flex items-center text-sm font-medium text-secondary hover:text-primary">
                                  LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                              </a>
                          </div>  
                      </div>
                      <div className="m-3 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                          <div className="overflow-hidden aspect-[4/3]">
                              <img src="/assets/images/blog/b2.jpg" alt="health-package" className="w-full h-full object-cover" />
                          </div>    
                          <div className="p-3 lg:p-5 text-black space-y-3">
                              <p className="inline-flex rounded-2xl px-3 py-1.5 bg-gray-200 font-semibold text-primary text-sm">Health Tips</p>
                              <h3 className="text-lg leading-6 font-semibold line-clamp-2">
                                  How Modern Hospitals Are Transforming Patient Care
                              </h3> 
                              <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-500">By Dr. Arijit Ghosh</span>
                                  <span className="text-sm text-gray-500">|</span>
                                  <span className="text-sm text-gray-500">Jan 15, 2026</span>
                              </div>
                              <a href="#" className="inline-flex items-center text-sm font-medium text-secondary hover:text-primary">
                                  LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                              </a>
                          </div>  
                      </div>
                      <div className="m-3 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                          <div className="overflow-hidden aspect-[4/3]">
                              <img src="/assets/images/blog/b3.jpg" alt="health-package" className="w-full h-full object-cover" />
                          </div>    
                          <div className="p-3 lg:p-5 text-black space-y-3">
                              <p className="inline-flex rounded-2xl px-3 py-1.5 bg-gray-200 font-semibold text-primary text-sm">Health Tips</p>
                              <h3 className="text-lg leading-6 font-semibold line-clamp-2">
                                  How Preventive Health Checkups Can Save Your Life
                              </h3> 
                              <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-500">By Dr. Arijit Ghosh</span>
                                  <span className="text-sm text-gray-500">|</span>
                                  <span className="text-sm text-gray-500">Jan 15, 2026</span>
                              </div>
                              <a href="#" className="inline-flex items-center text-sm font-medium text-secondary hover:text-primary">
                                  LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                              </a>
                          </div>  
                      </div>
                      <div className="m-3 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                          <div className="overflow-hidden aspect-[4/3]">
                              <img src="/assets/images/blog/b1.jpg" alt="health-package" className="w-full h-full object-cover" />
                          </div>    
                          <div className="p-3 lg:p-5 text-black space-y-3">
                              <p className="inline-flex rounded-2xl px-3 py-1.5 bg-gray-200 font-semibold text-primary text-sm">Health Tips</p>
                              <h3 className="text-lg leading-6 font-semibold line-clamp-2">
                                  Healthy Heart Package
                              </h3> 
                              <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-500">By Dr. Arijit Ghosh</span>
                                  <span className="text-sm text-gray-500">|</span>
                                  <span className="text-sm text-gray-500">Jan 15, 2026</span>
                              </div>
                              <a href="#" className="inline-flex items-center text-sm font-medium text-secondary hover:text-primary">
                                  LEARN MORE <i className="ti ti-arrow-right ps-1"></i>
                              </a>
                          </div>  
                      </div>
                  </div>
              </div>
          </section>
          {/* // Blog */}

          {/* Docotors */}
          <section className="py-8 lg:py-12 2xl:py-16 relative bg-white space-y-4 lg:space-y-6">
              <div className="w-[80%] lg:max-w-3xl mx-auto space-y-2 lg:space-y-4 text-center">
                  {/* Content for specialities */}
                  <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-center text-sky-600 leading-tight">Excellence Across Specialties</h2>
                  <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                      From advanced diagnostics to specialised treatments, our departments work together to deliver quality healthcare at every stage.
                  </p>
              </div>
              <div className="mx-auto w-[90%]">
                  <div className="relative space-y-4 lg:space-y-6 px-4 lg:px-0">
                      <div className="doctors-slider">
                          <div className="lg:m-3 m-2">
                              <div className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d1.jpg" alt="" className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Arijit Ghosh</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]" title="ORTHOPAEDICS(MBBS,MS,MRCS(ENGLAND),FRCS(TRAUMA & ORTHOPAEDICS))">
                                          ORTHOPAEDICS (MBBS, MS, MRCS(ENGLAND),FRCS (TRAUMA & ORTHOPAEDICS))
                                      </p>
                                      <a href="#" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="lg:m-3 m-2">
                              <div className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d2.jpg" alt="" className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Shantanu Kumar Das</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]" title="Pulmonology (MD, FCCP, FCCS)">
                                          Pulmonology (MD, FCCP, FCCS)
                                      </p>
                                      <a href="#" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="lg:m-3 m-2">
                              <div className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d3.jpg" alt="" className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Urmi Sanyal</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]" title="Obstetrics and Gynaecology(MBBS, MS, DNB,MRCOG,FMAS)">
                                          Obstetrics and Gynaecology(MBBS, MS, DNB,MRCOG,FMAS)
                                      </p>
                                      <a href="#" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="lg:m-3 m-2">
                              <div className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d4.jpg" alt="" className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Rahul Bose</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]" title="CTVS (M.Ch)">
                                          CTVS (M.Ch)
                                      </p>
                                      <a href="#" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                          <div className="lg:m-3 m-2">
                              <div className="border border-dashed border-black/15 bg-white p-2 shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                                  <img src="/assets/images/doctors/d4.jpg" alt="" className="h-full w-full object-cover object-center" />
                                  <div className="px-2 py-4 text-center">
                                      <h3 className="text-base xl:text-xl font-bold text-tertiary">Dr. Rahul Bose</h3>
                                      <p className="mt-2 line-clamp-2 text-xs lg:text-md xl:text-base text-tertiary xl:min-h-[3rem] min-h-[2rem]" title="CTVS (M.Ch)">
                                          CTVS (M.Ch)
                                      </p>
                                      <a href="#" className="mt-4 inline-flex items-center gap-3 border border-tertiary px-3 lg:px-8 py-1.5 lg:py-2.5 text-xs lg:text-sm font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary">
                                          BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                                      </a>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Docotors */}

          {/* FAQ */}
          <section className="py-8 lg:py-12 2xl:py-16 relative relative bg-slate-200">
              <div className="mx-auto w-[90%] relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 xl:gap-8 items-start">
                  <div className="lg:col-span-5 space-y-6 lg:space-y-8 xl:space-y-12 sticky top-36">
                      <div className="space-y-2 lg:space-y-4 xl:space-y-6 text-left">
                          {/* Content for specialities */}
                          <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-sky-600 leading-tight">Frequently Asked Questions</h2>
                          <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                              Find answers to common questions about our doctor's qualifications, areas of expertise, appointments, consultations, and patient care.
                          </p>
                      </div>
                      <div className="bg-white/50 backdrop-blur-md border-2 border-white p-5 lg:p-7 xl:p-10 space-y-3 lg:space-y-4 xl:space-y-6 flex flex-col">
                          <div className="overflow-hidden w-16 h-16 rounded-full border border-white shadow-[0_0_20px_rgba(255,0,0,0.25)]">
                              <img src="/assets/images/author.jpg" alt="faq" className="w-full h-full object-cover" />
                          </div>
                          <h2 className="text-tertiary font-bold text-xl lg:text-2xl">Book a 15 min call</h2>
                          <p className="text-lg">If you any questions, just book a 15-minute call with us before any doubts.</p>
                          <a href="#" className="inline-flex items-center justify-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium lg:px-6 px-4 py-3 transition-all duration-300">
                              Request a call back <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>

                  <div className="lg:col-span-7 2xl:space-y-4 space-y-3 2xl:pl-10 lg:pl-6">
                      {/* FAQ 1 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button" className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What are the qualifications of this doctor?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out rotate-45">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-[200px] opacity-100 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  You can explore the doctor's educational qualifications, professional certifications, training, and clinical experience in the profile section above.
                              </p>
                          </div>
                      </div>

                      {/* FAQ 2 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button" className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What medical conditions does this doctor treat?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  The doctor provides consultation and treatment for conditions related to their area of expertise. Please review the doctor's specialities to understand the medical services offered.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 3 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button" className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  How can I book an appointment with this doctor?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  You can book an appointment through The Mission Hospital's appointment booking system or contact the hospital directly for assistance.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 4 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button" className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What are this doctor's consultation hours?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Consultation hours may vary depending on the doctor's schedule. Please check the available appointment slots or contact the hospital to confirm the timings.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 5 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button" className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can I consult this doctor for a second opinion?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes, you can enquire about a second opinion regarding your diagnosis or treatment plan. Carry your previous medical reports, prescriptions, and relevant investigation results.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 6 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button" className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What documents should I bring to my appointment?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Please bring your previous medical records, prescriptions, diagnostic reports, relevant test results, and any other documents related to your health concern.
                              </p>
                          </div>
                      </div>

                  </div>
              </div>
          </section>
          {/* // FAQ */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="drArijit-ghosh" />
    </>
  );
}
