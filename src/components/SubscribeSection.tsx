import { Button } from "@/components/ui/button";
import { Bell, Youtube } from "lucide-react";

const SubscribeSection = () => {
  return (
    <section className="relative bg-[#16233F] py-24 sm:py-32 px-6">
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#F5A623]/30 to-transparent" />

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Decorative ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-[#F5A623]/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-[#F5A623]/5 pointer-events-none" />

        <div className="relative z-10">
          {/* YouTube icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#F5A623]/10 border border-[#F5A623]/20 mb-8">
            <Youtube className="w-7 h-7 text-[#F5A623]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#FBF3E4] mb-4">
            Never Miss a{" "}
            <span className="text-[#F5A623]">New Story</span>
          </h2>
          <p className="text-[#FBF3E4]/70 text-base sm:text-lg mb-4 max-w-xl mx-auto">
            New episodes drop regularly. Hit subscribe and ring the bell to be the
            first to watch each new Bible story come to life.
          </p>
          <p className="text-[#FBF3E4]/80 text-sm italic mb-10">
            "Faith comes from hearing, and hearing through the word of Christ."
            <br />
            <span className="text-[#FBF3E4]/70">— Romans 10:17</span>
          </p>

          <a href="https://www.youtube.com/@LumenBibleStories" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-[#F5A623] hover:bg-[#F5A623]/90 text-[#16233F] font-semibold text-base px-10 py-7 rounded-xl shadow-lg shadow-[#F5A623]/30 transition-all duration-300 hover:scale-105 group text-lg"
            >
              <Bell className="w-5 h-5 mr-3 group-hover:animate-swing" />
              Subscribe & Turn on the Bell
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default SubscribeSection;
