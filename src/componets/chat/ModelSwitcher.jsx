import React, { useState } from 'react';
import { Cpu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

const models = [
  { label: 'FlayerAI Standard', tag: 'Fast' },
  { label: 'FlayerAI Pro', tag: 'Powerful' },
];

export default function ModelSwitcher() {
  const [selected, setSelected] = React.useState(models[0]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground text-xs">
          <Cpu className="w-3.5 h-3.5" />
          {selected.label}
          <span className="bg-primary/20 text-primary text-[10px] px-1.5 py-0.5 rounded-full">{selected.tag}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-card border-border w-48">
        {models.map(m => (
          <DropdownMenuItem
            key={m.label}
            onClick={() => setSelected(m)}
            className={`flex justify-between text-sm cursor-pointer ${selected.label === m.label ? 'text-primary' : 'text-foreground'}`}
          >
            {m.label}
            <span className="text-[10px] text-muted-foreground">{m.tag}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}