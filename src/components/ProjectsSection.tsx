import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import openMindLogo from "@/assets/logos/openmindacademy.png";
import pixelShirtzLogo from "@/assets/logos/pixelshirtz.png";
import beeCoreLogo from "@/assets/logos/beecoresystem.png";
import leyvLogo from "@/assets/logos/leyvcomercial.jpg";
import epossoLogo from "@/assets/logos/eposso-logo.webp";
import agriaLogo from "@/assets/agria-labs-logo.jpg.asset.json";

type Project = {
  title: string;
  description: string;
  image: string | null;
  icon: React.ElementType | null;
  tags: string[];
  period?: string;
  link: string | null;
  websiteComingSoon?: boolean;
  featured: boolean;
};

const ProjectsSection = () => {
  const projects: Project[] = [
    {
      title: "HAGRIA LABS",
      description: "A software engineering and applied AI lab focused on agriculture, business, and public institutions in Angola. Its products include Agriia for precision agriculture, Aeroterra for drone monitoring, Bioma for smart greenhouses, and Fauniq for livestock tracking. As Project Manager and Planning and Control Coordinator, I turn these initiatives into scoped, scheduled, measurable delivery, from proof of concept to launch.",
      image: agriaLogo.url,
      icon: null,
      tags: ["AgTech", "Applied AI", "Project Management", "Planning & Control"],
      period: "November 2026 - Present",
      link: "https://hagrialabs.com",
      featured: true,
    },
    {
      title: "Eposso",
      description: "An online platform for mobile and web that I am founding to showcase beauty salons and aesthetics professionals in Huambo Province. Clients will be able to book appointments online, while salons manage their clients and schedules, a solution for both customers and businesses in the beauty sector.",
      image: epossoLogo,
      icon: null,
      tags: ["Beauty & Aesthetics", "Booking Platform", "Mobile and Web", "Huambo Province", "Startup"],
      period: "In Development",
      link: null,
      websiteComingSoon: true,
      featured: true,
    },
    {
      title: "LeyV Comercial",
      description: "An online supermarket startup where I served as Manager and Partner in 2026. The store brings clothing, footwear, accessories, smartphones, computers, and other products together in one convenient place. I led social media, advertising campaigns, and artistic direction.",
      image: leyvLogo,
      icon: null,
      tags: ["E-commerce", "Social Media", "Art Direction", "Startup"],
      period: "2026",
      link: null,
      websiteComingSoon: true,
      featured: false,
    },
    {
      title: "Bee Core System",
      description: "A digital services brand I co-founded to help businesses and individuals automate routine work, manage social media, and build systems that support sustainable growth.",
      image: beeCoreLogo,
      icon: null,
      tags: ["Automation", "Social Media", "Digital Strategy"],
      period: "May 2026 - Present",
      link: null,
      websiteComingSoon: true,
      featured: true,
    },
    {
      title: "Open Mind Academy AO",
      description: "An English academy I founded and manage, offering six month programmes personalised with AI and taught by people. Each learner starts with an assessment of level, profession, and goals, then follows a weekly rhythm of Grammar Lab, a personalised live class, and a community meeting. I oversee operations, team coordination, and the learner experience.",
      image: openMindLogo,
      icon: null,
      tags: ["EdTech", "AI Personalised Learning", "Education", "Management"],
      link: "https://openmindacademyao.com",
      featured: true,
    },
    {
      title: "PixelShirtZ",
      description: "A t-shirt brand created for nerds, anime fans, developers, gamers, and geeks. I manage product design, e-commerce operations, inventory, and brand marketing.",
      image: pixelShirtzLogo,
      icon: null,
      tags: ["E-commerce", "Fashion", "Geek Culture"],
      link: null,
      websiteComingSoon: true,
      featured: true,
    },
  ];

  return (
    <section id="projects" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-on-scroll">
            <span className="text-primary font-medium text-sm uppercase tracking-widest">
              Projects
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4">
              Featured Work
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
               Selected initiatives where I have combined planning, leadership, technology, and practical delivery.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group relative p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-elegant hover:-translate-y-2 animate-on-scroll"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute -top-3 -right-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    Featured
                  </div>
                )}

                {/* Logo Image or Icon */}
                <div className="w-20 h-20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300 overflow-hidden bg-white">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} logo`}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : project.icon ? (
                    <project.icon className="w-10 h-10 text-primary" />
                  ) : null}
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                {project.period && (
                  <p className="text-primary text-sm font-medium mb-3">{project.period}</p>
                )}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                {project.link ? (
                  <Button asChild size="sm" variant="outline" className="h-8 px-2.5 text-xs">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} website`}
                    >
                      Visit website
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </Button>
                ) : project.websiteComingSoon ? (
                  <p className="text-xs text-muted-foreground">Website link coming soon</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
