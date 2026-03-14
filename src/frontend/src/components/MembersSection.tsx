const featuredMembers = [
  {
    name: "Sunita Patil",
    designation: "Sarpanch",
    photo: "/assets/generated/member-sunita-patil.dim_300x300.jpg",
    phone: "+91 94230 XXXXX",
  },
  {
    name: "Ramesh Deshmukh",
    designation: "Deputy Sarpanch",
    photo: "/assets/generated/member-ramesh.dim_300x300.jpg",
    phone: "+91 98760 XXXXX",
  },
  {
    name: "Amit Kulkarni",
    designation: "Gram Sevak",
    photo:
      "https://ui-avatars.com/api/?name=Amit+Kulkarni&background=FF9933&color=fff&size=200",
    phone: "+91 99700 XXXXX",
  },
];

const regularMembers = [
  {
    name: "Rahul Shinde",
    designation: "Ward Member",
    photo:
      "https://ui-avatars.com/api/?name=Rahul+Shinde&background=138808&color=fff&size=200",
  },
  {
    name: "Meena Pawar",
    designation: "Ward Member",
    photo:
      "https://ui-avatars.com/api/?name=Meena+Pawar&background=0066CC&color=fff&size=200",
  },
  {
    name: "Vijay Patil",
    designation: "Ward Member",
    photo:
      "https://ui-avatars.com/api/?name=Vijay+Patil&background=FF9933&color=fff&size=200",
  },
  {
    name: "Anita Jadhav",
    designation: "Ward Member",
    photo:
      "https://ui-avatars.com/api/?name=Anita+Jadhav&background=138808&color=fff&size=200",
  },
];

function MemberCard({
  name,
  designation,
  photo,
  phone,
  large = false,
}: {
  name: string;
  designation: string;
  photo: string;
  phone?: string;
  large?: boolean;
}) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-center p-6 flex flex-col items-center ${
        large ? "" : ""
      }`}
    >
      <div
        className={`rounded-full overflow-hidden border-4 border-saffron shadow-md mb-4 ${
          large ? "w-28 h-28" : "w-20 h-20"
        }`}
      >
        <img src={photo} alt={name} className="w-full h-full object-cover" />
      </div>
      <h3
        className={`font-display font-bold text-gray-800 ${large ? "text-xl" : "text-base"}`}
      >
        {name}
      </h3>
      <span className="inline-block bg-saffron/10 text-saffron text-xs font-semibold px-3 py-1 rounded-full mt-1 mb-3">
        {designation}
      </span>
      {phone && (
        <p className="text-gray-500 text-sm flex items-center gap-1.5">
          <i className="fas fa-phone text-gov-green text-xs" />
          {phone}
        </p>
      )}
    </div>
  );
}

export default function MembersSection() {
  return (
    <section id="members" className="py-16 px-4 bg-orange-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-saffron font-semibold text-sm uppercase tracking-widest mb-2">
            Our Leaders
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800">
            Panchayat Members
          </h2>
          <div className="w-20 h-1 bg-saffron mx-auto mt-3 rounded-full" />
        </div>

        {/* Featured members */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          {featuredMembers.map((m) => (
            <MemberCard key={m.name} {...m} large />
          ))}
        </div>

        {/* Regular members */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {regularMembers.map((m) => (
            <MemberCard key={m.name} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
