
// export const metadata = {
//   title: "Projects | Lovelyn",
// };

// const projects = [
//   {
//     id: 1,
//     name: "Personal Portfolio",
//     description: "A personal website introducing myself and my skills.",
//   },
//   {
//     id: 2,
//     name: "Online Shopping Website",
//     description: "A website for browsing and exploring different products.",
//   },
//   {
//     id: 3,
//     name: "Student Management System",
//     description: "A simple system for managing student information.",
//   },
// ];

// export default function ProjectsPage() {
//   return (
//     <main>
//       <h1>My Projects</h1>

//       {projects.map((project) => (
//         <div key={project.id}>
//           <h2>{project.name}</h2>
//           <p>{project.description}</p>
//         </div>
//       ))}
//     </main>
//   );
// }

import { projects } from "@/lib/projects";
import Link from "next/link";

export const metadata = {
  title: "Projects | My Site",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <ul className="mt-4 space-y-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`projects/${project.slug}`} className="underline">
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
