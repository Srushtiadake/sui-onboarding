"use client";

import { useMemo, useState } from "react";

import { markChallengeComplete } from "@/lib/challengeProgress";
import { feedbackErr, feedbackOk } from "@/lib/simFeedbackStyles";

type StepOneTarget = "background" | "title" | "icon";
type StepTwoChoice = "text" | "background" | null;

const DOCS_URL = "https://splunkui.splunk.com/Packages/themes/Variables";
const PRIMARY_BG = "#0264d7";

const STEP_ONE_DATA: Record<
  StepOneTarget,
  {
    heading: string;
    correctToken: string;
    hex: string;
    hint: string;
    wrongCategory: "Background tokens" | "Action color";
  }
> = {
  background: {
    heading: "Card Background",
    correctToken: "backgroundColorSection",
    hex: "#ffffff",
    hint: "Look under Background tokens on the tokens page. This card uses the Light UI Mode.",
    wrongCategory: "Background tokens",
  },
  title: {
    heading: "Card Title",
    correctToken: "contentColorDefault",
    hex: "#2c2c2c",
    hint: "Look under Typography > Content colors. Use the token from the Light UI Mode set.",
    wrongCategory: "Background tokens",
  },
  icon: {
    heading: "Edit Icon",
    correctToken: "actionColorContentSecondary",
    hex: "#2c2c2c",
    hint: "Look under Interactive token colours → Content. Icons use the same content token as text in Light UI Mode.",
    wrongCategory: "Action color",
  },
};

export default function OnboardingSimulator() {
  const [step, setStep] = useState(0); // 0,1,2
  const [subStep, setSubStep] = useState(0); // step 1 sub-steps: 0..2

  const [stepOneInput, setStepOneInput] = useState<Record<StepOneTarget, string>>({
    background: "",
    title: "",
    icon: "",
  });
  const [showCorrectToken, setShowCorrectToken] = useState<Record<StepOneTarget, boolean>>({
    background: false,
    title: false,
    icon: false,
  });

  const onStepOneInputChange = (target: StepOneTarget, value: string) => {
    setStepOneInput((prev) => ({ ...prev, [target]: value }));
    setShowCorrectToken((prev) => ({ ...prev, [target]: false }));
  };

  const [stepTwoChoice, setStepTwoChoice] = useState<StepTwoChoice>(null);
  const [stepTwoInput, setStepTwoInput] = useState("");

  const targets: StepOneTarget[] = ["background", "title", "icon"];
  const currentTarget = targets[subStep];
  const currentMeta = STEP_ONE_DATA[currentTarget];

  const normalize = (v: string) => v.trim();

  const isStepOneCorrect = (target: StepOneTarget) =>
    normalize(stepOneInput[target]) === STEP_ONE_DATA[target].correctToken;

  const currentStepOneCorrect = isStepOneCorrect(currentTarget);
  const currentStepOneHasInput = normalize(stepOneInput[currentTarget]).length > 0;
  const currentStepOneWrong = currentStepOneHasInput && !currentStepOneCorrect;
  const allStepOneCorrect = targets.every((t) => isStepOneCorrect(t));

  const stepTwoCorrect = normalize(stepTwoInput) === "actionColorContentPrimary";
  const stepTwoHasInput = normalize(stepTwoInput).length > 0;

  const canGoNext = useMemo(() => {
    if (step === 0) return currentStepOneCorrect;
    if (step === 1) return stepTwoChoice === "text" && stepTwoCorrect;
    return false;
  }, [step, currentTarget, currentStepOneCorrect, stepTwoChoice, stepTwoCorrect]);

  const progress = useMemo(() => {
    if (step === 0) return (subStep + 1) / 5;
    if (step === 1) return 4 / 5;
    return 1;
  }, [step, subStep]);

  const cardBackground = (() => {
    if (isStepOneCorrect("background")) return "#ffffff";
    return "#e0e0e0";
  })();

  const cardTitleColor = (() => {
    if (isStepOneCorrect("title")) return "#2c2c2c";
    return "#888888";
  })();

  const editIconColor = (() => {
    if (isStepOneCorrect("icon")) return "#2c2c2c";
    return "#bbbbbb";
  })();

  const menuIconColor = (() => {
    if (isStepOneCorrect("icon")) return "#2c2c2c";
    return "#bbbbbb";
  })();

  const primaryButtonTextColor = stepTwoChoice === "text" && stepTwoCorrect ? "#ffffff" : "#878787";

  const outlineStyle = (active: boolean) =>
    active
      ? ({
          outline: "2px dashed #1473e6",
          outlineOffset: 2,
          animation: "pulse 1.4s ease-in-out infinite",
        } as const)
      : undefined;

  const backgroundOutlineStyle =
    step === 0 && currentTarget === "background"
      ? ({
          outline: `2px dashed ${currentStepOneWrong ? "#d41f1f" : "#1473e6"}`,
          outlineOffset: 2,
          animation: "pulse 1.4s ease-in-out infinite",
        } as const)
      : undefined;

  const onBack = () => {
    if (step === 0) {
      if (subStep > 0) setSubStep((s) => s - 1);
      return;
    }
    if (step === 1) {
      setStep(0);
      setSubStep(2);
      return;
    }
  };

  const onNext = () => {
    if (!canGoNext) return;

    if (step === 0) {
      if (subStep < 2) {
        setSubStep((s) => s + 1);
      } else if (allStepOneCorrect) {
        setStep(1);
      }
      return;
    }

    if (step === 1) {
      setStep(2);
    }
  };

  const takeawayPoints = [
    "The tokens page is your source of truth — use the eye icon to check contrast before shipping.",
    "Always check which UI pattern (Light vs Dark) you are designing for before picking a token.",
    "SUI tokens carry semantic meaning — the goal is not visual correctness but system compliance and accessibility.",
    "Familiarise yourself with token categories and subcategories — especially under Colors: Background (surface/elevation), Action (interactive states), Border (dividers/outlines), Interactive (focus/hover/active) — knowing which category to reach for first saves time and prevents semantic misuse.",
    "When reviewing a design, contrast and semantic token misuse are the two most common issues to catch.",
  ];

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
        @keyframes pulse {
          0% { outline-color: rgba(20,115,230,0.45); }
          50% { outline-color: rgba(20,115,230,1); }
          100% { outline-color: rgba(20,115,230,0.45); }
        }
      `}</style>

      <div className="sim" style={{ maxWidth: 920, margin: "0 auto", padding: "20px 24px 40px" }}>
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
          <span style={{ color: "#333333" }}>Applying Design Tokens</span>
        </div>

        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 5,
            background: "#f2f4f7",
            paddingBottom: 12,
          }}
        >
          <div style={{ fontSize: 12, color: "#6b6b6b", marginBottom: 8 }}>
            Step {step + 1} of 3
            {step === 0 ? ` · Sub-step ${subStep + 1} of 3` : ""}
          </div>
          <div style={{ height: 4, background: "#c3cbd4", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ width: `${Math.max(5, progress * 100)}%`, height: "100%", background: "#1473e6" }} />
          </div>
        </div>

        {step === 0 ? (
          <>
            <h1 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 10px", color: "#1a1a1a" }}>
              Step 1 — Apply tokens to a lo-fi wireframe
            </h1>
            <p style={{ margin: "0 0 6px", lineHeight: 1.7 }}>
              Your designer has handed you this lo-fi wireframe. Apply the correct SUI design tokens to the highlighted
              elements to transform it into a production-ready SUI card component.
            </p>
            <p style={{ margin: "0 0 16px", fontSize: 11, color: "#6b6b6b" }}>
              Note: in real projects, always use components from the Figma library or SUI MCP directly — don&apos;t
              build from scratch.
            </p>
          </>
        ) : null}

        {step === 1 ? (
          <>
            <h1 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 10px", color: "#1a1a1a" }}>
              Step 2 — Accessibility contrast check
            </h1>
            <p style={{ margin: "0 0 14px", lineHeight: 1.6 }}>
              You notice the primary button has different styling and is not readable. Check the contrast and correct
              the token.
            </p>
          </>
        ) : null}

        {step < 2 ? (
          <>
            <div
              style={{
                background: cardBackground,
                borderRadius: 6,
                padding: 20,
                border: "none",
                boxShadow: "none",
                maxWidth: 620,
                ...(backgroundOutlineStyle ?? {}),
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div
                  style={{
                    ...(step === 0 && currentTarget === "title" ? outlineStyle(true) : {}),
                    color: cardTitleColor,
                    fontSize: 18,
                    fontWeight: 600,
                  }}
                >
                  Card title
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      ...(step === 0 && currentTarget === "icon" ? outlineStyle(true) : {}),
                      color: editIconColor,
                      fontSize: 16,
                      lineHeight: 1,
                    }}
                    aria-label="Edit icon"
                  >
                    ✎
                  </div>
                  <div style={{ color: menuIconColor, fontSize: 16, lineHeight: 1 }} aria-label="Menu icon">
                    ⋮
                  </div>
                </div>
              </div>

              <div style={{ color: "#8f8f8f", marginTop: 8, fontSize: 14 }}>A description line</div>

              <div
                style={{
                  marginTop: 14,
                  background: "#ffd3de",
                  color: "#8a5260",
                  textAlign: "center",
                  padding: "20px 12px",
                  borderRadius: 4,
                  fontSize: 13,
                }}
              >
                Instance Slot
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 14 }}>
                <button
                  type="button"
                  style={{
                    border: "1px solid #c3cbd4",
                    background: "#ffffff",
                    color: "#333333",
                    borderRadius: 4,
                    padding: "6px 14px",
                    fontSize: 14,
                  }}
                >
                  Label
                </button>
                <button
                  type="button"
                  style={{
                    ...(step === 1 ? outlineStyle(true) : {}),
                    border: `1px solid ${PRIMARY_BG}`,
                    background: PRIMARY_BG,
                    color: primaryButtonTextColor,
                    borderRadius: 4,
                    padding: "6px 14px",
                    fontSize: 14,
                  }}
                >
                  Label
                </button>
              </div>
            </div>

            {step === 0 ? (
              <div style={{ marginTop: 16 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a", marginBottom: 8 }}>
                  {currentMeta.heading}
                </div>

                <a
                  href={DOCS_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#1473e6", textDecoration: "none" }}
                >
                  View token docs ↗
                </a>

                <p style={{ margin: "10px 0", lineHeight: 1.6 }}>
                  <strong>Hint:</strong> {currentMeta.hint}
                </p>

                <input
                  value={stepOneInput[currentTarget]}
                  onChange={(e) => onStepOneInputChange(currentTarget, e.target.value)}
                  placeholder="Type token name"
                  style={{
                    width: "100%",
                    maxWidth: 420,
                    border: "1px solid #c3cbd4",
                    borderRadius: 4,
                    padding: "8px 10px",
                    fontSize: 14,
                    background: "#ffffff",
                  }}
                />

                <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {currentStepOneWrong ? (
                    <button
                      type="button"
                      onClick={() => setShowCorrectToken((prev) => ({ ...prev, [currentTarget]: true }))}
                      style={{
                        border: "1px solid #c3cbd4",
                        background: "#ffffff",
                        borderRadius: 4,
                        padding: "8px 14px",
                        fontSize: 14,
                        cursor: "pointer",
                      }}
                    >
                      Show correct token
                    </button>
                  ) : null}
                </div>

                <div style={{ minHeight: 48, marginTop: 10, fontSize: 13, lineHeight: 1.6 }}>
                  {currentStepOneCorrect ? (
                    <div style={feedbackOk}>
                      <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                      Correct — {currentMeta.correctToken} ({currentMeta.hex})
                    </div>
                  ) : currentStepOneWrong ? (
                    <>
                      <div style={feedbackErr}>
                        <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                        Incorrect token. Check the {currentMeta.wrongCategory} category in the SUI documentation to find the right token.{" "}
                        <a href={DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
                          View token docs
                        </a>
                      </div>
                      {showCorrectToken[currentTarget] ? (
                        <div style={{ ...feedbackOk, marginTop: 8 }}>
                          <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                          Correct token: {currentMeta.correctToken} ({currentMeta.hex})
                        </div>
                      ) : null}
                    </>
                  ) : null}
                </div>
              </div>
            ) : null}

            {step === 1 ? (
              <div style={{ marginTop: 16, maxWidth: 760 }}>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 2,
                        border: "1px solid #c3cbd4",
                        background: PRIMARY_BG,
                      }}
                    />
                    <div style={{ fontSize: 12, color: "#333333" }}>
                      Background token: actionColorBackgroundPrimary
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 2,
                        border: "1px solid #c3cbd4",
                        background: "#878787",
                      }}
                    />
                    <div style={{ fontSize: 12, color: "#333333" }}>
                      Text token: actionColorContentSecondaryDisabled
                    </div>
                  </div>
                </div>

                <p style={{ margin: "0 0 10px", lineHeight: 1.6 }}>
                  Hint: find the background and text token for the button{" "}
                  <a href={DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
                    (open docs)
                  </a>{" "}
                  → click the 👁 eye icon on the token and verify contrast details.
                </p>

                <p style={{ margin: "0 0 8px" }}>Which of these 2 tokens needs to be updated?</p>
                <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                  <button
                    type="button"
                    onClick={() => {
                      setStepTwoChoice("text");
                      setStepTwoInput("");
                    }}
                    style={{
                      border: "1px solid #c3cbd4",
                      background: "#ffffff",
                      borderRadius: 4,
                      padding: "6px 12px",
                      cursor: "pointer",
                    }}
                  >
                    Button text color token
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStepTwoChoice("background");
                      setStepTwoInput("");
                    }}
                    style={{
                      border: "1px solid #c3cbd4",
                      background: "#ffffff",
                      borderRadius: 4,
                      padding: "6px 12px",
                      cursor: "pointer",
                    }}
                  >
                    Button background color token
                  </button>
                </div>

                {stepTwoChoice === "background" ? (
                  <div style={{ ...feedbackErr, marginTop: 10 }}>
                    <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                    Not quite — the background color is correct SUI primary. The issue is with the text color token.
                  </div>
                ) : null}

                {stepTwoChoice === "text" ? (
                  <>
                    <p style={{ margin: "0 0 8px" }}>What token should replace it?</p>
                    <input
                      value={stepTwoInput}
                      onChange={(e) => setStepTwoInput(e.target.value)}
                      placeholder="Type token name"
                      style={{
                        width: "100%",
                        maxWidth: 420,
                        border: "1px solid #c3cbd4",
                        borderRadius: 4,
                        padding: "8px 10px",
                        fontSize: 14,
                        background: "#ffffff",
                      }}
                    />
                    <div style={{ minHeight: 28, marginTop: 10, fontSize: 13 }}>
                      {stepTwoCorrect ? (
                        <div style={feedbackOk}>
                          <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                          actionColorContentPrimary (#ffffff) — white text on #0264d7 gives 4.6:1 contrast, passes WCAG AA
                        </div>
                      ) : stepTwoHasInput ? (
                        <div style={feedbackErr}>
                          <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                          Correct token: actionColorContentPrimary (#ffffff) ·{" "}
                          <a href={DOCS_URL} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
                            View token docs
                          </a>
                        </div>
                      ) : null}
                    </div>
                  </>
                ) : null}
              </div>
            ) : null}
          </>
        ) : null}

        {step === 2 ? (
          <div style={{ maxWidth: 760 }}>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1a1a1a", margin: "0 0 16px" }}>
              What to take away from this exercise
            </h1>

            <div>
              {takeawayPoints.map((point, idx) => (
                <div
                  key={`takeaway-${idx}`}
                  style={{
                    borderTop: "1px solid #e1e5eb",
                    borderBottom: idx === takeawayPoints.length - 1 ? "1px solid #e1e5eb" : undefined,
                    paddingTop: 14,
                    paddingBottom: 14,
                  }}
                >
                  <span style={{ fontSize: 14, color: "#333333", lineHeight: 1.6 }}>
                    • {point}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.open(DOCS_URL, "_blank", "noopener,noreferrer")}
              style={{
                border: "1px solid #1a1a1a",
                background: "#ffffff",
                color: "#1a1a1a",
                borderRadius: 4,
                padding: "8px 16px",
                fontSize: 14,
                cursor: "pointer",
                marginTop: 16,
                marginBottom: 16,
              }}
            >
              Explore SUI token documentation ↗
            </button>

            <div>
              <button
                type="button"
                onClick={() => {
                  markChallengeComplete("tokens");
                  window.location.href = "/onboarding";
                }}
                style={{
                  border: "1px solid #1473e6",
                  background: "#1473e6",
                  color: "#ffffff",
                  borderRadius: 4,
                  padding: "8px 16px",
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                Finish
              </button>
            </div>
          </div>
        ) : null}

        {step < 2 ? (
          <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between" }}>
            <button
              type="button"
              onClick={onBack}
              disabled={step === 0 && subStep === 0}
              style={{
                border: "1px solid #c3cbd4",
                background: "#ffffff",
                borderRadius: 4,
                padding: "6px 16px",
                fontSize: 14,
                color: "#333333",
                cursor: step === 0 && subStep === 0 ? "not-allowed" : "pointer",
                opacity: step === 0 && subStep === 0 ? 0.4 : 1,
              }}
            >
              Back
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!canGoNext}
              style={{
                border: "1px solid #1473e6",
                background: "#1473e6",
                borderRadius: 4,
                padding: "6px 16px",
                fontSize: 14,
                color: "#ffffff",
                cursor: canGoNext ? "pointer" : "not-allowed",
                opacity: canGoNext ? 1 : 0.4,
              }}
            >
              Next
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}