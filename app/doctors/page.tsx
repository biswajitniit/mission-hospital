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

export default function DoctorsPage() {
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
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">Doctors</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Hero Section */}
          <section className="relative overflow-hidden py-8 lg:py-12 2xl:py-16">
              <div className="absolute inset-0 h-[100%] -z-[1] bg-[linear-gradient(to_right,#0E4681_0%,#0080C6_50%,#0E4681_100%)]"></div>
              {/* <div className="absolute inset-[-20%_0%_0%] h-[100%] -z-[1] bg-[linear-gradient(#0080C6_0%,#fff_100%)]"></div> */}
              {/* <div className="absolute inset-0 h-[100%] -z-[1] bg-tertiary/10"></div> */}
              <div className="layer-tile opacity-25"></div>
              <div className="max-w-4xl mx-auto text-center text-white">
                  <h1 className="text-2xl md:text-4xl xl:text-5xl font-bold">Meet Our Specialists</h1>
                  <p className="text-lg opacity-80 mt-4">Our team of highly skilled and compassionate doctors is dedicated to providing exceptional healthcare services. With expertise in various medical specialties, they are committed to delivering personalized care and ensuring the well-being of our patients.</p>
                  <div className="pt-8 flex flex-col md:flex-row items-center gap-4">
                      <input type="search" placeholder="Search for doctors..." className="w-full bg-white/80 shadow backdrop-blur-md border-0 text-black py-3.5 px-4 lg:px-6 outline-none transition" />
                      <div className="relative w-full">
                          <select className="w-full appearance-none bg-white/80 shadow backdrop-blur-md border-0 text-black py-3.5 px-4 lg:px-6 pr-12 outline-none transition">
                              <option value="all-specialities">All Specialities</option>
                              <option value="accident-emergency-medicine">Accident &amp; Emergency Medicine</option>
                              <option value="pediatric-cardiology">Pediatric Cardiology</option>
                              <option value="plastic-reconstructive-surgery">Plastic Reconstructive Surgery</option>
                              <option value="psychiatry">Psychiatry</option>
                              <option value="urology-kidneys">Urology &amp; Kidneys</option>
                              <option value="general-minimally-surgery">General &amp; Minimally Surgery Department</option>
                              <option value="anesthesiology">Anesthesiology</option>
                              <option value="cardio-thoracic-vascular-surgery">Cardio Thoracic &amp; Vascular Surgery</option>
                              <option value="cardiology">Cardiology</option>
                              <option value="dermatologist">Dermatologist</option>
                              <option value="radio-diagnosis-imaging-sciences">Radio-Diagnosis &amp; Imaging Sciences</option>
                              <option value="endocrinology-metabolism">Endocrinology &amp; Metabolism</option>
                              <option value="dentistry">Dentistry</option>
                              <option value="ent">ENT</option>
                              <option value="gastroenterology-gastrointestinal-surgery">Gastroenterology &amp; Gastrointestinal Surgery</option>
                              <option value="general-medicine">General Medicine</option>
                              <option value="obstetrics-gynaecology">Obstetrics &amp; Gynaecology</option>
                              <option value="oncology">Oncology</option>
                              <option value="orthopedics">Orthopedics</option>
                              <option value="paediatrics-neonatology">Paediatrics &amp; Neonatology</option>
                              <option value="pediatric-preventive-dentistry">Pediatric and Preventive Dentistry</option>
                              <option value="infectious-disease">Infectious Disease</option>
                              <option value="neuroscience">Neuroscience</option>
                              <option value="nephrology">Nephrology</option>
                              <option value="gynaecological-oncology">Gynaecological Oncology</option>
                              <option value="ophthalmology">Ophthalmology</option>
                              <option value="pulmonology-respiratory-medicine">Pulmonology / Respiratory Medicine</option>
                              <option value="interventional-pain-management">Interventional Pain Management</option>
                          </select>
                          <i className="ti ti-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"></i>
                      </div>
                      <button className="bg-secondary shadow flex items-center justify-center px-7 py-3.5 text-white transition hover:bg-red-600">Search</button>
                  </div>
              </div>
          </section>
          {/* // Hero Section */}

          {/* Doctor List */}
          <section className="py-8 lg:py-12 2xl:py-16 relative bg-white">
              <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                  {/* Loop */}
                  <div className="relative overflow-hidden bg-white shadow-[0_0_15px_rgba(0,0,0,0.1)]">
                      <div className="grid grid-cols-2">
                          <div className="aspect-square w-full relative">
                              <img src="/assets/images/doctors/d1.jpg" alt="Doctor 1" className="w-full h-full object-cover" />
                          </div>
                          <div className="p-3">
                              <h3 className="text-lg xl:text-xl font-bold text-tertiary mb-1">Dr. Arijit Ghosh</h3>
                              <p className="text-xs inline-flex text-secondary bg-secondary/10 rounded-xl px-2 py-1">Orthopaedics</p>
                              <p className="my-3 block text-xs text-tertiary leading-5">
                                  ORTHOPAEDICS (MBBS, MS, MRCS(ENGLAND),FRCS (TRAUMA &amp; ORTHOPAEDICS))
                              </p>
                              <div className="font-semibold flex items-center gap-1"><i className="ti ti-clipboard-list"></i> 15+ years</div>
                          </div>
                      </div>
                      <div className="grid grid-cols-2">
                          <a href="/drArijit-ghosh" className="flex items-center justify-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium p-3 transition-all duration-300">
                              View Profile <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                          <a href="#" className="flex items-center justify-center uppercase gap-3 border border-tertiary p-3 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" tabIndex={0}>
                              BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>
                  {/* // Loop */}
                  <div className="relative overflow-hidden bg-white shadow-[0_0_15px_rgba(0,0,0,0.1)]">
                      <div className="grid grid-cols-2">
                          <div className="aspect-square w-full relative">
                              <img src="/assets/images/doctors/d2.jpg" alt="Doctor 2" className="w-full h-full object-cover" />
                          </div>
                          <div className="p-3">
                              <h3 className="text-lg xl:text-xl font-bold text-tertiary mb-1">Dr. Shantanu Kumar Das</h3>
                              <p className="text-xs inline-flex text-secondary bg-secondary/10 rounded-xl px-2 py-1">Pulmonology & Respiratory Medicine</p>
                              <p className="my-3 block text-xs text-tertiary leading-5">Pulmonology (MD, FCCP, FCCS)</p>
                              <div className="font-semibold flex items-center gap-1"><i className="ti ti-clipboard-list"></i> 18+ years</div>
                          </div>
                      </div>
                      <div className="grid grid-cols-2">
                          <a href="#" className="flex items-center justify-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium p-3 transition-all duration-300">
                              View Profile <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                          <a href="#" className="flex items-center justify-center uppercase gap-3 border border-tertiary p-3 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" tabIndex={0}>
                              BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>
                  <div className="relative overflow-hidden bg-white shadow-[0_0_15px_rgba(0,0,0,0.1)]">
                      <div className="grid grid-cols-2">
                          <div className="aspect-square w-full relative">
                              <img src="/assets/images/doctors/d3.jpg" alt="Doctor 3" className="w-full h-full object-cover" />
                          </div>
                          <div className="p-3">
                              <h3 className="text-lg xl:text-xl font-bold text-tertiary mb-1">Dr. Urmi Sanyal</h3>
                              <p className="text-xs inline-flex text-secondary bg-secondary/10 rounded-xl px-2 py-1">Obsterics & Gynaecology</p>
                              <p className="my-3 block text-xs text-tertiary leading-5">
                                  Obsterics and Gynaecology (MBBS, MS, DNB, MRCOG, FMAS)
                              </p>
                              <div className="font-semibold flex items-center gap-1"><i className="ti ti-clipboard-list"></i> 21+ years</div>
                          </div>
                      </div>
                      <div className="grid grid-cols-2">
                          <a href="#" className="flex items-center justify-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium p-3 transition-all duration-300">
                              View Profile <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                          <a href="#" className="flex items-center justify-center uppercase gap-3 border border-tertiary p-3 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" tabIndex={0}>
                              BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>
                  <div className="relative overflow-hidden bg-white shadow-[0_0_15px_rgba(0,0,0,0.1)]">
                      <div className="grid grid-cols-2">
                          <div className="aspect-square w-full relative">
                              <img src="/assets/images/doctors/d4.jpg" alt="Doctor 4" className="w-full h-full object-cover" />
                          </div>
                          <div className="p-3">
                              <h3 className="text-lg xl:text-xl font-bold text-tertiary mb-1">Dr. Rahul Bose</h3>
                              <p className="text-xs inline-flex text-secondary bg-secondary/10 rounded-xl px-2 py-1">CTVS</p>
                              <p className="my-3 block text-xs text-tertiary leading-5" title="CTVS (M.Ch)">
                                  CTVS (M.Ch)
                              </p>
                              <div className="font-semibold flex items-center gap-1"><i className="ti ti-clipboard-list"></i> 10+ years</div>
                          </div>
                      </div>
                      <div className="grid grid-cols-2">
                          <a href="#" className="flex items-center justify-center uppercase gap-3 bg-red-600 hover:bg-red-700 text-white font-medium p-3 transition-all duration-300">
                              View Profile <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                          <a href="#" className="flex items-center justify-center uppercase gap-3 border border-tertiary p-3 font-medium text-tertiary transition hover:bg-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary" tabIndex={0}>
                              BOOK APPOINTMENT <i className="ti ti-arrow-right text-lg leading-none"></i>
                          </a>
                      </div>
                  </div>
              </div>
          </section>
          {/* // Doctor List */}

          {/* Faq Section */}
          <section className="py-8 lg:py-12 2xl:py-16 relative relative bg-slate-200">
              <div className="mx-auto w-[90%] relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 xl:gap-8 items-start">
                  <div className="lg:col-span-5 space-y-6 lg:space-y-8 xl:space-y-12 sticky top-36">
                      <div className="space-y-2 lg:space-y-4 xl:space-y-6 text-left">
                          {/* Content for specialities */}
                          <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-sky-600 leading-tight">Frequently Asked Questions</h2>
                          <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                              Find answers to common questions about our doctors, specialties, appointments, consultations, and healthcare services.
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
                                  How can I find the right doctor for my health condition?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out rotate-45">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>
                          <div className="faq-content max-h-[200px] opacity-100 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  You can browse our doctor list by department or specialty and choose a doctor based on their area of expertise, experience, and consultation availability.
                              </p>
                          </div>
                      </div>

                      {/* FAQ 2 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  How can I book an appointment with a doctor?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  You can book an appointment through our online appointment system
                                  or contact The Mission Hospital directly for assistance with scheduling your consultation.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 03 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can I choose a doctor based on their specialty?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes. Our doctors are listed according to their respective departments
                                  and specialties, making it easier to find the right specialist for your healthcare needs.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 04 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can I book a doctor's appointment online?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes, you can conveniently request an appointment online by selecting
                                  your preferred department, doctor, date, and available consultation time.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 05 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What should I bring for my doctor consultation?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Please carry your previous medical reports, prescriptions, diagnostic
                                  reports, medication details, and other relevant medical records for your consultation.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 06 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can I consult the same doctor for a follow-up visit?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes. You can request a follow-up appointment with the same doctor,
                                  subject to the doctor's availability and schedule.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 07 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  How can I check a doctor's consultation schedule?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  You can check the doctor's profile and available appointment
                                  information or contact The Mission Hospital for the latest consultation schedule.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 08 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can I consult a specialist without a referral?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Depending on the specialty and clinical requirement, you may be able
                                  to book a consultation directly. The doctor may recommend another specialist
                                  or department if required.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 09 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What should I do if I need immediate medical attention?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  For emergencies, please contact The Mission Hospital's Emergency &
                                  Accident Department immediately rather than waiting for a routine doctor appointment.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 10 */}
                      <div className="faq-item bg-white/50 backdrop-blur-md border-2 border-white overflow-hidden">
                          <button type="button"
                                  className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can I change or cancel my doctor appointment?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Yes. Appointment changes or cancellations may be possible depending
                                  on the hospital's appointment policy. Please contact the hospital as early as possible.
                              </p>
                          </div>
                      </div>

                  </div>
              </div>
          </section>
          {/* // Faq Section */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="doctors" />
    </>
  );
}
