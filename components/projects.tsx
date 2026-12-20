
import Image from 'next/image'
import {
  ExternalLink,
  BrainCircuit,
  FileText,
  Search,
  Database,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { GithubIcon } from '@/components/brand-icons'

const projects = [
  {
    title: 'Enterprise AI Workspace',
    image: '/Enterprise_AI_Workspace.png',
    status: 'In Development',
    description:
      'Developed a full-stack AI-powered document research workspace using FastAPI and Next.js. Implemented document ingestion, semantic search with BAAI/bge-m3 embeddings, Retrieval-Augmented Generation (RAG), and agentic web search. Integrated the Qwen 3.5 9B model through Ollama for local LLM inference, along with JWT authentication, source references, and persistent conversation history.',
    tech: [
      'Python',
      'FastAPI',
      'Next.js',
      'React',
      'TypeScript',
      'PostgreSQL',
      'pgvector',
      'RAG',
      'BAAI/bge-m3',
      'Qwen 3.5 9B',
      'Ollama',
    ],
    github: 'https://github.com/jeyaraaman/Enterprise_AI_Workspace',
    live: null,
  },
  {
    title: 'Meenakshi Screen Printers & Cards',
    image: '/project-meenakshi-screen-3.png',
    description:
      'Developed a modern full-stack product catalogue and enquiry management platform for Meenakshi Screen Printers & Cards. The platform allows customers to explore products, view product details and multiple images, and send enquiries through a responsive web interface.',
    tech: [
      'Next.js',
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Django',
      'Django REST Framework',
      'PostgreSQL',
    ],
    live: 'https://meenakshiscreen.com/',
    github: null,
  },
  {
    title: 'Depth Estimation for Autonomous Drones',
    image: '/project-drone-depth.png',
    description:
      'Designed a real-time overhead wire detection system using YOLOv8-OBB and computer vision for autonomous drone navigation. Implemented stereo vision-based depth estimation to calculate obstacle distance and support collision avoidance.',
    tech: [
      'Python',
      'OpenCV',
      'YOLOv8-OBB',
      'Computer Vision',
      'Stereo Vision',
    ],
    github:
      'https://github.com/jeyaraaman/Depth-Estimation-For-Autonomous-Drones',
    live: null,
  },
  {
    title: 'AI Fall Detection',
    image: '/project-fall-detection.png',
    description:
      'Designed a wearable AI-based fall detection system using a CNN-GRU deep learning model with real-time sensor data. Developed an IoT-enabled emergency alert system that sends SMS, GPS location, and emergency calls through an Android application.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'CNN-GRU'],
    github: 'https://github.com/jeyaraaman/Fall-Detection',
    live: null,
  },
  {
    title: 'OCR Text Recognition',
    image: '/project-ocr.png',
    description:
      'Built a real-time OCR system using OpenCV and Tesseract to extract text from images and live video. Improved recognition accuracy using image preprocessing techniques.',
    tech: ['Python', 'OpenCV', 'Tesseract OCR', 'Tkinter'],
    github:
      'https://github.com/jeyaraaman/Text-Recognition-Using-Optical-Character-Recognition-',
    live: null,
  },
]

export function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-[-6rem] px-6 py-28"
    >
      <Reveal>
        <p className="font-mono text-sm text-primary">
          04 — Projects
        </p>

        <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Featured Projects
        </h2>

        <p className="mt-4 max-w-2xl text-muted-foreground">
          A selection of real-world full-stack applications, artificial
          intelligence, machine learning, and computer vision projects.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 0.08}
          >
            <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl border border-border transition-all duration-300 hover:-translate-y-2 hover:border-primary/40">
              <div className="relative aspect-video overflow-hidden">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-5">
                    <div className="absolute -right-12 -top-12 size-48 rounded-full bg-indigo-500/20 blur-3xl" />
                    <div className="absolute -bottom-16 -left-10 size-44 rounded-full bg-cyan-500/15 blur-3xl" />

                    <div className="relative flex items-center gap-2">
                      <BrainCircuit className="size-6 text-cyan-300" />
                      <span className="text-sm font-semibold tracking-wide text-white">
                        AI WORKSPACE
                      </span>
                    </div>

                    <div className="relative grid grid-cols-3 gap-3">
                      <div className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                        <FileText className="size-6 text-cyan-300" />
                        <span className="text-[10px] text-slate-300">
                          Documents
                        </span>
                      </div>

                      <div className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                        <Search className="size-6 text-violet-300" />
                        <span className="text-[10px] text-slate-300">
                          AI Search
                        </span>
                      </div>

                      <div className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                        <Database className="size-6 text-emerald-300" />
                        <span className="text-[10px] text-slate-300">
                          Vector DB
                        </span>
                      </div>
                    </div>

                    <div className="relative flex items-center gap-2 text-xs text-slate-400">
                      <span className="size-2 rounded-full bg-emerald-400" />
                      RAG · Agentic Search · Source References
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {project.live && (
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400 backdrop-blur-md">
                    <span className="size-2 rounded-full bg-emerald-400" />
                    Live Project
                  </div>
                )}

                {project.status && (
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 backdrop-blur-md">
                    <span className="size-2 rounded-full bg-amber-400" />
                    {project.status}
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-border bg-secondary/40 px-3 py-1 text-xs font-medium text-muted-foreground transition-all hover:border-primary hover:text-primary"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
                    >
                      <ExternalLink className="size-4" />
                      View Live Website
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium transition-all duration-300 hover:border-primary hover:bg-secondary"
                    >
                      <GithubIcon className="size-4" />
                      View Source Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
