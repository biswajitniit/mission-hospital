import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWidgets from "../components/FloatingWidgets";
import InnerPageScripts from "../components/InnerPageScripts";

export const metadata: Metadata = {
  title: "Admission Process | The Mission Hospital, Durgapur",
  description: "A patient and family guide to registration, admission, accommodation and billing at The Mission Hospital, Durgapur.",
  keywords: "The Mission Hospital admission process, patient registration, room options, billing, Durgapur hospital.",
};

export default function AdmissionProcessPage() {
  return (
    <>
      <Header />
      {/* Breadcrumb */}
          <div className="bg-gray-50 py-2">
              <div className="w-[90%] mx-auto">
                  <nav className="flex" aria-label="Breadcrumb">
                      <ol className="inline-flex items-center space-x-1 md:space-x-2">
                          <li className="inline-flex items-center">
                              <a href="/" className="text-sm font-medium text-black hover:text-primary">Home</a>
                          </li>
                          <li>
                              <div className="flex items-center gap-2">
                                  <i className="ti ti-chevron-right text-gray-500"></i>
                                  <a href="services.html" className="text-sm font-medium text-black hover:text-primary">Patient Desk</a>
                              </div>
                          </li>
                          <li>
                              <div className="flex items-center gap-2">
                                  <i className="ti ti-chevron-right text-gray-500"></i>
                                  <span className="text-sm font-medium text-primary" aria-current="page">Admission Process</span>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Service Details */}
          <section className="relative overflow-hidden py-8 lg:py-12 2xl:py-16">
              {/* Admission Hero */}
              <div className="absolute inset-0 h-[100%] -z-[1] bg-[linear-gradient(to_right,#0E4681_0%,#0080C6_50%,#0E4681_100%)]"></div>
              <div className="layer-tile opacity-25"></div>
              <div className="relative z-10 mx-auto grid w-[90%] items-center gap-8 lg:grid-cols-2 lg:gap-12">
                  <div className="space-y-5 text-center text-white lg:text-left">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                          <i className="ti ti-heart-handshake text-base" aria-hidden="true"></i>
                          Patient &amp; Family Guide
                      </span>
                      <h1 className="text-3xl font-bold leading-tight md:text-4xl xl:text-5xl">Admission Process</h1>
                      <p className="mx-auto max-w-2xl text-white/90 md:text-base lg:mx-0 lg:text-lg">
                          A clear guide to registration, admission, room options and billing at The Mission Hospital, Durgapur.
                      </p>
                      <a href="#admission-steps" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">
                          Explore the admission guide <i className="ti ti-arrow-down" aria-hidden="true"></i>
                      </a>
                  </div>
                  <figure className="relative mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-white/25 bg-white/10 p-2 shadow-2xl backdrop-blur-sm">
                      <img src="/assets/images/blog/b3.jpg" alt="Doctor discussing care with a patient" className="aspect-[16/10] w-full rounded-xl object-cover" fetchPriority="high" />
                      <figcaption className="absolute inset-x-2 bottom-2 rounded-b-xl bg-gradient-to-t from-[#0E4681]/95 via-[#0E4681]/70 to-transparent px-5 pb-5 pt-12 text-sm font-semibold text-white sm:text-base">
                          Compassionate care starts with clear guidance.
                      </figcaption>
                  </figure>
              </div>
          </section>

          <section className="bg-gray-50">
              <div className="mx-auto w-[90%] py-10 lg:py-14">
                  <div className="mx-auto mb-8 grid max-w-5xl items-center gap-5 overflow-hidden rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:gap-8">
                      <div className="p-1 sm:p-2">
                          <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">A message to patients and families</span>
                          <p className="mt-3 text-base font-medium leading-7 text-gray-800 sm:text-lg">
                              At The Mission Hospital, Durgapur, the guiding belief is “Service to man is service to God.” Every patient deserves the best treatment and attention from every member of the hospital team. This guide brings together the hospital's usual routines and procedures to help patients, family members, visitors and staff understand how to make a hospital stay work smoothly.
                          </p>
                      </div>
                      <figure className="relative overflow-hidden rounded-xl">
                          <img src="/assets/images/hospital-img.jpg" alt="Hands joined in a gesture of support and compassionate care" className="aspect-[5/3] w-full object-cover" loading="lazy" />
                          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-white">
                              Care, dignity and support for every patient.
                          </figcaption>
                      </figure>
                  </div>

                  <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
                      <div className="min-w-0 space-y-10">
                          <section id="admission-steps" className="scroll-mt-24">
                              <div className="mb-5 max-w-3xl">
                                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Before your stay</span>
                                  <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Registration &amp; admission</h2>
                                  <p className="mt-3 leading-7 sm:text-base">Registration is required before OPD or indoor treatment. The published guide lists a one-time registration fee of Rs. 100; confirm the current fee with the hospital. Reception is on the ground floor and is open round the clock. Carry your registration document and show it at Reception whenever requested.</p>
                              </div>
                              <div className="grid gap-4 sm:grid-cols-2">
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-primary">01</span>
                                      <h3 className="mt-4 text-lg font-bold text-gray-900">Consultant's advice</h3>
                                      <p className="mt-2 leading-6">If your Consultant advises admission, complete the required formalities at the ground-floor Admission Counter. During an exigency, the Emergency Department Medical Officer may assess you and recommend admission.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-primary">02</span>
                                      <h3 className="mt-4 text-lg font-bold text-gray-900">Admission formalities</h3>
                                      <p className="mt-2 leading-6">The team may ask questions to help provide appropriate care. The guide says the usual procedure, intended to prevent future complications, should take about 30 minutes. Your cooperation is appreciated.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-primary">03</span>
                                      <h3 className="mt-4 text-lg font-bold text-gray-900">Expected stay &amp; advance</h3>
                                      <p className="mt-2 leading-6">Your treating Consultant will estimate the tentative length of stay. Based on this, an advance payment is made at the Admission Desk. The published guide invites patients to ask Reception, either before or during admission, for approximate treatment, hospital and investigation costs to help with planning and decisions.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-primary">04</span>
                                      <h3 className="mt-4 text-lg font-bold text-gray-900">Corporate / insurance admission</h3>
                                      <p className="mt-2 leading-6">If an empanelled company, organisation or TPA will settle the account, bring an authorisation letter clearly confirming financial responsibility. The organisation determines the treatment category; items outside approved coverage may be billed directly. The source guide says an authorisation may also be faxed to the hospital CEO. If a package needs finalising, the hospital may arrange a detailed discussion.</p>
                                  </article>
                              </div>
                              <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                                  <p className="flex gap-3 leading-6 text-gray-700"><i className="ti ti-map-pin mt-0.5 text-lg text-primary" aria-hidden="true"></i><span><strong className="text-gray-900">Where to go:</strong> Reception and the Admission Counter are on the ground floor. For emergency admission, approach the Emergency Department.</span></p>
                              </div>
                          </section>

                          <section id="accommodation" className="scroll-mt-24">
                              <div className="mb-5">
                                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Choose your stay</span>
                                  <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Types of accommodation</h2>
                                  <p className="mt-3 leading-7">The published guide describes the following accommodation. It refers to per-day room tariffs for cash patients; rates are not reproduced here because charges can change. Please contact the hospital for current tariffs and availability.</p>
                              </div>
                              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                                  <div className="rounded-xl border border-gray-100 bg-white p-4"><i className="ti ti-bed text-xl text-primary" aria-hidden="true"></i><h3 className="mt-2 font-bold text-gray-900">General Bed</h3></div>
                                  <div className="rounded-xl border border-gray-100 bg-white p-4"><i className="ti ti-bed text-xl text-primary" aria-hidden="true"></i><h3 className="mt-2 font-bold text-gray-900">Semi-Private Room</h3></div>
                                  <div className="rounded-xl border border-gray-100 bg-white p-4"><i className="ti ti-door text-xl text-primary" aria-hidden="true"></i><h3 className="mt-2 font-bold text-gray-900">Private Room</h3></div>
                                  <div className="rounded-xl border border-gray-100 bg-white p-4"><i className="ti ti-heart-rate-monitor text-xl text-primary" aria-hidden="true"></i><h3 className="mt-2 font-bold text-gray-900">ICU / CCU / CTVS / ITU</h3></div>
                                  <div className="rounded-xl border border-gray-100 bg-white p-4"><i className="ti ti-door-enter text-xl text-primary" aria-hidden="true"></i><h3 className="mt-2 font-bold text-gray-900">Deluxe Room</h3></div>
                                  <div className="rounded-xl border border-gray-100 bg-white p-4"><i className="ti ti-building text-xl text-primary" aria-hidden="true"></i><h3 className="mt-2 font-bold text-gray-900">Deluxe Suite</h3></div>
                              </div>
                              <div className="mt-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                  <h3 className="font-bold text-gray-900">Room amenities &amp; allocation</h3>
                                  <p className="mt-2 leading-6">The guide lists TV, refrigerator, telephone, internet and personal attendant services for Private, Deluxe and Deluxe Suite accommodation, and says the hospital has central air-conditioning. Beds, rooms and suites are subject to availability and allocated first come, first served. Ask the Admission Desk or floor coordinator for a room change; requests are accommodated as soon as possible, subject to availability.</p>
                              </div>
                          </section>

                          <section id="billing" className="scroll-mt-24">
                              <div className="mb-5">
                                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Plan your payments</span>
                                  <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Billing &amp; payment</h2>
                              </div>
                              <div className="grid gap-4 lg:grid-cols-2">
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-primary"><i className="ti ti-credit-card" aria-hidden="true"></i></span>
                                      <h3 className="mt-4 text-lg font-bold text-gray-900">Payment during your stay</h3>
                                      <p className="mt-2 leading-6">After the advance, the guide recommends periodic interim payments in consultation with Billing to keep the account updated. It lists these payment modes:</p>
                                      <ul className="mt-3 space-y-2 text-sm leading-6 text-gray-600">
                                          <li className="flex gap-2"><i className="ti ti-check text-primary" aria-hidden="true"></i>Cash</li>
                                          <li className="flex gap-2"><i className="ti ti-check text-primary" aria-hidden="true"></i>Mastercard / Visa credit card</li>
                                          <li className="flex gap-2"><i className="ti ti-check text-primary" aria-hidden="true"></i>Mastercard / Visa / Maestro debit card</li>
                                          <li className="flex gap-2"><i className="ti ti-check text-primary" aria-hidden="true"></i>Demand draft in favour of The Mission Hospital</li>
                                          <li className="flex gap-2"><i className="ti ti-check text-primary" aria-hidden="true"></i>Cheque only for corporates with an MOU; personal cheques are not accepted per the guide</li>
                                          <li className="flex gap-2"><i className="ti ti-check text-primary" aria-hidden="true"></i>Online fund transfer: contact the Billing In-charge on the 6th floor for details</li>
                                      </ul>
                                      <p className="mt-3 leading-6">For online services, the guide asks patients to contact Billing personnel. Confirm accepted modes and current procedures before making payment.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-primary"><i className="ti ti-file-invoice" aria-hidden="true"></i></span>
                                      <h3 className="mt-4 text-lg font-bold text-gray-900">Final bill &amp; discharge</h3>
                                      <p className="mt-2 leading-6">At discharge, Billing consolidates charges for medicines, consumables and services used during the stay. Allow reasonable time after the doctor signs the discharge order. Insured and corporate bills are handled separately; collect the No Due and Gate Pass from Billing before leaving.</p>
                                      <ul className="mt-3 space-y-2 text-sm leading-6 text-gray-600">
                                          <li className="flex gap-2"><i className="ti ti-clock text-primary" aria-hidden="true"></i>The guide lists 12 noon as checkout time.</li>
                                          <li className="flex gap-2"><i className="ti ti-clock text-primary" aria-hidden="true"></i>It estimates at least 3–4 hours for discharge after advice; insurance / TPA cases may depend on authorisation.</li>
                                          <li className="flex gap-2"><i className="ti ti-droplet text-primary" aria-hidden="true"></i>If blood or blood products were used, the guide requests donation / replacement before final bill settlement.</li>
                                          <li className="flex gap-2"><i className="ti ti-id text-primary" aria-hidden="true"></i>Submit the Visiting Card issued at admission to Billing at final payment.</li>
                                          <li className="flex gap-2"><i className="ti ti-file-check text-primary" aria-hidden="true"></i>Check the complete document before leaving the counter.</li>
                                      </ul>
                                      <p className="mt-3 leading-6">After admission, the guide directs all indoor-patient financial transactions to the Billing Department on the 6th floor.</p>
                                  </article>
                              </div>
                              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="font-bold text-gray-900">Billing information</h3>
                                      <p className="mt-2 leading-6">The published page lists 0343-398241 and 9002000736, extension 609, and fax 0343-2532550 for 24-hour billing information. The source may contain outdated or mistyped contact details; please verify current numbers with the hospital.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="font-bold text-gray-900">Insurance &amp; corporate desks</h3>
                                      <p className="mt-2 leading-6">The guide lists the Insurance / TPA desk on the ground floor, 10 am–6 pm except Sundays and holidays. Corporate queries or sanction: Corporate Desk, ground floor, extension 130. Confirm current hours and extensions before visiting.</p>
                                  </article>
                              </div>
                          </section>

                          <section id="surgery-packages" className="scroll-mt-24">
                              <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-white to-red-50 p-5 shadow-sm sm:p-7">
                                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-xl text-secondary"><i className="ti ti-heart-plus" aria-hidden="true"></i></span>
                                  <h2 className="mt-4 text-xl font-bold text-gray-900 sm:text-2xl">Surgery packages</h2>
                                  <p className="mt-3 leading-7 text-gray-700">The guide describes packages for Cardiac surgery, Uro-surgery, Orthopedics, Spine, ENT and procedures such as Angioplasty. It states that planned surgery packages require full advance payment by mutual agreement and that, once agreed, the package price does not escalate even if actual costs rise. For emergencies, it says payment is due within 24 hours of admission or earlier. Package availability, terms and current payment requirements must be confirmed with the hospital before proceeding.</p>
                                  <p className="mt-3 font-semibold text-gray-800">The guide notes that timely bill payment helps the process run smoothly.</p>
                              </div>
                          </section>

                          <section id="inpatient-care" className="scroll-mt-24">
                              <div className="mb-5">
                                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">During your stay</span>
                                  <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Facilities &amp; mutual responsibilities</h2>
                                  <p className="mt-3 leading-7">The hospital describes the inpatient as its guest and says a skilled team works around the clock to make the stay comfortable and support a safe recovery. Patient and family cooperation helps the team.</p>
                              </div>
                              <div className="grid gap-4 sm:grid-cols-2">
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-stethoscope text-lg text-primary" aria-hidden="true"></i>Medical treatment</h3>
                                      <p className="mt-2 leading-6">Your admitting Consultant is responsible for inpatient treatment and arranges laboratory / radiology tests, medicines, diet and other necessary treatment. Tell the nurse or Resident Doctor about medicines taken before admission; the Consultant must approve their use during the stay.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-users-group text-lg text-primary" aria-hidden="true"></i>Team of professionals</h3>
                                      <p className="mt-2 leading-6">In-house RMOs help coordinate between the Consultant and service providers and carry out the Consultant's instructions around the clock. The hospital's skilled nursing staff provide professional care, administer medicines and treatment, support recovery and respond to emergencies. Use the Call Button to get a nurse's attention. Ward personnel assist with cleanliness and stretcher / wheelchair movement; kitchen staff provide prescribed diets. Cooperation helps all teams serve you better.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-file-check text-lg text-primary" aria-hidden="true"></i>Patient consent</h3>
                                      <p className="mt-2 leading-6">Besides consent at admission, special procedures advised by your Consultant require additional consent. Nursing staff will bring the relevant form to you.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-wash text-lg text-primary" aria-hidden="true"></i>Housekeeping &amp; linen</h3>
                                      <p className="mt-2 leading-6">Clothing and linen for daily changes are provided and their use is compulsory under the inpatient protocol. For linen concerns, contact the sister-in-charge or coordinator of your floor.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-wallet text-lg text-primary" aria-hidden="true"></i>Money &amp; valuables</h3>
                                      <p className="mt-2 leading-6">The hospital guide says it does not accept responsibility for patients' money or valuables. Please bring as few valuables as possible.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-device-mobile-off text-lg text-primary" aria-hidden="true"></i>Mobile phone use</h3>
                                      <p className="mt-2 leading-6">The published guide prohibits mobile phone use by patients and asks visitors to restrict mobile use near patients. Follow current ward instructions from hospital staff.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-pill text-lg text-primary" aria-hidden="true"></i>Medicines &amp; consumables</h3>
                                      <p className="mt-2 leading-6">Medicines, surgical items and other consumables prescribed by your Consultant are supplied by the in-house pharmacy. The guide says patients sign a memo so these can be included in the bill.</p>
                                  </article>
                                  <article className="rounded-2xl border border-red-100 bg-red-50 p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-secondary"><i className="ti ti-smoking-no text-lg" aria-hidden="true"></i>Smoke-free hospital</h3>
                                      <p className="mt-2 leading-6 text-gray-700">Smoking is illegal in the hospital under applicable law, as stated in the published guide.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-tool text-lg text-primary" aria-hidden="true"></i>Maintenance support</h3>
                                      <p className="mt-2 leading-6">For TV, AC, power points, nurse-call buttons, toilet plumbing, telephone and similar service needs, contact your nurse. The maintenance staff are available on call and preventive maintenance is done daily. The guide asks patients to give about 45 minutes' lead time for specific requirements.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-recycle text-lg text-primary" aria-hidden="true"></i>Waste management</h3>
                                      <p className="mt-2 leading-6">The hospital says it maintains a clean, disinfected environment by separating biodegradable and non-biodegradable waste and disposing of each appropriately. Patients and visitors are asked to help minimise waste.</p>
                                  </article>
                                  <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:col-span-2">
                                      <h3 className="flex items-center gap-2 font-bold text-gray-900"><i className="ti ti-parking text-lg text-primary" aria-hidden="true"></i>Parking</h3>
                                      <p className="mt-2 leading-6">The guide says paid parking is available at the rear of the hospital. Park in an orderly manner. Do not park in front of the hospital, as the area must remain clear for ambulances. Contact the security personnel outside if you need help.</p>
                                  </article>
                              </div>
                          </section>

                          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
                              <div className="flex gap-3">
                                  <i className="ti ti-info-circle mt-0.5 text-xl text-primary" aria-hidden="true"></i>
                                  <div>
                                      <h2 className="font-bold text-gray-900">Please verify current information</h2>
                                      <p className="mt-1 leading-6">This page covers the body information published in the hospital's admission guide. Fees, tariffs, contact numbers, office hours, payment options, policies and availability may change; confirm them directly with the hospital before relying on them.</p>
                                      <a href="https://themissionhospital.com/admission-process" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary hover:underline">Read the official admission guide <i className="ti ti-arrow-up-right" aria-hidden="true"></i></a>
                                  </div>
                              </div>
                          </div>
                      </div>

                      <aside className="space-y-4 lg:sticky lg:top-32">
                          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#0E4681] to-[#0080C6] p-6 text-white shadow-lg">
                              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl"><i className="ti ti-help-circle" aria-hidden="true"></i></span>
                              <h2 className="mt-4 text-xl font-bold">Need help with admission?</h2>
                              <p className="mt-2 leading-6 text-blue-50">Visit the Admission Counter on the ground floor. For emergency admissions, please approach the Emergency Department.</p>
                              <a href="/contact-us" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-primary transition hover:bg-blue-50">Contact the hospital <i className="ti ti-arrow-right" aria-hidden="true"></i></a>
                          </div>

                          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                              <h2 className="text-base font-bold text-gray-900">Quick checklist</h2>
                              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                                  <li className="flex gap-2.5"><i className="ti ti-circle-check-filled mt-0.5 text-primary" aria-hidden="true"></i><span>Registration document</span></li>
                                  <li className="flex gap-2.5"><i className="ti ti-circle-check-filled mt-0.5 text-primary" aria-hidden="true"></i><span>Consultant's admission advice</span></li>
                                  <li className="flex gap-2.5"><i className="ti ti-circle-check-filled mt-0.5 text-primary" aria-hidden="true"></i><span>Company / TPA authorisation, if applicable</span></li>
                                  <li className="flex gap-2.5"><i className="ti ti-circle-check-filled mt-0.5 text-primary" aria-hidden="true"></i><span>List of medicines you currently take</span></li>
                              </ul>
                          </div>

                          <nav className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6" aria-label="Admission guide sections">
                              <h2 className="text-base font-bold text-gray-900">On this page</h2>
                              <ul className="mt-3 space-y-2 text-sm">
                                  <li><a href="#admission-steps" className="text-gray-600 transition hover:text-primary">Registration &amp; admission</a></li>
                                  <li><a href="#accommodation" className="text-gray-600 transition hover:text-primary">Accommodation</a></li>
                                  <li><a href="#billing" className="text-gray-600 transition hover:text-primary">Billing &amp; payment</a></li>
                                  <li><a href="#surgery-packages" className="text-gray-600 transition hover:text-primary">Surgery packages</a></li>
                                  <li><a href="#inpatient-care" className="text-gray-600 transition hover:text-primary">Inpatient care &amp; responsibilities</a></li>
                              </ul>
                          </nav>
                      </aside>
                  </div>
              </div>
          </section>
          {/* // Service Details */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="admission-process" />
    </>
  );
}
