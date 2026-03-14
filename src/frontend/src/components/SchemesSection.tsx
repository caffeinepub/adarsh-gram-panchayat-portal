const schemes = [
  {
    icon: "fa-house-user",
    title: "PM Awas Yojana",
    desc: "Housing for all — provides financial assistance to rural households for construction of pucca houses with basic amenities.",
    color: "text-saffron",
    bg: "bg-orange-50",
  },
  {
    icon: "fa-tractor",
    title: "PM Kisan Yojana",
    desc: "Direct income support of ₹6,000 per year to farmer families to supplement financial needs for agriculture inputs.",
    color: "text-gov-green",
    bg: "bg-green-50",
  },
  {
    icon: "fa-graduation-cap",
    title: "Scholarship Scheme",
    desc: "Financial assistance to meritorious students from economically weaker sections for higher education.",
    color: "text-gov-blue",
    bg: "bg-blue-50",
  },
  {
    icon: "fa-shield-alt",
    title: "Farmer Insurance Scheme",
    desc: "Pradhan Mantri Fasal Bima Yojana provides insurance coverage for crop loss due to natural calamities.",
    color: "text-red-500",
    bg: "bg-red-50",
  },
];

export default function SchemesSection() {
  return (
    <section id="schemes" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-saffron font-semibold text-sm uppercase tracking-widest mb-2">
            Welfare Programs
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800">
            Government Schemes
          </h2>
          <div className="w-20 h-1 bg-saffron mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {schemes.map((scheme) => (
            <div
              key={scheme.title}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div
                className={`w-14 h-14 ${scheme.bg} rounded-xl flex items-center justify-center mb-4`}
              >
                <i className={`fas ${scheme.icon} ${scheme.color} text-2xl`} />
              </div>
              <h3 className="font-semibold text-gray-800 text-base mb-2">
                {scheme.title}
              </h3>
              <p className="text-gray-500 text-sm flex-1 mb-5 leading-relaxed">
                {scheme.desc}
              </p>
              <button
                type="button"
                className="w-full bg-gov-blue hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors text-sm"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
