import { useState, useEffect } from "react";
import logoSquare from "./imports/1-1_jpg_.jpg";
import etapalwalaLogo from "./imports/m__1_.png";
import trainingJan2026 from "./imports/training_jan_2026.jpg";
import newspaperLaunchJan2026 from "./imports/newspaper_launch_jan_2026.png";

const NAV_LINKS = [
  { label: "Products", href: "#products" },
  { label: "News", href: "#news" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

const NEWS = [
  {
    date: "February 2026",
    category: "Milestone",
    title: "eTapalwala 2.0 Presented to District Offices",
    excerpt:
      "We demonstrated the expanded capabilities of eTapalwala 2.0 to multiple administrative divisions. 4+ major government client offices are looking forward to deploying the system.",
    image: etapalwalaLogo,
  },
  {
    date: "January 2026",
    category: "Media",
    title: "eTapalwala Featured in Dainik Shramik Lokrajya",
    excerpt:
      "Our official launch was featured in Dainik Shramik Lokrajya, highlighting the district administration's unique initiative to deliver quick updates directly to citizens on WhatsApp.",
    image: newspaperLaunchJan2026,
  },
  {
    date: "January 2026",
    category: "Training",
    title: "One-Day eTapalwala Training Program for Employees",
    excerpt:
      "Vitthu Connect conducted a comprehensive one-day training program for government staff, preparing them for smooth integration with the eTapalwala system.",
    image: trainingJan2026,
  },
];

const CAREERS = [
  {
    title: "Technology Consultant",
    type: "Consultant",
    location: "Remote / Maharashtra",
    desc: "Advise on technology decisions, system architecture, and integration with existing government platforms. Prior experience working with government IT projects is a plus.",
  },
  {
    title: "External Consultant",
    type: "Consultant",
    location: "Remote / On-site",
    desc: "Support project delivery, stakeholder engagement, and change management as we expand eTapalwala to new offices and districts.",
  },
  {
    title: "Internship",
    type: "Internship",
    location: "Nanded / Remote",
    desc: "Open to students and recent graduates across engineering, design, and business. Work on real problems alongside the core team. Duration and role tailored to your interests.",
  },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"v1" | "v2">("v1");
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget; // Store the reference synchronously!
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    object.access_key = "a8d77f51-82eb-4858-b3c7-5bd42cfa0bab";
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      });

      if (res.ok) {
        setFormStatus("success");
        form.reset(); // Reset using the stored reference!
      } else {
        let errMsg = "Something went wrong. Please try again.";
        try {
          const data = await res.json();
          errMsg = data.message || errMsg;
        } catch (jsonErr) {
          // Ignore JSON parse errors on failure
        }
        setFormStatus("error");
        setErrorMessage(errMsg);
      }
    } catch (err) {
      setFormStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#2D3748]">

      {/* NAV */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img src={logoSquare} alt="Vitthu Connect" className="h-9 w-9 rounded-lg object-cover" />
            <span
              style={{ fontFamily: "'Poppins', sans-serif" }}
              className={`text-[17px] lg:text-[19px] font-semibold tracking-tight transition-colors ${scrolled ? "text-[#2D3748]" : "text-white"}`}
            >
              Vitthu <span className={scrolled ? "text-[#2A6CB0]" : "text-[#F5A623]"}>Connect</span>
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className={`text-sm lg:text-base font-medium transition-colors ${
                    scrolled ? "text-[#4A5568] hover:text-[#2A6CB0]" : "text-white/90 hover:text-white"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="mailto:vitthuconnect@gmail.com"
                className={`text-sm lg:text-base font-semibold px-4 py-2 lg:px-5 lg:py-2.5 rounded-md transition-colors ${
                  scrolled
                    ? "bg-[#2A6CB0] text-white hover:bg-[#235A94]"
                    : "bg-white/15 border border-white/30 text-white hover:bg-white/25"
                }`}
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Get in Touch
              </a>
            </li>
          </ul>

          <button
            className={`md:hidden p-2 transition-colors ${scrolled ? "text-[#2D3748]" : "text-white"}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm font-medium text-[#4A5568] hover:text-[#2A6CB0]"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="top"
        className="relative pt-40 pb-32 px-6 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1E4F8C 0%, #2A6CB0 60%, #1a3f6e 100%)" }}
      >
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #F5A623 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
        />
        <div className="relative max-w-6xl mx-auto text-center">

          <h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 max-w-4xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Bringing Digital<br />
            <span className="text-[#F5A623]">Governance</span>
          </h1>
          <p className="text-lg lg:text-xl text-blue-100 leading-relaxed mb-10 max-w-2xl mx-auto">
            We design and build secure, scalable, and modern digital platforms that empower public administrations to deliver faster, transparent, and efficient governance.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-[#F5A623] text-[#2D3748] font-semibold px-6 py-3 rounded-md hover:bg-[#e09518] transition-colors text-sm"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Our Products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-medium px-6 py-3 rounded-md hover:bg-white/10 transition-colors text-sm"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span
              className="text-xs font-semibold tracking-widest uppercase text-[#F5A623]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Our Products
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3748] mt-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Built for Government. Ready for Scale.
            </h2>
            <p className="text-[#718096] mt-3 max-w-2xl text-sm md:text-base lg:text-lg">
              Designed around the real workflows of Indian government offices. Practical, reliable, and built to last.
            </p>
          </div>

          {/* Tab toggle */}
          <div className="flex gap-2 mb-8">
            {[
              { id: "v1", label: "eTapalwala 1.0" },
              { id: "v2", label: "eTapalwala 2.0" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as "v1" | "v2")}
                className={`px-5 py-2.5 rounded-md text-sm font-semibold transition-all ${
                  activeTab === t.id
                    ? "bg-[#2A6CB0] text-white shadow-sm"
                    : "bg-white text-[#4A5568] border border-gray-200 hover:border-[#2A6CB0] hover:text-[#2A6CB0]"
                }`}
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Product card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-10 md:p-14 flex flex-col md:flex-row gap-12 items-center">
              {/* Left: circular logo + badge */}
              <div className="flex flex-col items-center gap-5 shrink-0">
                <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-[#EDE8E3] shadow-md bg-[#b7e89f]">
                  <img
                    src={etapalwalaLogo}
                    alt="eTapalwala"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className={`text-xs font-semibold px-4 py-1.5 rounded-full ${
                    activeTab === "v1"
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {activeTab === "v1" ? "Active — Collector Office, Nanded" : "Coming Soon"}
                </span>
              </div>

              {/* Divider */}
              <div className="hidden md:block w-px self-stretch bg-gray-100" />

              {/* Right: description */}
              <div className="flex-1">
                <h3
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3748] mb-5"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {activeTab === "v1" ? "eTapalwala 1.0" : "eTapalwala 2.0"}
                </h3>

                {activeTab === "v1" ? (
                  <p className="text-[#718096] leading-relaxed mb-10 text-base lg:text-lg max-w-lg">
                    eTapalwala 1.0 is our dispatch management system, currently running at the Collector
                    Office in Nanded. It handles inward and outward correspondence digitally, replacing
                    paper registers and giving departments a clear view of their correspondence at any point.
                  </p>
                ) : (
                  <p className="text-[#718096] leading-relaxed mb-10 text-base lg:text-lg max-w-lg">
                    eTapalwala 2.0 is the next version we are working on. It will support larger setups
                    with multiple departments and offices, and will be easier to connect with the systems
                    government organizations already use.
                  </p>
                )}

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[#2A6CB0] text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-[#235A94] transition-colors text-sm"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {activeTab === "v1" ? "Learn More" : "Get Early Access"}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 px-6 bg-[#2A6CB0]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Why Vitthu Connect?
            </h2>
            <p className="text-blue-200 mt-3 text-sm md:text-base lg:text-lg">
              We understand government workflows because we were built around them.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                ),
                title: "Government-First Design",
                desc: "Every feature is shaped around how government offices actually work, not how a generic software product assumes they do.",
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                ),
                title: "Reliable and Secure",
                desc: "Our systems are built to stay up. Government services depend on consistent availability, and we take that seriously.",
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                ),
                title: "On-the-Ground Support",
                desc: "We are based in Maharashtra and work closely with each office we partner with, from setup to ongoing support.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white/10 rounded-xl p-7 border border-white/10">
                <div className="w-12 h-12 rounded-lg bg-[#F5A623] flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                <h3 className="text-lg lg:text-xl font-semibold text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  {item.title}
                </h3>
                <p className="text-blue-200 text-sm lg:text-base leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <span
              className="text-xs font-semibold tracking-widest uppercase text-[#F5A623]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Latest News
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3748] mt-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              What's Happening
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {NEWS.map((item, i) => (
              <article
                key={item.title}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full"
              >
                <div className="h-1.5" style={{ background: i % 3 === 0 ? "#2A6CB0" : i % 3 === 1 ? "#F5A623" : "#CBD5E0" }} />
                {item.image && (
                  <div className="h-48 w-full overflow-hidden border-b border-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-semibold bg-[#EBF4FF] text-[#2A6CB0] px-2 py-1 rounded">
                      {item.category}
                    </span>
                    <span className="text-xs text-[#A0AEC0]">{item.date}</span>
                  </div>
                  <h3
                    className="text-base md:text-lg lg:text-xl font-semibold text-[#2D3748] mb-3 leading-snug"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm lg:text-base text-[#718096] leading-relaxed flex-1">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS */}
      <section id="careers" className="py-24 px-6 bg-[#F0EDE8]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span
                className="text-xs font-semibold tracking-widest uppercase text-[#F5A623]"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Careers
              </span>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D3748] mt-2 mb-4"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Come Build With Us
              </h2>
              <p className="text-[#718096] text-sm md:text-base lg:text-lg leading-relaxed mb-6">
                We are a small team working on technology that goes directly into the hands of
                government staff. If you want work that is visible and meaningful, we would love to talk.
              </p>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#F5A623]" />
                  <span className="text-sm lg:text-base text-[#4A5568]">Work that has real impact on public services</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#F5A623]" />
                  <span className="text-sm lg:text-base text-[#4A5568]">Early team, room to grow with the company</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#F5A623]" />
                  <span className="text-sm lg:text-base text-[#4A5568]">Good pay for the right people</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {CAREERS.map((job) => (
                <div
                  key={job.title}
                  className="bg-white rounded-xl p-6 border border-gray-100 hover:border-[#2A6CB0] transition-colors group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3
                        className="font-semibold text-base md:text-lg lg:text-xl text-[#2D3748] group-hover:text-[#2A6CB0] transition-colors"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-2 mb-3">
                        <span className="text-xs bg-[#EBF4FF] text-[#2A6CB0] px-2.5 py-1 rounded font-medium">
                          {job.type}
                        </span>
                        <span className="text-xs bg-[#F7F5F2] text-[#718096] px-2.5 py-1 rounded">
                          {job.location}
                        </span>
                      </div>
                      <p className="text-sm lg:text-base text-[#718096] leading-relaxed">{job.desc}</p>
                    </div>
                    <a
                      href={`mailto:vitthuconnect@gmail.com?subject=Job Application: ${job.title}`}
                      className="shrink-0 text-xs font-semibold text-[#2A6CB0] border border-[#2A6CB0] px-3 py-1.5 rounded-md hover:bg-[#2A6CB0] hover:text-white transition-colors"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      Apply
                    </a>
                  </div>
                </div>
              ))}
              <p className="text-sm text-[#A0AEC0] pt-2">
                No open role that fits?{" "}
                <a href="mailto:vitthuconnect@gmail.com?subject=Job Inquiry - General Application" className="text-[#2A6CB0] hover:underline">
                  Write to us anyway.
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#2D3748] rounded-2xl p-10 md:p-16 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Want to digitize your office?
              </h2>
              <p className="text-gray-300 text-sm md:text-base lg:text-lg leading-relaxed mb-6">
                Whether you run a collector office, a municipal body, or another government setup,
                get in touch and we will walk you through what eTapalwala can do for you.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5A623] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <a href="mailto:vitthuconnect@gmail.com" className="text-gray-300 hover:text-white transition-colors text-sm">
                    vitthuconnect@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5A623] flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-gray-300 text-sm">Nanded, Maharashtra, India</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-lg px-4 py-3 lg:py-4 text-sm lg:text-base focus:outline-none focus:border-[#F5A623] transition-colors"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Email address"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-lg px-4 py-3 lg:py-4 text-sm lg:text-base focus:outline-none focus:border-[#F5A623] transition-colors"
              />
              <input
                type="text"
                name="organization"
                placeholder="Office or organization name"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-lg px-4 py-3 lg:py-4 text-sm lg:text-base focus:outline-none focus:border-[#F5A623] transition-colors"
              />
              <textarea
                name="message"
                required
                rows={3}
                placeholder="What do you need help with?"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-500 rounded-lg px-4 py-3 lg:py-4 text-sm lg:text-base focus:outline-none focus:border-[#F5A623] transition-colors resize-none"
              />
              <button
                type="submit"
                disabled={formStatus === "submitting"}
                className="w-full bg-[#F5A623] text-[#2D3748] font-semibold py-3 lg:py-4 rounded-lg hover:bg-[#e09518] transition-colors text-sm lg:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {formStatus === "submitting" ? "Sending..." : "Send Message"}
              </button>
              {formStatus === "success" && (
                <p className="text-sm text-green-400 mt-2 font-medium">Thank you! Your message has been sent successfully.</p>
              )}
              {formStatus === "error" && (
                <p className="text-sm text-red-400 mt-2 font-medium">{errorMessage}</p>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-[#1E2A3A] text-gray-400 py-10 px-6 lg:py-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <img src={logoSquare} alt="Vitthu Connect" className="h-8 w-8 lg:h-10 lg:w-10 rounded-lg object-cover opacity-90" />
              <span className="text-white font-semibold text-sm lg:text-base" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Vitthu Connect
              </span>
            </div>
            <div className="flex gap-4 items-center text-gray-400">
              <a href="https://www.linkedin.com/company/vitthuconnect/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61593716884652" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a href="mailto:vitthuconnect@gmail.com" className="hover:text-white transition-colors" aria-label="Email">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>
          <p className="text-xs lg:text-sm text-center">
            Copyright © 2026 Vitthu Connect. All rights reserved.
          </p>
          <div className="flex gap-6 lg:gap-10">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="text-xs lg:text-sm hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
