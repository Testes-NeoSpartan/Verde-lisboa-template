import { motion } from 'motion/react';

interface ImageCardProps {
  src: string;
  alt: string;
  className?: string;
  span?: string;
}

export default function ImageCard({ src, alt, className = "", span = "col-span-12 lg:col-span-4" }: ImageCardProps) {
  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={`bento-card ${span} relative h-full min-h-[300px] overflow-hidden group ${className}`}
    >
      <img 
        src={src} 
        alt={alt} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-verde-dark/10 group-hover:bg-transparent transition-colors duration-500"></div>
    </motion.section>
  );
}
