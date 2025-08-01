import { fetchProjects, fetchSiteInfo } from "@/lib/payload";
import ProjectsSection from "@/components/ProjectsSection";

export default async function HomePage() {
  const projects = await fetchProjects();
  const siteInfo = await fetchSiteInfo();

  return (
    <main className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="bg-black text-white py-20 text-center">
        <h1 className="text-5xl font-bold">{siteInfo.heroTitle}</h1>
        <p className="mt-4 text-xl">{siteInfo.heroSubtitle}</p>
      </section>

      {/* Projects Section */}
      <ProjectsSection projects={projects} />

      {/* About Section */}
      <section className="py-20 bg-white text-center px-4 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">About Us</h2>
        <p className="text-lg">{siteInfo.aboutText}</p>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 text-center">
        <p>© 2025 BuildRight Construction</p>
      </footer>
    </main>
  );
}
