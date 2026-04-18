import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="pricing" className="px-6 py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-primary/20 blur-[150px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="font-serif text-5xl md:text-7xl leading-[1] tracking-tight mb-8">
          Meet the new mind
          <br />
          <span className="italic text-gradient">of the internet.</span>
        </h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
          Join the waitlist for FlayerAI. Be among the first to experience a different kind of AI.
        </p>

        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="you@domain.com"
            className="h-12 rounded-full bg-card border-border px-5 text-base"
          />
          <Button
            type="submit"
            size="lg"
            className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 h-12 group"
          >
            Get access
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </form>
      </motion.div>
    </section>
  );
}