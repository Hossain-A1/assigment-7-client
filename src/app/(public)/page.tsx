import Route from "@/components/shared/Route";
import AboutPage from "./about/page";
import BlogsPage from "./blogs/page";
import ContactPage from "./contact/page";
import ProjectsPage from "./projects/page";

const HomePage = () => {
  return (
    <div>
      <Route/>
      <AboutPage />
      <ProjectsPage />
      <BlogsPage />
      <ContactPage />
    </div>
  );
};

export default HomePage;
