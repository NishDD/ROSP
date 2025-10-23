import React, { useState } from "react";
import { bigProjects } from "../../portfolio";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const projects = bigProjects.projects; // this is where your project list is
  const categories = ["All", ...new Set(projects.map(p => p.category || "Other"))];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter(p => p.category === filter);

  return (
    <div>
      <h2>Projects</h2>

      {/* Simple dropdown filter */}
      <select onChange={(e) => setFilter(e.target.value)}>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <ul>
        {filteredProjects.map((p, index) => (
          <li key={index}>
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              {p.title}
            </a> — {p.category || "Other"}
          </li>
        ))}
      </ul>
    </div>
  );
}


