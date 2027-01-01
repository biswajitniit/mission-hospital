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

export default function CardiologyPage() {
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
                                  <a href="/specialities" className="text-sm font-medium text-black hover:text-primary">Specialities</a>
                              </div>
                          </li>
                          <li>
                              <div className="flex items-center gap-2">
                                  <i className="ti ti-chevron-right text-gray-500"></i>
                                  <span className="text-sm font-medium text-black">Cardiology</span>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Hero Section */}
          <section className="relative isolate overflow-hidden bg-[url('/assets/images/cardiology_hero.webp')] bg-cover bg-center py-12 lg:py-16 xl:min-h-[550px]">
              <div className="layer-tile opacity-25"></div>
              {/* <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" aria-hidden="true"></div> */}
              <div className="relative z-10 mx-auto w-[90%] text-white">
                  <div className="max-w-3xl space-y-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]">
                          <i className="ti ti-stethoscope" aria-hidden="true"></i>
                          Specialist care
                      </span>
                      <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Top Cardiac & Expert Heart Care</h1>
                      <p className="max-w-3xl text-base leading-7 text-white/90 sm:text-lg">The Mission Hospital provides comprehensive cardiac care with advanced diagnosis and treatment for a wide range of heart conditions. Our experienced cardiology team offers personalized care, from preventive heart health and medical management to advanced cardiac procedures and emergency care.</p>
                  </div>
              </div>
          </section>
          {/* // Hero Section */}

          {/* Overview */}
          <section className="py-8 lg:py-12 2xl:py-16 space-y-4 lg:space-y-6 bg-white">
              <div className="w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-12">
                  <div>
                      <img src="/assets/images/specialities/cardiology_img.webp" className="w-full" alt="" />
                  </div>
                  <div className="lg:col-span-3 space-y-2 lg:space-y-4">
                      <span className="text-secondary">CARDIOLOGY DEPARTMENT</span>
                      <h2 className="text-xl lg:text-2xl 2xl:text-4xl font-semibold mb-3">Advanced Cardiology Care for Every Heart Condition</h2>
                      <p>The Mission Hospital Durgapur epitomizes a complete, wholesome; guideline based dedicated approach to all cardio logical problems both invasive and noninvasive. Equipped with the latest generation cardiac catheterization laboratory available in the world today all complex cardio logical interventions like primary and complex angioplasties, balloon valvuloplasties, carotid and peripheral interventions, aortic stent graft implantations, cardiac resynchronization therapies, implantable cardioverter defibrillator imolantations, device closures of various congenital defects the list is unending. Suffice it to say whatever happens in cardiology today in the world happens here maintaining similar international standards.</p>
                      <p>A young dynamic team with learned expertise is the key to this success. In the 3rd year of its birth it has received accolades from all and sundry regarding the phenomenal achievements with enviable success. This has been instrumental in developing a commendable paediatirc cardiac surgery services providing informative and accurate echocardiographic and cardiac catheterization details which forms the backbone to this.</p>
                      <p>All the services are provided at a very reasonable rate well within the limits of affordability of the middle class as well as providing tiered services with plush comfort for those desiring. However it has furthered its humanitarian efforts by offering services even to the underprivileged through a different wing backed up by NGO mediated healthy heart services which is really a remarkable feat remaining within the realms of a private corporate infrastructure.</p>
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
          {/* // Overview */}

          {/* Docotors */}
          <div className="w-[90%] mx-auto space-y-2 lg:space-y-6 bg-slate-50 p-5 lg:p-8 mb-8 lg:mb-12">
              <h2 className="text-xl md:text-2xl xl:text-3xl font-bold text-sky-600 leading-tight">Team of Consultants</h2>
              {/* <p className="text-sm leading-relaxed md:text-base lg:text-lg">
                  Our medical team is made up of highly qualified doctors, nurses, and healthcare professionals who are dedicated to providing exceptional patient care.
              </p> */}
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
                  <a href="#" className="group relative flex overflow-hidden bg-white p-3 gap-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <img src="/assets/images/doctors/d1.jpg" alt="Dr. Arijit Ghosh" className="h-20 w-20 shrink-0 object-cover object-center transition-transform duration-500 group-hover:scale-110" />
                      <div className="min-w-0 pr-10 transition-transform duration-300 group-hover:translate-x-1">
                          <h3 className="text-base xl:text-lg font-bold text-tertiary">Dr. Arijit Ghosh</h3>
                          <p className="mt-1 line-clamp-2 text-xs text-tertiary">ORTHOPAEDICS (MBBS, MS, MRCS(ENGLAND), FRCS (TRAUMA &amp; ORTHOPAEDICS))</p>
                      </div>
                      <span className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" aria-label="Read more">
                          <i className="ti ti-arrow-right text-lg"></i>
                      </span>
                  </a>
                  <a href="#" className="group relative flex overflow-hidden bg-white p-3 gap-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <img src="/assets/images/doctors/d2.jpg" alt="Dr. Shantanu Kumar Das" className="h-20 w-20 shrink-0 object-cover object-center transition-transform duration-500 group-hover:scale-110" />
                      <div className="min-w-0 pr-10 transition-transform duration-300 group-hover:translate-x-1">
                          <h3 className="text-base xl:text-lg font-bold text-tertiary">Dr. Shantanu Kumar Das</h3>
                          <p className="mt-1 line-clamp-2 text-xs text-tertiary">PULMONOLOGY (MD, FCCP, FCCS)</p>
                      </div>
                      <span className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" aria-label="Read more"><i className="ti ti-arrow-right text-lg"></i></span>
                  </a>
                  <a href="#" className="group relative flex overflow-hidden bg-white p-3 gap-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <img src="/assets/images/doctors/d3.jpg" alt="Dr. Urmi Sanyal" className="h-20 w-20 shrink-0 object-cover object-center transition-transform duration-500 group-hover:scale-110" />
                      <div className="min-w-0 pr-10 transition-transform duration-300 group-hover:translate-x-1">
                          <h3 className="text-base xl:text-lg font-bold text-tertiary">Dr. Urmi Sanyal</h3>
                          <p className="mt-1 line-clamp-2 text-xs text-tertiary">OBSTETRICS &amp; GYNAECOLOGY (MBBS, MS, DNB, MRCOG, FMAS)</p>
                      </div>
                      <span className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" aria-label="Read more"><i className="ti ti-arrow-right text-lg"></i></span>
                  </a>
                  <a href="#" className="group relative flex overflow-hidden bg-white p-3 gap-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <img src="/assets/images/doctors/d4.jpg" alt="Dr. Rahul Bose" className="h-20 w-20 shrink-0 object-cover object-center transition-transform duration-500 group-hover:scale-110" />
                      <div className="min-w-0 pr-10 transition-transform duration-300 group-hover:translate-x-1">
                          <h3 className="text-base xl:text-lg font-bold text-tertiary">Dr. Rahul Bose</h3>
                          <p className="mt-1 line-clamp-2 text-xs text-tertiary">CARDIOTHORACIC &amp; VASCULAR SURGERY (M.CH)</p>
                      </div>
                      <span className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" aria-label="Read more"><i className="ti ti-arrow-right text-lg"></i></span>
                  </a>
                  <a href="#" className="group relative flex overflow-hidden bg-white p-3 gap-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <img src="/assets/images/doctors/d1.jpg" alt="Cardiology Consultant" className="h-20 w-20 shrink-0 object-cover object-center transition-transform duration-500 group-hover:scale-110" />
                      <div className="min-w-0 pr-10 transition-transform duration-300 group-hover:translate-x-1">
                          <h3 className="text-base xl:text-lg font-bold text-tertiary">Cardiology Consultant</h3>
                          <p className="mt-1 line-clamp-2 text-xs text-tertiary">INTERVENTIONAL CARDIOLOGY &amp; HEART CARE</p>
                      </div>
                      <span className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" aria-label="Read more"><i className="ti ti-arrow-right text-lg"></i></span>
                  </a>
                  <a href="#" className="group relative flex overflow-hidden bg-white p-3 gap-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <img src="/assets/images/doctors/d2.jpg" alt="Cardiac Care Specialist" className="h-20 w-20 shrink-0 object-cover object-center transition-transform duration-500 group-hover:scale-110" />
                      <div className="min-w-0 pr-10 transition-transform duration-300 group-hover:translate-x-1">
                          <h3 className="text-base xl:text-lg font-bold text-tertiary">Cardiac Care Specialist</h3>
                          <p className="mt-1 line-clamp-2 text-xs text-tertiary">PREVENTIVE CARDIOLOGY &amp; CARDIAC REHABILITATION</p>
                      </div>
                      <span className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" aria-label="Read more"><i className="ti ti-arrow-right text-lg"></i></span>
                  </a>
              </div>
          </div>
          {/* // Docotors */}

          {/* Procedure */}
          <section className="py-8 lg:py-12 2xl:py-16 relative">
              <div className="w-[90%] mx-auto">
                  <div className="max-w-4xl mx-auto text-center space-y-2 lg:space-y-4">
                      <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold">Our Treatments &amp; Procedures</h2>
                      <p className="text-sm leading-relaxed text-gray-600 md:text-base">Comprehensive cardiac care, advanced diagnosis, and personalised treatment from our experienced cardiology team.</p>
                  </div>
                  {/* Scroll-triggered procedures */}
                  <div className="max-w-7xl mx-auto mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-24">
                      <div className="lg:col-span-6">
                          <div className="relative sticky lg:top-[200px] overflow-hidden rounded-2xl bg-slate-200 shadow-sm">
                              <img id="procedure-image"
                                   src="https://images.squarespace-cdn.com/content/v1/68d319634f2fe0433eb3fa46/84d24985-3289-4fb3-87e3-c4c9b3c4f3e8/Doctor%2Bperforming%2Bultrasound%2Bexam%2Bon%2Bpatient.png"
                                   alt="Comprehensive cardiac evaluation"
                                   className="h-[260px] w-full object-cover transition-opacity duration-500 sm:h-[380px] lg:h-[520px]" />
                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-20 text-white sm:p-8 sm:pt-24">
                                  <p id="procedure-count" className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Procedure 01</p>
                                  <h3 id="procedure-image-title" className="mt-2 text-xl font-semibold sm:text-2xl">Comprehensive Cardiac Evaluation</h3>
                              </div>
                          </div>
                      </div>

                      <div className="lg:col-span-6">
                          <div className="procedure-list">
                              <article className="procedure-item flex min-h-[62vh] items-center border-b border-slate-200 py-10 first:pt-0 lg:min-h-[70vh]" data-image="https://images.squarespace-cdn.com/content/v1/68d319634f2fe0433eb3fa46/84d24985-3289-4fb3-87e3-c4c9b3c4f3e8/Doctor%2Bperforming%2Bultrasound%2Bexam%2Bon%2Bpatient.png" data-alt="Doctor performing an echocardiogram" data-title="Comprehensive Cardiac Evaluation">
                                  <div>
                                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">01 / Assessment</span>
                                      <h3 className="mt-4 text-2xl font-bold text-tertiary sm:text-3xl">Comprehensive Cardiac Evaluation</h3>
                                      <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">A detailed assessment of your heart health using medical history, physical examination, and appropriate cardiac tests to identify heart conditions and assess cardiovascular risk. This evaluation helps our specialists understand your symptoms, review risk factors, and create a personalised care plan.</p>
                                  </div>
                              </article>
                              <article className="procedure-item flex min-h-[62vh] items-center border-b border-slate-200 py-10 lg:min-h-[70vh]" data-image="https://www.quironsalud.com/idcsalud-client/cm/images?idMmedia=3016269&amp;locale=es_ES" data-alt="Cardiac ultrasound examination" data-title="ECG &amp; Echocardiography">
                                  <div>
                                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">02 / Diagnostics</span>
                                      <h3 className="mt-4 text-2xl font-bold text-tertiary sm:text-3xl">ECG &amp; Echocardiography</h3>
                                      <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">Advanced cardiac tests to evaluate heart rhythm, heart function, valves, chambers, and overall cardiac performance. The results support early diagnosis, treatment planning, and regular monitoring of your heart health.</p>
                                  </div>
                              </article>
                              <article className="procedure-item flex min-h-[62vh] items-center border-b border-slate-200 py-10 lg:min-h-[70vh]" data-image="https://unicarehearthospital.com/images/bardoli-unicare-heart-institute/bardoli-unicare-heart-institute-05.jpg" data-alt="Cardiac catheterization procedure" data-title="Coronary Angiography">
                                  <div>
                                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">03 / Diagnosis</span>
                                      <h3 className="mt-4 text-2xl font-bold text-tertiary sm:text-3xl">Coronary Angiography</h3>
                                      <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">A specialised diagnostic procedure used to examine the coronary arteries, identify blockages or narrowing, and determine the most appropriate treatment. It gives the cardiology team a clear view of blood flow and helps guide timely intervention when required.</p>
                                  </div>
                              </article>
                              <article className="procedure-item flex min-h-[62vh] items-center border-b border-slate-200 py-10 lg:min-h-[70vh]" data-image="https://heartwise.in/images/procedures/2d-echocardiography.webp" data-alt="Cardiology diagnostic procedure" data-title="Angioplasty &amp; Stent Placement">
                                  <div>
                                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">04 / Intervention</span>
                                      <h3 className="mt-4 text-2xl font-bold text-tertiary sm:text-3xl">Angioplasty &amp; Stent Placement</h3>
                                      <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">A minimally invasive procedure that restores blood flow through narrowed or blocked coronary arteries. A stent may be placed to help keep the artery open and improve circulation, reducing symptoms and supporting better cardiac function.</p>
                                  </div>
                              </article>
                              <article className="procedure-item flex min-h-[62vh] items-center border-b border-slate-200 py-10 lg:min-h-[70vh]" data-image="https://s7g10.scene7.com/is/image/heliosgesundheit/HEL-huenfeld-ultraschall-bildschirm1?dpr=off&amp;qlt=85&amp;ts=1738963507571" data-alt="Cardiology ultrasound monitor" data-title="Cardiac Catheterization">
                                  <div>
                                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">05 / Intervention</span>
                                      <h3 className="mt-4 text-2xl font-bold text-tertiary sm:text-3xl">Cardiac Catheterization</h3>
                                      <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">A diagnostic and interventional procedure used to assess heart chambers, blood vessels, pressures, and coronary circulation for accurate diagnosis and treatment planning. It can also help specialists decide whether medication, intervention, or further testing is appropriate.</p>
                                  </div>
                              </article>
                              <article className="procedure-item flex min-h-[62vh] items-center py-10 lg:min-h-[70vh]" data-image="https://www.chu-rennes.fr/fileadmin/_processed_/2/f/csm_CHURennes_ServiceCardiologie_Echocardiographie_d6dbeff8de.jpg" data-alt="Cardiologist performing an echocardiogram" data-title="Pacemaker Implantation">
                                  <div>
                                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">06 / Rhythm care</span>
                                      <h3 className="mt-4 text-2xl font-bold text-tertiary sm:text-3xl">Pacemaker Implantation</h3>
                                      <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">A procedure to implant a small device that helps regulate abnormal or slow heart rhythms and supports the heart in maintaining an appropriate heartbeat. Our team provides careful assessment, implantation, programming, and follow-up support for every patient.</p>
                                  </div>
                              </article>
                              <article className="procedure-item flex min-h-[62vh] items-center border-b border-slate-200 py-10 lg:min-h-[70vh]" data-image="https://images.squarespace-cdn.com/content/v1/68d319634f2fe0433eb3fa46/84d24985-3289-4fb3-87e3-c4c9b3c4f3e8/Doctor%2Bperforming%2Bultrasound%2Bexam%2Bon%2Bpatient.png" data-alt="Doctor assessing a patient's heart" data-title="Heart Failure Management">
                                  <div>
                                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">07 / Long-term care</span>
                                      <h3 className="mt-4 text-2xl font-bold text-tertiary sm:text-3xl">Heart Failure Management</h3>
                                      <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">Personalized care for patients with heart failure, including medication management, lifestyle guidance, regular monitoring, and advanced treatment options when required. Ongoing follow-up helps manage symptoms, improve quality of life, and reduce the risk of complications.</p>
                                  </div>
                              </article>
                              <article className="procedure-item flex min-h-[62vh] items-center border-b border-slate-200 py-10 lg:min-h-[70vh]" data-image="https://heartwise.in/images/procedures/2d-echocardiography.webp" data-alt="Heart rhythm monitoring in cardiology" data-title="Arrhythmia &amp; Rhythm Management">
                                  <div>
                                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">08 / Rhythm care</span>
                                      <h3 className="mt-4 text-2xl font-bold text-tertiary sm:text-3xl">Arrhythmia &amp; Rhythm Management</h3>
                                      <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">Diagnosis and treatment of irregular heart rhythms through medication, monitoring, and appropriate interventional procedures to help maintain a stable heart rhythm. Each treatment plan is selected according to the rhythm disorder, symptoms, and overall cardiac condition.</p>
                                  </div>
                              </article>
                          </div>
                      </div>
                  </div>


              </div>
          </section>
          {/* // Procedure */}

          {/* Blog */}
          <section className="relative py-8 lg:py-12 2xl:py-16 bg-[#F3F6F7]">
              <div className="relative w-[90%] mx-auto">
                  <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold text-sky-600 leading-tight mb-4">Explore blogs</h2>
                  <div className="blog-slider">
                      <div className="m-3 bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)]">
                          <div className="overflow-hidden aspect-[4/3]">
                              <img src="/assets/images/blog/b1.jpg" alt="health-package" className="w-full h-full object-cover" />
                          </div>    
                          <div className="p-3 lg:p-5 text-black space-y-3">
                              <p className="inline-flex rounded-2xl px-3 py-1.5 bg-gray-200 font-semibold text-primary text-sm">Cardiology</p>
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
                              <p className="inline-flex rounded-2xl px-3 py-1.5 bg-gray-200 font-semibold text-primary text-sm">Cardiology</p>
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
                              <p className="inline-flex rounded-2xl px-3 py-1.5 bg-gray-200 font-semibold text-primary text-sm">Cardiology</p>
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
                              <p className="inline-flex rounded-2xl px-3 py-1.5 bg-gray-200 font-semibold text-primary text-sm">Cardiology</p>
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

          {/* FAQs */}
          <section className="py-8 lg:py-12 2xl:py-16 relative bg-white">
              <div className="mx-auto max-w-7xl relative">
                  <div className="2xl:space-y-4 space-y-3 relative">

                      {/* FAQ 1 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What is Cardiac Arrhythmia?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transition-transform duration-300 ease-in-out rotate-45">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-[300px] opacity-100 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Cardiac arrhythmia refers to an abnormal heart rhythm where the heart may beat
                                  too fast, too slowly, or irregularly. Some fast heart rhythms can cause
                                  palpitations, breathing difficulty, dizziness, loss of consciousness, and,
                                  in severe cases, serious cardiac complications.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 2 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What causes cardiac arrhythmias?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Arrhythmias can occur in people of all age groups. They may result from
                                  abnormal electrical pathways in the heart, underlying heart conditions,
                                  structural heart problems, or other factors affecting the heart's electrical
                                  system. Some patients may have an arrhythmia despite having an otherwise
                                  healthy heart.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 3 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  How are cardiac arrhythmias diagnosed?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Depending on the symptoms and suspected rhythm disorder, doctors may use an
                                  ECG, cardiac monitoring, echocardiography, or an electrophysiology study (EPS).
                                  An electrophysiology study can provide detailed information about the heart's
                                  electrical activity and help identify the source of an abnormal rhythm.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 4 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What is an Electrophysiology Study (EPS)?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  An electrophysiology study is a specialized cardiac procedure performed in
                                  an EP or cardiac catheterization laboratory. Special catheters are introduced
                                  through a blood vessel, usually from the groin, to record electrical signals
                                  from inside the heart. The study helps doctors identify the type and source
                                  of an abnormal heart rhythm and determine the appropriate treatment.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 5 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What is Radiofrequency Ablation?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Radiofrequency ablation is a minimally invasive treatment for certain
                                  abnormal heart rhythms. During the procedure, a specialized catheter is
                                  guided to the area responsible for the abnormal electrical signal.
                                  Radiofrequency energy is then used to treat the targeted tissue and help
                                  restore a normal heart rhythm.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 6 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  How effective is Radiofrequency Ablation?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Radiofrequency ablation can be highly effective for selected types of
                                  arrhythmias, with success depending on the specific rhythm disorder and
                                  individual patient factors. Your electrophysiologist will assess your
                                  condition and discuss the expected benefits, risks, and likelihood of
                                  recurrence before treatment.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 7 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What is an ICD (Implantable Cardioverter Defibrillator)?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  An ICD is a small device implanted under the skin that continuously monitors
                                  the heart rhythm. If it detects certain dangerous heart rhythms, it can
                                  deliver an electrical shock to restore a safer rhythm. Depending on the
                                  device and patient condition, it may also provide pacing support for
                                  slow heart rates.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 8 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  What is Cardiac Resynchronization Therapy (CRT)?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Cardiac Resynchronization Therapy is an advanced treatment for selected
                                  patients with heart failure and abnormal electrical conduction. A specialized
                                  pacing system helps coordinate the contractions of the heart's chambers,
                                  which may improve heart function and reduce symptoms in appropriate patients.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 9 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  Can arrhythmias be treated without lifelong medication?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Treatment depends on the type and cause of the arrhythmia. Some rhythm
                                  disorders can be treated with procedures such as catheter ablation, while
                                  others may require medicines, pacemakers, ICDs, or a combination of treatments.
                                  Your cardiologist or electrophysiologist will recommend the most suitable
                                  approach after evaluation.
                              </p>
                          </div>
                      </div>


                      {/* FAQ 10 */}
                      <div className="faq-item border border-slate-200 overflow-hidden">
                          <button type="button"
                              className="faq-btn w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                              <span className="text-md lg:text-xl font-semibold text-gray-900">
                                  When should I seek emergency care for an abnormal heartbeat?
                              </span>
                              <span className="faq-icon shrink-0 text-xl font-medium transform transition-transform duration-300 ease-in-out">
                                  <i className="ti ti-plus"></i>
                              </span>
                          </button>

                          <div className="faq-content max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out">
                              <p className="px-5 pb-4 text-gray-600">
                                  Seek urgent medical attention if an abnormal heartbeat is accompanied by
                                  severe chest pain, difficulty breathing, fainting, severe dizziness, or
                                  sudden weakness. These symptoms can indicate a serious cardiac condition
                                  requiring immediate evaluation.
                              </p>
                          </div>
                      </div>

                  </div>
              </div>
          </section>
          {/* // FAQs */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="cardiology" />
    </>
  );
}
