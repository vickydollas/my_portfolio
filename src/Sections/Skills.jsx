import { FaReact } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { SiClaude, SiFlask, SiSolana, SiSupabase } from "react-icons/si";
import { TbLayersIntersect } from "react-icons/tb";
import { motion as Motion } from "framer-motion";

const skills = [
  {
    id: 1,
    title: "Frontend Development",
    description:
      "Next.js, React, Vite, TypeScript, JavaScript (ES6+), Tailwind CSS, CSS Modules, HTML5, CSS3",
    featured: true,
    icon: <FaReact />,
  },
  {
    id: 2,
    title: "UI Implementation",
    description:
      "Translating designs into pixel-perfect, responsive interfaces with attention to detail",
    featured: false,
    icon: <MdDesignServices />,
  },
  {
    id: 4,
    title: "State & Data Management",
    description:
      "TanStack Query, Redux Toolkit, Zustand, Context API, useReducer",
    featured: false,
    icon: <TbLayersIntersect />,
  },
  {
    id: 5,
    title: "Backend & Database",
    description:
      "Supabase — auth, real-time data, row-level security, REST integration",
    featured: false,
    icon: <SiSupabase />,
  },
  {
    id: 7,
    title: "Backend & APIs",
    description:
      "Python, Flask, PostgreSQL — REST APIs with JWT auth, role-based access control and automated tests",
    featured: false,
    icon: <SiFlask />,
  },
  {
    id: 8,
    title: "AI & Automation",
    description:
      "n8n and Claude — AI assistants and automated workflows connected to real data",
    featured: false,
    icon: <SiClaude />,
  },
  {
    id: 6,
    title: "Web3 & Blockchain",
    description:
      "Solana wallet tracking, memecoin landing pages, token launch bots, crypto community systems",
    featured: false,
    icon: <SiSolana />,
  },
];

function Skills() {
  const baseCard =
    "relative flex p-4 flex-col gap-4 items-center justify-center border rounded-md mb-4 transition-colors duration-300 before:absolute before:inset-0 before:top-full before:z-[-1] before:transition-all before:duration-300 hover:before:-translate-y-full active:before:-translate-y-full";

  const featuredCard =
    "bg-primary-light text-bg hover:bg-textColor hover:text-bg active:bg-textColor active:text-bg before:bg-bg";

  const defaultCard =
    "hover:text-bg hover:bg-primary-light active:text-bg active:bg-primary-light before:bg-textColor";

  return (
    <section className="pt-5 md:pt-32 px-5 md:px-25 bg-textColor pb-20">
      <h2 className="font-semibold text-2xl text-center leading-12.5 underline underline-offset-4 mb-10">
        I SPECIALIZE IN THE RANGE OF SKILLS YOUR PROJECT NEEDS.
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-6 ">
        {skills.map((skill, index) => (
          <Motion.div
            key={skill.id}
            className={`${baseCard} ${skill.featured ? featuredCard : defaultCard}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <span className="text-4xl">{skill.icon}</span>
            <span className="font-semibold">{skill.title}</span>
            <p className="text-center">{skill.description}</p>
          </Motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
