import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { n: '01', title: 'Ask anything', desc: 'Type, speak, or upload. FlayerAI understands context like a colleague would.' },
  { n: '02', title: 'Watch it think', desc: 'See reasoning unfold in real time — transparent, traceable, considered.' },
  { n: '03', title: 'Get something brilliant', desc: 'Answers, drafts, code, ideas — delivered with craft and clarity.' },
];

export default function HowItWorks() {
  return (
    <section id="how" className="px-6 py-32 bg-card/30 border-y border-border/60">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">How it works</p>
          <h2 className="font-serif text-5xl md:text-6xl leading-tight tracking-tight max-w-3xl">
            Three steps. <span className="italic text-muted-foreground">Endless possibility.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative"
            >
              <div className="font-serif text-7xl text-primary/40 mb-6">{s.n}</div>
              <h3 className="text-2xl font-medium mb-4 tracking-tight">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}