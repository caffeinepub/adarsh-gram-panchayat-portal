export default function TopBanner() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-saffron text-white text-xs py-1.5 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Tricolor stripe */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex h-5 overflow-hidden rounded-sm shadow-sm">
            <div className="w-2 bg-[#FF9933]" />
            <div className="w-2 bg-white" />
            <div className="w-2 bg-[#138808]" />
          </div>
          <span className="font-semibold tracking-wide hidden sm:block">
            भारत सरकार | Government of India
          </span>
        </div>

        {/* Center text */}
        <p className="font-medium text-center text-[11px] leading-snug">
          🏛️ Welcome to Smart Digital Gram Panchayat Portal &mdash; Adarshwadi,
          Nagpur, Maharashtra
        </p>

        {/* Date */}
        <div className="text-[11px] shrink-0 hidden md:block opacity-90">
          📅 {today}
        </div>
      </div>
    </div>
  );
}
