import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'CloudSync Dashboard',
    description:
      'A real-time cloud infrastructure monitoring dashboard with live metrics, alerting, and team collaboration features. Handles 10K+ events per second.',
    image: 'https://img.vibestack.site/s/cloud%20dashboard%20dark%20ui/600/400',
    tags: ['React', 'TypeScript', 'WebSocket', 'D3.js'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    title: 'PayFlow',
    description:
      'A fintech payment processing platform with Stripe integration, subscription management, and detailed analytics for SaaS businesses.',
    image: 'https://img.vibestack.site/s/fintech%20payment%20app%20dark/600/400',
    tags: ['Next.js', 'Node.js', 'Stripe', 'PostgreSQL'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    title: 'DevCollab',
    description:
      'An open-source collaborative code editor with real-time pair programming, integrated terminal, and Git workflow built on CRDTs.',
    image: 'https://img.vibestack.site/s/code%20editor%20dark%20theme/600/400',
    tags: ['React', 'Rust', 'WebRTC', 'CRDT'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    title: 'FitTrack AI',
    description:
      'An AI-powered fitness tracking app that uses computer vision for form analysis and generates personalized workout plans based on user goals.',
    image: 'https://img.vibestack.site/s/fitness%20app%20dark%20mobile/600/400',
    tags: ['React Native', 'Python', 'TensorFlow', 'AWS'],
    github: 'https://github.com',
    live: 'https://example.com',
  },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      {/* Subtle divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-medium text-sm tracking-wider uppercase mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Things I've built
          </h2>
          <p className="text-muted-foreground max-w-lg mb-12">
            A selection of projects that showcase my skills across the full stack — from interactive frontends to scalable backend systems.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
            >
              <Card className="group bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 overflow-hidden h-full">
                {/* Project image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />

                  {/* Hover overlay links */}
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-background/80 backdrop-blur-sm text-foreground hover:text-primary transition-colors"
                      aria-label={`${project.title} GitHub`}
                    >
                      <Github size={16} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-background/80 backdrop-blur-sm text-foreground hover:text-primary transition-colors"
                      aria-label={`${project.title} Live Demo`}
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                <CardContent className="p-5 pt-4">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs font-normal bg-primary/10 text-primary/80 border-0 hover:bg-primary/20"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
