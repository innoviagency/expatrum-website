import { useState } from "react";
import { Mail, Users, TrendingUp, Heart, Award, Shield, Zap, ChevronDown } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const applicationEmail = "info@expatrum.com";
const emailCopy = {
  en: { subject: "Career application — Expatrum", attach: "Attach your CV and any supporting documents in your email app.", submit: "Open application email draft", privacy: "Nothing is sent until you send the email from your mail app." },
  de: { subject: "Bewerbung — Expatrum", attach: "Fügen Sie Ihren Lebenslauf und weitere Unterlagen in Ihrem E-Mail-Programm an.", submit: "Bewerbungs-E-Mail öffnen", privacy: "Ihre Daten werden erst gesendet, wenn Sie die E-Mail in Ihrem E-Mail-Programm abschicken." },
  ar: { subject: "طلب توظيف — إكسباتروم", attach: "أرفق سيرتك الذاتية وأي مستندات داعمة في تطبيق البريد الإلكتروني.", submit: "افتح مسودة طلب التوظيف", privacy: "لن تُرسل بياناتك حتى ترسل الرسالة من تطبيق البريد الإلكتروني." },
};

export default function CareerApplication() {
  const { t, lang } = useLang();
  const emailText = emailCopy[lang];
  const emailHref = `mailto:${applicationEmail}?subject=${encodeURIComponent(emailText.subject)}`;
  const [showFAQ, setShowFAQ] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    // Personal Information
    fullName: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    workAuth: "",

    // Professional Information
    position: "",
    yearsExperience: "",
    currentTitle: "",
    currentEmployer: "",
    expertise: [] as string[],

    // Portfolio & Profiles
    linkedin: "",
    portfolio: "",
    other: "",

    // Motivation & Availability
    motivation: "",
    greatFit: "",
    startDate: "",
    employmentType: "",

    // Consent
    accurateInfo: false,
    privacyPolicy: false,
    contactConsent: false,
  });

  const positions = [
    t("careerApp.pos.1"),
    t("careerApp.pos.2"),
    t("careerApp.pos.3"),
    t("careerApp.pos.4"),
    t("careerApp.pos.5"),
    t("careerApp.pos.6"),
    t("careerApp.pos.7"),
    t("careerApp.pos.8"),
    t("careerApp.pos.9"),
    t("careerApp.pos.10"),
  ];

  const expertiseAreas = [
    t("careerApp.exp.1"),
    t("careerApp.exp.2"),
    t("careerApp.exp.3"),
    t("careerApp.exp.4"),
    t("careerApp.exp.5"),
    t("careerApp.exp.6"),
    t("careerApp.exp.7"),
    t("careerApp.exp.8"),
    t("careerApp.exp.9"),
    t("careerApp.exp.10"),
    t("careerApp.exp.11"),
  ];

  const benefits = [
    {
      icon: Users,
      title: t("careerApp.benefit1Title"),
      description: t("careerApp.benefit1Desc"),
    },
    {
      icon: TrendingUp,
      title: t("careerApp.benefit2Title"),
      description: t("careerApp.benefit2Desc"),
    },
    {
      icon: Heart,
      title: t("careerApp.benefit3Title"),
      description: t("careerApp.benefit3Desc"),
    },
    {
      icon: Award,
      title: t("careerApp.benefit4Title"),
      description: t("careerApp.benefit4Desc"),
    },
  ];

  const values = [
    { icon: Shield, text: t("careerApp.value1") },
    { icon: Zap, text: t("careerApp.value2") },
    { icon: Heart, text: t("careerApp.value3") },
  ];

  const faqs = [
    { q: t("careerApp.faq1Q"), a: t("careerApp.faq1A") },
    { q: t("careerApp.faq2Q"), a: t("careerApp.faq2A") },
    { q: t("careerApp.faq3Q"), a: t("careerApp.faq3A") },
    { q: t("careerApp.faq4Q"), a: t("careerApp.faq4A") },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: (e.target as HTMLInputElement).checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleExpertiseToggle = (area: string) => {
    setFormData({
      ...formData,
      expertise: formData.expertise.includes(area)
        ? formData.expertise.filter(e => e !== area)
        : [...formData.expertise, area],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = Object.entries(formData)
      .filter(([, value]) => typeof value === "string" ? value.trim() : Array.isArray(value) && value.length)
      .map(([key, value]) => {
        const label = key === "expertise" ? "careerApp.expertise" : `careerApp.${key}`;
        const translated = t(label);
        return `${translated === label ? key.replace(/([A-Z])/g, " $1") : translated}: ${Array.isArray(value) ? value.join(", ") : value}`;
      })
      .concat("", emailText.attach)
      .join("\r\n");
    window.location.href = `${emailHref}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div style={{ backgroundColor: "#F5F8FF", minHeight: "100vh" }}>
      {/* Hero Section */}
      <div style={{ backgroundColor: "#0B1F3A", paddingTop: "6rem", paddingBottom: "4rem" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            style={{
              color: "#fff",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "1.5rem",
            }}
          >
            {t("careerApp.heroTitle")}
          </h1>
          <p
            className="max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.15rem", lineHeight: 1.6, marginBottom: "2rem" }}
          >
            {t("careerApp.heroSubtitle")}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Application Form */}
        <div
          className="rounded-2xl p-8 mb-12"
          style={{
            backgroundColor: "#fff",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <form onSubmit={handleSubmit}>
            {/* Section 1: Personal Information */}
            <div className="mb-10">
              <h2
                style={{
                  color: "#0B1F3A",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                {t("careerApp.section1Title")}
              </h2>
              <p style={{ color: "#64748B", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                {t("careerApp.section1Subtitle")}
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.fullName")} *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.email")} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.phone")} *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="country"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.country")} *
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    required
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.city")} *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="workAuth"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.workAuth")}
                  </label>
                  <input
                    type="text"
                    id="workAuth"
                    name="workAuth"
                    value={formData.workAuth}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                    placeholder={t("careerApp.placeholder.workAuth")}
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Professional Information */}
            <div className="mb-10">
              <h2
                style={{
                  color: "#0B1F3A",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                {t("careerApp.section2Title")}
              </h2>
              <p style={{ color: "#64748B", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                {t("careerApp.section2Subtitle")}
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="position"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.position")} *
                  </label>
                  <select
                    id="position"
                    name="position"
                    required
                    value={formData.position}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                  >
                    <option value="">{t("careerApp.pos.select")}</option>
                    {positions.map(pos => (
                      <option key={pos} value={pos}>{pos}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="yearsExperience"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.yearsExp")} *
                  </label>
                  <input
                    type="number"
                    id="yearsExperience"
                    name="yearsExperience"
                    required
                    min="0"
                    value={formData.yearsExperience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="currentTitle"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.currentTitle")}
                  </label>
                  <input
                    type="text"
                    id="currentTitle"
                    name="currentTitle"
                    value={formData.currentTitle}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="currentEmployer"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.currentEmployer")}
                  </label>
                  <input
                    type="text"
                    id="currentEmployer"
                    name="currentEmployer"
                    value={formData.currentEmployer}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-3 text-sm" style={{ color: "#0B1F3A", fontWeight: 500 }}>
                  {t("careerApp.expertise")}
                </label>
                <div className="flex flex-wrap gap-2">
                  {expertiseAreas.map(area => (
                    <button
                      key={area}
                      type="button"
                      onClick={() => handleExpertiseToggle(area)}
                      className="px-4 py-2 rounded-lg text-sm transition-all"
                      style={{
                        backgroundColor: formData.expertise.includes(area) ? "#00D4AA" : "#F5F8FF",
                        color: formData.expertise.includes(area) ? "#0B1F3A" : "#64748B",
                        border: `1px solid ${formData.expertise.includes(area) ? "#00D4AA" : "rgba(0,0,0,0.1)"}`,
                        fontWeight: formData.expertise.includes(area) ? 600 : 400,
                      }}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 3: Portfolio & Profiles */}
            <div className="mb-10">
              <h2
                style={{
                  color: "#0B1F3A",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                {t("careerApp.section3Title")}
              </h2>
              <p style={{ color: "#64748B", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                {t("careerApp.section3Subtitle")}
              </p>

              <div className="grid gap-4">
                <div>
                  <label
                    htmlFor="linkedin"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.linkedin")}
                  </label>
                  <input
                    type="url"
                    id="linkedin"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                    placeholder={t("careerApp.placeholder.linkedin")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="portfolio"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.portfolio")}
                  </label>
                  <input
                    type="url"
                    id="portfolio"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                    placeholder={t("careerApp.placeholder.portfolio")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="other"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.otherProfile")}
                  </label>
                  <input
                    type="url"
                    id="other"
                    name="other"
                    value={formData.other}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                    placeholder={t("careerApp.placeholder.other")}
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Documents */}
            <div className="mb-10">
              <h2
                style={{
                  color: "#0B1F3A",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                {t("careerApp.section4Title")}
              </h2>
              <p style={{ color: "#64748B", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                {emailText.attach}
              </p>

              <a href={emailHref} className="flex min-h-11 items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 bg-[#F5F8FF] p-6 text-center text-sm font-semibold text-event-navy underline underline-offset-4 hover:border-teal-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">
                <Mail size={21} className="shrink-0 text-teal-800" aria-hidden />
                <bdi>{applicationEmail}</bdi>
              </a>
            </div>

            {/* Section 5: Motivation & Availability */}
            <div className="mb-10">
              <h2
                style={{
                  color: "#0B1F3A",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                {t("careerApp.section5Title")}
              </h2>
              <p style={{ color: "#64748B", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                {t("careerApp.section5Subtitle")}
              </p>

              <div className="grid gap-4">
                <div>
                  <label
                    htmlFor="motivation"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.motivation")} *
                  </label>
                  <textarea
                    id="motivation"
                    name="motivation"
                    required
                    rows={4}
                    value={formData.motivation}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none resize-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                    placeholder={t("careerApp.motivationPlaceholder")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="greatFit"
                    className="block mb-2 text-sm"
                    style={{ color: "#0B1F3A", fontWeight: 500 }}
                  >
                    {t("careerApp.greatFit")}
                  </label>
                  <textarea
                    id="greatFit"
                    name="greatFit"
                    rows={4}
                    value={formData.greatFit}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg transition-all outline-none resize-none"
                    style={{
                      backgroundColor: "#F5F8FF",
                      border: "1px solid rgba(0,0,0,0.1)",
                      color: "#0B1F3A",
                    }}
                    placeholder={t("careerApp.greatFitPlaceholder")}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="startDate"
                      className="block mb-2 text-sm"
                      style={{ color: "#0B1F3A", fontWeight: 500 }}
                    >
                      {t("careerApp.startDate")}
                    </label>
                    <input
                      type="date"
                      id="startDate"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                      style={{
                        backgroundColor: "#F5F8FF",
                        border: "1px solid rgba(0,0,0,0.1)",
                        color: "#0B1F3A",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="employmentType"
                      className="block mb-2 text-sm"
                      style={{ color: "#0B1F3A", fontWeight: 500 }}
                    >
                      {t("careerApp.employmentType")}
                    </label>
                    <select
                      id="employmentType"
                      name="employmentType"
                      value={formData.employmentType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg transition-all outline-none"
                      style={{
                        backgroundColor: "#F5F8FF",
                        border: "1px solid rgba(0,0,0,0.1)",
                        color: "#0B1F3A",
                      }}
                    >
                      <option value="">{t("careerApp.emp.select")}</option>
                      <option value="full-time">{t("careerApp.emp.fullTime")}</option>
                      <option value="part-time">{t("careerApp.emp.partTime")}</option>
                      <option value="freelance">{t("careerApp.emp.freelance")}</option>
                      <option value="internship">{t("careerApp.emp.internship")}</option>
                      <option value="remote">{t("careerApp.emp.remote")}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 6: Consent */}
            <div className="mb-8">
              <h2
                style={{
                  color: "#0B1F3A",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  marginBottom: "1.5rem",
                }}
              >
                {t("careerApp.section6Title")}
              </h2>

              <div className="space-y-3">
                {[
                  { name: "accurateInfo", label: t("careerApp.consent1") },
                  { name: "privacyPolicy", label: t("careerApp.consent2") },
                  { name: "contactConsent", label: t("careerApp.consent3") },
                ].map(({ name, label }) => (
                  <label key={name} className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name={name}
                      required
                      checked={formData[name as keyof typeof formData] as boolean}
                      onChange={handleInputChange}
                      className="mt-1"
                      style={{ accentColor: "#00D4AA" }}
                    />
                    <span style={{ color: "#0B1F3A", fontSize: "0.9rem" }}>{label}</span>
                  </label>
                ))}
              </div>

              <div
                className="mt-4 p-3 rounded-lg flex items-center gap-2"
                style={{ backgroundColor: "rgba(0,212,170,0.1)" }}
              >
                <Shield size={16} style={{ color: "#00D4AA" }} />
                <p style={{ color: "#0B1F3A", fontSize: "0.8rem" }}>
                  {emailText.privacy}
                </p>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                className="flex-1 cursor-pointer px-8 py-4 rounded-xl transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
                style={{
                  backgroundColor: "#00D4AA",
                  color: "#0B1F3A",
                  fontWeight: 700,
                  fontSize: "1rem",
                }}
              >
                {emailText.submit}
              </button>
            </div>
          </form>
        </div>

        {/* Why Join Expatrum */}
        <div className="mb-12">
          <h2
            className="text-center mb-8"
            style={{
              color: "#0B1F3A",
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              fontWeight: 700,
            }}
          >
            {t("careerApp.whyJoinTitle")}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl p-6"
                  style={{
                    backgroundColor: "#fff",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center"
                    style={{ backgroundColor: "rgba(0,212,170,0.1)" }}
                  >
                    <Icon size={24} style={{ color: "#00D4AA" }} />
                  </div>
                  <h3 style={{ color: "#0B1F3A", fontWeight: 700, marginBottom: "0.5rem" }}>
                    {benefit.title}
                  </h3>
                  <p style={{ color: "#64748B", fontSize: "0.9rem", lineHeight: 1.6 }}>
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Company Values */}
        <div
          className="rounded-2xl p-8 mb-12"
          style={{
            backgroundColor: "#fff",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h2
            className="text-center mb-6"
            style={{
              color: "#0B1F3A",
              fontSize: "1.5rem",
              fontWeight: 700,
            }}
          >
            {t("careerApp.valuesTitle")}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.text} className="flex items-center gap-3">
                  <Icon size={20} style={{ color: "#00D4AA" }} />
                  <span style={{ color: "#0B1F3A", fontWeight: 600 }}>{value.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ */}
        <div
          className="rounded-2xl p-8"
          style={{
            backgroundColor: "#fff",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h2
            className="mb-6"
            style={{
              color: "#0B1F3A",
              fontSize: "1.5rem",
              fontWeight: 700,
            }}
          >
            {t("careerApp.faqTitle")}
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-lg overflow-hidden"
                style={{ border: "1px solid rgba(0,0,0,0.1)" }}
              >
                <button
                  onClick={() => setShowFAQ(showFAQ === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left transition-all"
                  style={{
                    backgroundColor: showFAQ === idx ? "#F5F8FF" : "#fff",
                  }}
                >
                  <span style={{ color: "#0B1F3A", fontWeight: 600 }}>{faq.q}</span>
                  <ChevronDown
                    size={20}
                    style={{
                      color: "#00D4AA",
                      transform: showFAQ === idx ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s",
                    }}
                  />
                </button>
                {showFAQ === idx && (
                  <div className="p-4 pt-0">
                    <p style={{ color: "#64748B", lineHeight: 1.6 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
