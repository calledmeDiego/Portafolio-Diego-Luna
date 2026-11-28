import {
  Code2,
  Server,
  Database,
  Wrench,
  CheckCircle2,
} from "lucide-react";

const skillCategories = [
  {
    name: "Frontend",
    icon: Code2,
    skills: [
      "React",
      "Angular",
      "TypeScript",
      "JavaScript",
      "TailwindCSS",
      "Bootstrap",
      "CSS",
      "SCSS"
    ],
  },
  {
    name: "Backend",
    icon: Server,
    skills: ["C#", "Python","Java", "ASP .NET Core Web API", "NestJS", "Express", "Spring"],
  },
  {
    name: "Database",
    icon: Database,
    skills: ["SQL Server", "PostgreSQL", "MongoDB", "Firebase", "MySQL"],
  },
  {
    name: "DevOps & Tools",
    icon: Wrench,
    skills: ["GitHub", "Docker", "Vite", "Figma"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full px-[12%] py-10 scroll-mt-20"
      aria-labelledby="skills-title"
    >
      <h4 className="text-center mb-2 text-lg font-courier text-lightAccent dark:text-primary">
        Mi stack técnico
      </h4>

      <h2
        id="skills-title"
        className="text-center text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
      >
        Habilidades
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 text-zinc-600 dark:text-zinc-300">
        Un conjunto de herramientas completo para construir soluciones digitales
        de principio a fin.
      </p>

      <ul className="grid grid-cols-1 gap-4 my-10 md:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map(({ name, icon: Icon, skills }) => (
          <li
            key={name}
            className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors duration-300 hover:dark:border-primary dark:border-zinc-700 dark:bg-darkTheme dark:hover:border-primary"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl  text-primary bg-darkHover">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>

              <h3 className="font-courier font-bold text-zinc-900 dark:text-zinc-50">
                {name}
              </h3>
            </div>

            <ul
              aria-label={`Tecnologías de ${name}`}
              className="mt-5 flex flex-wrap gap-2"
            >
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-1 font-courier text-xs text-zinc-700 dark:border-zinc-700 dark:bg-darkHover dark:text-zinc-300"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    size={14}
                    className="shrink-0 text-green-600 dark:text-green-400"
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}