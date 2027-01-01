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

export default function BlogDetailsPage() {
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
                                  <a href="#" className="text-sm font-medium text-black hover:text-primary">Blogs</a>
                              </div>
                          </li>
                      </ol>
                  </nav>
              </div>
          </div>
          {/* // Breadcrumb */}

          {/* Blog Details */}
          <section className="w-[90%] mx-auto relative my-8 lg:my-12 px-4 sm:px-6 xl:px-0">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-10 items-start">
                  {/* Main article */}
                  <article className="lg:col-span-3 bg-white p-5 sm:p-7 lg:p-11 rounded-xl shadow-sm border border-slate-100">
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                              <i className="ti ti-heart" aria-hidden="true"></i> Cardiology &amp; Heart Care
                          </span>
                          <span className="text-xs text-slate-500">Patient Education</span>
                      </div>

                      <h1 className="text-[27px] sm:text-3xl lg:text-[36px] font-bold text-slate-900 leading-tight tracking-tight">Heart Health Matters: Warning Signs, Prevention &amp; When to Seek Care</h1>
                      <p className="mt-3 text-slate-600 text-base lg:text-lg leading-relaxed">Understand your heart-health risks, recognise symptoms that need urgent attention, and explore practical steps towards a healthier life.</p>

                      <div className="flex flex-wrap justify-between items-center gap-3 text-slate-600 mt-6 mb-7 pb-5 border-b border-slate-100">
                          <div className="flex items-center gap-3">
                              <div className="flex h-11 w-11 items-center justify-center shrink-0 rounded-full bg-blue-50 border border-blue-100 text-primary" aria-hidden="true">
                                  <i className="ti ti-building-hospital text-2xl"></i>
                              </div>
                              <div>
                                  <p className="font-semibold text-slate-900 text-sm">The Mission Hospital</p>
                                  <p className="text-xs text-slate-500">Health Awareness <span className="mx-1">•</span> <time dateTime="2026-10-16">16 October 2026</time></p>
                              </div>
                          </div>
                          <div className="flex items-center flex-wrap gap-2">
                              <span className="inline-flex items-center gap-1 text-xs font-medium bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 text-slate-600"><i className="ti ti-clock" aria-hidden="true"></i> 5 min read</span>
                              <div className="flex gap-1.5" aria-label="Share this health article">
                                  <a href="https://www.facebook.com/sharer/sharer.php?u=file%3A%2F%2F%2FUsers%2Fsubrataporiya%2FDownloads%2Fblog-details-hospital.html" data-share="facebook" target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-primary hover:bg-primary hover:text-white transition"><i className="ti ti-brand-facebook" aria-hidden="true"></i></a>
                                  <a href="https://www.linkedin.com/sharing/share-offsite/?url=file%3A%2F%2F%2FUsers%2Fsubrataporiya%2FDownloads%2Fblog-details-hospital.html" data-share="linkedin" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-primary hover:bg-primary hover:text-white transition"><i className="ti ti-brand-linkedin" aria-hidden="true"></i></a>
                                  <a href="https://wa.me/?text=Heart%20Health%20Guide%3A%20Warning%20Signs%2C%20Prevention%20%26%20Care%20%7C%20The%20Mission%20Hospital%20file%3A%2F%2F%2FUsers%2Fsubrataporiya%2FDownloads%2Fblog-details-hospital.html" data-share="whatsapp" target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-700 hover:bg-green-600 hover:text-white transition"><i className="ti ti-brand-whatsapp" aria-hidden="true"></i></a>
                              </div>
                          </div>
                      </div>

                      <figure className="mb-8 overflow-hidden rounded-xl bg-blue-50">
                          <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&amp;fit=crop&amp;w=1600&amp;q=85" alt="Healthcare professionals discussing a patient's health" className="w-full h-[240px] sm:h-[360px] lg:h-[420px] object-cover" loading="eager" referrerPolicy="no-referrer" />
                          <figcaption className="px-4 py-2.5 text-xs text-slate-500">A heart-healthy lifestyle and timely medical advice can support long-term wellbeing.</figcaption>
                      </figure>

                      <div id="article-content" className="blog-content-body max-w-none text-slate-700 text-base leading-[1.85] space-y-5">
                          <p>Your heart works continuously to carry oxygen and nutrients throughout your body. Looking after it involves more than responding to an illness—it also means understanding risk factors, recognising possible warning signs, and making sustainable everyday choices.</p>
                          <p>Heart problems can affect people of different ages. Some develop gradually, while others require immediate medical attention. This guide explains what to watch for and when professional assessment matters.</p>

                          <h2 id="why-heart-health-matters" className="scroll-mt-28 !mt-9 text-2xl font-bold text-slate-900">Why Heart Health Matters</h2>
                          <p>Cardiovascular diseases include conditions affecting the heart and blood vessels. Coronary artery disease, heart attacks, certain rhythm problems and heart failure are among the conditions that clinicians assess and manage. Regular evaluation can help identify common risks, including high blood pressure, diabetes and high cholesterol.</p>

                          <h2 id="heart-risk-factors" className="scroll-mt-28 !mt-9 text-2xl font-bold text-slate-900">Common Risk Factors for Heart Disease</h2>
                          <p>Some risks can be changed through treatment and daily habits; others, such as age and family history, cannot. Important factors to discuss with your healthcare professional include:</p>
                          <ul className="list-disc pl-5 space-y-2 marker:text-primary">
                              <li><strong>High blood pressure:</strong> Often has no symptoms, making regular checks useful.</li>
                              <li><strong>Diabetes and high cholesterol:</strong> Can increase cardiovascular risk, especially when not well controlled.</li>
                              <li><strong>Tobacco use:</strong> Smoking and exposure to tobacco smoke harm the heart and blood vessels.</li>
                              <li><strong>Limited physical activity:</strong> Prolonged inactivity can contribute to several cardiovascular risk factors.</li>
                              <li><strong>Diet, sleep and stress:</strong> Overall habits can influence blood pressure, weight and wellbeing.</li>
                              <li><strong>Family history:</strong> Early heart disease in close relatives may warrant an earlier risk discussion.</li>
                          </ul>

                          <h2 id="heart-attack-warning-signs" className="scroll-mt-28 !mt-9 text-2xl font-bold text-slate-900">Warning Signs That Need Immediate Attention</h2>
                          <p>A possible heart attack is a medical emergency. Symptoms can vary from person to person, and some people may not experience typical chest pain.</p>
                          <div className="rounded-xl border-l-4 border-secondary bg-red-50 p-5 sm:p-6 !my-7">
                              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2"><i className="ti ti-alert-triangle text-secondary" aria-hidden="true"></i> Seek emergency care immediately for:</h3>
                              <ul className="mt-3 list-disc pl-5 space-y-2 text-slate-800 marker:text-secondary">
                                  <li>Chest pressure, tightness, discomfort or pain that persists or returns.</li>
                                  <li>Pain or discomfort spreading to one or both arms, the back, neck or jaw.</li>
                                  <li>Unexplained breathlessness, especially alongside chest discomfort.</li>
                                  <li>Cold sweats, nausea, sudden light-headedness or fainting with other concerning symptoms.</li>
                              </ul>
                              <p className="mt-4 text-sm font-semibold text-slate-900">Do not drive yourself or delay seeking help if you suspect a heart attack. Contact local emergency services or seek urgent hospital assistance.</p>
                              <a href="tel:9800881600" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2.5 text-white text-sm font-bold hover:opacity-90 transition"><i className="ti ti-phone-call" aria-hidden="true"></i> Hospital Emergency: 9800881600</a>
                          </div>
                          <p>Women, older adults and people with diabetes may sometimes experience less typical symptoms, such as unusual fatigue, nausea or breathlessness. Any sudden, unexplained or severe symptom deserves prompt medical attention.</p>

                          <h2 id="ways-to-protect-your-heart" className="scroll-mt-28 !mt-9 text-2xl font-bold text-slate-900">Everyday Ways to Protect Your Heart</h2>
                          <figure className="!my-6 overflow-hidden rounded-xl bg-slate-100">
                              <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&amp;fit=crop&amp;w=1200&amp;q=85" alt="Medical equipment associated with a routine health assessment" loading="lazy" className="w-full h-[240px] sm:h-[300px] object-cover" referrerPolicy="no-referrer" />
                          </figure>
                          <h3 id="heart-healthy-eating" className="scroll-mt-28 text-lg font-bold text-slate-900">1. Make Heart-Friendly Food Choices</h3>
                          <p>Choose a balanced diet with vegetables, fruit, whole grains, pulses, nuts and appropriate protein sources. Limit excessive salt, trans fats and highly processed foods. A dietitian or doctor can help adapt recommendations to your medical needs.</p>
                          <h3 id="stay-active" className="scroll-mt-28 text-lg font-bold text-slate-900">2. Stay Physically Active</h3>
                          <p>For many adults, a general goal is at least 150 minutes of moderate-intensity physical activity each week, alongside strengthening activities. Start at a comfortable level and seek clinical advice before making major changes if you have heart symptoms or an existing condition.</p>
                          <h3 id="check-your-health" className="scroll-mt-28 text-lg font-bold text-slate-900">3. Keep Track of Your Health</h3>
                          <p>Discuss blood pressure, blood glucose, cholesterol, medication use and your family history during regular check-ups. Do not stop or adjust prescribed medicines without consulting your clinician.</p>
                          <h3 id="healthy-daily-habits" className="scroll-mt-28 text-lg font-bold text-slate-900">4. Build Supportive Habits</h3>
                          <p>Avoid tobacco, prioritise sufficient sleep, manage day-to-day stress and limit alcohol if you drink. Small, consistent improvements are often easier to sustain than sudden lifestyle overhauls.</p>

                          <h2 id="cardiology-tests" className="scroll-mt-28 !mt-9 text-2xl font-bold text-slate-900">When Might a Cardiologist Recommend Tests?</h2>
                          <p>A clinician selects tests based on your symptoms, medical history and examination. Depending on the situation, these may include an electrocardiogram (ECG), echocardiogram, blood tests, or other investigations. Not everyone needs every test, and investigations should be individualised rather than chosen from a checklist.</p>
                          <div className="rounded-xl bg-blue-50 border border-blue-100 p-5 sm:p-6 !my-7">
                              <h3 className="text-lg font-bold text-primary mb-2">When to Book a Non-Emergency Consultation</h3>
                              <p>Consider a cardiology appointment if you have recurring unexplained chest discomfort, reduced exercise tolerance, palpitations, several cardiovascular risk factors, or a significant family history. If symptoms are sudden or severe, seek emergency care instead of waiting for an appointment.</p>
                              <a href="doctors.html" className="inline-flex items-center gap-2 mt-4 font-semibold text-sm text-primary hover:underline">Explore Our Doctors <i className="ti ti-arrow-right" aria-hidden="true"></i></a>
                          </div>

                          <h2 id="heart-care-at-mission-hospital" className="scroll-mt-28 !mt-9 text-2xl font-bold text-slate-900">Heart Care at The Mission Hospital</h2>
                          <p>The Mission Hospital, Durgapur, lists Cardiology and Cardio Thoracic &amp; Vascular Surgery among its clinical departments. Patients can reach out to the hospital to learn about available consultations and the appropriate next steps for their concerns.</p>

                          <h2 id="conclusion" className="scroll-mt-28 !mt-9 text-2xl font-bold text-slate-900">A Healthier Heart Starts with Awareness</h2>
                          <p>Protecting your heart means understanding personal risks, choosing habits you can maintain and getting professional guidance when needed. Do not ignore warning signs or postpone emergency assessment. With informed choices and appropriate medical care, you can take meaningful steps towards cardiovascular wellbeing.</p>
                          <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600"><strong>Medical note:</strong> This article is for general health education only and is not a substitute for individual medical advice, diagnosis or treatment. Always consult a qualified healthcare professional about your specific situation.</p>
                      </div>

                      {/* Article tags */}
                      <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1"><i className="ti ti-tags text-primary" aria-hidden="true"></i> Topics:</span>
                          <span className="inline-flex items-center text-xs font-semibold text-primary bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">#HeartHealth</span>
                          <span className="inline-flex items-center text-xs font-semibold text-primary bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">#Cardiology</span>
                          <span className="inline-flex items-center text-xs font-semibold text-primary bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">#PreventiveCare</span>
                          <span className="inline-flex items-center text-xs font-semibold text-primary bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">#HealthAwareness</span>
                      </div>

                      {/* Patient support instead of the unrelated third-party tech-site comment form */}
                      <div className="mt-9 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5 sm:p-7">
                          <div className="flex gap-3 items-start">
                              <div className="shrink-0 rounded-lg bg-white p-3 text-primary shadow-sm" aria-hidden="true"><i className="ti ti-stethoscope text-2xl"></i></div>
                              <div>
                                  <h2 className="text-xl font-bold text-slate-900">Have Questions About Your Heart Health?</h2>
                                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">For symptoms, appointments and personalised medical advice, speak with a qualified healthcare professional. Please avoid sharing sensitive medical information in public comments.</p>
                                  <div className="flex flex-wrap items-center gap-3 mt-4">
                                      <a href="doctors.html" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-tertiary transition">Find a Doctor <i className="ti ti-arrow-right" aria-hidden="true"></i></a>
                                      <a href="tel:+918687500500" className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline"><i className="ti ti-phone" aria-hidden="true"></i> +91 86875 00500</a>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </article>

                  {/* Sidebar */}
                  <aside className="lg:col-span-1 lg:sticky lg:top-24 space-y-6" aria-label="Health article sidebar">
                      <div id="toc-card" className="p-5 bg-white rounded-xl shadow-sm border border-slate-100">
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                              <h2 className="uppercase text-sm font-bold tracking-wider text-slate-900 flex items-center gap-2"><i className="ti ti-list-details text-primary" aria-hidden="true"></i> In This Article</h2>
                              <button type="button" id="toc-toggle-btn" className="p-1 text-slate-500 hover:text-primary rounded transition" aria-label="Toggle Table of Contents" aria-expanded="true" aria-controls="toc-body-wrapper"><i className="ti ti-chevron-up" id="toc-toggle-icon" aria-hidden="true"></i></button>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-3" role="progressbar" aria-label="Article reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} id="reading-progress-track"><div id="reading-progress-bar" className="bg-primary h-full rounded-full transition-all duration-150" style={{ width: "0%" }}></div></div>
                          <div id="toc-body-wrapper">
                              <div id="toc-list" className="max-h-[46vh] overflow-y-auto space-y-0.5 text-sm" aria-label="Article table of contents">
                                  <a href="#why-heart-health-matters" className="toc-link block rounded-md px-2 py-2 text-slate-600 hover:text-primary hover:bg-blue-50">Why Heart Health Matters</a>
                                  <a href="#heart-risk-factors" className="toc-link block rounded-md px-2 py-2 text-slate-600 hover:text-primary hover:bg-blue-50">Common Risk Factors</a>
                                  <a href="#heart-attack-warning-signs" className="toc-link block rounded-md px-2 py-2 text-slate-600 hover:text-primary hover:bg-blue-50">Heart Attack Warning Signs</a>
                                  <a href="#ways-to-protect-your-heart" className="toc-link block rounded-md px-2 py-2 text-slate-600 hover:text-primary hover:bg-blue-50">Everyday Prevention</a>
                                  <a href="#cardiology-tests" className="toc-link block rounded-md px-2 py-2 text-slate-600 hover:text-primary hover:bg-blue-50">Cardiology Tests</a>
                                  <a href="#heart-care-at-mission-hospital" className="toc-link block rounded-md px-2 py-2 text-slate-600 hover:text-primary hover:bg-blue-50">Heart Care at Our Hospital</a>
                                  <a href="#conclusion" className="toc-link block rounded-md px-2 py-2 text-slate-600 hover:text-primary hover:bg-blue-50">Key Takeaways</a>
                              </div>
                          </div>
                      </div>

                      {/* Related health topics: in-page links rather than fabricated article URLs */}
                      <div className="p-5 bg-white rounded-xl shadow-sm border border-slate-100">
                          <h2 className="uppercase text-sm font-bold tracking-wider text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2"><i className="ti ti-heart-handshake text-primary" aria-hidden="true"></i> Explore Health Topics</h2>
                          <div className="space-y-4">
                              <a href="#heart-risk-factors" className="grid grid-cols-3 gap-3 items-center group border-b border-slate-100 pb-4">
                                  <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&amp;fit=crop&amp;w=1200&amp;q=85" className="w-full h-16 object-cover rounded-md" alt="Healthcare and heart health assessment" loading="lazy" />
                                  <span className="col-span-2 text-sm font-semibold text-slate-800 leading-snug group-hover:text-primary transition">Understanding Your Heart Disease Risk Factors <span className="mt-1 block text-[11px] font-normal text-slate-500">Cardiology • Prevention</span></span>
                              </a>
                              <a href="#heart-attack-warning-signs" className="grid grid-cols-3 gap-3 items-center group border-b border-slate-100 pb-4">
                                  <img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&amp;fit=crop&amp;w=1200&amp;q=85" className="w-full h-16 object-cover rounded-md" alt="Hospital healthcare environment" loading="lazy" />
                                  <span className="col-span-2 text-sm font-semibold text-slate-800 leading-snug group-hover:text-primary transition">When Chest Discomfort Needs Urgent Attention <span className="mt-1 block text-[11px] font-normal text-slate-500">Emergency Awareness</span></span>
                              </a>
                              <a href="#ways-to-protect-your-heart" className="grid grid-cols-3 gap-3 items-center group">
                                  <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&amp;fit=crop&amp;w=1600&amp;q=85" className="w-full h-16 object-cover rounded-md" alt="Healthcare professional" loading="lazy" />
                                  <span className="col-span-2 text-sm font-semibold text-slate-800 leading-snug group-hover:text-primary transition">Simple Everyday Habits for a Healthier Heart <span className="mt-1 block text-[11px] font-normal text-slate-500">Lifestyle • Wellness</span></span>
                              </a>
                          </div>
                      </div>

                      <div className="bg-gradient-to-br from-primary to-tertiary p-6 rounded-xl text-white shadow-sm">
                          <span className="text-xs uppercase font-bold tracking-widest text-blue-100 block mb-2">The Mission Hospital</span>
                          <h3 className="text-xl font-bold mb-2">Your Health Comes First</h3>
                          <p className="text-sm text-blue-50 mb-5 leading-relaxed">Looking for specialist guidance? Explore our doctors and contact the hospital for appointment information.</p>
                          <a href="doctors.html" className="block text-center text-sm font-bold bg-white text-primary py-2.5 px-4 rounded-lg hover:bg-blue-50 transition">Find a Doctor <i className="ti ti-arrow-right ml-1" aria-hidden="true"></i></a>
                          <a href="tel:9800881600" className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-white hover:underline"><i className="ti ti-phone-call" aria-hidden="true"></i> Emergency: 9800881600</a>
                      </div>
                  </aside>
              </div>
          </section>
          {/* // Blog Details */}
      <Footer />
      <FloatingWidgets showBooking={false} />
      <InnerPageScripts page="blog-details" />
    </>
  );
}
