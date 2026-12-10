import ButtonLink from "../components/ButtonLink";
import { heroContent } from "../data/content";

const HeroSection = () => {
  const { eyebrow, title, highlight, description, primaryCta, secondaryCta } = heroContent;
  const accentImages = [
    { src: "/assets/hero-circle-team.jpg", alt: "The SPCM Mirage team with their trophy", fit: "object-cover" },
    { src: "/assets/hero-circle-robot.jpg", alt: "Team members running the robot on the mission table", fit: "object-cover" },
    { src: "/assets/hero-circle-logo.svg", alt: "St Patrick's College Mackay logo", fit: "object-contain p-5" }
  ];
  const offsets = ["-translate-x-10", "translate-x-8", "-translate-x-6"];

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-gradient-to-b from-stp-navy-light via-stp-navy to-stp-navy-deep text-white"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-1/4 top-[12%] h-[3px] w-[90%] -rotate-[18deg] bg-gradient-to-r from-transparent via-stp-accent to-transparent opacity-70" />
        <div className="absolute -right-1/4 top-[30%] h-[2px] w-[80%] -rotate-[18deg] bg-gradient-to-r from-transparent via-stp-accent-dark to-transparent opacity-60" />
        <div className="absolute -left-1/4 top-[52%] h-1 w-[100%] -rotate-[18deg] bg-gradient-to-r from-transparent via-stp-accent to-transparent opacity-50" />
        <div className="absolute -right-1/4 top-[74%] h-[2px] w-[85%] -rotate-[18deg] bg-gradient-to-r from-transparent via-stp-accent to-transparent opacity-60" />
        <div className="absolute left-[8%] top-[88%] h-[2px] w-[60%] -rotate-[18deg] bg-gradient-to-r from-transparent via-stp-accent-dark to-transparent opacity-50" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-stp-navy-deep/35" />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-8" data-reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80">{eyebrow}</p>
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            {title}
            <span className="block text-stp-accent">{highlight}</span>
          </h1>
          <p className="max-w-xl text-base text-white/80 sm:text-lg">{description}</p>
          <div className="flex flex-wrap gap-4">
            <ButtonLink to={primaryCta.to}>{primaryCta.label}</ButtonLink>
            <ButtonLink to={secondaryCta.to} variant="secondary">
              {secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <div className="flex-1" data-reveal>
          <div className="relative mx-auto hidden max-w-xl justify-end lg:flex">
            <div className="relative flex flex-col items-center gap-10 pr-6">
              {accentImages.map((item, index) => (
                <figure
                  key={item.src}
                  className={`relative h-40 w-40 overflow-hidden rounded-full border-[8px] border-stp-cream bg-white shadow-xl shadow-stp-dark/40 transition-transform ${
                    offsets[index]
                  }`}
                >
                  <img src={item.src} alt={item.alt} className={`h-full w-full ${item.fit}`} loading="lazy" />
                  <figcaption className="sr-only">{item.alt}</figcaption>
                  <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-stp-accent/15 via-transparent to-stp-navy/20" />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-stp-navy-deep" />
    </section>
  );
};

export default HeroSection;
