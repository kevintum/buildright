"use client";

import { useState } from "react";

export default function ProjectsSection({ projects }: { projects: any[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categoryColors = {
    Residential: "bg-green-100 text-green-800",
    Commercial: "bg-blue-100 text-blue-800",
    Industrial: "bg-yellow-100 text-yellow-800",
  };

  const categories = ["All", ...Object.keys(categoryColors)];

  const filteredProjects =
    selectedCategory && selectedCategory !== "All"
      ? projects.filter((project) => project.category === selectedCategory)
      : projects;

  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      {/* Title */}
      <h2 className="text-3xl font-bold mb-4">Our Projects</h2>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() =>
              setSelectedCategory(category === "All" ? null : category)
            }
            className={`px-4 py-2 rounded-full text-sm font-medium transition transform hover:scale-105 ${
              selectedCategory === category ||
              (category === "All" && selectedCategory === null)
                ? "bg-black text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredProjects.map((project) => {
          const categoryClass =
            categoryColors[project.category as keyof typeof categoryColors] ||
            "bg-gray-100 text-gray-800";

          return (
            <div
              key={project.id}
              className="relative bg-white shadow rounded-lg overflow-hidden transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              {project.featuredImage?.url && (
                <img
                  src={`http://localhost:3000${project.featuredImage.url}`}
                  alt={project.title}
                  className="w-full h-56 object-cover"
                />
              )}

              {/* Category Badge */}
              <span
                className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full ${categoryClass}`}
              >
                {project.category}
              </span>

              <div className="p-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-sm text-gray-600 mt-2">
                  {project.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
