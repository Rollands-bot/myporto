import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ReactIcon, NodeIcon, SupabaseIcon, JsIcon, TailwindIcon,
  ViteIcon, PostgresIcon, ExpressIcon, HtmlIcon, CssIcon, GitIcon,
  WordpressIcon, CloudflareIcon, VercelIcon, NetlifyIcon, DockerIcon, MysqlIcon,
  AnthropicIcon, OpenaiIcon, OpenClawIcon,
  AwsIcon, IbmIcon, MicrosoftIcon, MetaIcon, HuggingFaceIcon,
  LaravelIcon, GolangIcon, ThreeJsIcon, N8nIcon, RailwayIcon
} from '../assets/TechIcons';

const techStack = [
  { name: "React", Icon: ReactIcon },
  { name: "Node.js", Icon: NodeIcon },
  { name: "Laravel", Icon: LaravelIcon },
  { name: "Golang", Icon: GolangIcon },
  { name: "Three.js", Icon: ThreeJsIcon },
  { name: "n8n", Icon: N8nIcon },
  { name: "Railway", Icon: RailwayIcon },
  { name: "Supabase", Icon: SupabaseIcon },
  { name: "WordPress", Icon: WordpressIcon },
  { name: "Cloudflare", Icon: CloudflareIcon },
  { name: "Vercel", Icon: VercelIcon },
  { name: "Netlify", Icon: NetlifyIcon },
  { name: "Docker", Icon: DockerIcon },
  { name: "MySQL", Icon: MysqlIcon },
  { name: "JavaScript", Icon: JsIcon },
  { name: "Tailwind CSS", Icon: TailwindIcon },
  { name: "Vite", Icon: ViteIcon },
  { name: "PostgreSQL", Icon: PostgresIcon },
  { name: "Express", Icon: ExpressIcon },
  { name: "HTML5", Icon: HtmlIcon },
  { name: "CSS3", Icon: CssIcon },
  { name: "Git", Icon: GitIcon },
  { name: "Anthropic", Icon: AnthropicIcon },
  { name: "OpenAI", Icon: OpenaiIcon },
  { name: "OpenClaw", Icon: OpenClawIcon },
  { name: "AWS", Icon: AwsIcon },
  { name: "IBM", Icon: IbmIcon },
  { name: "Microsoft", Icon: MicrosoftIcon },
  { name: "Meta", Icon: MetaIcon },
  { name: "Hugging Face", Icon: HuggingFaceIcon }
];

const TechStackSlider = () => {
  // 120 inline SVGs add ~240 KB to the prerendered HTML and nothing for search,
  // so the strip only fills in once the page is running in a browser.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="py-10 bg-slate-50 border-y border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
        <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">
          Powered By Modern Technologies
        </p>
      </div>
      
      <div className="relative flex overflow-x-hidden group min-h-16">
        <motion.div
          className="flex space-x-12 whitespace-nowrap"
          animate={{ x: "-50%" }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
        >
          {/* Duplicate large enough to cover screen */}
          {mounted && [...techStack, ...techStack, ...techStack, ...techStack].map((tech, index) => (
            <div 
              key={index} 
              className="flex items-center space-x-2 transition-transform duration-300 hover:scale-110 cursor-pointer"
              title={tech.name}
            >
              <tech.Icon className="h-16 w-16 object-contain" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TechStackSlider;
