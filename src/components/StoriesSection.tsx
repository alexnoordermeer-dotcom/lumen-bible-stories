import { BookOpen, Flame, Fish, Crown, Wind, Scroll } from "lucide-react";

const stories = [
  {
    icon: BookOpen,
    title: "Genesis",
    subtitle: "The Beginning",
    description:
      "Creation, the Garden of Eden, Noah's Ark — where the greatest story ever told begins.",
  },
  {
    icon: Flame,
    title: "Exodus",
    subtitle: "Out of Egypt",
    description:
      "Moses, the plagues, the parting of the Red Sea — a story of liberation and faith.",
  },
  {
    icon: Crown,
    title: "Kings & Prophets",
    subtitle: "A Kingdom Rises",
    description:
      "David and Goliath, Solomon's wisdom, Elijah's fire — heroes of faith and courage.",
  },
  {
    icon: Fish,
    title: "The Gospels",
    subtitle: "The Good News",
    description:
      "The life, miracles, death, and resurrection of Jesus Christ — the heart of the Bible.",
  },
  {
    icon: Wind,
    title: "Acts & Epistles",
    subtitle: "The Early Church",
    description:
      "The Holy Spirit, Paul's journeys, and the birth of the Christian faith across the world.",
  },
  {
    icon: Scroll,
    title: "Revelation",
    subtitle: "The Final Vision",
    description:
      "John's apocalyptic vision — a cosmic story of hope, justice, and a new creation.",
  },
];

const StoriesSection = () => {
  return (
    <section className="relative bg-[#16233F] py-24 sm:py-32 px-6">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#F5A623]/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-[#F5A623] text-sm font-semibold tracking-widest uppercase mb-4 block">
            The Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#FBF3E4] mb-4">
            From Genesis to Revelation
          </h2>
          <p className="text-[#FBF3E4]/70 text-base max-w-xl mx-auto">
            Every book, every story, brought to life with cinematic artistry.
          </p>
        </div>

        {/* Story cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story, idx) => {
            const Icon = story.icon;
            return (
              <div
                key={idx}
                className="group relative bg-[#1A2B4D] rounded-2xl p-8 border border-[#F5A623]/5 hover:border-[#F5A623]/20 transition-all duration-500 hover:bg-[#1E335C]"
              >
                {/* Card glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-radial from-[#F5A623]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Icon */}
                <div className="relative z-10 w-12 h-12 rounded-xl bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center mb-5 group-hover:bg-[#F5A623]/15 transition-colors duration-500">
                  <Icon className="w-5 h-5 text-[#F5A623]" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-[#FBF3E4] mb-1 font-serif">
                    {story.title}
                  </h3>
                  <p className="text-[#F5A623]/70 text-sm font-medium mb-3">
                    {story.subtitle}
                  </p>
                  <p className="text-[#FBF3E4]/70 text-sm leading-relaxed">
                    {story.description}
                  </p>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#F5A623]/10 to-transparent group-hover:via-[#F5A623]/30 transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;
