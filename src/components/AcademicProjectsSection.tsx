import { Building2, ExternalLink, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

type AcademicProject = {
  title: string;
  description: string;
  icon: React.ElementType;
  tags: string[];
  period?: string;
  role?: string;
  link: string | null;
  websiteComingSoon?: boolean;
};

const AcademicProjectsSection = () => {
  const projects: AcademicProject[] = [
    {
      title: "ClinEncontra",
      description:
        "A web application that helps people find the right clinic with confidence. Users search clinics by name or on an interactive map sorted by proximity, compare location, contacts, ratings, and verification status, then open a profile to book. I led the scope, the data model, and team coordination.",
      icon: MapPin,
      tags: ["React", "TypeScript", "Tailwind", "Google Maps API", "Civic Tech"],
      period: "12th Grade",
      role: "School project",
      link: "https://clinicamap-eyatarvw.manus.space/",
    },
    {
      title: "MeuKubico",
      description:
        "My capstone project (TCC), currently in development during my final year of high school, 13th grade (fourth year of the programme). The platform will help people find houses for rent, houses for sale, and land for sale in the Zango urban district, in Calumbo, Icolo e Bengo, bringing local property listings into one searchable place.",
      icon: Building2,
      tags: ["Real Estate", "Marketplace", "Web Platform", "Zango", "Calumbo"],
      period: "13th Grade (4th Year) · In Development",
      role: "Capstone project (TCC)",
      link: null,
      websiteComingSoon: true,
    },
  ];

  return (
    <section id="academic-projects" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <span className="text-primary font-medium text-sm uppercase tracking-widest">
              School Work
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4">
              Academic Projects
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Projects developed during my high school studies, from classroom research to working web applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group relative p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-elegant hover:-translate-y-2 animate-on-scroll"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300">
                  <project.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                {project.role && (
                  <p className="text-primary text-xs font-medium uppercase tracking-wider mb-1">{project.role}</p>
                )}
                {project.period && (
                  <p className="text-muted-foreground text-sm mb-3">{project.period}</p>
                )}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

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

export default AcademicProjectsSection;
