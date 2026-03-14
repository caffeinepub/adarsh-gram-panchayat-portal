const markers = [
  {
    label: "School",
    icon: "fa-school",
    color: "#0066CC",
    top: "20%",
    left: "25%",
  },
  {
    label: "Hospital",
    icon: "fa-hospital",
    color: "#e53e3e",
    top: "45%",
    left: "60%",
  },
  {
    label: "Anganwadi",
    icon: "fa-child",
    color: "#d53f8c",
    top: "65%",
    left: "35%",
  },
  {
    label: "Water Tank",
    icon: "fa-water",
    color: "#00b5d8",
    top: "30%",
    left: "75%",
  },
  {
    label: "Market",
    icon: "fa-store",
    color: "#FF9933",
    top: "55%",
    left: "20%",
  },
];

export default function VillageMap() {
  return (
    <section id="map" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-saffron font-semibold text-sm uppercase tracking-widest mb-2">
            Infrastructure
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800">
            Smart Village Map
          </h2>
          <div className="w-20 h-1 bg-saffron mx-auto mt-3 rounded-full" />
        </div>

        <div className="bg-white rounded-2xl shadow-card overflow-hidden border border-gray-100">
          {/* Map image with overlays */}
          <div className="relative">
            <img
              src="/assets/generated/village-map.dim_900x500.jpg"
              alt="Village Map"
              className="w-full object-cover"
              style={{ minHeight: "300px" }}
            />
            {/* Markers */}
            {markers.map((m) => (
              <div
                key={m.label}
                data-ocid="map.map_marker"
                className="absolute flex flex-col items-center cursor-pointer group"
                style={{
                  top: m.top,
                  left: m.left,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shadow-lg border-2 border-white group-hover:scale-125 transition-transform duration-200"
                  style={{ backgroundColor: m.color }}
                >
                  <i className={`fas ${m.icon} text-white text-sm`} />
                </div>
                <span className="mt-1 text-xs font-bold text-white bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded whitespace-nowrap hidden group-hover:block">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="p-6 border-t border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Map Legend
            </p>
            <div className="flex flex-wrap gap-4">
              {markers.map((m) => (
                <div key={m.label} className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: m.color }}
                  >
                    <i className={`fas ${m.icon} text-white text-xs`} />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
