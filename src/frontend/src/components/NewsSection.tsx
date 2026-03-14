const announcements = [
  {
    id: 1,
    date: "Jan 15, 2024",
    title: "Gram Sabha Meeting",
    desc: "Special Gram Sabha scheduled for Jan 15, 2024 at 10 AM at the Panchayat office. All residents are requested to attend.",
    category: "Meeting",
    catColor: "bg-gov-blue",
  },
  {
    id: 2,
    date: "Jan 18, 2024",
    title: "Water Supply Maintenance",
    desc: "Water supply disruption on Jan 18 from 6AM to 12PM due to pipeline maintenance. Store water accordingly.",
    category: "Notice",
    catColor: "bg-red-500",
  },
  {
    id: 3,
    date: "Jan 14, 2024",
    title: "Village Festival Announcement",
    desc: "Sankranti festival celebrations on Jan 14, 2024. Cultural programs at village ground from 4PM onwards.",
    category: "Event",
    catColor: "bg-gov-green",
  },
  {
    id: 4,
    date: "Jan 10, 2024",
    title: "Road Construction Update",
    desc: "NH-7 village approach road work is 80% complete. Expected completion by Feb 2024. Minor traffic disruption.",
    category: "Update",
    catColor: "bg-saffron",
  },
];

export default function NewsSection() {
  return (
    <section id="news" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-saffron font-semibold text-sm uppercase tracking-widest mb-2">
            Stay Updated
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800">
            News & Announcements
          </h2>
          <div className="w-20 h-1 bg-saffron mx-auto mt-3 rounded-full" />
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 announcements-scroll">
          {announcements.map((item) => (
            <div
              key={item.id}
              className="min-w-[280px] max-w-[300px] bg-white border border-gray-100 rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="p-5 flex-1">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`${item.catColor} text-white text-xs font-bold px-2.5 py-1 rounded-full`}
                  >
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-400">
                    <i className="fas fa-calendar-alt mr-1" />
                    {item.date}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-800 text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  className="text-gov-blue hover:text-blue-800 text-sm font-semibold flex items-center gap-1 transition-colors"
                >
                  Read More <i className="fas fa-arrow-right text-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
