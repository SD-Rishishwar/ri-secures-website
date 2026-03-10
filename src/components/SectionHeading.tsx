interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  centered?: boolean;
}

const SectionHeading = ({ title, subtitle, light = false, centered = true }: SectionHeadingProps) => {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2 className={`text-3xl md:text-4xl font-heading font-bold mb-4 ${light ? "text-card" : "text-foreground"}`}>
        {title}
      </h2>
      <div className="w-20 h-1 bg-gold-gradient rounded-full mx-auto mb-4" />
      {subtitle && (
        <p className={`text-lg max-w-2xl ${centered ? "mx-auto" : ""} ${light ? "text-muted opacity-80" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
