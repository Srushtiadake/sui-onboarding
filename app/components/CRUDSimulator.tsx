"use client";

import { useMemo, useState } from "react";

import { markChallengeComplete } from "@/lib/challengeProgress";
import { feedbackErr, feedbackOk, feedbackWarn } from "@/lib/simFeedbackStyles";

const DOCS_UPDATE = "https://splunkui.splunk.com/DesignSystem/Blueprints/CRUD/Update";
const DOCS_UPDATE_EDIT_TRIGGERS = "https://splunkui.splunk.com/DesignSystem/Blueprints/CRUD/Update#edit-without-explicit-triggers";
const DOCS_OVERVIEW = "https://splunkui.splunk.com/DesignSystem/Blueprints/CRUD/Overview";

type Step1Verb = "edit" | "update" | "change" | null;

export default function CRUDSimulator() {
  const [step, setStep] = useState(0);

  // Task 1 — trigger verb
  const [step1Verb, setStep1Verb] = useState<Step1Verb>(null);
  const step1Passed = step1Verb === "edit";

  type Pattern1Id = "s1-inline" | "s1-modal" | "s1-fullpage" | "s1-banner" | "s1-rowexpand";
  type Pattern2Id = "s2-modal" | "s2-inline" | "s2-bare-autosave" | "s2-toast" | "s2-split-pages";

  const [step2Pattern1, setStep2Pattern1] = useState<Pattern1Id | null>(null);
  const [step2Pattern2, setStep2Pattern2] = useState<Pattern2Id | null>(null);

  const step2BothChosen = step2Pattern1 !== null && step2Pattern2 !== null;
  const step2Correct1 = step2Pattern1 === "s1-inline";
  const step2Correct2 = step2Pattern2 === "s2-modal";
  const step2Done = step2BothChosen && step2Correct1 && step2Correct2;

  const progress = useMemo(() => {
    if (step === 0) return step1Passed ? 0.4 : 0.15;
    if (step === 1) {
      if (!step2BothChosen) return 0.48;
      if (!step2Done) return 0.62;
      return 0.9;
    }
    return 1;
  }, [step, step1Passed, step2BothChosen, step2Done]);

  const canGoNext = useMemo(() => {
    if (step === 0) return step1Passed;
    if (step === 1) return step2Done;
    return false;
  }, [step, step1Passed, step2Done]);

  const onBack = () => {
    if (step === 0) return;
    setStep((s) => s - 1);
  };

  const onNext = () => {
    if (!canGoNext) return;
    setStep((s) => Math.min(2, s + 1));
  };

  const PATTERN1_CHOICES: { id: Pattern1Id; label: string }[] = [
    {
      id: "s1-modal",
      label:
        "Add an explicit Edit control that opens a modal containing only the title field, with Save and Cancel.",
    },
    {
      id: "s1-inline",
      label:
        "Let the user activate the title in place so it becomes an inline field; commit the change when focus leaves the field (blur), with clear affordance that the value is saved.",
    },
    {
      id: "s1-fullpage",
      label: "Send them to a full-page editor that reuses the same layout as creating a new item, even though only one string changes.",
    },
    {
      id: "s1-banner",
      label:
        "Show a dismissible banner that tells them to rename elsewhere in settings, breaking them out of the list they are working in.",
    },
    {
      id: "s1-rowexpand",
      label:
        "Expand the entire table row inline so every metadata field for that item is editable at once, including ones they did not need to touch.",
    },
  ];

  const PATTERN2_CHOICES: { id: Pattern2Id; label: string }[] = [
    {
      id: "s2-inline",
      label:
        "Keep users in the table and turn the row into an open-ended inline form for every field, with no single explicit save boundary.",
    },
    {
      id: "s2-modal",
      label:
        "Use a focused dialog (modal) with grouped sections, validation, and an explicit primary action such as Save so changes are deliberate and reviewable.",
    },
    {
      id: "s2-bare-autosave",
      label:
        "Route them to a minimal standalone page with one large text area and silent auto-save only, without surfacing field-level errors.",
    },
    {
      id: "s2-toast",
      label:
        "Rely on success toasts after each field edit as the only confirmation, with no stable save control.",
    },
    {
      id: "s2-split-pages",
      label:
        "Force a linear sequence of full-page steps (one field per step) similar to a lightweight consumer wizard, even though this is operational configuration.",
    },
  ];

  const takeawayPoints = [
    "Promotes consistency across products. Using the C.R.U.D. framework in the Splunk UI ensures designers apply the same patterns, triggers, and interaction models for common tasks, creating predictable experiences for users across different Splunk tools.",
    "Aligns design decisions with real user workflows. Thinking in Create, Read, Update, and Delete helps designers map interfaces directly to what users are trying to accomplish, leading to clearer task flows, appropriate confirmations, and better action hierarchy.",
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
        .crud-sim * { box-sizing: border-box; }
        .crud-focus:focus-visible { outline: 2px solid #1473e6; outline-offset: 2px; }
        .crud-btn {
          border-radius: 4px;
          padding: 6px 16px;
          font-size: 14px;
          font-weight: 400;
          cursor: pointer;
          border: 1px solid #c3cbd4;
          background: #ffffff;
          color: #333333;
        }
        .crud-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .crud-btn-primary {
          border-color: #1473e6;
          background: #1473e6;
          color: #ffffff;
        }
        .crud-btn-primary:hover:not(:disabled) {
          background: #0f5ec4;
          border-color: #0f5ec4;
        }
        .crud-btn-secondary:hover:not(:disabled) { background: #f2f4f7; }
      `}</style>

      <div className="crud-sim" style={{ maxWidth: 920, margin: "0 auto", padding: "20px 24px 40px" }}>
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
          <span style={{ color: "#333333" }}>Designing using CRUD</span>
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
          <div style={{ fontSize: 12, color: "#6b6b6b", marginBottom: 8 }}>Step {step + 1} of 3</div>
          <div style={{ height: 4, background: "#c3cbd4", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ width: `${Math.max(5, progress * 100)}%`, height: "100%", background: "#1473e6" }} />
          </div>
        </div>

        {step === 0 ? (
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 600, margin: "16px 0 10px", color: "#1a1a1a" }}>
              Task 1 — Choosing the Right Trigger Verb
            </h1>

            <p style={{ margin: "0 0 16px", lineHeight: 1.6, fontSize: 14, color: "#333333" }}>
              You are designing an update interaction in a Splunk Enterprise Security dashboard. For the given situation, you need to pick
              the correct trigger verb.
            </p>

            <div
              style={{
                background: "#ffffff",
                border: "1px solid #c3cbd4",
                borderRadius: 4,
                padding: 16,
                marginBottom: 16,
                maxWidth: 560,
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 600, color: "#6b6b6b", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Item
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#1a1a1a", marginTop: 6 }}>Title</div>
              <p style={{ margin: "10px 0 0", fontSize: 13, color: "#333333", lineHeight: 1.6 }}>
                A user wants to modify the <strong>name</strong>, <strong>description</strong>, and <strong>multiple related settings</strong>{" "}
                of an existing item in context.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                {["Name", "Description", "Schedule", "Notifications", "Threshold"].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 11,
                      padding: "4px 8px",
                      borderRadius: 4,
                      background: "#e8eaed",
                      color: "#333333",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #e1e5eb", fontSize: 12, color: "#6b6b6b" }}>
                Select the verb that best labels what the user is doing in this situation.
              </div>
            </div>

            <p style={{ margin: "0 0 8px", fontWeight: 600 }}>Which trigger verb fits best?</p>
            <a href={DOCS_UPDATE} target="_blank" rel="noreferrer" style={{ color: "#1473e6", textDecoration: "none" }}>
              View SUI CRUD Update blueprint ↗
            </a>

            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
              {(
                [
                  { id: "edit" as const, label: "Edit" },
                  { id: "update" as const, label: "Update" },
                  { id: "change" as const, label: "Change" },
                ] as const
              ).map((opt) => (
                <label
                  key={opt.id}
                  style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, cursor: "pointer" }}
                >
                  <input
                    type="radio"
                    name="crud-step1-verb"
                    checked={step1Verb === opt.id}
                    onChange={() => setStep1Verb(opt.id)}
                    className="crud-focus"
                  />
                  {opt.label}
                </label>
              ))}
            </div>

            {step1Verb !== null ? (
              <div style={{ marginTop: 16 }}>
                {step1Verb === "edit" ? (
                  <>
                    <div style={{ ...feedbackOk, marginBottom: 12 }}>
                      <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                      Correct — <strong>Edit</strong> is the right choice because this task spans multiple fields and settings on an object
                      the user is already working with, not a single binary switch.
                    </div>
                    <div
                      style={{
                        borderLeft: "3px solid #c3cbd4",
                        background: "#f2f4f7",
                        padding: 12,
                        fontSize: 13,
                        lineHeight: 1.6,
                        color: "#333333",
                      }}
                    >
                      <div style={{ fontWeight: 600, marginBottom: 6 }}>Why the others are weaker here</div>
                      <div>
                        <strong>Update</strong> — often reads as too direct or minimal for a multi-field configuration surface; it can
                        undersell the scope of what the user is adjusting.
                      </div>
                      <div style={{ marginTop: 8 }}>
                        <strong>Change</strong> — commonly implies swapping between a small set of options or states rather than revisiting
                        many related settings together.
                      </div>
                    </div>
                  </>
                ) : null}

                {step1Verb === "update" ? (
                  <>
                    <div style={{ ...feedbackErr, marginBottom: 12 }}>
                      <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                      Not quite — <strong>Update</strong> tends to read as a simpler, more atomic action than what&apos;s happening across
                      name, description, and several related fields.
                    <a href={DOCS_UPDATE} target="_blank" rel="noreferrer" style={{ color: "#1473e6", marginLeft: 8 }}>
                        View CRUD Update blueprint ↗
                      </a>
                    </div>
                    <div style={feedbackOk}>
                      Prefer <strong>Edit</strong> — it better signals that the user is revisiting multiple settings on an existing
                      object, not flipping one value.
                    </div>
                  </>
                ) : null}

                {step1Verb === "change" ? (
                  <>
                    <div style={{ ...feedbackErr, marginBottom: 12 }}>
                      <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                      Not quite — <strong>Change</strong> usually implies picking between alternatives (e.g., modes or presets) rather
                      than adjusting several related fields in a configuration flow.
                    <a href={DOCS_UPDATE} target="_blank" rel="noreferrer" style={{ color: "#1473e6", marginLeft: 8 }}>
                        View CRUD Update blueprint ↗
                      </a>
                    </div>
                    <div style={feedbackOk}>
                      Prefer <strong>Edit</strong> — it matches a multi-field update on an existing object in context.
                    </div>
                  </>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {step === 1 ? (
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 600, margin: "16px 0 10px", color: "#1a1a1a" }}>
              Task 2 — Choosing an edit pattern
            </h1>

            <p style={{ margin: "0 0 16px", lineHeight: 1.6, fontSize: 14, color: "#333333" }}>
              For each scenario below, pick the implementation that best aligns with Splunk UI CRUD update guidance.
            </p>

            <div
              style={{
                background: "#ffffff",
                border: "1px solid #c3cbd4",
                borderRadius: 4,
                padding: 16,
                marginBottom: 14,
                maxWidth: 640,
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1473e6", marginBottom: 8 }}>Scenario 1</div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: "#333333" }}>
                Operators rename a saved report title from a list view. Only the title string changes; edits are small, frequent, and
                should stay in the flow of the page they already have open.
              </p>
            </div>

            <p style={{ margin: "0 0 8px", fontWeight: 600 }}>Which pattern fits this scenario best?</p>
            <a href={DOCS_UPDATE_EDIT_TRIGGERS} target="_blank" rel="noreferrer" style={{ color: "#1473e6", textDecoration: "none" }}>
              View SUI CRUD Update — Edit without explicit triggers ↗
            </a>
            <p style={{ margin: "12px 0 10px", fontSize: 14, lineHeight: 1.6 }}>
              <strong>Hint:</strong> In &quot;Edit without explicit triggers&quot;, consider what the guidance recommends for simple,
              in-context edits versus heavier chrome.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12, marginBottom: 20 }}>
              {PATTERN1_CHOICES.map(({ id, label }) => (
                <label
                  key={id}
                  style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, cursor: "pointer", lineHeight: 1.55 }}
                >
                  <input
                    type="radio"
                    name="step2-pattern1"
                    checked={step2Pattern1 === id}
                    onChange={() => setStep2Pattern1(id)}
                    className="crud-focus"
                    style={{ marginTop: 3 }}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            <div
              style={{
                background: "#ffffff",
                border: "1px solid #c3cbd4",
                borderRadius: 4,
                padding: 16,
                marginBottom: 14,
                maxWidth: 640,
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1473e6", marginBottom: 8 }}>Scenario 2</div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: "#333333" }}>
                A user must change severity, description, schedule, and notification routing on an existing policy. The fields interact,
                validation matters, and applying changes without review could affect production behaviour.
              </p>
            </div>

            <p style={{ margin: "0 0 8px", fontWeight: 600 }}>Which pattern fits this scenario best?</p>
            <a href={DOCS_UPDATE} target="_blank" rel="noreferrer" style={{ color: "#1473e6", textDecoration: "none" }}>
              View SUI CRUD Update blueprint ↗
            </a>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12, marginBottom: 14 }}>
              {PATTERN2_CHOICES.map(({ id, label }) => (
                <label
                  key={id}
                  style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, cursor: "pointer", lineHeight: 1.55 }}
                >
                  <input
                    type="radio"
                    name="step2-pattern2"
                    checked={step2Pattern2 === id}
                    onChange={() => setStep2Pattern2(id)}
                    className="crud-focus"
                    style={{ marginTop: 3 }}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            {step2BothChosen ? (
              <div style={{ marginTop: 16 }}>
                {step2Correct1 ? (
                  <div style={{ ...feedbackOk, marginBottom: 10 }}>
                    <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                    Scenario 1 — Inline edit with commit on blur matches a lightweight, in-context rename without unnecessary modal or
                    page chrome.
                  </div>
                ) : step2Pattern1 === "s1-modal" ? (
                  <div style={{ ...feedbackWarn, marginBottom: 10 }}>
                    <span style={{ color: "#e68619", fontWeight: 600 }}>◆ </span>
                    Close, but not the best fit — a one-field modal adds overhead for a frequent single-string tweak; guidance favours direct
                    manipulation in context when the edit is this small.{" "}
                    <a href={DOCS_UPDATE_EDIT_TRIGGERS} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
                      Review Update guidance ↗
                    </a>
                  </div>
                ) : (
                  <div style={{ ...feedbackErr, marginBottom: 10 }}>
                    <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                    Scenario 1 — Prefer direct manipulation in the list for a single, frequent rename; avoid routing people away or
                    expanding scope beyond what they need.{" "}
                    <a href={DOCS_UPDATE_EDIT_TRIGGERS} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
                      Review Update guidance ↗
                    </a>
                  </div>
                )}

                {step2Correct2 ? (
                  <div style={{ ...feedbackOk, marginBottom: 10 }}>
                    <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                    Scenario 2 — A focused modal with grouping, validation, and an explicit save gives enough structure for interdependent,
                    high-impact fields.
                  </div>
                ) : (
                  <div style={{ ...feedbackErr, marginBottom: 10 }}>
                    <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                    Scenario 2 — Unbounded inline editing, missing save boundaries, or consumer-style steppers are poor fits for risky
                    multi-field configuration.{" "}
                    <a href={DOCS_UPDATE} target="_blank" rel="noreferrer" style={{ color: "#1473e6" }}>
                      Review Update blueprint ↗
                    </a>
                  </div>
                )}

                {step2Done ? (
                  <div style={{ ...feedbackOk, marginTop: 8 }}>
                    <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                    Both scenarios match CRUD update guidance — you can continue to the reflection step.
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {step === 2 ? (
          <div style={{ maxWidth: 760 }}>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1a1a1a", margin: "16px 0 16px" }}>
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
                  <span style={{ fontSize: 14, color: "#333333", lineHeight: 1.6 }}>• {point}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="crud-btn crud-btn-secondary crud-focus"
              onClick={() => window.open(DOCS_OVERVIEW, "_blank", "noopener,noreferrer")}
              style={{ marginTop: 16 }}
            >
              Explore SUI CRUD overview ↗
            </button>

            <div style={{ marginTop: 14 }}>
              <button
                type="button"
                className="crud-btn crud-btn-primary crud-focus"
                onClick={() => {
                  markChallengeComplete("crud");
                  window.location.href = "/onboarding";
                }}
              >
                Finish
              </button>
            </div>
          </div>
        ) : null}

        {step < 2 ? (
          <div style={{ marginTop: 22, display: "flex", justifyContent: "space-between" }}>
            <button type="button" className="crud-btn crud-btn-secondary crud-focus" disabled={step === 0} onClick={onBack}>
              Back
            </button>
            <button type="button" className="crud-btn crud-btn-primary crud-focus" disabled={!canGoNext} onClick={onNext}>
              Next
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
