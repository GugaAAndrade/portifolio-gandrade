import { ContactSection } from "@/components/home/contact-section";
import { Hero, StatsStrip } from "@/components/home/hero";
import { Preloader, ScrollEffects } from "@/components/home/motion";
import {
  About,
  Education,
  GithubSection,
  Hackathons,
  LiveProjects,
  SectionLabel,
  Services,
} from "@/components/home/sections";
import { StackExplorer } from "@/components/home/stack-explorer";
import { Timeline } from "@/components/home/timeline";
import { WorksShowcase } from "@/components/home/works-showcase";
import {
  certifications,
  featuredWorks,
  profile,
  stackGroups,
  timeline,
} from "@/lib/data/profile";
import { isLegacyProject } from "@/lib/data/seed";
import { getProjects } from "@/lib/db/projects";
import { getGithubActivity } from "@/lib/github";
import "./home.css";

export const revalidate = 120;

export default async function HomePage() {
  const [projects, activity] = await Promise.all([
    getProjects(),
    getGithubActivity(profile.githubUser),
  ]);
  const projectCount = projects.filter(
    (project) => !isLegacyProject(project.slug),
  ).length;

  return (
    <div className="hm">
      <Preloader />
      <ScrollEffects />
      <Hero projectCount={projectCount} />
      <StatsStrip
        stats={[
          { value: 2023, label: "início em automação, no BaneseLabs", plain: true },
          { value: projectCount, label: "projetos publicados no arquivo" },
          { value: 2300, suffix: "+", label: "jogadores na base do Footly" },
          { value: certifications.length, label: "certificações concluídas" },
        ]}
      />
      <About />

      <section id="projetos" className="hm-section hm-works-section">
        <div className="hm-wrap">
          <SectionLabel index="01" label="Trabalhos selecionados" />
          <h2 className="hm-h2 hm-h2-spaced" data-reveal>
            Cada projeto começou com um problema.{" "}
            <em>Aqui estão o antes, o depois e o caminho dos dados.</em>
          </h2>
          <WorksShowcase works={featuredWorks} />
        </div>
      </section>

      <LiveProjects />

      <section id="journey" className="hm-section">
        <div className="hm-wrap">
          <SectionLabel index="03" label="Trajetória" />
          <h2 className="hm-h2 hm-h2-spaced" data-reveal>
            De trainee no BaneseLabs a freelancer com IA:{" "}
            <em>automatizando processos e integrando sistemas.</em>
          </h2>
          <div data-reveal>
            <Timeline items={timeline} />
          </div>
        </div>
      </section>

      <Hackathons />
      <GithubSection activity={activity} />

      <section id="stack" className="hm-section">
        <div className="hm-wrap">
          <SectionLabel index="05" label="Stack" />
          <h2 className="hm-h2 hm-h2-spaced" data-reveal>
            Cada ferramenta com o lugar onde eu a usei.{" "}
            <em>O que é só estudo está marcado como estudo.</em>
          </h2>
          <div data-reveal>
            <StackExplorer groups={stackGroups} />
          </div>
        </div>
      </section>

      <Education />
      <Services />
      <ContactSection />
    </div>
  );
}
