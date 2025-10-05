import Route from "@/components/shared/Arrow";
import AboutPage from "./about/page";
import BlogsPage from "./blogs/page";
import ContactPage from "./contact/page";
import ProjectsPage from "./projects/page";

const HomePage = () => {
  return (
    <>
      <Route/>
      <AboutPage />
      <ProjectsPage />
      <BlogsPage />
      <ContactPage />
    </>
  );
};

export default HomePage;
