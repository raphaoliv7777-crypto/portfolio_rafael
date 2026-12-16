import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import FeaturedCarousel from "../components/FeaturedCarousel";

export default function Projects() {
  return (
    <div className="">
      <section>
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold text-indigo-800 dark:text-indigo-300">
            Projetos
          </h1>
          <p className="max-w-100">
            Aqui você encontra alguns dos meus projetos e experimentos em
            desenvolvimento
          </p>
        </div>
        <FeaturedCarousel projects={projects} />
      </section>
      <div className="p-4 flex-1 flex flex-col gap-4">
        <section className="flex flex-col gap-2">
          <input
            className="bg-gray-50 dark:bg-gray-800 border-1 border-gray-200 dark:border-gray-600 rounded-full px-4 py-1"
            type="text"
          />
          <div className="flex gap-4">
            <button className="bg-gray-100 dark:bg-gray-700 border-1 border-gray-300 dark:border-gray-600 rounded-full px-4 py-1 cursor-pointer">
              backend
            </button>
            <button className="bg-gray-100 dark:bg-gray-700 border-1 border-gray-300 dark:border-gray-600 rounded-full px-4 py-1 cursor-pointer">
              frontend
            </button>
            <button className="bg-gray-100 dark:bg-gray-700 border-1 border-gray-300 dark:border-gray-600 rounded-full px-4 py-1 cursor-pointer">
              sql
            </button>
          </div>
        </section>
        <section>
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </section>
        </section>
      </div>
    </div>
  );
}
