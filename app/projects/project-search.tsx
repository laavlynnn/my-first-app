"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");

  const results = projects.filter((project) =>
    project.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="mt-4">
      <input
        type="text"
        placeholder="Search projects..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border px-3 py-1 rounded w-full max-w-sm"
      />

      {results.length === 0 ? (
        <p className="mt-4">No projects found.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {results.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="underline">
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}