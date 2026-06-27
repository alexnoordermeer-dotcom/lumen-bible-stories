const AboutSection = () => {
  return (
    <section className="relative bg-[#121024] py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Visual element */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-[#1A1540] to-[#0D0B1E] border border-[#D4A853]/10 overflow-hidden relative group">
              {/* Decorative bible/spine design */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-64">
                  {/* Book spine */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-[#D4A853]/60 -translate-x-1/2 rounded-full" />
                  {/* Left page */}
                  <div className="absolute left-0 top-4 bottom-4 w-[calc(50%-2px)] bg-gradient-to-r from-[#D4A853]/10 to-[#D4A853]/5 rounded-l-lg border border-[#D4A853]/20" />
                  {/* Right page */}
                  <div className="absolute right-0 top-4 bottom-4 w-[calc(50%-2px)] bg-gradient-to-l from-[#D4A853]/10 to-[#D4A853]/5 rounded-r-lg border border-[#D4A853]/20" />
                  {/* Golden lines on pages */}
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute left-7 right-[calc(50%+8px)] h-px bg-[#D4A853]/15"
                      style={{ top: `${35 + i * 28}px` }}
                    />
                  ))}
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute right-7 left-[calc(50%+8px)] h-px bg-[#D4A853]/15"
                      style={{ top: `${35 + i * 28}px` }}
                    />
                  ))}
                  {/* Glow */}
                  <div className="absolute inset-0 bg-gradient-radial from-[#D4A853]/20 via-transparent to-transparent rounded-xl opacity-50" />
                </div>
              </div>
              {/* Subtle animated shimmer */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#D4A853]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
            {/* Decorative ring */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full border border-[#D4A853]/20 bg-[#121024]" />
            <div className="absolute -bottom-6 -left-6 w-16 h-16 rounded-full bg-[#D4A853]/5 border border-[#D4A853]/15" />
          </div>

          {/* Right: Text */}
          <div>
            <span className="text-[#D4A853] text-sm font-semibold tracking-widest uppercase mb-4 block">
              Our Mission
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              The Bible Comes Alive
              <br />
              <span className="text-[#D4A853]">In 3D Animation</span>
            </h2>
            <p className="text-[#8B8597] text-base leading-relaxed mb-6">
              At Lumen Bible Stories, we believe the Bible contains the most
              powerful, moving, and transformative stories ever written. Our
              mission is to bring these ancient narratives into the modern world
              through stunning cinematic 3D animation.
            </p>
            <p className="text-[#8B8597] text-base leading-relaxed mb-8">
              Every frame is crafted with care — from the parting of the Red Sea
              to the Sermon on the Mount. We combine faithful storytelling with
              cutting-edge animation to create something truly extraordinary:
              Bible stories that captivate hearts and minds across all ages.
            </p>
            <div className="flex gap-8">
              <div>
                <div className="text-3xl font-bold text-[#D4A853]">66</div>
                <div className="text-[#8B8597] text-sm">Books of the Bible</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#D4A853]">∞</div>
                <div className="text-[#8B8597] text-sm">Stories to Tell</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
