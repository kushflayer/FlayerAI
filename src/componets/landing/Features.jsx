import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Shield, Layers, MessageSquare, Wand2 } from 'lucide-react';

const features = [
  { icon: Brain, title: 'Deep reasoning', desc: 'Multi-step thinking that explores nuance before answering.' },
  { icon: Zap, title: 'Instant responses', desc: 'Sub-second latency on most prompts, even complex ones.' },
  { icon: Shield, title: 'Private by design', desc: 'Your conversations stay yours. Encrypted end-to-end.' },
  { icon: Layers, title: 'Multimodal', desc: 'Text, images, code, and voice — understood natively.' },
  { icon: MessageSquare, title: 'Natural dialogue', desc: 'Feels like talking to someone who actually listens.' },
  { icon: Wand2, title: 'Creative spark', desc: 'From poetry to product strategy, FlayerAI delights.' },
];

export default function Features() {
  return (
    <section id="features" className="px-6 py-32 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-20"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Capabilities</p>
          <h2 className="font-serif text-5xl md:text-6xl leading-tight tracking-tight">
            Intelligence,
            <br />
            <span className="italic text-muted-foreground">refined.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/60 rounded-2xl overflow-hidden">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-background p-10 hover:bg-card transition-colors group"
            >
              <f.icon className="w-6 h-6 text-primary mb-6 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
              <h3 className="text-xl font-medium mb-3 tracking-tight">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}