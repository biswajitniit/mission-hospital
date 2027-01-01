export default function HeroSection() {
  return (
    <>
          {/* Hero Section */}
          <section className="relative">
              <div className="hero-slider">
                  <div className="relative 2xl:h-[700px] xl:h-[600px] lg:h-[500px] h-[350px]">
                      <img src="/assets/images/banner/slider1.webp" alt="" className="w-full h-full object-cover object-center" />
                      <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                      <div
                          className="xl:w-3/5 w-4/5 text-white absolute z-10 text-center top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 space-y-2">
                          <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold">The Future of Robotic Surgery is here in
                              Durgapur</h2>
                          <p className="text-lg lg:text-xl"><span className="text-yellow-400 font-bold text-2xl lg:text-3xl">da Vinci
                                  Xi</span> is now at The Mission Hospital</p>
                      </div>
                  </div>
                  <div className="relative 2xl:h-[700px] xl:h-[600px] lg:h-[500px] h-[350px]">
                      <img src="/assets/images/banner/slider2.webp" alt="" className="w-full h-full object-cover object-center" />
                      <div className="absolute inset-0 bg-gradient-to-b from-[#000]/0 to-[#000]/70"></div>
                      <div
                          className="xl:w-3/5 w-4/5 text-white absolute z-10 text-center top-1/2 left-1/2 -translate-x-1/2 -translate-y-2/3 space-y-2">
                          <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold">The Future of Robotic Surgery is here in
                              Durgapur</h2>
                          <p className="text-lg lg:text-xl"><span className="text-yellow-400 font-bold text-2xl lg:text-3xl">da Vinci
                                  Xi</span> is now at The Mission Hospital</p>
                      </div>
                  </div>
              </div>
              <div
                  className="xl:w-3/5 w-full bg-[#F3F6F7] lg:bg-transparent lg:py-0 lg:px-0 py-5 px-4 text-white lg:absolute z-10 text-center xl:top-3/4 lg:bottom-16 lg:left-1/2 lg:-translate-x-1/2 xl:-translate-y-3/4 lg:mt-6 lg:mt-10">
                  <form className="flex flex-col md:flex-row">
                      <input type="search" autoComplete="off" placeholder="Search for Doctors/Diseases or Specialities"
                          className="w-full bg-white/80 backdrop-blur-md border-0 text-black py-3.5 px-4 lg:px-6 text-sm outline-none transition" />
                      <button
                          className="bg-secondary flex items-center justify-center px-7 py-2.5 text-white transition hover:bg-red-600">
                          Search
                          <i className="ti ti-arrow-right ml-1"></i>
                      </button>
                  </form>
              </div>
          </section>
          {/* // Hero Section */}
    </>
  );
}
