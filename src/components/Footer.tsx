import { Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background py-12 px-6 border-t border-primary/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="font-serif text-xl font-bold text-foreground">
            Lumen <span className="text-primary">Bible Stories</span>
          </span>
        </div>

        {/* Center text */}
        <p className="text-muted-foreground text-sm text-center">
          Ancient stories, new light. &copy; {new Date().getFullYear()} Lumen Bible Stories.
        </p>

        {/* Social / YT link */}
        <a
          href="#"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/90 transition-colors text-sm font-medium"
        >
          <Youtube className="w-5 h-5" />
          Watch on YouTube
        </a>
      </div>
    </footer>
  );
};

export default Footer;
