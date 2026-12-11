import { useState } from "react";
import { Hero } from "../components/home/Hero";
import { FinancialRoadmap } from "../components/home/FinancialRoadmap";
import { PlanPath } from "../components/home/PlanPath";
import { CaseStudy } from "../components/home/CaseStudy";
import { ETFDashboard } from "../components/home/ETFDashboard";
import { TrustBar } from "../components/home/TrustBar";
import { ContactForm } from "../components/ContactForm";
import { Link } from "@/lib/site-navigation";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import { useLang } from "../context/LanguageContext";

function FAQ() {
  const { t } = useLang();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const items = [
    { q: t("faq.q1"), a: t("faq.a1") },
    { q: t("faq.q2"), a: t("faq.a2") },
    { q: t("faq.q3"), a: t("faq.a3") },
    { q: t("faq.q4"), a: t("faq.a4") },
  ];

  return (
    <section className="py-24" style={{ backgroundColor: "#F5F8FF" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ backgroundColor: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.3)" }}
          >
            <HelpCircle size={13} style={{ color: "#00D4AA" }} />
            <span className="text-xs" style={{ color: "#00D4AA", fontWeight: 600 }}>
              {t("faq.badge")}
            </span>
          </div>
          <h2
            style={{
              color: "#0B1F3A",
              fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)",
              fontWeight: 800,
              lineHeight: 1.2,
            }}
          >
            {t("faq.title")}
          </h2>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden transition-all"
                style={{
                  backgroundColor: "#fff",
                  border: isOpen ? "1px solid rgba(0,212,170,0.4)" : "1px solid rgba(0,0,0,0.07)",
                  boxShadow: isOpen ? "0 4px 24px rgba(0,212,170,0.08)" : "0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span
                    style={{
                      color: "#0B1F3A",
                      fontWeight: 700,
                      fontSize: "1rem",
                      lineHeight: 1.4,
                    }}
                  >
                    {item.q}
                  </span>
                  <span
                    className="flex-shrink-0 ml-4 w-7 h-7 rounded-full flex items-center justify-center transition-all"
                    style={{
                      backgroundColor: isOpen ? "#00D4AA" : "rgba(0,0,0,0.05)",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <ChevronDown
                      size={15}
                      style={{ color: isOpen ? "#fff" : "#64748B" }}
                    />
                  </span>
                </button>
                {isOpen && (
                  <div
                    className="px-6 pb-5"
                    style={{
                      color: "#64748B",
                      fontSize: "0.97rem",
                      lineHeight: 1.7,
                      borderTop: "1px solid rgba(0,212,170,0.15)",
                      paddingTop: "1rem",
                    }}
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const { t } = useLang();

  return (
    <div>
      <Hero />
      <FinancialRoadmap />
      <PlanPath />
      <CaseStudy />
      <ETFDashboard />
      <TrustBar />
      <FAQ />
      {/* Final CTA Section */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ backgroundColor: "#0B1F3A" }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 50%, rgba(0,212,170,0.8) 0%, transparent 60%), radial-gradient(circle at 70% 50%, rgba(96,165,250,0.5) 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto text-center px-4">
          <h2
            style={{
              color: "#fff",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.2,
            }}
          >
            {t("home.cta.title")}
          </h2>
          <p
            className="mt-5 mb-10"
            style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.1rem", lineHeight: 1.7 }}
          >
            {t("home.cta.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsContactFormOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl transition-all"
              style={{
                backgroundColor: "#00D4AA",
                color: "#0B1F3A",
                fontWeight: 700,
                fontSize: "1.05rem",
                boxShadow: "0 4px 20px rgba(0,212,170,0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,212,170,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,212,170,0.35)";
              }}
            >
              {t("home.cta.button1")}
              <ArrowRight size={18} />
            </button>
            <Link
              to="/insights"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl transition-all"
              style={{
                border: "1px solid rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.8)",
                fontWeight: 500,
              }}
            >
              {t("home.cta.button2")}
            </Link>
          </div>
          <p className="mt-6 text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
            {t("home.cta.trust")}
          </p>
        </div>
      </section>
      <ContactForm isOpen={isContactFormOpen} onClose={() => setIsContactFormOpen(false)} />
    </div>
  );
}
