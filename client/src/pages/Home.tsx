import { useState } from "react";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { Mail, Linkedin, MapPin, Phone, Menu, X } from "lucide-react";

type Language = "ar" | "en";

export default function Home() {
  const [language, setLanguage] = useState<Language>("ar");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const t = content[language];
  const isArabic = language === "ar";
  const dir = isArabic ? "rtl" : "ltr";

  const scrollToSection = (section: string) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div dir={dir} lang={language} className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="/manus-storage/jawad_logo_dce19ec2.png"
              alt="Jawad Basif"
              className="w-8 h-8"
            />
            <span className="font-bold text-lg hidden sm:inline">
              {isArabic ? "جواد باسيف" : "Jawad Basif"}
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t.nav.about}
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t.nav.projects}
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t.nav.skills}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t.nav.contact}
            </button>
            <div className="flex gap-2 border-l border-border pl-8">
              <Button
                variant={language === "ar" ? "default" : "outline"}
                size="sm"
                onClick={() => setLanguage("ar")}
              >
                العربية
              </Button>
              <Button
                variant={language === "en" ? "default" : "outline"}
                size="sm"
                onClick={() => setLanguage("en")}
              >
                English
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <Button
              variant={language === "ar" ? "default" : "outline"}
              size="sm"
              onClick={() => setLanguage("ar")}
              className="text-xs"
            >
              العربية
            </Button>
            <Button
              variant={language === "en" ? "default" : "outline"}
              size="sm"
              onClick={() => setLanguage("en")}
              className="text-xs"
            >
              EN
            </Button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="container py-4 flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("about")}
                className="text-sm font-medium hover:text-primary transition-colors text-left"
              >
                {t.nav.about}
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-sm font-medium hover:text-primary transition-colors text-left"
              >
                {t.nav.projects}
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="text-sm font-medium hover:text-primary transition-colors text-left"
              >
                {t.nav.skills}
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm font-medium hover:text-primary transition-colors text-left"
              >
                {t.nav.contact}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative pt-32 pb-20 overflow-hidden"
        style={{
          backgroundImage: `url('/manus-storage/jawad_hero_bg_c1b8e11b.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-6 font-medium">
              {t.hero.subtitle}
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              {t.hero.description}
            </p>
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="text-base font-semibold"
            >
              {t.hero.cta}
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12">{t.about.title}</h2>
          <div className="max-w-3xl">
            <p className="text-lg text-foreground leading-relaxed">
              {t.about.description}
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16">{t.nav.projects}</h2>
          <div className="grid gap-16">
            {t.projects.map((project: any) => (
              <div
                key={project.id}
                className="grid md:grid-cols-2 gap-8 items-start"
              >
                {/* Image */}
                <div className="order-2 md:order-1">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>

                {/* Content */}
                <div className="order-1 md:order-2">
                  <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                    {project.category}
                  </span>
                  <h3 className="text-3xl font-bold mt-2 mb-4">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.overview}
                  </p>

                  <div className="mb-8">
                    <h4 className="font-semibold text-lg mb-3">
                      {isArabic ? "دوري" : "My Role"}
                    </h4>
                    <p className="text-foreground leading-relaxed">
                      {project.role}
                    </p>
                  </div>

                  {project.process && (
                    <div className="mb-8">
                      <h4 className="font-semibold text-lg mb-4">
                        {isArabic ? "المنهجية" : "Process"}
                      </h4>
                      <div className="space-y-3">
                        {project.process.map((step: any, idx: number) => (
                          <div key={idx} className="flex gap-3">
                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                              {idx + 1}
                            </div>
                            <div>
                              <p className="font-semibold">{step.phase}</p>
                              <p className="text-sm text-muted-foreground">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.results && (
                    <div className="mb-8">
                      <h4 className="font-semibold text-lg mb-3">
                        {isArabic ? "النتائج" : "Results"}
                      </h4>
                      <ul className="space-y-2">
                        {project.results.map((result: string, idx: number) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-primary font-bold">✓</span>
                            <span className="text-foreground">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.findings && (
                    <div className="mb-8">
                      <h4 className="font-semibold text-lg mb-3">
                        {isArabic ? "النتائج الرئيسية" : "Key Findings"}
                      </h4>
                      <ul className="space-y-2">
                        {project.findings.map((finding: string, idx: number) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-primary font-bold">•</span>
                            <span className="text-foreground">{finding}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {project.tools?.map((tool: string) => (
                      <span
                        key={tool}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                    {project.standards?.map((std: string) => (
                      <span
                        key={std}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-card">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16">{t.nav.skills}</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {Object.entries(t.skills).map(([key, category]: [string, any]) => (
              <div key={key}>
                <h3 className="text-2xl font-bold mb-6">{category.title}</h3>
                <ul className="space-y-3">
                  {category.items.map((item: string) => (
                    <li key={item} className="flex gap-3 items-start">
                      <span className="text-primary font-bold text-lg">+</span>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container">
          <h2 className="text-4xl font-bold mb-8">{t.contact.title}</h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
            {t.contact.description}
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl">
            <a
              href={`mailto:${t.contact.email}`}
              className="flex gap-4 p-6 rounded-lg border border-border hover:border-primary hover:bg-card transition-all"
            >
              <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-sm text-muted-foreground">
                  {isArabic ? "البريد الإلكتروني" : "Email"}
                </p>
                <p className="text-foreground font-medium">{t.contact.email}</p>
              </div>
            </a>

            <a
              href={`tel:${t.contact.phone}`}
              className="flex gap-4 p-6 rounded-lg border border-border hover:border-primary hover:bg-card transition-all"
            >
              <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-sm text-muted-foreground">
                  {isArabic ? "الهاتف" : "Phone"}
                </p>
                <p className="text-foreground font-medium">{t.contact.phone}</p>
              </div>
            </a>

            <a
              href={`https://linkedin.com/in/jawad-basif-693b05310`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 p-6 rounded-lg border border-border hover:border-primary hover:bg-card transition-all"
            >
              <Linkedin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-sm text-muted-foreground">
                  LinkedIn
                </p>
                <p className="text-foreground font-medium">
                  {isArabic ? "جواد باسيف" : "Jawad Basif"}
                </p>
              </div>
            </a>

            <div className="flex gap-4 p-6 rounded-lg border border-border">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-sm text-muted-foreground">
                  {isArabic ? "الموقع" : "Location"}
                </p>
                <p className="text-foreground font-medium">
                  {t.contact.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-card">
        <div className="container text-center text-sm text-muted-foreground">
          <p>
            © 2026 {isArabic ? "جواد باسيف" : "Jawad Basif"} -{" "}
            {isArabic ? "مصمم HCI وباحث تجربة مستخدم" : "HCI Designer & UX Researcher"}
          </p>
        </div>
      </footer>
    </div>
  );
}
