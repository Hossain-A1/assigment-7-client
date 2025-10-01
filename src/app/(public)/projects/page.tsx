import Projects from "@/components/modules/projects/Projects";
import { base_url } from "@/config/env.config";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project page",
  description: "This project page showercase all project done by owner.",
};

// const projects = [
//   {
//     id: "cmg6qfbtk00007wsk99l1t1tx",
//     title: "E-commerce App",
//     description: "A portfolio with projects and skills.",
//     features: ["Responsive Design", "Dark Mode", "Contact Form"],
//     tech: ["React", "TailwindCSS", "Node.js"],
//     thumbnail:
//       "https://res.cloudinary.com/dvjrxv9dg/image/upload/v1759247308/my-portfolio/Screenshot%202024-01-24%20203905-1759247307100-6zwlbf.png",
//     liveLink: "https://myportfolio.com",
//     gitBackendLink: "https://github.com/user/portfolio-backend",
//     gitForntendLink: "https://github.com/user/portfolio-frontend",
//     createdAt: "2025-09-30T15:48:29.720Z",
//     updatedAt: "2025-09-30T15:48:29.720Z",
//   },
//   {
//     id: "cmg6qfbtk00007wsk99l1t1ty",
//     title: "Blog Platform",
//     description: "A full-stack blog application with user authentication.",
//     features: ["User Authentication", "Markdown Editor", "Comment System"],
//     tech: ["Next.js", "MongoDB", "Express.js"],
//     thumbnail:
//       "https://res.cloudinary.com/dvjrxv9dg/image/upload/v1759247308/my-portfolio/blog-screenshot.png",
//     liveLink: "https://myblogapp.com",
//     gitBackendLink: "https://github.com/user/blog-backend",
//     gitForntendLink: "https://github.com/user/blog-frontend",
//     createdAt: "2025-09-25T12:30:00.000Z",
//     updatedAt: "2025-09-25T12:30:00.000Z",
//   },
//   {
//     id: "cmg6qfbtk00007wsk99l1t1tz",
//     title: "Portfolio Website",
//     description: "A personal portfolio to showcase projects and skills.",
//     features: ["Responsive Design", "Light/Dark Mode", "Animations"],
//     tech: ["React", "Framer Motion", "TailwindCSS"],
//     thumbnail:
//       "https://res.cloudinary.com/dvjrxv9dg/image/upload/v1759247308/my-portfolio/portfolio-screenshot.png",
//     liveLink: "https://hossainportfolio.com",
//     gitBackendLink: "https://github.com/user/portfolio-backend",
//     gitForntendLink: "https://github.com/user/portfolio-frontend",
//     createdAt: "2025-09-20T10:15:00.000Z",
//     updatedAt: "2025-09-20T10:15:00.000Z",
//   },
//   {
//     id: "cmg6qfbtk00007wsk99l1t1ta",
//     title: "Task Manager",
//     description: "A productivity app to manage daily tasks efficiently.",
//     features: ["CRUD Tasks", "Due Date Reminder", "Task Prioritization"],
//     tech: ["Vue.js", "Firebase", "TailwindCSS"],
//     thumbnail:
//       "https://res.cloudinary.com/dvjrxv9dg/image/upload/v1759247308/my-portfolio/task-screenshot.png",
//     liveLink: "https://taskmanager.com",
//     gitBackendLink: "https://github.com/user/task-backend",
//     gitForntendLink: "https://github.com/user/task-frontend",
//     createdAt: "2025-09-18T09:00:00.000Z",
//     updatedAt: "2025-09-18T09:00:00.000Z",
//   },
//   {
//     id: "cmg6qfbtk00007wsk99l1t1tb",
//     title: "Chat App",
//     description: "Real-time chat application with multiple chat rooms.",
//     features: ["Real-time Messaging", "Chat Rooms", "User Presence"],
//     tech: ["React", "Socket.io", "Node.js"],
//     thumbnail:
//       "https://res.cloudinary.com/dvjrxv9dg/image/upload/v1759247308/my-portfolio/chat-screenshot.png",
//     liveLink: "https://chatapp.com",
//     gitBackendLink: "https://github.com/user/chat-backend",
//     gitForntendLink: "https://github.com/user/chat-frontend",
//     createdAt: "2025-09-15T14:20:00.000Z",
//     updatedAt: "2025-09-15T14:20:00.000Z",
//   },
//   {
//     id: "cmg6qfbtk00007wsk99l1t1tc",
//     title: "Weather App",
//     description: "A weather forecast application with search and geolocation.",
//     features: ["Current Weather", "Forecast", "Location-based Search"],
//     tech: ["React", "OpenWeather API", "TailwindCSS"],
//     thumbnail:
//       "https://res.cloudinary.com/dvjrxv9dg/image/upload/v1759247308/my-portfolio/weather-screenshot.png",
//     liveLink: "https://weatherapp.com",
//     gitBackendLink: "https://github.com/user/weather-backend",
//     gitForntendLink: "https://github.com/user/weather-frontend",
//     createdAt: "2025-09-10T08:45:00.000Z",
//     updatedAt: "2025-09-10T08:45:00.000Z",
//   },
// ];

const ProjectsPage = async () => {
  const res = await fetch(`${base_url}/projects`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const projects = await res.json();
  return (
    <div className='container mx-auto px-4 py-12'>
      <h1 className='text-4xl font-bold mb-8 text-center'>My Projects</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
        {projects.map((project) => (
          <Projects key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
