import { useEffect, useRef, useState } from "react";

const stats = [
  {
    label: "Total Projects",
    value: 24,
    icon: "fa-project-diagram",
    color: "text-white",
    suffix: "",
  },
  {
    label: "Completed",
    value: 18,
    icon: "fa-check-circle",
    color: "text-green-300",
    suffix: "",
  },
  {
    label: "Running",
    value: 6,
    icon: "fa-spinner",
    color: "text-blue-300",
    suffix: "",
  },
  {
    label: "Funds Used",
    value: 1.2,
    icon: "fa-rupee-sign",
    color: "text-yellow-300",
    suffix: " Cr",
  },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const isDecimal = target % 1 !== 0;
          const steps = 40;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(
                isDecimal ? Math.round(current * 10) / 10 : Math.floor(current),
              );
            }
          }, 40);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {target % 1 !== 0 ? count.toFixed(1) : count}
      {suffix}
    </span>
  );
}

export default function DevelopmentDashboard() {
  return (
    <section
      id="development"
      className="py-16 px-4 bg-gradient-to-br from-[#FF9933] to-[#e67e00]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-white/70 font-semibold text-sm uppercase tracking-widest mb-2">
            Progress Report
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            Village Development at a Glance
          </h2>
          <div className="w-20 h-1 bg-white/50 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-ocid={`development.card.${i + 1}`}
              className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/25 transition-colors duration-300"
            >
              <i
                className={`fas ${stat.icon} ${stat.color} text-3xl mb-3 block`}
              />
              <p className="font-display font-bold text-4xl text-white">
                {stat.label === "Funds Used" && (
                  <span className="text-2xl">₹</span>
                )}
                <Counter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-white/80 text-sm font-medium mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
