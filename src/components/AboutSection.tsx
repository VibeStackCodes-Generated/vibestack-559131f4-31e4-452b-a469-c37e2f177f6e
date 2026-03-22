import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Zap, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const skills = [
  { icon: Code2, label: 'Frontend', items: 'React, TypeScript, Next.js, Tailwind CSS' },
  { icon: Zap, label: 'Backend', items: 'Node.js, Python, PostgreSQL, Redis' },
  { icon: Globe, label: 'Cloud', items: 'AWS, Docker, Vercel, CI/CD' },
  { icon: Palette, label: 'Design', items: 'Figma, UI/UX, Design Systems' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-medium text-sm tracking-wider uppercase mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Crafting digital experiences<br />
            <span className="text-muted-foreground font-light">with purpose and precision</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mt-8">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-5"
          >
            <p className="text-muted-foreground leading-relaxed text-base">
              Hey there! I'm Alex, a full-stack developer based in San Francisco with 5+ years of experience building web applications that people actually enjoy using. I specialize in React ecosystems and cloud-native architectures.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base">
              When I'm not writing code, you'll find me contributing to open-source projects, mentoring junior developers, or exploring the latest in AI and machine learning. I believe great software is built at the intersection of solid engineering and thoughtful design.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base">
              I've had the privilege of working with startups and established companies alike — from fintech platforms processing millions in transactions to developer tools used by thousands of engineers daily.
            </p>
          </motion.div>

          {/* Skills grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {skills.map(({ icon: Icon, label, items }) => (
              <Card key={label} className="bg-card/50 border-border/50 hover:border-primary/30 transition-colors duration-300">
                <CardContent className="p-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{label}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{items}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
