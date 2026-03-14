const contacts = [
  {
    icon: "fa-shield-alt",
    label: "Police",
    numbers: ["100", "07122-XXXXXX"],
    color: "#0066CC",
    bg: "bg-blue-50",
    ocid: "emergency.police_button",
  },
  {
    icon: "fa-ambulance",
    label: "Ambulance",
    numbers: ["108"],
    color: "#e53e3e",
    bg: "bg-red-50",
    ocid: "emergency.ambulance_button",
  },
  {
    icon: "fa-fire-extinguisher",
    label: "Fire Service",
    numbers: ["101", "07122-XXXXXX"],
    color: "#FF9933",
    bg: "bg-orange-50",
    ocid: "emergency.fire_button",
  },
  {
    icon: "fa-phone",
    label: "GP Office",
    numbers: ["07122-234567"],
    color: "#138808",
    bg: "bg-green-50",
    ocid: "emergency.gp_button",
  },
];

export default function EmergencyContacts() {
  return (
    <section id="emergency" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-red-500 font-semibold text-sm uppercase tracking-widest mb-2">
            🆘 Emergency
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800">
            Emergency Contacts
          </h2>
          <div className="w-20 h-1 bg-red-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-500 mt-3">Available 24×7 for emergencies</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((c) => (
            <div
              key={c.label}
              className={`${c.bg} border border-gray-100 rounded-2xl p-6 text-center shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col items-center`}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-md"
                style={{ backgroundColor: c.color }}
              >
                <i className={`fas ${c.icon} text-white text-2xl`} />
              </div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">
                {c.label}
              </h3>
              <div className="space-y-1 mb-5">
                {c.numbers.map((num) => (
                  <p
                    key={num}
                    className="font-display font-bold text-xl"
                    style={{ color: c.color }}
                  >
                    {num}
                  </p>
                ))}
              </div>
              <a
                href={`tel:${c.numbers[0]}`}
                data-ocid={c.ocid}
                className="w-full text-white font-semibold py-2 rounded-lg transition-colors text-sm text-center block"
                style={{ backgroundColor: c.color }}
              >
                <i className="fas fa-phone mr-1.5" />
                Call Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
