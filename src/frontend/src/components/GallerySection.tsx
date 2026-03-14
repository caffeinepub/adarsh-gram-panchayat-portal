const galleryItems = [
  {
    src: "/assets/generated/gallery-festival.dim_600x400.jpg",
    title: "Village Festival",
    ocid: "gallery.item.1",
  },
  {
    src: "/assets/generated/gallery-school.dim_600x400.jpg",
    title: "School Program",
    ocid: "gallery.item.2",
  },
  {
    src: "/assets/generated/village-farm.dim_800x500.jpg",
    title: "Farm Fields",
    ocid: "gallery.item.3",
  },
  {
    src: "/assets/generated/panchayat-office.dim_800x500.jpg",
    title: "Panchayat Office",
    ocid: "gallery.item.4",
  },
  {
    src: "/assets/generated/gallery-road.dim_600x400.jpg",
    title: "Road Construction",
    ocid: "gallery.item.5",
  },
  {
    src: "/assets/generated/gallery-water-tank.dim_600x400.jpg",
    title: "Water Tank Project",
    ocid: "gallery.item.6",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-saffron font-semibold text-sm uppercase tracking-widest mb-2">
            Our Story
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800">
            Village Gallery
          </h2>
          <div className="w-20 h-1 bg-saffron mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryItems.map((item) => (
            <div
              key={item.ocid}
              data-ocid={item.ocid}
              className="relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 group cursor-pointer h-56"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-semibold text-lg p-5">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
