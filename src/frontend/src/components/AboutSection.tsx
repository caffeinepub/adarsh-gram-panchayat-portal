const stats = [
  { label: "Village Name", value: "Adarshwadi", icon: "fa-map-marker-alt" },
  { label: "Population", value: "4,200", icon: "fa-users" },
  { label: "District", value: "Nagpur", icon: "fa-city" },
  { label: "State", value: "Maharashtra", icon: "fa-flag" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-12">
          <p className="text-saffron font-semibold text-sm uppercase tracking-widest mb-2">
            Know Us
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800">
            About Our Village
          </h2>
          <div className="w-20 h-1 bg-saffron mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text + Stats */}
          <div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-orange-50 border border-orange-100 rounded-xl p-4 hover:shadow-card transition-shadow duration-300"
                >
                  <i
                    className={`fas ${stat.icon} text-saffron text-xl mb-2 block`}
                  />
                  <p className="text-gov-green font-semibold text-xs uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-gray-800 font-bold text-lg">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-gray-600 leading-relaxed mb-4">
              Adarshwadi is a model village located in Nagpur District,
              Maharashtra, striving towards complete digital transformation
              under the Smart Village Initiative. Our Gram Panchayat is
              committed to transparent governance and efficient citizen
              services.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Through digital initiatives like online complaint registration,
              e-governance portals, and digital payments, we are building an
              empowered and connected community. The village has achieved 100%
              household electrification and is working towards complete digital
              literacy.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              {[
                "Digital Village",
                "Smart Governance",
                "Clean Village",
                "Green Initiative",
              ].map((tag) => (
                <span
                  key={tag}
                  className="bg-gov-green text-white text-xs font-semibold px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/assets/generated/village-farm.dim_800x500.jpg"
              alt="Adarshwadi Village"
              className="rounded-2xl shadow-xl w-full object-cover h-80 md:h-96"
            />
            <div className="absolute -bottom-4 -left-4 bg-saffron text-white rounded-xl p-4 shadow-lg">
              <p className="font-display font-bold text-2xl">24+</p>
              <p className="text-xs font-medium opacity-90">
                Development Projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
