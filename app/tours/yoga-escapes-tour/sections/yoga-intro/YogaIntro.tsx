
"use client";

export default function YogaIntro() {
  const yogaTypes = [
    {
      title: "Hatha Yoga",
      desc: "Traditional yoga combining basic postures, breathing and mindful movement.",
    },
    {
      title: "Vinyasa Yoga",
      desc: "A flowing yoga practice that connects movement with breathing.",
    },
    {
      title: "Bikram Yoga",
      desc: "A structured sequence of yoga postures practised in a heated room.",
    },
    {
      title: "Ashtanga Yoga",
      desc: "A traditional practice following a structured sequence of postures.",
    },
    {
      title: "Iyengar Yoga",
      desc: "Focuses on precise body alignment using props for support.",
    },
    {
      title: "Kundalini Yoga",
      desc: "Combines movement, breathing, meditation and chanting.",
    },
    {
      title: "Yin Yoga",
      desc: "A gentle practice involving longer-held poses and deep stretches.",
    },
    {
      title: "Restorative Yoga",
      desc: "Uses supported poses to encourage relaxation and rest.",
    },
  ];

  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <h2
          className="
            text-[16px] sm:text-[20px] md:text-[24px]
            font-semibold
            text-center
            mb-2 sm:mb-4
            text-[#2c2c2c]
            tracking-wide
          "
        >
          Yoga Retreat India – Yoga, Meditation & Wellness
        </h2>

        {/* Content */}
        <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

          <p>
            Yoga is an ancient practice rooted in Indian philosophy, bringing
            together physical movement, breathing techniques and meditation.
            Today, it is widely practised as a way to support physical fitness,
            mental clarity and overall well-being. A yoga retreat in India
            offers an opportunity to explore these traditional practices while
            taking time away from everyday routines.
          </p>

          <p className="mt-4">
            Beyond physical postures, yoga encourages mindfulness, self-awareness
            and a deeper connection between the mind and body. The word
            "yoga" comes from the Sanskrit root "yuj", commonly interpreted
            as "to unite" or "to join". Its traditions have developed over
            centuries in India, with the Yoga Sutras of Patanjali serving as
            one of the important classical texts explaining the philosophy
            and practice of yoga.
          </p>

          <p className="mt-4">
            Traditional yoga includes several elements, such as asanas
            (physical postures), pranayama (breathing techniques) and dhyana
            (meditation). Together, these practices provide different ways
            to explore mindfulness, balance and personal well-being.
          </p>

          <p className="mt-4">
            During your Yoga and Meditation Tour in India, you can discover
            different yoga styles, each offering its own approach to movement,
            breathing, relaxation and meditation. Here are some popular forms
            of yoga to explore.
          </p>

        </div>

        {/* Yoga Types Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mt-10">

          {yogaTypes.map((item) => (
            <div
              key={item.title}
              className="
                bg-[#f8f6f2] rounded-lg p-4
                transition-all duration-300
                shadow-sm
              "
            >
              <h3 className="text-[14px] md:text-[15px] font-medium text-[#9A7A58] mb-1">
                {item.title}
              </h3>

              <p className="leading-relaxed text-[12px] font-[300] md:text-[13px]">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
