export const portfolio = {
  name: "Mohamed Ghazy",
  title: "Software Developer",
  location: "Tokyo, Japan",
  schoolName: "東京立川情報ITクリエイター専門学校",
  email: "Mohamed.nour.ghazy@gmail.com",
  github: "https://github.com/MohamedGhazy01",
  portfolioRepository: "https://github.com/MohamedGhazy01/mohamed-ghazy-portfolio",
  linkedin: "",
  resume: "",
  siteUrl: "https://mohamed-ghazy-portfolio.vercel.app",
  project: {
    name: "YourGuyInJapan",
    github: "https://github.com/MohamedGhazy01/YourGuyInJapan",
    demo: "",
    screenshots: [
      { src: "/projects/yourguyinjapan/homepage.webp", alt: "homepage" },
      { src: "/projects/yourguyinjapan/ai-assisted-search.webp", alt: "assistedSearch" },
      { src: "/projects/yourguyinjapan/product-search.webp", alt: "productSearch" },
      { src: "/projects/yourguyinjapan/shopping-cart.webp", alt: "shoppingCart" },
      { src: "/projects/yourguyinjapan/shipping-estimator.webp", alt: "shippingEstimator" },
      { src: "/projects/yourguyinjapan/checkout.webp", alt: "checkout" },
      { src: "/projects/yourguyinjapan/order-tracking.webp", alt: "orderTracking" },
      { src: "/projects/yourguyinjapan/admin-dashboard.webp", alt: "adminDashboard" },
      { src: "/projects/yourguyinjapan/mobile-homepage.webp", alt: "mobileHomepage" },
    ],
  },
};
export const skillGroups = [
  { key: "programming", skills: ["Python", "JavaScript", "TypeScript", "Java"] },
  { key: "frontend", skills: ["HTML/CSS", "React", "Vite", "Tailwind CSS"] },
  { key: "backend", skills: ["Node.js", "Express", "Django", "Java Servlet", "JSP", "REST APIs"] },
  { key: "databases", skills: ["SQL", "PostgreSQL", "MongoDB", "Supabase"] },
  {
    key: "aiDataScience",
    skills: ["Artificial Intelligence", "Data Science", "Pandas", "NumPy", "Matplotlib"],
  },
  { key: "cloudTools", skills: ["AWS fundamentals", "Stripe API", "Git", "GitHub", "Playwright"] },
] as const;
export const projectStack = [
  "React",
  "Vite",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "Stripe",
  "JWT",
];
export const projectUsedSkills = new Set([
  "HTML/CSS", "React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Stripe API", "REST APIs", "Git", "GitHub", "Playwright",
]);
