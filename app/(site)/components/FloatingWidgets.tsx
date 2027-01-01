export default function FloatingWidgets({
  showBooking = true,
}: {
  showBooking?: boolean;
}) {
  return (
    <>
          {showBooking && (
            <>
              {/* Booking Sticky */}
              <a href="tel:8687500500"
                  className="fixed right-0 top-48 z-50 text-white hidden md:inline-flex flex-col items-center p-2 rounded-l-md bg-secondary"
                  id="booking">
                  <i className="ti ti-calendar-clock text-2xl"></i>
                  <small className="block text-[10px] transition">Book Appointment</small>
                  <span className="font-bold text-sm transition">8687500500</span>
              </a>
            </>
          )}

          {/* Chatbot */}
          <div className="fixed right-5 bottom-5 z-50 flex flex-col items-center">
              {/* MIHU Bubble */}
              <a href="#"
                  className="mihu-bubble relative mb-2 flex h-11 w-16 flex-col items-center justify-center rounded-full bg-[#173B59] text-white shadow-lg">
                  <span className="text-[13px] font-medium leading-none">
                      MIHU?
                  </span>
                  <span className="mt-0.5 text-[9px] font-normal leading-none">
                      Click Here
                  </span>
                  {/* Arrow */}
                  <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#173B59]"></span>
              </a>
              {/* Main Button */}
              <a href="#"
                  className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#E51D2A] shadow-lg transition-all duration-300 hover:scale-110">
                  {/* Pulse Ring */}
                  <span className="absolute inset-0 rounded-full bg-[#E51D2A] animate-ping opacity-30"></span>
                  {/* Icon */}
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full">
                      <img src="/assets/images/chat_icon.png" alt="MIHU" className="h-10 w-10 object-contain" />
                  </span>
              </a>
          </div>

    </>
  );
}
