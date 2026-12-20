import { Reveal } from '@/components/reveal'

const stats = [
  { value: '3', label: 'Internships' },
  { value: '5', label: 'Major Projects' },
  { value: 'Full Stack', label: 'Web Development' },
  { value: 'AI & ML', label: 'Intelligent Systems' },
]

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-[-3rem] px-6 py-18"
    >
      <Reveal>
        <p className="font-mono text-sm text-primary">
          01 — About Me
        </p>

        <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Turning ideas into full-stack applications and intelligent AI solutions.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left */}
        <Reveal delay={0.05}>
          <div className="space-y-6 text-pretty leading-8 text-muted-foreground">
            <p>
              I am a Python Full-Stack Developer and AI Engineer passionate
              about building modern web applications and intelligent systems.
              I work with Python, FastAPI, Django, React, Next.js, TypeScript,
              and PostgreSQL to develop applications from frontend interfaces
              to backend services and database architecture.
            </p>

            <p>
              My interest in Artificial Intelligence has led me to explore
              Machine Learning, Deep Learning, Computer Vision, and
              Generative AI. I have worked on projects involving YOLO-based
              object detection, stereo vision, OCR, and AI-powered fall
              detection systems.
            </p>

            <p>
              I am also developing an Enterprise AI Workspace that combines
              Retrieval-Augmented Generation (RAG), LLMs, semantic search,
              vector embeddings, and agent-based web search. The project
              uses technologies such as FastAPI, PostgreSQL with pgvector,
              Docker, and Ollama.
            </p>

            <p>
              I enjoy solving real-world engineering challenges, learning
              emerging technologies, and turning complex ideas into
              practical software solutions.
            </p>
          </div>
        </Reveal>

        {/* Right */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={0.1 + i * 0.08}
            >
              <div className="glass rounded-2xl border border-border p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40">
                <p className="text-glow text-2xl font-bold text-primary sm:text-3xl">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}