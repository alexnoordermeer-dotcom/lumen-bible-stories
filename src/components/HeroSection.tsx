import { Button } from "@/components/ui/button";
import { Bell, Play, Youtube } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url('/lumen_banner_2560x1440.png')` }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-[#16233F]/80" />

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-radial from-[#F5A623]/20 via-[#F5A623]/5 to-transparent" />

        {/* Light rays from top center */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-[#F5A623]/40 via-[#F5A623]/10 to-transparent" />
        <div className="absolute top-0 left-[calc(50%-80px)] -translate-x-1/2 w-px h-3/4 bg-gradient-to-b from-[#F5A623]/20 via-transparent to-transparent rotate-12 origin-top" />
        <div className="absolute top-0 left-[calc(50%+80px)] -translate-x-1/2 w-px h-3/4 bg-gradient-to-b from-[#F5A623]/20 via-transparent to-transparent -rotate-12 origin-top" />

        {/* Subtle particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#F5A623]/30"
            style={{
              width: Math.random() * 3 + 1 + "px",
              height: Math.random() * 3 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 3 + "s",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Small badge */}
        <div className="mb-8 animate-fade-in">
          <img src="/lumen_profile_800x800.png" alt="Lumen Bible Stories Logo" className="mx-auto h-24 w-24 sm:h-32 sm:w-32 object-contain" />
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#FBF3E4] mb-6 leading-tight animate-fade-in-up">
          Lumen{" "}
          <span className="text-[#F5A623]">Bible Stories</span>
        </h1>

        {/* Tagline */}
        <p className="text-[#FBF3E4]/80 text-lg sm:text-xl md:text-2xl font-light italic mb-4 animate-fade-in-up animate-delay-100">
          Ancient stories, new light.
        </p>

        {/* Description */}
        <p className="text-[#FBF3E4]/70 text-base sm:text-lg max-w-2xl mx-auto mb-10 animate-fade-in-up animate-delay-200">
          Where the Bible comes to life in cinematic 3D animation. From Genesis to
          the Gospels, we retell the greatest stories ever told — beautifully
          animated for the whole family.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-300">
          <a href="https://www.youtube.com/@LumenBibleStories" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-[#F5A623] hover:bg-[#F5A623]/90 text-[#16233F] font-semibold text-base px-8 py-6 rounded-xl shadow-lg shadow-[#F5A623]/25 transition-all duration-300 hover:scale-105 group"
            >
              <Bell className="w-5 h-5 mr-2 group-hover:animate-swing" />
              Subscribe & Turn on the Bell
            </Button>
          </a>
          <a href="https://www.youtube.com/@LumenBibleStories" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              variant="outline"
              className="border-[#F5A623]/40 text-[#F5A623] hover:bg-[#F5A623]/10 font-medium text-base px-8 py-6 rounded-xl transition-all duration-300 hover:scale-105"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Trailer
            </Button>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[#FBF3E4]/70 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#F5A623]/60 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
