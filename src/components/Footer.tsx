import { Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#16233F] py-12 px-6 border-t border-[#F5A623]/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <img src="/lumen_profile_800x800.png" alt="Lumen Bible Stories Logo" className="h-8 w-8 object-contain" />
          <span className="font-serif text-xl font-bold text-[#FBF3E4]">
            Lumen <span className="text-[#F5A623]">Bible Stories</span>
          </span>
        </div>

        {/* Center text */}
        <p className="text-[#FBF3E4]/70 text-sm text-center">
          Ancient stories, new light. &copy; {new Date().getFullYear()} Lumen Bible Stories.
        </p>

        {/* Social / YT link */}
        <a
          href="#"
          className="inline-flex items-center gap-2 text-[#F5A623] hover:text-[#F5A623]/90 transition-colors text-sm font-medium"
        >
          <Youtube className="w-5 h-5" />
          Watch on YouTube
        </a>
      </div>
    </footer>
  );
};

export default Footer;
