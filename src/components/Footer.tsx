import { Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0A0818] py-12 px-6 border-t border-[#D4A853]/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="font-serif text-xl font-bold text-white">
            Lumen <span className="text-[#D4A853]">Bible Stories</span>
          </span>
        </div>

        {/* Center text */}
        <p className="text-[#8B8597] text-sm text-center">
          Ancient stories, new light. &copy; {new Date().getFullYear()} Lumen Bible Stories.
        </p>

        {/* Social / YT link */}
        <a
          href="#"
          className="inline-flex items-center gap-2 text-[#D4A853] hover:text-[#C49A3C] transition-colors text-sm font-medium"
        >
          <Youtube className="w-5 h-5" />
          Watch on YouTube
        </a>
      </div>
    </footer>
  );
};

export default Footer;
