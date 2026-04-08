"use client";

import { useEffect, useMemo, useState } from "react";

import { getCompletedChallengeCount, ONBOARDING_CHALLENGE_TOTAL } from "@/lib/challengeProgress";

type NavItem = { label: string; active?: boolean; href?: string };
type NavSection = { label: string; items: NavItem[] };

function IconSearch() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="#333333" strokeWidth="2" />
      <path d="M20 20l-3-3" stroke="#333333" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconSliders() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden>
      <line x1="4" y1="7" x2="20" y2="7" stroke="#333333" strokeWidth="2" strokeLinecap="round" />
      <circle cx="9" cy="7" r="2.5" stroke="#333333" strokeWidth="2" fill="#ffffff" />
      <line x1="4" y1="12" x2="20" y2="12" stroke="#333333" strokeWidth="2" strokeLinecap="round" />
      <circle cx="15" cy="12" r="2.5" stroke="#333333" strokeWidth="2" fill="#ffffff" />
      <line x1="4" y1="17" x2="20" y2="17" stroke="#333333" strokeWidth="2" strokeLinecap="round" />
      <circle cx="9" cy="17" r="2.5" stroke="#333333" strokeWidth="2" fill="#ffffff" />
    </svg>
  );
}

export default function SUIDocLayout() {
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const sync = () => setCompletedCount(getCompletedChallengeCount());
    sync();
    window.addEventListener("focus", sync);
    return () => window.removeEventListener("focus", sync);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem("sui_onboarding_celebrate_v1") === "1") {
        sessionStorage.removeItem("sui_onboarding_celebrate_v1");
        void import("canvas-confetti").then(({ default: confetti }) => {
          confetti({
            particleCount: 110,
            spread: 72,
            origin: { y: 0.58 },
            zIndex: 9999,
          });
          window.setTimeout(() => {
            confetti({
              particleCount: 70,
              spread: 100,
              origin: { y: 0.68 },
              zIndex: 9999,
            });
          }, 220);
        });
      }
    } catch {
      /* ignore */
    }
  }, []);

  const progressPct =
    ONBOARDING_CHALLENGE_TOTAL > 0
      ? Math.min(100, Math.max(2, (completedCount / ONBOARDING_CHALLENGE_TOTAL) * 100))
      : 2;

  const navSections: NavSection[] = useMemo(
    () => [
      {
        label: "Splunk UI Design System",
        items: [
          { label: "Overview", href: "#" },
          { label: "Onboarding", active: true, href: "/" },
        ],
      },
      {
        label: "Foundations",
        items: [],
      },
      {
        label: "Accessibility",
        items: [
          { label: "Overview", href: "#" },
          { label: "Color", href: "#" },
          { label: "Data visualizations", href: "#" },
          { label: "Keyboard", href: "#" },
          { label: "Non-text content", href: "#" },
        ],
      },
    ],
    [],
  );

  const footerLinks = [
    "Sitemap",
    "Privacy",
    "Website Terms of Use",
    "Splunk Licensing Terms",
    "Export Control",
    "Modern Slavery Statement",
  ];

  return (
    <div
      style={{
        fontFamily:
          '"Splunk Platform Sans", "Proxima Nova", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        background: "#f2f4f7",
        color: "#333333",
        fontSize: 14,
        fontWeight: 400,
        lineHeight: 1.5,
        minHeight: "100vh",
      }}
    >
      <style>{`
        .sui * { box-sizing: border-box; }
        .sui a { color: #1473e6; text-decoration: none; }
        .sui a:hover { text-decoration: underline; }
        .sui-focus:focus-visible { outline: 2px solid #1473e6; outline-offset: 2px; }
        .sui-sidebar-nav a { text-decoration: none; }
        .sui-sidebar-nav a:hover { text-decoration: none; }
        .sui-iconbtn {
          border: none;
          background: transparent;
          padding: 0;
          margin: 0;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      <div className="sui">
        <header
          style={{
            width: "100%",
            height: 48,
            background: "#ffffff",
            borderBottom: "1px solid #c3cbd4",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: 8,
              flex: 1,
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 18,
                fontWeight: 700,
                color: "#1a1a1a",
                whiteSpace: "nowrap",
              }}
            >
              splunk&gt;ui
            </div>

            <nav
              aria-label="Primary"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                height: 48,
              }}
            >
              {[
                { label: "Design System", active: true },
                { label: "Toolkits", active: false },
                { label: "Packages", active: false },
              ].map((t) => (
                <a
                  key={t.label}
                  className="sui-focus"
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    height: 48,
                    padding: "0 16px",
                    fontSize: 14,
                    fontWeight: 400,
                    color: t.active ? "#1473e6" : "#333333",
                    borderBottom: t.active ? "2px solid #1473e6" : "2px solid transparent",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!t.active) (e.currentTarget as HTMLAnchorElement).style.color = "#1473e6";
                  }}
                  onMouseLeave={(e) => {
                    if (!t.active) (e.currentTarget as HTMLAnchorElement).style.color = "#333333";
                  }}
                >
                  {t.label}
                </a>
              ))}
            </nav>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
            <button type="button" className="sui-iconbtn sui-focus" aria-label="Search">
              <IconSearch />
            </button>
            <button type="button" className="sui-iconbtn sui-focus" aria-label="Filter">
              <IconSliders />
            </button>
          </div>
        </header>

        <div style={{ display: "flex", minHeight: "calc(100vh - 48px)", background: "#f2f4f7" }}>
          <aside
            aria-label="Sidebar"
            style={{
              width: 220,
              flexShrink: 0,
              background: "#f2f4f7",
              padding: "16px 0 32px",
            }}
            className="sui-sidebar-nav"
          >
            {navSections.map((section, sectionIndex) => {
              const isAccessibility = section.label === "Accessibility";
              return (
                <div
                  key={section.label}
                  style={{
                    marginBottom: 4,
                    marginTop: sectionIndex === 0 ? 0 : 24,
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#1a1a1a",
                      padding: "8px 20px 10px",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {section.label}
                  </div>
                  <div>
                    {section.items.map((item) => {
                      const isActive = !!item.active;
                      const indentPad = isAccessibility ? 28 : 20;
                      if (isActive) {
                        const activeLabelPadLeft = isAccessibility ? 24 : 16;
                        return (
                          <a
                            key={item.label}
                            className="sui-focus"
                            href={item.href ?? "#"}
                            onClick={(e) => {
                              if (item.label === "Onboarding") return;
                              e.preventDefault();
                            }}
                            style={{
                              display: "flex",
                              alignItems: "stretch",
                              margin: "4px 12px",
                              borderRadius: 8,
                              overflow: "hidden",
                              background: "#e8eaed",
                              fontSize: 14,
                              cursor: "pointer",
                              textDecoration: "none",
                              outlineOffset: 2,
                            }}
                          >
                            <span
                              style={{
                                width: 4,
                                flexShrink: 0,
                                background: "#1473e6",
                              }}
                              aria-hidden
                            />
                            <span
                              style={{
                                flex: 1,
                                padding: `10px 14px 10px ${activeLabelPadLeft}px`,
                                color: "#1a1a1a",
                                fontWeight: 600,
                                lineHeight: 1.35,
                              }}
                            >
                              {item.label}
                            </span>
                          </a>
                        );
                      }
                      return (
                        <a
                          key={item.label}
                          className="sui-focus"
                          href={item.href ?? "#"}
                          onClick={(e) => {
                            if (item.label === "Onboarding") return;
                            e.preventDefault();
                          }}
                          style={{
                            display: "block",
                            margin: "2px 12px",
                            padding: `8px 14px 8px ${indentPad}px`,
                            fontSize: 14,
                            cursor: "pointer",
                            color: "#1473e6",
                            background: "transparent",
                            fontWeight: 400,
                            textDecoration: "none",
                            borderRadius: 8,
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0, 0, 0, 0.04)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                          }}
                        >
                          {item.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </aside>

          <main
            style={{
              flex: 1,
              background: "#f2f4f7",
              padding: "40px 48px",
              minHeight: "100vh",
            }}
          >
            <div style={{ maxWidth: 900 }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#1a1a1a",
                  marginBottom: 8,
                }}
              >
                Learn by Building with SUI
              </h1>

              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  color: "#6b6b6b",
                  lineHeight: 1.6,
                  marginBottom: 24,
                }}
              >
                Explore how SUI works in practice through interactive tasks that reinforce design system thinking.
              </p>

              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #c3cbd4",
                  borderRadius: 8,
                  padding: "16px 20px",
                  marginBottom: 24,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#1a1a1a",
                  }}
                >
                  You completed {completedCount} / {ONBOARDING_CHALLENGE_TOTAL} tasks this session
                </p>
                <p style={{ margin: "4px 0 0", fontSize: 12, color: "#6b6b6b", lineHeight: 1.4 }}>
                  This space is yours to practice without pressure.
                </p>
                <div
                  style={{
                    marginTop: 12,
                    height: 6,
                    borderRadius: 3,
                    background: "#e1e5eb",
                    overflow: "hidden",
                    width: "100%",
                  }}
                  role="progressbar"
                  aria-valuenow={completedCount}
                  aria-valuemin={0}
                  aria-valuemax={ONBOARDING_CHALLENGE_TOTAL}
                  aria-label="Session challenge progress"
                >
                  <div
                    style={{
                      width: `${progressPct}%`,
                      height: "100%",
                      borderRadius: 3,
                      background: "linear-gradient(to right, #4b0082, #7b2ff7, #a855f7)",
                      transition: "width 0.35s ease",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "#1a1a1a",
                  marginBottom: 20,
                }}
              >
                Practice Common Design System Tasks
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: 20,
                }}
              >
                {[
                  {
                    title: "Applying Design Tokens",
                    scenario: "Apply token categories and validate accessibility through real UI decisions.",
                    skills: ["Token categories", "Accessibility validation", "Contrast checking"],
                    onClick: () => {
                      window.location.href = "/";
                    },
                  },
                  {
                    title: "Understanding Component Capabilities",
                    scenario: "Choose components based on use case and interaction type, not visuals.",
                    skills: ["Component selection", "Use case analysis", "Interaction patterns"],
                    onClick: () => {
                      window.location.href = "/component-capabilities";
                    },
                  },
                  {
                    title: "API Exploration",
                    scenario: "Explore component APIs and select the right props for specific functionality.",
                    skills: ["API understanding", "Prop selection", "Component configuration"],
                    onClick: () => {
                      window.location.href = "/api-exploration";
                    },
                  },
                  {
                    title: "Designing using CRUD",
                    scenario: "Design an interface to edit contact details using CRUD patterns.",
                    skills: ["CRUD workflows", "Update patterns", "User flow design"],
                    onClick: () => {
                      window.location.href = "/crud";
                    },
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    style={{
                      background: "#ffffff",
                      border: "1px solid #c3cbd4",
                      borderRadius: 8,
                      padding: 24,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: "#1a1a1a", marginBottom: 12 }}>{c.title}</div>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: "#6b6b6b",
                          letterSpacing: "0.8px",
                          textTransform: "uppercase",
                          marginBottom: 4,
                        }}
                      >
                        Scenario
                      </div>
                      <div style={{ fontSize: 14, color: "#333333", lineHeight: 1.5, marginBottom: 16 }}>{c.scenario}</div>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: "#6b6b6b",
                          letterSpacing: "0.8px",
                          textTransform: "uppercase",
                          marginBottom: 4,
                        }}
                      >
                        Skills Learned
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                        {c.skills.map((skill) => (
                          <span
                            key={`${c.title}-${skill}`}
                            style={{
                              background: "#f2f4f7",
                              border: "1px solid #c3cbd4",
                              borderRadius: 20,
                              padding: "4px 12px",
                              fontSize: 13,
                              color: "#333333",
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="sui-focus"
                      onClick={c.onClick}
                      style={{
                        width: "100%",
                        background: "#ffffff",
                        border: "1px solid #1a1a1a",
                        borderRadius: 6,
                        padding: 10,
                        fontSize: 15,
                        fontWeight: 600,
                        color: "#1a1a1a",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "#f2f4f7";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "#ffffff";
                      }}
                    >
                      Start Challenge
                    </button>
                  </div>
                ))}
              </div>

              <footer style={{ marginTop: 48 }}>
                <div style={{ fontSize: 12, color: "#1473e6" }}>
                  {footerLinks.map((l, idx) => (
                    <span key={l}>
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        {l}
                      </a>
                      {idx < footerLinks.length - 1 ? <span style={{ color: "#6b6b6b" }}> {" | "} </span> : null}
                    </span>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: "#6b6b6b", marginTop: 8 }}>
                  © 2005-2026 Splunk LLC. All rights reserved.
                </div>
                <div style={{ fontSize: 11, color: "#a8b0b8", marginTop: 4, lineHeight: 1.6 }}>
                  Splunk, Splunk&gt;, Turn Data Into Doing, Data-to-Everything, and D2E are trademarks or registered trademarks
                  of Splunk LLC in the United States and other countries. All other brand names, product names, or trademarks
                  belong to their respective owners.
                </div>
              </footer>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}