const personal_data: {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  description: string;
  bio: string;
} = {
  name: "Ed Wieczorek",
  email: "ed@htmelvis.com",
  phone: "123-456-7890",
  linkedin: "https://www.linkedin.com/in/edwieczorek",
  github: "https://github.com/htmelvis",
  description: "I design, build and optimize websites and apps.",
  bio: "ex-Growth Engineer @ Pipe. I get a kick out of working on tech that helps businesses get the capital they need, when they need it. Previously, I was a Frontend Engineer @ Nubrakes, making sure people could get their cars worked on in their driveway. Before that, I spent years bringing products online to sell and worked at a few startups.",
};

const resume_data: {
  experiences: Array<{
    company: string;
    role: string;
    duration: string;
    description: string;
  }>;
} = {
  experiences: [
    {
      company: "Pipe",
      role: "Growth Engineer",
      duration: "2022 - 2024",
      description:
        "Worked on tech that helps businesses get the capital they need, when they need it.",
    },
    {
      company: "Nubrakes",
      role: "Frontend Engineer",
      duration: "2020 - 2022",
      description:
        "Ensured people could get their cars worked on in their driveway through a seamless web experience.",
    },
  ],
};

const case_studies: Array<{ title: string; link: string; summary: string }> = [
  {
    title: "Optimizing Conversion Rates for E-commerce",
    link: "/case-studies/ecommerce-optimization",
    summary:
      "A deep dive into strategies and implementations that boosted conversion rates by 25% for a leading e-commerce platform.",
  },
];

const social_links: Record<string, string> = {
  linkedin: "https://www.linkedin.com/in/edwieczorek",
  github: "https://github.com/htmelvis",
  x: "https://twitter.com/htmelvis",
};

type MicroProjectStatus = "in-progress" | "shipped" | "archived";

const micro_projects: Array<{
  title: string;
  slug: string;
  status: MicroProjectStatus;
  stack: string[];
  summary: string;
  learned: string;
  demoUrl?: string;
  githubUrl?: string;
  tags: string[];
}> = [
  {
    title: "ASCII Shader Renderer",
    slug: "ascii-shader-renderer",
    status: "shipped",
    stack: ["Three.js", "React Three Fiber", "GLSL", "Next.js"],
    summary:
      "A WebGL post-processing effect that converts any 3D scene into ASCII characters in real-time, with mouse displacement, dithering, and a CRT scanline aesthetic.",
    learned:
      "Writing custom GLSL fragment shaders and chaining post-processing passes with r3f. Floyd-Steinberg dithering is surprisingly fun to implement on the GPU.",
    demoUrl: "/lab/ascii-shader-renderer",
    githubUrl: "https://github.com/htmelvis/ascii-shader",
    tags: ["webgl", "creative-coding", "shader", "three.js"],
  },
];

const til_posts: Array<{
  title: string;
  slug: string;
  date: string;
  tag: string;
  body: string;
  link?: string;
}> = [
  {
    title: "Builder.io symbols vs templates",
    slug: "builderio-symbols-vs-templates",
    date: "2026-02-27",
    tag: "cms",
    body: "Symbols in Builder are shared instances — editing one updates all uses. Templates are page-level starting points that diverge after creation. Use symbols for nav/footer, templates for page layouts.",
    link: "https://www.builder.io/c/docs/symbols",
  },
];

export { personal_data, resume_data, case_studies, social_links, micro_projects, til_posts };
export type { MicroProjectStatus };
