import type { IconType } from "react-icons";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiPostgresql,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiMongodb,
  SiSupabase,
  SiStripe,
  SiJsonwebtokens,
  SiPandas,
  SiNumpy,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import { Code2 } from "lucide-react";
const icons: Record<string, IconType> = {
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Java: FaJava,
  "HTML/CSS": SiHtml5,
  SQL: SiPostgresql,
  React: SiReact,
  Vite: SiVite,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  Django: SiDjango,
  MongoDB: SiMongodb,
  Supabase: SiSupabase,
  "AWS fundamentals": FaAws,
  "Stripe API": SiStripe,
  Stripe: SiStripe,
  JWT: SiJsonwebtokens,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  Git: SiGit,
  GitHub: SiGithub,
  Playwright: Code2,
  "REST APIs": Code2,
  "Java Servlet": FaJava,
  JSP: FaJava,
  Matplotlib: Code2,
};
export function TechIcon({ name }: { name: string }) {
  const Icon = icons[name] || Code2;
  return <Icon aria-hidden="true" />;
}
