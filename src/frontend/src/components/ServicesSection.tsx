const services = [
  {
    icon: "fa-baby",
    title: "Birth Certificate",
    desc: "Apply for official birth certificate for newborns registered in the village.",
    ocid: "services.card.1.button",
  },
  {
    icon: "fa-scroll",
    title: "Death Certificate",
    desc: "Obtain official death certificate for family records and legal purposes.",
    ocid: "services.card.2.button",
  },
  {
    icon: "fa-file-invoice",
    title: "Income Certificate",
    desc: "Get an income certificate issued by the Gram Panchayat for various applications.",
    ocid: "services.card.3.button",
  },
  {
    icon: "fa-home",
    title: "Residence Certificate",
    desc: "Official proof of residence for educational and government applications.",
    ocid: "services.card.4.button",
  },
  {
    icon: "fa-money-bill-wave",
    title: "Property Tax Payment",
    desc: "Pay your annual property tax online without visiting the office.",
    ocid: "services.card.5.button",
  },
  {
    icon: "fa-exclamation-circle",
    title: "Complaint Registration",
    desc: "Register civic complaints for roads, water, sanitation, and streetlights.",
    ocid: "services.card.6.button",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-saffron font-semibold text-sm uppercase tracking-widest mb-2">
            For Citizens
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800">
            Citizen Services
          </h2>
          <div className="w-20 h-1 bg-saffron mx-auto mt-3 rounded-full" />
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Access all Gram Panchayat services online without visiting the
            office
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-4">
                <i className={`fas ${svc.icon} text-saffron text-2xl`} />
              </div>
              <h3 className="font-semibold text-gray-800 text-lg mb-2">
                {svc.title}
              </h3>
              <p className="text-gray-500 text-sm flex-1 mb-5">{svc.desc}</p>
              <button
                type="button"
                data-ocid={svc.ocid}
                className="w-full bg-gov-green hover:bg-green-700 text-white font-semibold py-2.5 rounded-lg transition-colors duration-200 text-sm"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
