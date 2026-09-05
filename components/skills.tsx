import { Reveal } from '@/components/reveal'

import {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Database,
  Eye,
  Cloud,
  Wrench,
  GitBranch,
  BookOpen,
  Network,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

import type { IconType } from 'react-icons'

import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiDjango,
  SiJson,
  SiTensorflow,
  SiKeras,
  SiPytorch,
  SiNumpy,
  SiOpencv,
  SiPostgresql,
  SiCloudinary,
  SiVercel,
  SiRender,
  SiNeon,
  SiNodedotjs,
  SiNpm,
  SiGooglecolab,
  SiPycharm,
  SiGit,
  SiGithub,
} from 'react-icons/si'

import { VscCode } from 'react-icons/vsc'

type SkillItem = {
  name: string
  icon: IconType | LucideIcon
}

type SkillGroup = {
  icon: LucideIcon
  title: string
  items: SkillItem[]
}

const skillGroups: SkillGroup[] = [
  {
    icon: Code2,
    title: 'Programming Languages',
    items: [
      { name: 'Python', icon: SiPython },
      { name: 'JavaScript (ES6+)', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
    ],
  },

  {
    icon: Layout,
    title: 'Frontend Technologies',
    items: [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
      { name: 'React.js', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },

  {
    icon: Server,
    title: 'Backend & APIs',
    items: [
      { name: 'Django (MVT)', icon: SiDjango },
      { name: 'Django REST Framework', icon: SiDjango },
      { name: 'REST APIs', icon: Server },
      { name: 'JWT Authentication', icon: ShieldCheck },
    ],
  },

  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    items: [
      { name: 'TensorFlow', icon: SiTensorflow },
      { name: 'Keras', icon: SiKeras },
      { name: 'PyTorch', icon: SiPytorch },
      { name: 'NumPy', icon: SiNumpy },
      { name: 'Machine Learning', icon: BrainCircuit },
    ],
  },

  {
    icon: Eye,
    title: 'Computer Vision',
    items: [
      { name: 'OpenCV', icon: SiOpencv },
      { name: 'Image Processing', icon: Eye },
      { name: 'YOLOv8-OBB', icon: Eye },
      { name: 'Tesseract OCR', icon: Eye },
      { name: 'Stereo Vision', icon: Eye },
    ],
  },

  {
    icon: Database,
    title: 'Databases & Data Formats',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'SQL', icon: Database },
      { name: 'JSON', icon: SiJson },
    ],
  },

  {
    icon: Cloud,
    title: 'Cloud & Deployment',
    items: [
      { name: 'Cloudinary', icon: SiCloudinary },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Render', icon: SiRender },
      { name: 'Neon', icon: SiNeon },
    ],
  },

  {
    icon: Wrench,
    title: 'Development Tools',
    items: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'npm', icon: SiNpm },
      { name: 'Google Colab', icon: SiGooglecolab },
      { name: 'PyCharm', icon: SiPycharm },
      { name: 'Visual Studio Code', icon: VscCode },
    ],
  },

  {
    icon: GitBranch,
    title: 'Version Control',
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
    ],
  },

  {
    icon: BookOpen,
    title: 'Concepts',
    items: [
      {
        name: 'Object-Oriented Programming',
        icon: Code2,
      },
      {
        name: 'Networking Fundamentals',
        icon: Network,
      },
    ],
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-[-6rem] px-6 py-24"
    >
      <Reveal>
        <p className="font-mono text-sm text-primary">
          02 — Skills
        </p>

        <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Technologies and tools I work with.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const CategoryIcon = group.icon

          return (
            <Reveal
              key={group.title}
              delay={index * 0.08}
            >
              <div className="glass group h-full rounded-2xl border border-border p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40">
                {/* Category Icon */}
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <CategoryIcon className="size-6" />
                </div>

                {/* Category Title */}
                <h3 className="mt-5 text-lg font-semibold">
                  {group.title}
                </h3>

                {/* Technology Cards */}
                <div className="mt-6 grid grid-cols-1 gap-3">
                  {group.items.map((item) => {
                    const Icon = item.icon

                    return (
                      <div
                        key={item.name}
                        className="flex items-center gap-3 rounded-xl border border-border bg-secondary/30 px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/5"
                      >
                        <Icon className="size-5 shrink-0 text-primary" />

                        <span className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                          {item.name}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}