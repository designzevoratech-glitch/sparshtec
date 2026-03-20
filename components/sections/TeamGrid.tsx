import { Users } from "lucide-react";

const teamData = [
  {
    name: "Praveen RS",
    role: "Director",
    desc: "25 years of experience in the semiconductor industry and an avid technologist and entrepreneur. Worked on multiple SoCs from product definition to production."
  },
  {
    name: "Dr. P. R. Subramanya",
    role: "Director",
    desc: "Ph.D in Computational Complexity Theory from IISc, Bengaluru. 25+ years of experience as Programmer, Solution Architect, Product Manager. Algorithms and programming are his passions."
  },
  {
    name: "Harsh Saxena",
    role: "Director",
    desc: "27 years of experience in the marine engineering industry. Worked on handling multiple types of ships as the engineering head, responsible for maintenance and upgradation."
  },
  {
    name: "AshokKumar GP",
    role: "Design Head, Electronics",
    desc: "Responsible for Product Design, Development and Manufacturing. Brings rich experience in the fields of Electronics, System Software and Industrial Design."
  },
  {
    name: "Supreeth N",
    role: "Design Head, Mechanical",
    desc: "20 years of experience in mechanical design, automation systems, and product development has shaped SparshTec's core philosophy."
  },
  {
    name: "Raghavendra G V",
    role: "Design Head, Automation",
    desc: "25 years of experience in mass cooling systems and design automation. Worked in various companies in UAE in district cooling projects."
  },
  {
    name: "Dr. Santhakumar",
    role: "Design Consultant, Mech Eng",
    desc: "20 years of experience in field robotics, mobile manipulators and under water robotic systems. Also working on automated systems and autonomous vehicles."
  }
];

export default function TeamGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1 bg-border w-full">
      {teamData.map((member, i) => (
        <div key={i} className="bg-bg2 p-10 group hover:bg-[#D8660906] transition-colors relative overflow-hidden">
          {/* Accent Border Reveal */}
          <div className="absolute top-0 right-0 h-[2px] w-full bg-c1 translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-10" />

          {/* Watermark Years */}
          <div className="absolute -bottom-4 right-4 font-display text-[80px] text-c2 opacity-[0.03] select-none pointer-events-none group-hover:-translate-y-2 group-hover:opacity-[0.06] transition-all duration-700">
            {member.desc.includes("25") ? "25+" : member.desc.includes("20") ? "20+" : "10+"}
          </div>

          <div className="w-16 h-16 bg-surface border border-border flex items-center justify-center mb-6 group-hover:border-c1/40 transition-colors">
            <span className="font-display text-[28px] text-c1">{member.name.charAt(0)}</span>
          </div>

          <div className="text-[10px] uppercase tracking-[2px] text-c1 mb-2">
            {member.role}
          </div>

          <h3 className="font-display text-[20px] text-text mb-4">
            {member.name}
          </h3>

          <p className="text-[12px] text-muted leading-[1.6]">
            {member.desc}
          </p>
        </div>
      ))}
    </div>
  );
}
