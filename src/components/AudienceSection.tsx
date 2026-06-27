import { Heart, Compass, Users, Sparkles } from "lucide-react";

const audiences = [
  {
    icon: Heart,
    title: "Grown in Faith",
    description:
      "You've known these stories your whole life — now see them like never before. Watch the Bible unfold in breathtaking detail that deepens your love for Scripture.",
    accent: "For the faithful",
  },
  {
    icon: Compass,
    title: "Curious to Learn",
    description:
      "Maybe you've never opened a Bible. That's okay. Our animations make these ancient stories accessible, engaging, and unforgettable — no prior knowledge needed.",
    accent: "For the seeker",
  },
  {
    icon: Users,
    title: "For the Whole Family",
    description:
      "Gather around the screen. From little ones to grandparents, our stories are crafted for every generation to enjoy together. Quality time, timeless truths.",
    accent: "For families",
  },
  {
    icon: Sparkles,
    title: "Lovers of Great Stories",
    description:
      "You don't need to be religious to appreciate the Bible. These are the stories that shaped literature, art, and culture — told with cinematic brilliance.",
    accent: "For storytellers",
  },
];

const AudienceSection = () => {
  return (
    <section className="relative bg-[#16233F] py-24 sm:py-32 px-6 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#F5A623]/3 blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-[#F5A623]/3 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-[#F5A623] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Who It's For
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#FBF3E4] mb-4">
            There Is a Place for You Here
          </h2>
          <p className="text-[#FBF3E4]/70 text-base max-w-xl mx-auto">
            Whoever you are, wherever you come from — these stories are for you.
          </p>
        </div>

        {/* Audience cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {audiences.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative bg-[#1A2B4D] rounded-2xl p-8 border border-[#F5A623]/5 hover:border-[#F5A623]/20 transition-all duration-500 hover:bg-[#1E335C] flex gap-6"
              >
                {/* Icon column */}
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center group-hover:bg-[#F5A623]/15 transition-colors duration-500">
                    <Icon className="w-6 h-6 text-[#F5A623]" />
                  </div>
                </div>

                {/* Content column */}
                <div>
                  <span className="text-[#F5A623]/60 text-xs font-semibold tracking-wider uppercase mb-1 block">
                    {item.accent}
                  </span>
                  <h3 className="text-xl font-bold text-[#FBF3E4] mb-2 font-serif">
                    {item.title}
                  </h3>
                  <p className="text-[#FBF3E4]/70 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;
