type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
  tone?: "dark" | "light";
};

const SectionHeading = ({ eyebrow, title, description, align = "left", id, tone = "dark" }: SectionHeadingProps) => (
  <header
    id={id}
    className={`mx-auto max-w-3xl ${align === "center" ? "text-center" : "text-left"}`}
  >
    {eyebrow && (
      <p className={`text-sm font-semibold uppercase tracking-[0.3em] mb-3 ${tone === "light" ? "text-stp-accent" : "text-stp-secondary"}`}>
        {eyebrow}
      </p>
    )}
    <h2 className={`font-display text-3xl font-semibold sm:text-4xl ${tone === "light" ? "text-white" : "text-stp-dark"}`}>
      {title}
    </h2>
    {description && <p className={`mt-4 text-base ${tone === "light" ? "text-white/75" : "text-stp-dark/70"}`}>{description}</p>}
  </header>
);

export default SectionHeading;
