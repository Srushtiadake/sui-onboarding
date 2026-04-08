"use client";

import { useMemo, useState } from "react";

import { markChallengeComplete } from "@/lib/challengeProgress";
import { feedbackErr, feedbackOk } from "@/lib/simFeedbackStyles";

type StepTwoOptionId = "tabBar" | "dropdown" | "chips" | "splitButton" | "stepBar";

const CARD_DOCS_URL = "https://splunkui.splunk.com/Packages/react-ui/Card?section=overview";
const COMPONENTS_DOCS_URL = "https://splunkui.splunk.com/Packages/react-ui";

const STEP_TWO_OPTION_ORDER: { id: StepTwoOptionId; label: string; docsUrl: string }[] = [
  { id: "tabBar", label: "Tab Bar", docsUrl: "https://splunkui.splunk.com/Packages/react-ui/TabBar" },
  { id: "dropdown", label: "Dropdown", docsUrl: "https://splunkui.splunk.com/Packages/react-ui/Dropdown" },
  { id: "chips", label: "Chips", docsUrl: "https://splunkui.splunk.com/Packages/react-ui/Chip" },
  { id: "splitButton", label: "Split Button", docsUrl: "https://splunkui.splunk.com/Packages/react-ui/Button?section=develop" },
  { id: "stepBar", label: "Step Bar", docsUrl: "https://splunkui.splunk.com/Packages/react-ui/StepBar?section=develop" },
];

const CORRECT_IDS = new Set<StepTwoOptionId>(["tabBar", "dropdown", "chips"]);
const WRONG_IDS = new Set<StepTwoOptionId>(["splitButton", "stepBar"]);

function emptySelection(sel: Record<StepTwoOptionId, boolean>): boolean {
  return !STEP_TWO_OPTION_ORDER.some((o) => sel[o.id]);
}

function StepTwoOptionFeedbackBody({ id }: { id: StepTwoOptionId }) {
  switch (id) {
    case "tabBar":
      return (
        <div style={feedbackOk}>
          <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
          Ideal for switching between views or filtering dashboard context. Each tab represents a mutually exclusive filter state.{" "}
          <a href={COMPONENTS_DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
            View docs ↗
          </a>
        </div>
      );
    case "dropdown":
      return (
        <div style={feedbackOk}>
          <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
          Good for single-select filtering when space is limited. Clear affordance for selection.{" "}
          <a href={COMPONENTS_DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
            View docs ↗
          </a>
        </div>
      );
    case "chips":
      return (
        <div style={feedbackOk}>
          <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
          Good for compact filtering and selection by visible tokens; useful when users apply quick, multi-value filters.{" "}
          <a href="https://splunkui.splunk.com/Packages/react-ui/Chip" target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
            View docs ↗
          </a>
        </div>
      );
    case "splitButton":
      return (
        <div style={feedbackErr}>
          <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
          For triggering actions with variants — not for filtering content.
        </div>
      );
    case "stepBar":
      return (
        <div style={feedbackErr}>
          <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
          For showing progress through a sequence of steps — not for filtering.
        </div>
      );
    default:
      return null;
  }
}

export default function ComponentCapabilitiesSimulator() {
  const [step, setStep] = useState(0); // 0,1,2

  // Step 1 state
  const [stepOneAnswer, setStepOneAnswer] = useState<"yes" | "no" | null>(null);

  // Step 2 state
  const [stepTwoAnswer, setStepTwoAnswer] = useState<"yes" | "no" | null>(null);
  const [stepTwoSelected, setStepTwoSelected] = useState<Record<StepTwoOptionId, boolean>>({
    tabBar: false,
    dropdown: false,
    chips: false,
    splitButton: false,
    stepBar: false,
  });
  const [stepTwoOptionsSubmitted, setStepTwoOptionsSubmitted] = useState(false);

  const progress = useMemo(() => (step + 1) / 3, [step]);

  const stepTwoSelectedIds = useMemo(() => {
    return STEP_TWO_OPTION_ORDER.map((o) => o.id).filter((id) => stepTwoSelected[id]);
  }, [stepTwoSelected]);

  const stepTwoHasSelection = !emptySelection(stepTwoSelected);

  const stepTwoHasWrong = stepTwoHasSelection && stepTwoSelectedIds.some((id) => WRONG_IDS.has(id));
  const stepTwoHasCorrect = stepTwoHasSelection && stepTwoSelectedIds.some((id) => CORRECT_IDS.has(id));
  const stepTwoAllCorrectNoWrong = stepTwoHasSelection && stepTwoHasCorrect && !stepTwoHasWrong;

  const canGoNext = useMemo(() => {
    if (step === 0) return stepOneAnswer !== null;
    if (step === 1) return stepTwoOptionsSubmitted && stepTwoAllCorrectNoWrong;
    return false;
  }, [step, stepOneAnswer, stepTwoAllCorrectNoWrong, stepTwoOptionsSubmitted]);

  const onBack = () => {
    if (step === 0) return;
    setStep((s) => s - 1);
  };

  const onNext = () => {
    if (!canGoNext) return;
    setStep((s) => Math.min(2, s + 1));
  };

  const toggleStepTwoOption = (id: StepTwoOptionId) => {
    setStepTwoOptionsSubmitted(false);
    setStepTwoSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f2f4f7",
        color: "#333333",
        fontFamily:
          '"Splunk Platform Sans", "Proxima Nova", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <style>{`
        .sim * { box-sizing: border-box; }
        .focus:focus-visible { outline: 2px solid #1473e6; outline-offset: 2px; }
        .btn {
          border-radius: 4px;
          padding: 6px 16px;
          font-size: 14px;
          font-weight: 400;
          cursor: pointer;
          border: 1px solid #c3cbd4;
          background: #ffffff;
          color: #333333;
        }
        .btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .btn-primary {
          border-color: #1473e6;
          background: #1473e6;
          color: #ffffff;
        }
        .btn-primary:hover:not(:disabled) {
          background: #0f5ec4;
          border-color: #0f5ec4;
        }
        .btn-secondary:hover:not(:disabled) { background: #f2f4f7; }
      `}</style>

      <div style={{ maxWidth: 980, margin: "0 auto", padding: "20px 24px 40px" }}>
        <div style={{ marginBottom: 10, fontSize: 13, color: "#6b6b6b" }}>
          <a
            href="/onboarding"
            style={{ color: "#1473e6", textDecoration: "none" }}
            onClick={(e) => {
              e.preventDefault();
              window.location.href = "/onboarding";
            }}
          >
            Onboarding
          </a>
          {" › "}
          <span style={{ color: "#333333" }}>Understanding Component Capabilities</span>
        </div>

        <div style={{ marginBottom: 8, fontSize: 12, color: "#6b6b6b" }}>
          Step {step + 1} of 3
        </div>
        <div style={{ height: 4, background: "#c3cbd4", borderRadius: 2, overflow: "hidden", marginBottom: 14 }}>
          <div style={{ width: `${Math.max(5, progress * 100)}%`, height: "100%", background: "#1473e6" }} />
        </div>

        {step === 0 ? (
          <div>
            <h1 style={{ margin: "0 0 10px", fontSize: 18, fontWeight: 600, color: "#1a1a1a" }}>
              Step 1 — Clickable Cards
            </h1>
            <p style={{ margin: "0 0 14px", lineHeight: 1.6 }}>
              You are designing a page with cards and need to study some SUI card capabilities before you start.
            </p>

            <div
              style={{
                maxWidth: 760,
                background: "#ffffff",
                border: "1px solid #c3cbd4",
                borderRadius: 8,
                padding: 24,
                boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 700, color: "#1a1a1a", marginBottom: 6 }}>What is Splunk?</div>
              <div style={{ fontSize: 14, color: "#6b6b6b", marginBottom: 12 }}>Click to learn more</div>
              <div style={{ fontSize: 14, color: "#333333", lineHeight: 1.7 }}>
                Splunk Enterprise makes it simple to collect, analyze and act upon the untapped value of the big data generated by your
                technology infrastructure, security systems and business applications—giving you the insights to drive operational
                performance and business results.
              </div>

              {stepOneAnswer !== null ? (
                <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
                  <a href="#" style={{ color: "#1473e6", textDecoration: "underline", fontSize: 14 }} onClick={(e) => e.preventDefault()}>
                    Learn about Splunk Enterprise
                  </a>
                  <a href="#" style={{ color: "#1473e6", textDecoration: "underline", fontSize: 14 }} onClick={(e) => e.preventDefault()}>
                    View pricing
                  </a>
                  <a href="#" style={{ color: "#1473e6", textDecoration: "underline", fontSize: 14 }} onClick={(e) => e.preventDefault()}>
                    Read case studies
                  </a>
                  <div style={{ marginTop: 4, fontSize: 13, color: "#4a4a4a", lineHeight: 1.6 }}>
                    Clickable cards can navigate to a URL or perform an action. Multiple links can coexist within the card body for
                    different destinations.
                  </div>
                </div>
              ) : null}

              <div style={{ marginTop: 12, textAlign: "right", fontSize: 12, color: "#6b6b6b" }}>Splunk</div>
            </div>

            <p style={{ margin: "0 0 8px", fontWeight: 600 }}>
              You want to use this card but want to add more links to it. You&apos;re not sure if clickable cards support multiple links.
              Do you think clickable cards can contain multiple links?
            </p>
            <a href={CARD_DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6", textDecoration: "none" }}>
              View Card documentation ↗
            </a>

            <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
              <button type="button" className="btn btn-secondary focus" onClick={() => setStepOneAnswer("yes")}>
                Yes
              </button>
              <button type="button" className="btn btn-secondary focus" onClick={() => setStepOneAnswer("no")}>
                No
              </button>
            </div>

            <div style={{ minHeight: 44, marginTop: 10, fontSize: 13, lineHeight: 1.6 }}>
              {stepOneAnswer === "yes" ? (
                <div style={feedbackOk}>
                  <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                  Correct — a clickable card can contain multiple links.
                </div>
              ) : stepOneAnswer === "no" ? (
                <div style={feedbackErr}>
                  <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                  Actually, clickable cards can contain multiple links. Each link can navigate to a different URL or trigger a different
                  action.{" "}
                  <a href={CARD_DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
                    View Card documentation ↗
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div>
            <h1 style={{ margin: "0 0 10px", fontSize: 18, fontWeight: 600, color: "#1a1a1a" }}>
              Step 2 — Selectable Cards
            </h1>
            <p style={{ margin: "0 0 14px", lineHeight: 1.6 }}>
              Imagine you are building a dashboard. Clicking the &quot;Errors&quot; card should filter the entire dashboard — charts,
              tables, and logs — to show only errors.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 180px)", gap: 12, marginBottom: 14 }}>
              {["Errors", "Warnings", "Info Logs", "Debug"].map((label, idx) => {
                const selected = idx === 0;
                return (
                  <div
                    key={label}
                    style={{
                      background: "#ffffff",
                      border: `1px solid ${selected ? "#1473e6" : "#c3cbd4"}`,
                      borderRadius: 8,
                      padding: 12,
                      minHeight: 135,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a" }}>{label}</div>
                      <div style={{ fontSize: 14, color: selected ? "#1473e6" : "#6b6b6b" }}>{selected ? "◉" : "○"}</div>
                    </div>
                    <div style={{ fontSize: 12, color: "#6b6b6b", marginBottom: 6 }}>Card subtitle</div>
                    <div style={{ fontSize: 12, color: "#333333", lineHeight: 1.5 }}>Card body</div>
                    <div style={{ marginTop: 12, height: 4, borderRadius: 99, background: "#d9dfe6" }} />
                  </div>
                );
              })}
            </div>

            <div
              style={{
                background: "#f2f4f7",
                border: "1px solid #c3cbd4",
                borderRadius: 8,
                padding: 16,
                marginBottom: 14,
                maxWidth: 760,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Dashboard filtered to: Errors</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 78, marginBottom: 10 }}>
                {[36, 60, 24, 72, 48, 66].map((h, i) => (
                  <div key={i} style={{ width: 18, height: h, background: "#1473e6", borderRadius: 3 }} />
                ))}
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, marginBottom: 8 }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #c3cbd4", paddingBottom: 4 }}>Time</th>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #c3cbd4", paddingBottom: 4 }}>Level</th>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #c3cbd4", paddingBottom: 4 }}>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {["10:23", "10:45", "11:02"].map((t) => (
                    <tr key={t}>
                      <td style={{ paddingTop: 4 }}>{t}</td>
                      <td style={{ paddingTop: 4 }}>ERROR</td>
                      <td style={{ paddingTop: 4 }}>Payment API timeout</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ fontSize: 12, color: "#333333" }}>[ERROR] Payment API timeout 850ms</div>
            </div>

            <p style={{ margin: "0 0 8px", fontWeight: 600 }}>Is a selectable card the right component for this use case?</p>
            <a href={CARD_DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6", textDecoration: "none" }}>
              View Card documentation ↗
            </a>

            <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
              <button type="button" className="btn btn-secondary focus" onClick={() => setStepTwoAnswer("yes")}>
                Yes
              </button>
              <button type="button" className="btn btn-secondary focus" onClick={() => setStepTwoAnswer("no")}>
                No
              </button>
            </div>

            <div style={{ marginTop: 10, minHeight: 90, fontSize: 13, lineHeight: 1.6 }}>
              {stepTwoAnswer === "yes" ? (
                <div style={feedbackErr}>
                  <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                  Not quite — review the card documentation.{" "}
                  <a href={CARD_DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
                    View Card documentation ↗
                  </a>
                  <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.55 }}>
                    Cards that use selection as a mechanism to manipulate, filter, or change other components within the same context
                    should be avoided. Selectable cards are for selecting items, not for controlling other UI.
                  </div>
                </div>
              ) : stepTwoAnswer === "no" ? (
                <div style={feedbackOk}>
                  <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                  Correct — selectable cards should not be used to filter or control other components.
                </div>
              ) : null}
            </div>

            {stepTwoAnswer !== null ? (
              <div style={{ marginTop: 8 }}>
                <p style={{ margin: "0 0 8px", fontWeight: 600 }}>
                  What component would you use instead for this filtering functionality? Refer to the SUI component
                  documentation.
                </p>
                <a href={COMPONENTS_DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6", textDecoration: "none" }}>
                  Browse SUI components ↗
                </a>
                <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8, maxWidth: 420 }}>
                  {STEP_TWO_OPTION_ORDER.map(({ id, label, docsUrl }) => (
                    <label
                      key={id}
                      style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, cursor: "pointer", lineHeight: 1.5 }}
                    >
                      <input
                        type="checkbox"
                        checked={stepTwoSelected[id]}
                        onChange={() => toggleStepTwoOption(id)}
                        className="focus"
                        style={{ marginTop: 3, flexShrink: 0 }}
                      />
                      <span>
                        {label} |{" "}
                        <a href={docsUrl} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
                          Doc link ↗
                        </a>
                      </span>
                    </label>
                  ))}
                </div>
                <div style={{ marginTop: 10 }}>
                  <button
                    type="button"
                    className="btn btn-secondary focus"
                    onClick={() => setStepTwoOptionsSubmitted(true)}
                  >
                    Submit answer
                  </button>
                </div>

                {stepTwoOptionsSubmitted && emptySelection(stepTwoSelected) ? (
                  <div style={{ ...feedbackErr, marginTop: 12 }}>
                    <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                    Please select at least one option.
                  </div>
                ) : null}

                {stepTwoOptionsSubmitted && stepTwoHasSelection ? (
                  <div style={{ marginTop: 12, fontSize: 13, lineHeight: 1.6 }}>
                    {stepTwoHasWrong ? (
                      <div style={{ ...feedbackErr, marginBottom: 12 }}>
                        <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                        Some selections are not appropriate for this use case — review the explanations below.
                      </div>
                    ) : stepTwoAllCorrectNoWrong ? (
                      <div style={{ ...feedbackOk, marginBottom: 12 }}>
                        <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                        Good choices — these components are designed for filtering and view-switching.
                      </div>
                    ) : null}

                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {STEP_TWO_OPTION_ORDER.map(({ id, label }) => (
                        <div key={id}>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 4 }}>{label}</div>
                          <StepTwoOptionFeedbackBody id={id} />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {step === 2 ? (
          <div style={{ maxWidth: 760 }}>
            <h1 style={{ margin: "0 0 14px", fontSize: 24, fontWeight: 700, color: "#1a1a1a" }}>
              What to take away from this exercise
            </h1>

            {[
              "Always match the component to the interaction pattern, not just the visual appearance — two components can look similar but have very different semantic purposes",
              "When in doubt about a component's capabilities, the SUI documentation component page shows all variants, props, and usage guidance",
              "Before designing with a component, check its documentation for what it should and should not be used for — misuse creates confusing and inaccessible experiences",
            ].map((point, idx, arr) => (
              <div
                key={point}
                style={{
                  borderTop: "1px solid #e1e5eb",
                  borderBottom: idx === arr.length - 1 ? "1px solid #e1e5eb" : undefined,
                  paddingTop: 14,
                  paddingBottom: 14,
                }}
              >
                <span style={{ fontSize: 14, color: "#333333", lineHeight: 1.6 }}>• {point}</span>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-secondary focus"
              onClick={() => window.open(COMPONENTS_DOCS_URL, "_blank", "noopener,noreferrer")}
              style={{ marginTop: 16 }}
            >
              Explore SUI component documentation ↗
            </button>

            <div style={{ marginTop: 14 }}>
              <button
                type="button"
                className="btn btn-primary focus"
                onClick={() => {
                  markChallengeComplete("capabilities");
                  window.location.href = "/onboarding";
                }}
              >
                Finish
              </button>
            </div>
          </div>
        ) : null}

        {step < 2 ? (
          <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between" }}>
            <button type="button" className="btn btn-secondary focus" disabled={step === 0} onClick={onBack}>
              Back
            </button>
            <button type="button" className="btn btn-primary focus" disabled={!canGoNext} onClick={onNext}>
              Next
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}