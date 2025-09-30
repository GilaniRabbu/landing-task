import { ArrowRight } from "lucide-react";

export function Contact() {
  return (
    <div className="p-4 py-8 md:p-10 lg:p-30">
      <div className="container mx-auto">
        <div className="rounded-3xl p-4 md:p-10 lg:p-20 bg-[#0058FF] text-center space-y-4 md:space-y-6 lg:space-y-8">
          <h2 className="text-2xl md:text-[32px] lg:text-5xl font-bold text-white leading-tight">
            Get In Touch
          </h2>

          <p className="text-sm lg:text-lg text-white leading-relaxed lg:max-w-5xl mx-auto">
            Contact us now to enquire our plumbing services, whether you have a
            commercial project that requires support, or a domestic plumbing
            task that needs the attention of a trusted professional.
          </p>

          <button className="cursor-pointer text-sm md:text-base font-bold px-6 py-3 md:px-8 md:py-4 rounded-lg text-[#0058FF] bg-white inline-flex items-center gap-2 shadow-sm">
            Book a Professional Plumber
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
