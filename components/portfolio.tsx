'use client'

import { useState, useEffect, type FormEvent } from 'react'
import {
  Mail,
  Github,
  Moon,
  Sun,
  FileText,
  GraduationCap,
  BookOpen,
  Briefcase,
  ExternalLink,
  MapPin,
  Brain,
  Network,
  Layers,
  Eye,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const RESEARCH_AREAS = [
  {
    icon: Eye,
    title: "Computer Vision & Scene Graphs",
    subtitle: "Multimodal understanding and open-vocabulary visual grounding",
    description:
      "Developing deep learning and vision-language models (LLaVA, CLIP, GPT) for scene graph generation, open-vocabulary learning, and grounded image/video understanding in autonomous driving and robotics.",
  },
  {
    icon: Network,
    title: "Graph Neural Networks",
    subtitle: "Graph-based deep learning and big graph data mining",
    description:
      "Designing graph neural network architectures for unsupervised representation learning, structural centrality estimation, and graph mining under data scarcity across complex relational data.",
  },
  {
    icon: Layers,
    title: "Continual Learning",
    subtitle: "Learning continuously without catastrophic forgetting",
    description:
      "Investigating reinforced continual learning and regularization methods so neural networks and graph models acquire new knowledge over time while preserving prior capabilities.",
  },
  {
    icon: Brain,
    title: "Few-shot & Cross-Domain Learning",
    subtitle: "Generalizing reliably from limited labeled examples",
    description:
      "Building models that adapt rapidly to new tasks and domains under extreme label scarcity through cross-domain adaptation, meta-learning, and data-efficient representation learning.",
  },
]

const EDUCATION = [
  {
    degree: "Ph.D. in Deep Learning",
    institution: "Nanyang Technological University, Singapore",
    period: "Jan 2019 – May 2024",
    badge: "CGPA 3.83 / 5.0",
    details: [
      'Thesis: "Advancement in Graph Data Mining: Applications in Unsupervised, Continual, and Few-Shot Learning"',
      "Supervisors: Dr. Lam Siew-Kei, Dr. Mahardhika Pratama",
      "Specialization: Graph Neural Networks, Continual Learning, Few-shot Learning",
    ],
  },
  {
    degree: "B.Tech in Electronics and Communication Engineering",
    institution: "National Institute of Technology, Surat, India",
    period: "Aug 2013 – Jun 2017",
    badge: "CGPA 8.60 / 10.0",
    details: [
      "Coursework: VLSI Design, Digital Signal Processing, Digital Logic Design, Embedded System Design, Data Communications",
    ],
  },
]

const EXPERIENCE = [
  {
    role: "Postdoctoral Fellow",
    organization: "Indian Institute of Science (IISc), Bengaluru, India",
    period: "Jan 2025 – Present",
    summary:
      "Developing deep learning models in Computer Vision for scene graph generation and grounding under multimodal settings, training vision-language models (LLaVA/CLIP/GPT) for image and video understanding in autonomous driving and robotics.",
  },
  {
    role: "Research Fellow",
    organization: "Nanyang Technological University, Singapore",
    period: "Jan 2023 – Jun 2023",
    summary:
      "Developed malware and anomaly detection methods for embedded and cyberphysical systems using optimized machine learning models deployed on low-level critical hardware.",
  },
  {
    role: "Graduate Teaching Assistant & Fullstack Developer",
    organization: "Nanyang Technological University, Singapore",
    period: "Aug 2019 – Dec 2022",
    summary:
      "Handled lab sessions for Database Management Systems, Digital Logic Design, and Circuits & Signal Analysis, and built the web platform for the University Graduate Student Committee.",
  },
]

const PUBLICATIONS = [
  {
    venueBadge: "IEEE TPAMI (Under Review)",
    title: "Open-Vocabulary Scene Graph Generation: A Survey",
    authorsBefore: "",
    authorHighlight: "Appan Rakaraddi",
    authorsAfter: ", Anirban Chakraborty",
    venue: "Currently under review in IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)",
    abstract:
      "A comprehensive survey of open-vocabulary scene graph generation methods, bridging vision-language foundation models with structured relational visual understanding.",
    href: undefined,
  },
  {
    venueBadge: "IJCNN 2024",
    title: "Graph Mining under Data Scarcity",
    authorsBefore: "",
    authorHighlight: "Appan Rakaraddi",
    authorsAfter: ", Lam Siew Kei, Mahardhika Pratama, and Marcus de Carvalho",
    venue: "International Joint Conference on Neural Networks (IJCNN), Yokohama, Japan, 2024",
    abstract:
      "Investigates graph representation learning and data mining techniques designed to generalize effectively when labeled graph data is scarce.",
    href: "https://doi.org/10.1109/IJCNN60899.2024.10651061",
  },
  {
    venueBadge: "ACM CIKM '22",
    title: "Reinforced Continual Learning for Graphs",
    authorsBefore: "",
    authorHighlight: "Appan Rakaraddi",
    authorsAfter: ", Lam Siew Kei, Mahardhika Pratama, and Marcus de Carvalho",
    venue: "Proceedings of the 31st ACM International Conference on Information & Knowledge Management, pp. 1666–1674",
    abstract:
      "Proposes a reinforcement-guided continual learning framework for streaming graphs that mitigates catastrophic forgetting while adapting to evolving graph distributions.",
    href: "https://doi.org/10.1145/3511808.3557427",
  },
  {
    venueBadge: "IEEE TNNLS 2022",
    title: "Autonomous Cross Domain Adaptation Under Extreme Label Scarcity",
    authorsBefore: "Weng Weiwei, Mahardhika Pratama, Choiru Za'in, Marcus De Carvalho, ",
    authorHighlight: "Rakaraddi Appan",
    authorsAfter: ", Andri Ashfahani, and Edward Yapp Kien Yee",
    venue: "IEEE Transactions on Neural Networks and Learning Systems, Vol. 34, Issue 10, pp. 6839–6850",
    abstract:
      "Presents an autonomous cross-domain adaptation approach capable of transferring knowledge reliably across domains under severe label scarcity.",
    href: "https://doi.org/10.1109/TNNLS.2022.3183356",
  },
  {
    venueBadge: "IEEE Big Data 2021",
    title: "Unsupervised Learning for Identifying High Eigenvector Centrality Nodes: A Graph Neural Network Approach",
    authorsBefore: "",
    authorHighlight: "A. Rakaraddi",
    authorsAfter: " and M. Pratama",
    venue: "IEEE International Conference on Big Data, pp. 4945–4954",
    abstract:
      "Introduces an unsupervised graph neural network formulation to identify structurally influential nodes with high eigenvector centrality in large graphs.",
    href: "https://doi.org/10.1109/BigData52589.2021.9671902",
  },
]

const SKILL_GROUPS = [
  {
    id: "ai-ml",
    title: "AI / ML Frameworks",
    skills: ["PyTorch", "TensorFlow", "JAX", "Keras"],
  },
  {
    id: "dev-frameworks",
    title: "Development & Databases",
    skills: ["HTML / CSS / JS", "Django", "Flutter", "Firebase", "PostgreSQL"],
  },
  {
    id: "programming-languages",
    title: "Programming Languages",
    skills: ["Python", "C++", "Java", "Dart"],
  },
  {
    id: "miscellaneous",
    title: "Research & Systems",
    skills: [
      "Computer Vision",
      "Multimodal & VLMs",
      "Generative AI & LLMs",
      "Meta Learning",
      "Graph Neural Networks",
    ],
  },
]

function SectionHeader({ kicker, title, description }: { kicker: string; title: string; description?: string }) {
  return (
    <div className="mb-5 text-left">
      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1">
        {kicker}
      </p>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
        {title}
      </h2>
      {description && (
        <p className="mt-1.5 max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}

const CONTACT_EMAIL = "sprakaraddi@gmail.com"
const CONTACT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`

export function Portfolio() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactMessage, setContactMessage] = useState('')
  const [contactHoney, setContactHoney] = useState('')
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formFeedback, setFormFeedback] = useState('')

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    setTheme(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Website inquiry from ${contactName.trim() || 'visitor'}`)
    const body = encodeURIComponent(
      `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\n\n${contactMessage.trim()}`
    )
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const name = contactName.trim()
    const email = contactEmail.trim()
    const message = contactMessage.trim()

    if (!name || !email || !message) {
      setFormStatus('error')
      setFormFeedback('Please fill in your name, email address, and message.')
      return
    }

    if (contactHoney) {
      setFormStatus('success')
      setFormFeedback('Thank you for your message!')
      return
    }

    setFormStatus('submitting')
    setFormFeedback('')

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Website inquiry from ${name}`,
          _captcha: 'false',
          _honey: contactHoney,
        }),
      })

      const data: { success?: boolean | string; message?: string } = await response
        .json()
        .catch(() => ({}))

      const isSuccess = response.ok && (data.success === true || data.success === 'true')
      if (!isSuccess) {
        setFormStatus('error')
        setFormFeedback(
          data.message ||
          'Unable to send right now. Please try again or use your email client below.'
        )
        return
      }

      setContactName('')
      setContactEmail('')
      setContactMessage('')
      setFormStatus('success')
      setFormFeedback('Message sent successfully! Thank you for reaching out.')
    } catch {
      setFormStatus('error')
      setFormFeedback('Network error while sending message. You can send via your email client below.')
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 min-h-16 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a className="flex items-center gap-2.5 group" href="#top" aria-label="Appan Rakaraddi Home">
              <svg className="h-10 w-10 text-foreground" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <style>
                    {`
                      @keyframes pulse {
                        0%, 100% { opacity: 0.45; }
                        50% { opacity: 1; }
                      }
                      .node {
                        animation: pulse 2.2s infinite;
                        fill: currentColor;
                      }
                      .connection {
                        stroke: currentColor;
                        stroke-opacity: 0.35;
                        stroke-width: 1.5;
                      }
                      @keyframes moveAlongPath {
                        0% { offset-distance: 0%; }
                        100% { offset-distance: 100%; }
                      }
                      .dot {
                        offset-path: attr(d);
                        animation: moveAlongPath 2.2s infinite;
                        fill: #ef4444;
                      }
                      .dot-layer2 {
                        animation-delay: 1.1s;
                      }
                    `}
                  </style>
                </defs>
                <g className="network-animation">
                  <circle cx="10" cy="30" r="5" className="node" />
                  <circle cx="10" cy="70" r="5" className="node" />
                  <circle cx="50" cy="20" r="5" className="node" />
                  <circle cx="50" cy="50" r="5" className="node" />
                  <circle cx="50" cy="80" r="5" className="node" />
                  <circle cx="90" cy="30" r="5" className="node" />
                  <circle cx="90" cy="70" r="5" className="node" />
                  <path d="M10,30 Q30,25 50,20" className="connection" />
                  <path d="M10,30 Q30,40 50,50" className="connection" />
                  <path d="M10,30 Q30,55 50,80" className="connection" />
                  <path d="M10,70 Q30,45 50,20" className="connection" />
                  <path d="M10,70 Q30,60 50,50" className="connection" />
                  <path d="M10,70 Q30,75 50,80" className="connection" />
                  <path d="M50,20 Q70,25 90,30" className="connection" />
                  <path d="M50,20 Q70,50 90,70" className="connection" />
                  <path d="M50,50 Q70,40 90,30" className="connection" />
                  <path d="M50,50 Q70,60 90,70" className="connection" />
                  <path d="M50,80 Q70,55 90,30" className="connection" />
                  <path d="M50,80 Q70,75 90,70" className="connection" />
                  <circle r="2.5" className="dot" style={{ offsetPath: "path('M10,30 Q30,25 50,20')" }} />
                  <circle r="2.5" className="dot" style={{ offsetPath: "path('M10,30 Q30,40 50,50')" }} />
                  <circle r="2.5" className="dot" style={{ offsetPath: "path('M10,30 Q30,55 50,80')" }} />
                  <circle r="2.5" className="dot" style={{ offsetPath: "path('M10,70 Q30,45 50,20')" }} />
                  <circle r="2.5" className="dot" style={{ offsetPath: "path('M10,70 Q30,60 50,50')" }} />
                  <circle r="2.5" className="dot" style={{ offsetPath: "path('M10,70 Q30,75 50,80')" }} />
                  <circle r="2.5" className="dot dot-layer2" style={{ offsetPath: "path('M50,20 Q70,25 90,30')" }} />
                  <circle r="2.5" className="dot dot-layer2" style={{ offsetPath: "path('M50,20 Q70,50 90,70')" }} />
                  <circle r="2.5" className="dot dot-layer2" style={{ offsetPath: "path('M50,50 Q70,40 90,30')" }} />
                  <circle r="2.5" className="dot dot-layer2" style={{ offsetPath: "path('M50,50 Q70,60 90,70')" }} />
                  <circle r="2.5" className="dot dot-layer2" style={{ offsetPath: "path('M50,80 Q70,55 90,30')" }} />
                  <circle r="2.5" className="dot dot-layer2" style={{ offsetPath: "path('M50,80 Q70,75 90,70')" }} />
                </g>
              </svg>
              <span className="font-semibold tracking-tight text-sm sm:text-base hidden sm:inline">
                Appan Rakaraddi
              </span>
            </a>
            <div className="flex items-center gap-1.5 pl-2 border-l border-border">
              <a
                href="mailto:sprakaraddi@gmail.com"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="Email Appan Rakaraddi"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/codexhammer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="GitHub profile (codexhammer)"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-3 sm:gap-5">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5" href="#education">
                <GraduationCap className="h-3.5 w-3.5" />
                Education
              </a>
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5" href="#experience">
                <Briefcase className="h-3.5 w-3.5" />
                Experience
              </a>
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5" href="#research">
                <Brain className="h-3.5 w-3.5" />
                Research
              </a>
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5" href="#publications">
                <BookOpen className="h-3.5 w-3.5" />
                Publications
              </a>
              <a
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                href="/CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText className="h-3.5 w-3.5" />
                CV
              </a>
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5" href="#contact">
                <Mail className="h-3.5 w-3.5" />
                Contact
              </a>
            </nav>

            <div className="flex items-center pl-2 border-l border-border">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-indigo-50/60 via-background to-background dark:from-indigo-950/25 dark:via-background dark:to-background py-9 sm:py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="space-y-4 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-900/70 bg-indigo-50/80 dark:bg-indigo-950/50 px-3.5 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Postdoctoral Fellow · Indian Institute of Science (IISc), Bengaluru
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl text-foreground">
                Appan Rakaraddi, Ph.D.
              </h1>
              <div className="max-w-4xl space-y-2.5 text-base sm:text-lg text-muted-foreground leading-7">
                <p>
                  AI Researcher with a Ph.D. from Nanyang Technological University, Singapore, currently working on{' '}
                  <span className="font-medium text-foreground">Computer Vision</span>,{' '}
                  <span className="font-medium text-foreground">Multimodal Scene Graph Generation</span>,{' '}
                  <span className="font-medium text-foreground">Domain Adaptation</span>,{' '}
                  <span className="font-medium text-foreground">Incremental Learning</span>, and{' '}
                  <span className="font-medium text-foreground">Open-Vocabulary Learning</span>.
                </p>
                <p className="text-sm sm:text-base leading-relaxed">
                  My work builds on doctoral research in Graph Neural Networks, Continual Learning, and Few-shot Learning.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild>
                  <a href="/CV.pdf" target="_blank" rel="noopener noreferrer">
                    <FileText className="mr-2 h-4 w-4" />
                    View CV (PDF)
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#publications">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Publications
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://github.com/codexhammer" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="w-full py-8 sm:py-10 bg-muted/40 border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <SectionHeader kicker="Academic Background" title="Education" />
            <div className="space-y-3.5">
              {EDUCATION.map((item) => (
                <Card key={item.degree} className="transition-shadow hover:shadow-md">
                  <CardHeader className="pb-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg sm:text-xl">{item.degree}</CardTitle>
                        <CardDescription className="text-sm sm:text-base mt-1 leading-relaxed">
                          {item.institution}
                        </CardDescription>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:text-right shrink-0">
                        <span className="inline-flex items-center rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                          {item.period}
                        </span>
                        <span className="inline-flex items-center rounded-md bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">
                          {item.badge}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground leading-relaxed text-left">
                      {item.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="w-full py-8 sm:py-10 bg-background border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <SectionHeader kicker="Career & Appointments" title="Experience" />
            <div className="space-y-3.5">
              {EXPERIENCE.map((item) => (
                <Card key={`${item.role}-${item.organization}`} className="transition-shadow hover:shadow-md">
                  <CardHeader className="pb-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div>
                        <CardTitle className="text-lg sm:text-xl">{item.role}</CardTitle>
                        <CardDescription className="text-sm sm:text-base mt-1 leading-relaxed">
                          {item.organization}
                        </CardDescription>
                      </div>
                      <span className="inline-flex self-start items-center rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground shrink-0">
                        {item.period}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-left">
                      {item.summary}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Research Areas */}
        <section id="research" className="w-full py-8 sm:py-10 bg-muted/40 border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <SectionHeader
              kicker="Focus Domains"
              title="Research Areas"
              description="Core problems across multimodal computer vision, graph representation learning, and data-efficient adaptation."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {RESEARCH_AREAS.map((area) => {
                const Icon = area.icon
                return (
                  <Card key={area.title} className="flex flex-col h-full transition-shadow hover:shadow-md">
                    <CardHeader className="pb-2.5 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <CardTitle className="text-lg leading-snug">{area.title}</CardTitle>
                      </div>
                      <CardDescription className="text-sm leading-relaxed text-left">
                        {area.subtitle}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-sm text-muted-foreground leading-relaxed text-left">
                        {area.description}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Publications */}
        <section id="publications" className="w-full py-8 sm:py-10 bg-background border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <SectionHeader
              kicker="Selected Papers"
              title="Publications"
              description="Peer-reviewed journal articles, conference proceedings, and preprints."
            />
            <div className="space-y-3.5">
              {PUBLICATIONS.map((pub) => (
                <article key={pub.title}>
                  <Card className="transition-shadow hover:shadow-md">
                    <CardHeader className="pb-2.5 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-md bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                          {pub.venueBadge}
                        </span>
                        {pub.href && (
                          <a
                            href={pub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            DOI / Paper
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      <CardTitle className="text-lg sm:text-xl font-semibold leading-snug text-left pt-0.5">
                        {pub.href ? (
                          <a
                            href={pub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          >
                            {pub.title}
                          </a>
                        ) : (
                          <span>{pub.title}</span>
                        )}
                      </CardTitle>
                      <CardDescription className="text-sm text-left space-y-1 leading-relaxed">
                        <span className="block">
                          {pub.authorsBefore}
                          <span className="font-semibold text-foreground">{pub.authorHighlight}</span>
                          {pub.authorsAfter}
                        </span>
                        <span className="block text-xs sm:text-sm italic text-muted-foreground">
                          {pub.venue}
                        </span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-relaxed text-left">
                        {pub.abstract}
                      </p>
                    </CardContent>
                  </Card>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="w-full py-8 sm:py-10 bg-muted/40 border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <SectionHeader kicker="Technical Stack" title="Skills" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {SKILL_GROUPS.map((group) => (
                <Card key={group.id} className="px-6 py-1">
                  <Accordion type="single" collapsible defaultValue={group.id} className="w-full">
                    <AccordionItem value={group.id} className="border-b-0">
                      <AccordionTrigger className="text-base font-semibold hover:no-underline">
                        {group.title}
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {group.skills.map((skill) => (
                            <span
                              key={skill}
                              className="inline-flex items-center rounded-md border border-border bg-muted/60 px-3 py-1 text-sm font-medium text-foreground"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="w-full py-8 sm:py-10 bg-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <SectionHeader
              kicker="Collaborations & Inquiries"
              title="Get in Touch"
              description="Interested in research collaboration, academic discussions, or speaking invitations? Send a note directly."
            />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-stretch">
              <Card className="md:col-span-2 flex flex-col justify-between">
                <CardHeader>
                  <CardTitle className="text-xl">Contact Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3 text-sm">
                    <a
                      href="mailto:sprakaraddi@gmail.com"
                      className="flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-muted/60 transition-colors"
                    >
                      <Mail className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="font-medium truncate">sprakaraddi@gmail.com</p>
                      </div>
                    </a>
                    <a
                      href="https://github.com/codexhammer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-muted/60 transition-colors"
                    >
                      <Github className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">GitHub</p>
                        <p className="font-medium truncate">github.com/codexhammer</p>
                      </div>
                    </a>
                    <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                      <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">Affiliation</p>
                        <p className="font-medium">IISc Bengaluru, India</p>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="/CV.pdf" target="_blank" rel="noopener noreferrer">
                      <FileText className="mr-2 h-4 w-4" />
                      Download CV (PDF)
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="md:col-span-3 flex flex-col">
                <CardHeader>
                  <CardTitle className="text-xl">Send a Message</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <form className="space-y-4 h-full flex flex-col justify-between" onSubmit={handleContactSubmit}>
                    <input
                      type="text"
                      name="_honey"
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                      value={contactHoney}
                      onChange={(e) => setContactHoney(e.target.value)}
                    />
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name</Label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="Your name"
                            value={contactName}
                            onChange={(e) => {
                              setContactName(e.target.value)
                              if (formStatus !== 'idle') setFormStatus('idle')
                            }}
                            disabled={formStatus === 'submitting'}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            name="email"
                            placeholder="you@example.com"
                            type="email"
                            value={contactEmail}
                            onChange={(e) => {
                              setContactEmail(e.target.value)
                              if (formStatus !== 'idle') setFormStatus('idle')
                            }}
                            disabled={formStatus === 'submitting'}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                          id="message"
                          name="message"
                          rows={5}
                          placeholder="Your message"
                          value={contactMessage}
                          onChange={(e) => {
                            setContactMessage(e.target.value)
                            if (formStatus !== 'idle') setFormStatus('idle')
                          }}
                          disabled={formStatus === 'submitting'}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-3 pt-2">
                      <Button type="submit" className="w-full" disabled={formStatus === 'submitting'}>
                        {formStatus === 'submitting' ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                      {formStatus === 'success' && (
                        <p role="status" className="flex items-center justify-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          {formFeedback}
                        </p>
                      )}
                      {formStatus === 'error' && (
                        <div role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive space-y-1 text-center">
                          <p className="flex items-center justify-center gap-1.5">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            <span>{formFeedback}</span>
                          </p>
                          <a
                            href={buildMailtoHref()}
                            className="inline-block underline underline-offset-4 font-medium hover:opacity-80"
                          >
                            Open in email client instead
                          </a>
                        </div>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 w-full shrink-0 border-t border-border bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Appan Rakaraddi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
