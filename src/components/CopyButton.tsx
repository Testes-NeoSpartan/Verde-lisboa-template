import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { ReactNode } from 'react';

interface CopyButtonProps {
  value: string;
  label: string;
  icon: ReactNode;
}

export default function CopyButton({ value, label, icon }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex gap-6 items-start group">
      <button 
        onClick={handleCopy}
        className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center shrink-0 hover:bg-white hover:text-verde-accent transition-all duration-300"
        aria-label={`Copiar ${label}`}
      >
        {copied ? <Check className="w-5 h-5 text-verde-accent" /> : icon}
      </button>
      <div className="flex flex-col">
        <p className="text-[8px] uppercase tracking-[0.4em] text-white/50 mb-1">{label}</p>
        <button 
          onClick={handleCopy}
          className="heading-serif text-xl text-left hover:text-white/80 transition-colors flex items-center gap-2"
        >
          {value}
          <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>
    </div>
  );
}
