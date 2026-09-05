import { Reveal } from '@/components/reveal'

const stats = [
  { value: '3', label: 'Internships' },
  { value: '4', label: 'Major Projects' },
  { value: 'Full Stack', label: 'Web Development' },
  { value: 'AI & CV', label: 'Intelligent Systems' },
]

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-[-3rem] px-6 py-24"
    >
      <Reveal>
        <p className="font-mono text-sm text-primary">
          01 — About Me
        </p>

        <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Building full-stack applications and intelligent AI solutions.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Left */}
        <Reveal delay={0.05}>
          <div className="space-y-6 text-pretty leading-8 text-muted-foreground">

            <p>
              I am a Full-Stack Developer with hands-on experience in building
              modern web applications using Python, Django, Django REST
              Framework, PostgreSQL, JavaScript, TypeScript, React, and
              Next.js. I enjoy developing applications end-to-end, from
              responsive frontend interfaces to backend APIs and database
              design.
            </p>

            <p>
              Along with full-stack development, I have practical experience in
              Artificial Intelligence and Computer Vision. My projects include
              an AI-powered fall detection system using a CNN-GRU deep learning
              model and a drone obstacle detection system using YOLOv8-OBB and
              stereo vision.
            </p>

            <p>
              I enjoy solving real-world engineering problems by combining
              software development, Artificial Intelligence, Machine Learning,
              and Computer Vision technologies to build practical and
              intelligent solutions.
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