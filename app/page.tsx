'use client'

import { motion } from 'framer-motion'
import Bottom from '@/components/Bottom'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github, Linkedin, Twitter } from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const skills = [
  'Typescript', 'Python', 'Java', 'Golang', 'Rust',
  'Nextjs', 'Reactjs', 'Nodejs', 'Nestjs', 'FastApi',
  'React Native', 'LLMs', 'Langchain', 'LlamaIndex',
  'Google Cloud', 'AWS'
];

const featuredProjects = [
  {
    logo: "/plug.svg",
    title: "Plug AI",
    description: "AI agent chatbot builder for customer support automation.",
    liveLink: "https://tryplug.com",
    codeLink: "https://github.com/amanx123",
    caseStudyLink: "/projects/plug",
    image: "/topdevs_image.png"
  },
  {
    logo: "/topdevs.png",
    title: "TopDevs",
    description: "Ai recruitment engine to hire vetted software engineers super fast and efficient.",
    liveLink: "https://topdevs.in",
    codeLink: "https://github.com/amanx123",
    caseStudyLink: "/projects/topdevs",
    image: "/topdevs_image.png"
  },
  {
    logo: "/nomadsfuel.png",
    title: "NomadsFuel",
    description: "A social media travel network to connect with like minded travelers who share similar interests.",
    liveLink: "https://tryplug.com",
    codeLink: "https://github.com/amanx123",
    caseStudyLink: "/projects/nomadsfuel",
    image: "/topdevs_image.png"
  }
];

export default function Home() {
  return (
    <div className='text-foreground mb-20'>
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={stagger}
        className=' flex items-center justify-center py-16 md:py-24'
      >
        <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-12'>
          <div className='space-y-8 max-w-2xl'>
            <motion.div variants={fadeIn} className="space-y-4">
              <span className='text-sm text-neutral-800 font-normal px-4 py-2 bg-emerald-50  rounded-full'>
                Full Stack Engineer & Entrepreneur
              </span>
              <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight'>
                <span className=''>Hi, I'm Aman</span> 👋
              </h1>
            </motion.div>

            <motion.p
              variants={fadeIn}
              className='text-base/relaxed text-muted-foreground max-w-3xl'
            >
              I like to build stuff, talk about startups and open-source projects.
              I also love travelling, filmmaking and photography!
            </motion.p>

            <motion.div variants={fadeIn} className='flex flex-col sm:flex-row items-center gap-6'>
              <div>
                <Link
                  href="/work"
                  className='px-6 py-3 bg-gradient-to-r from-emerald-800 to-cyan-800 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-sm font-medium shadow-lg shadow-emerald-500/20'
                >
                  View my work <ArrowRight size={16} />
                </Link>
              </div>
              <div className=''>
                <Bottom />
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={fadeIn}
            className='relative rounded-2xl overflow-hidden h-48 w-48 md:h-64 md:w-64 lg:h-72 lg:w-72 border-4 border-muted mx-auto md:mx-0 shadow-2xl shadow-primary/10'
          >
            <Image
              src='/me.jpg'
              alt='Aman Agarwal'
              fill
              priority
              className='object-cover'
            />
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className='py-12 border-t border-border/40'
      >
        <motion.p
          variants={fadeIn}
          className='text-muted-foreground max-w-2xl'
        >
          I find solace in the intricacies of technology and spend much of my time building projects,
          often on topics that spark my interest or hold deep emotional significance.
        </motion.p>

        <motion.div
          variants={fadeIn}
          className='mt-4 group'
        >
          <Link
            href='https://stacflo.com'
            target='_blank'
            className='inline-flex items-center gap-1 hover:text-primary transition-colors'
          >
            Work with me at <span className='font-semibold'>Stacflo</span> <ArrowUpRight size={14} className='inline' />
          </Link>
          <p className='text-sm text-muted-foreground mt-1'>
            Building SaaS, Apps (web/mobile), MVPs and AI solutions for clients and businesses.
          </p>
        </motion.div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className='py-12 border-t border-border/40'
      >
        <motion.h2
          variants={fadeIn}
          className='text-2xl font-semibold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 to-cyan-200'
        >
          Skills & Technologies
        </motion.h2>

        <motion.div
          variants={fadeIn}
          className='flex flex-wrap gap-2'
        >
          {skills.map(skill => (
            <span
              key={skill}
              className='px-3 py-1.5 bg-card border border-border/50 rounded-lg text-sm'
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </motion.section>



      {/* Featured Projects Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className='py-12 border-t border-border/40'
      >
        <div className='flex justify-between items-center mb-6'>
          <motion.h2
            variants={fadeIn}
            className='text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 to-cyan-200'
          >
            Featured Projects
          </motion.h2>

          <motion.div variants={fadeIn}>
            <Link
              href="/work"
              className='text-sm flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors'
            >
              View all projects <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={fadeIn}
              className='group overflow-hidden rounded-xl bg-card card-shadow-hover border border-border/50 transition-all duration-300 hover:border-primary/20'
            >
              <div className='relative h-48 w-full overflow-hidden'>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className='object-cover transition-transform duration-500 group-hover:scale-105'
                />
              </div>

              <div className='p-5 space-y-4'>
                <div className='flex items-center gap-3'>
                  <div className='h-10 w-10 rounded-lg bg-muted flex items-center justify-center overflow-hidden'>
                    <Image
                      src={project.logo}
                      alt={project.title}
                      width={30}
                      height={30}
                      className='object-contain'
                    />
                  </div>
                  <h3 className='text-lg font-semibold'>{project.title}</h3>
                </div>

                <p className='text-sm text-muted-foreground'>{project.description}</p>

                <div className='flex items-center gap-3 pt-2'>
                  <Link
                    href={project.liveLink}
                    target='_blank'
                    className='text-xs px-3 py-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors'
                  >
                    Live Demo
                  </Link>
                  {project.codeLink && (
                    <Link
                      href={project.codeLink}
                      target='_blank'
                      className='text-xs px-3 py-1.5 rounded-md bg-muted text-muted-foreground hover:text-foreground transition-colors'
                    >
                      View Code
                    </Link>
                  )}
                  {project.caseStudyLink && (
                    <Link
                      href={project.caseStudyLink}
                      className='text-xs px-3 py-1.5 rounded-md bg-muted text-muted-foreground hover:text-foreground transition-colors'
                    >
                      Case Study
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Blog Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
        className='py-12 border-t border-border/40'
      >
        <div className='flex justify-between items-center mb-6'>
          <motion.h2
            variants={fadeIn}
            className='text-2xl font-semibold'
          >
            Latest Articles
          </motion.h2>

          <motion.div variants={fadeIn}>
            <Link
              href="/blog"
              className='text-sm flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors'
            >
              View all articles <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={fadeIn}
          className='space-y-4'
        >
          <Link href="/blog/article-1" className='block'>
            <div className='p-5 rounded-xl bg-card hover:bg-card-hover border border-border/50 transition-all duration-300 hover:border-primary/20'>
              <h3 className='text-lg font-medium mb-2'>Building Scalable Web Applications with Next.js</h3>
              <p className='text-sm text-muted-foreground'>Learn how to build performant, SEO-friendly web applications with Next.js and React.</p>
              <div className='mt-3 text-xs text-muted-foreground'>June 15, 2023 · 8 min read</div>
            </div>
          </Link>

          <Link href="/blog/article-2" className='block'>
            <div className='p-5 rounded-xl bg-card hover:bg-card-hover border border-border/50 transition-all duration-300 hover:border-primary/20'>
              <h3 className='text-lg font-medium mb-2'>Implementing Authentication in Modern Web Apps</h3>
              <p className='text-sm text-muted-foreground'>A comprehensive guide to implementing secure authentication in your web applications.</p>
              <div className='mt-3 text-xs text-muted-foreground'>May 22, 2023 · 12 min read</div>
            </div>
          </Link>
        </motion.div>
      </motion.section>

      <Bottom />
    </div>
  )
}

