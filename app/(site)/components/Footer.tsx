export default function Footer() {
  return (
    <>
          {/* Footer */}
          <footer className="bg-tertiary text-white py-8 lg:py-12 2xl:py-16 relative">
              <div className="mx-auto w-[90%] space-y-6 lg:space-y-8 xl:space-y-12">
                  <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                      {/* Column 1 */}
                      <div className="space-y-6">
                          <div>
                              <h4 className="text-lg lg:text-xl font-bold">About Us</h4>
                              <ul className="flist mt-2 space-y-1.5 text-sm">
                                  <li><a href="#">Overview</a></li>
                                  <li><a href="#">Chairman's Message</a></li>
                                  <li><a href="#">Managing Director's Message</a></li>
                                  <li><a href="#">Mission &amp; Vision</a></li>
                                  <li><a href="#">Awards &amp; Recognition</a></li>
                                  <li><a href="#">Infrastructure &amp; Facilities</a></li>
                                  <li><a href="#">CSR Activities</a></li>
                              </ul>
                          </div>
                          <div>
                              <h4 className="text-lg lg:text-xl font-bold">Diagnostics</h4>
                              <ul className="flist mt-2 space-y-1.5 text-sm">
                                  <li><a href="#">Pathology</a></li>
                                  <li><a href="#">Radiology</a></li>
                                  <li><a href="#">Nuclear Medicine</a></li>
                                  <li><a href="#">Laboratory Services</a></li>
                              </ul>
                          </div>
                          <div>
                              <h4 className="text-lg lg:text-xl font-bold">News &amp; Media</h4>
                              <ul className="flist mt-2 space-y-1.5 text-sm">
                                  <li><a href="/news-events">News &amp; Events</a></li>
                                  <li><a href="#">Press Releases</a></li>
                                  <li><a href="/gallery">Gallery</a></li>
                                  <li><a href="/blogs">Blogs</a></li>
                                  <li><a href="#">FAQs</a></li>
                              </ul>
                          </div>
                      </div>

                      {/* Column 2 */}
                      <div className="space-y-6">
                          <div>
                              <h4 className="text-lg lg:text-xl font-bold">Clinical Departments</h4>
                              <ul className="flist mt-2 space-y-1.5 text-sm">
                                  <li><a href="/cardiology">Cardiology</a></li>
                                  <li><a href="#">Cardiothoracic Surgery</a></li>
                                  <li><a href="#">Neurology</a></li>
                                  <li><a href="#">Orthopaedics</a></li>
                                  <li><a href="#">General Medicine</a></li>
                                  <li><a href="#">Gastroenterology</a></li>
                                  <li><a href="#">Nephrology</a></li>
                                  <li><a href="#">Urology</a></li>
                                  <li><a href="#">Oncology</a></li>
                                  <li><a href="#">Medical Oncology</a></li>
                                  <li><a href="#">Obstetrics &amp; Gynaecology</a></li>
                                  <li><a href="#">Paediatrics</a></li>
                                  <li><a href="#">ENT</a></li>
                                  <li><a href="#">Dermatology</a></li>
                                  <li><a href="#">Psychiatry</a></li>
                                  <li><a href="#">Endocrinology</a></li>
                                  <li><a href="#">Rheumatology</a></li>
                                  <li><a href="#">Pulmonology</a></li>
                              </ul>
                          </div>
                          <div>
                              <h4 className="text-lg lg:text-xl font-bold">Doctors &amp; Patients</h4>
                              <ul className="flist mt-2 space-y-1.5 text-sm">
                                  <li><a href="/doctors">Find a Doctor</a></li>
                                  <li><a href="#">Patient Corner</a></li>
                              </ul>
                          </div>
                      </div>

                      {/* Column 3 */}
                      <div className="space-y-6">
                          <div>
                              <h4 className="text-lg lg:text-xl font-bold">Services</h4>
                              <ul className="flist mt-2 space-y-1.5 text-sm">
                                  <li><a href="#">Emergency &amp; Trauma (24x7)</a></li>
                                  <li><a href="#">Ambulance Service</a></li>
                                  <li><a href="#">Blood Bank</a></li>
                                  <li><a href="#">Pharmacy (24x7)</a></li>
                                  <li><a href="#">Dialysis Centre</a></li>
                                  <li><a href="#">Health Check-up</a></li>
                                  <li><a href="#">Home Care Services</a></li>
                                  <li><a href="#">Physiotherapy &amp; Rehabilitation</a></li>
                                  <li><a href="#">Organ Transplant Services</a></li>
                                  <li><a href="#">Pain Management</a></li>
                                  <li><a href="#">Vaccination Centre</a></li>
                              </ul>
                          </div>
                          <div>
                              <h4 className="text-lg lg:text-xl font-bold">Others Link</h4>
                              <ul className="flist mt-2 space-y-1.5 text-sm">
                                  <li><a href="/health-packages">Health Packages</a></li>
                                  <li><a href="#">TPA &amp; Insurance</a></li>
                                  <li><a href="/career">Career</a></li>
                                  <li><a href="/contact-us">Contact Us</a></li>
                              </ul>
                          </div>
                          <div>
                              <h4 className="text-lg lg:text-xl font-bold">Legal Information</h4>
                              <ul className="flist mt-2 space-y-1.5 text-sm">
                                  <li><a href="#">Privacy Policy</a></li>
                                  <li><a href="#">Terms &amp; Conditions</a></li>
                              </ul>
                          </div>
                      </div>

                      {/* Column 4 */}
                      <div>
                          {/* Replace with: <img src="logo.png" alt="The Mission Hospital Durgapur" className="h-14" /> */}
                          <img src="/assets/images/logo_footer.webp" alt="The Mission Hospital Durgapur" className="h-20" />

                          <h4 className="mt-8 text-lg lg:text-xl font-bold">Location</h4>
                          <address className="mt-2 not-italic leading-relaxed text-white/90">
                              Immon Kalyan Sarani, Sector IIC Bidhan Nagar, Durgapur – 713212, Paschim Bardhaman, West Bengal
                          </address>

                          <a href="tel:+918687500500" className="mt-6 block text-2xl font-medium tracking-wide">+91 86875
                              00500</a>
                          <a href="mailto:info@themissionhospital.com"
                              className="mt-1 block text-white/90 hover:underline">info@themissionhospital.com</a>

                          <h4 className="mt-6 text-lg lg:text-xl font-bold">Social Media</h4>
                          <div className="mt-3 flex items-center gap-3">
                              <a href="#" aria-label="Facebook" className="hover:opacity-80">
                                  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                                      <path
                                          d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h8.6v-8.2H9.8V10h2.8V7.6c0-2.8 1.7-4.3 4.2-4.3 1.2 0 2.2.1 2.5.1v2.9h-1.7c-1.4 0-1.6.6-1.6 1.600V10h3.2l-.4 3.800h-2.800V22H20a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
                                  </svg>
                              </a>
                              <a href="#" aria-label="X" className="hover:opacity-80">
                                  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                                      <path
                                          d="M18.200 2.300h3.300l-7.200 8.300 8.500 11.200h-6.700l-5.200-6.800-6 6.800H1.600l7.700-8.800L1.200 2.300H8l4.700 6.200 5.500-6.200zm-1.200 17.500h1.800L7.100 4.100H5.100l11.900 15.700z" />
                                  </svg>
                              </a>
                              <a href="#" aria-label="YouTube" className="hover:opacity-80">
                                  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                                      <path
                                          d="M22.500 7.200a2.800 2.800 0 0 0-2-2C18.800 4.800 12 4.800 12 4.800s-6.800 0-8.500.4a2.800 2.800 0 0 0-2 2C1.100 8.900 1.100 12 1.100 12s0 3.100.4 4.800a2.800 2.800 0 0 0 2 2c1.700.4 8.500.4 8.500.4s6.800 0 8.500-.4a2.800 2.800 0 0 0 2-2c.4-1.700.4-4.800.4-4.800s0-3.100-.4-4.800zM9.900 15.100V8.900l5.700 3.100-5.700 3.100z" />
                                  </svg>
                              </a>
                              <a href="#" aria-label="Instagram" className="hover:opacity-80">
                                  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                                      <path fillRule="evenodd"
                                          d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.500A4.500 4.500 0 1 0 12 16.500 4.500 4.500 0 0 0 12 7.500zm0 2A2.500 2.500 0 1 1 12 14.500 2.500 2.500 0 0 1 12 9.500zm5.200-3.700a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200z" />
                                  </svg>
                              </a>
                              <a href="#" aria-label="LinkedIn" className="hover:opacity-80">
                                  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                                      <path
                                          d="M20.500 2h-17A1.500 1.500 0 0 0 2 3.500v17A1.500 1.500 0 0 0 3.500 22h17a1.500 1.500 0 0 0 1.500-1.500v-17A1.500 1.500 0 0 0 20.500 2zM8 19H5V9.500h3V19zM6.500 8.200a1.700 1.700 0 1 1 0-3.400 1.700 1.700 0 0 1 0 3.400zM19 19h-3v-4.600c0-1.100 0-2.500-1.500-2.500s-1.800 1.200-1.800 2.400V19h-3V9.500h2.800v1.300h.1c.4-.7 1.400-1.500 2.800-1.500 3 0 3.600 2 3.600 4.600V19z" />
                                  </svg>
                              </a>
                          </div>
                      </div>
                  </div>
                  <div className="border-t border-white/20 py-5 text-center text-white/90">
                      Copyright © 2008-2026 The Mission Hospital. All Rights Reserved.
                  </div>
              </div>
          </footer>
          {/* // Footer */}
    </>
  );
}
