import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 20, label: "Years Experience", suffix: "+" },
  { value: 2, label: "Micron Accuracy", suffix: "μ" },
  { value: 15, label: "Precision Machines", suffix: "+" },
  { value: 100, label: "Aerospace Compliant", suffix: "%" }
];

export default function StatsStrip() {
  return (
    <section className="w-full grid grid-cols-2 lg:grid-cols-4 border-y border-border bg-bg relative z-20">
      {stats.map((stat, i) => (
        <div 
          key={stat.label} 
          className="group px-8 py-10 md:px-12 border-b lg:border-b-0 lg:border-r border-border last:border-r-0 hover:bg-c1-dim transition-colors duration-300"
        >
          <div className="flex items-baseline mb-2">
            <AnimatedCounter value={stat.value} />
            <span className="font-display text-[52px] leading-none text-c1">{stat.suffix}</span>
          </div>
          <div className="text-[12px] tracking-[1.5px] uppercase text-muted group-hover:text-text transition-colors duration-300">
            {stat.label}
          </div>
        </div>
      ))}
    </section>
  );
}
