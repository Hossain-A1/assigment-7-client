"use client";
import { resume } from "@/config/env.config";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const AboutMe = () => {
  return (
    <section className='min-h-[calc(100vh-5rem)] max-sm:mt-4 px-6 flex flex-col items-center justify-center md:px-12 lg:px-24 bg-background text-foreground'>
      <div className='max-w-6xl mx-auto flex flex-col md:flex-row  gap-12'>
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className='flex-shrink-0'
        >
          <Image
            src='/me.jpg'
            alt='Profile'
            width={280}
            height={280}
            className='rounded-2xl max-lg:h-full max-lg:w-full shadow-lg object-cover'
          />
          <div className='flex gap-4 mt-4'>
            {/* Download CV Button */}
            <Link
              href={resume as string}
              target='_blank'
              className='px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-semibold shadow-md hover:opacity-90 transition'
            >
              Download CV
            </Link>

            {/* Hire Me Button */}
            <Link
              href='/contact'
              className='px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-md hover:opacity-90 transition'
            >
              Hire Me
            </Link>
          </div>
        </motion.div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className='flex-1'
        >
          <div className='flex items-center gap-2'>
            <h2 className='text-3xl text-muted-foreground md:text-4xl font-bold mb-4'>
              About Me
            </h2>
            <p className='size-4 rounded-full shadow-2xl animate-bounce duration-300 bg-gradient-to-b bg-indigo-300 '></p>
          </div>
          <p className='text-muted-foreground leading-relaxed mb-6'>
            Hi, I’m <span className='font-semibold'>Mohammad Hossain</span>, a{" "}
            <span className='text-primary font-semibold'>
              MERN Stack Web Developer
            </span>{" "}
            passionate about building scalable, user-friendly, and
            performance-driven applications.
          </p>

          <p className='text-muted-foreground leading-relaxed mb-6'>
            I specialize in <span className='font-medium'>React & Next.js</span>
            , <span className='font-medium'>Node.js & Express</span>, and{" "}
            <span className='font-medium'>MongoDB</span>. I also work with{" "}
            <span className='font-medium'>
              REST APIs, authentication, state management, and cloud deployment
            </span>
            .
          </p>

          <p className='text-muted-foreground leading-relaxed mb-6'>
            In addition, I have hands-on experience with{" "}
            <span className='font-medium'>PostgreSQL</span>,{" "}
            <span className='font-medium'>Prisma ORM</span>, and{" "}
            <span className='font-medium'>Docker</span>, enabling me to build
            robust backends, manage databases efficiently, and containerize
            applications for smoother deployment.
          </p>

          <div className='flex flex-wrap gap-4'>
            <span
              className='px-4 py-2 rounded-xl text-sm font-medium'
              style={{
                background: "var(--tag-react-bg)",
                color: "var(--tag-react-text)",
              }}
            >
              React / Next.js
            </span>

            <span
              className='px-4 py-2 rounded-xl text-sm font-medium'
              style={{
                background: "var(--tag-node-bg)",
                color: "var(--tag-node-text)",
              }}
            >
              Node.js / Express
            </span>

            <span
              className='px-4 py-2 rounded-xl text-sm font-medium'
              style={{
                background: "var(--tag-mongo-bg)",
                color: "var(--tag-mongo-text)",
              }}
            >
              MongoDB
            </span>

            <span
              className='px-4 py-2 rounded-xl text-sm font-medium'
              style={{
                background: "var(--tag-tailwind-bg)",
                color: "var(--tag-tailwind-text)",
              }}
            >
              Tailwind CSS
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;
