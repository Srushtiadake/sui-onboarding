"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";

import { markChallengeComplete } from "@/lib/challengeProgress";
import { feedbackErr, feedbackOk } from "@/lib/simFeedbackStyles";

const TABLE_DOCS = "https://splunkui.splunk.com/Packages/react-ui/Table?section=develop";

type DataRow = { ruleName: string; severity: string; lastTriggered: string };

const DEFAULT_ROWS: DataRow[] = [
  { ruleName: "Payment API Latency", severity: "High", lastTriggered: "2 mins ago" },
  { ruleName: "Auth Failure Spike", severity: "Critical", lastTriggered: "5 mins ago" },
  { ruleName: "Disk Usage Alert", severity: "Medium", lastTriggered: "1 hr ago" },
  { ruleName: "Login Anomaly", severity: "High", lastTriggered: "12 mins ago" },
  { ruleName: "Memory Threshold", severity: "Low", lastTriggered: "3 hrs ago" },
];

const SEVERITY_SORTED_ROWS: DataRow[] = [
  { ruleName: "Auth Failure Spike", severity: "Critical", lastTriggered: "5 mins ago" },
  { ruleName: "Payment API Latency", severity: "High", lastTriggered: "2 mins ago" },
  { ruleName: "Login Anomaly", severity: "High", lastTriggered: "12 mins ago" },
  { ruleName: "Disk Usage Alert", severity: "Medium", lastTriggered: "1 hr ago" },
  { ruleName: "Memory Threshold", severity: "Low", lastTriggered: "3 hrs ago" },
];

const thBase: CSSProperties = {
  padding: "10px 16px",
  fontSize: 13,
  fontWeight: 600,
  color: "#333333",
  textAlign: "left",
  borderRight: "1px solid #e1e5eb",
};

const tdBase: CSSProperties = {
  padding: "10px 16px",
  fontSize: 13,
  color: "#333333",
  borderRight: "1px solid #e1e5eb",
  borderBottom: "1px solid #f2f4f7",
};

type BaseAlertTableProps = {
  striped?: boolean;
  showExpandColumn?: boolean;
  expandedRowIndex?: number | null;
  sortHeaders?: "off" | "neutral" | "severity-active";
  rows?: DataRow[];
};

function BaseAlertTable({
  striped = false,
  showExpandColumn = false,
  expandedRowIndex = null,
  sortHeaders = "off",
  rows = DEFAULT_ROWS,
}: BaseAlertTableProps) {
  const colCount = showExpandColumn ? 4 : 3;

  const headerCell = (label: ReactNode, isLast: boolean, key: string) => (
    <th
      key={key}
      style={{
        ...thBase,
        borderRight: isLast ? "none" : "1px solid #e1e5eb",
      }}
    >
      {label}
    </th>
  );

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e1e5eb",
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f2f4f7" }}>
            {showExpandColumn
              ? headerCell("", false, "chev")
              : null}
            {sortHeaders === "neutral" ? (
              <>
                {headerCell(
                  <>
                    Rule Name <span style={{ color: "#6b6b6b" }}>↕</span>
                  </>,
                  false,
                  "h1",
                )}
                {headerCell(
                  <>
                    Severity <span style={{ color: "#6b6b6b" }}>↕</span>
                  </>,
                  false,
                  "h2",
                )}
                {headerCell(
                  <>
                    Last Triggered <span style={{ color: "#6b6b6b" }}>↕</span>
                  </>,
                  true,
                  "h3",
                )}
              </>
            ) : sortHeaders === "severity-active" ? (
              <>
                {headerCell(
                  <>
                    Rule Name <span style={{ color: "#6b6b6b" }}>↕</span>
                  </>,
                  false,
                  "h1b",
                )}
                {headerCell(
                  <>
                    Severity <span style={{ color: "#1473e6" }}>▲</span>
                  </>,
                  false,
                  "h2b",
                )}
                {headerCell(
                  <>
                    Last Triggered <span style={{ color: "#6b6b6b" }}>↕</span>
                  </>,
                  true,
                  "h3b",
                )}
              </>
            ) : (
              <>
                {headerCell("Rule Name", false, "r1")}
                {headerCell("Severity", false, "r2")}
                {headerCell("Last Triggered", true, "r3")}
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const bg = striped ? (i % 2 === 0 ? "#ffffff" : "#f7f8fa") : "#ffffff";
            const isExpanded = expandedRowIndex === i;
            return (
              <tr key={`${row.ruleName}-${i}`} style={{ background: bg }}>
                {showExpandColumn ? (
                  <td
                    style={{
                      ...tdBase,
                      width: 36,
                      textAlign: "center",
                      color: "#333333",
                      borderRight: "1px solid #e1e5eb",
                      borderBottom: "1px solid #f2f4f7",
                      background: bg,
                    }}
                  >
                    {isExpanded ? "⌃" : "⌄"}
                  </td>
                ) : null}
                <td style={{ ...tdBase, background: bg }}>{row.ruleName}</td>
                <td style={{ ...tdBase, background: bg }}>{row.severity}</td>
                <td style={{ ...tdBase, borderRight: "none", background: bg }}>{row.lastTriggered}</td>
              </tr>
            );
          })}
          {expandedRowIndex !== null && expandedRowIndex >= 0 && showExpandColumn ? (
            <tr>
              <td
                colSpan={colCount}
                style={{
                  background: "#f7f8fa",
                  padding: 12,
                  borderTop: "1px solid #e1e5eb",
                  fontSize: 13,
                  color: "#333333",
                  lineHeight: 1.6,
                }}
              >
                <div>Affected systems: API Gateway, Auth Service</div>
                <div style={{ marginTop: 6 }}>Recommended action: Check latency thresholds</div>
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}

function sortPropsMatchOrder(p1: string, p2: string): boolean {
  const a = p1.trim();
  const b = p2.trim();
  const hasOnSort = (s: string) => /onSort/i.test(s);
  const hasSortKey = (s: string) => /sortKey/i.test(s);
  return (hasOnSort(a) && hasSortKey(b)) || (hasSortKey(a) && hasOnSort(b));
}

export default function APIExplorationSimulator() {
  const [step, setStep] = useState(0);

  const [s1Choice, setS1Choice] = useState<"builtin" | "custom" | null>(null);
  const s1Done = s1Choice !== null;

  const [s2Input, setS2Input] = useState("");
  const s2Correct = s2Input.trim().toLowerCase() === "single";
  const s2ShowFeedback = s2Input.trim().length > 0;

  const [s3Prop1, setS3Prop1] = useState("");
  const [s3Prop2, setS3Prop2] = useState("");
  const s3BothFilled = s3Prop1.trim().length > 0 && s3Prop2.trim().length > 0;
  const s3Correct = s3BothFilled && sortPropsMatchOrder(s3Prop1, s3Prop2);

  const progress = useMemo(() => {
    if (step === 0) return Math.max(0.06, s1Done ? 0.25 : 0.12);
    if (step === 1) return Math.max(0.26, s2Correct ? 0.5 : 0.35);
    if (step === 2) return Math.max(0.51, s3Correct ? 0.75 : 0.62);
    return 1;
  }, [step, s1Done, s2Correct, s3Correct]);

  const canGoNext = useMemo(() => {
    if (step === 0) return s1Done;
    if (step === 1) return s2Correct;
    if (step === 2) return s3Correct;
    return false;
  }, [step, s1Done, s2Correct, s3Correct]);

  const onBack = () => {
    if (step === 0) return;
    setStep((s) => s - 1);
  };

  const onNext = () => {
    if (!canGoNext) return;
    setStep((s) => Math.min(3, s + 1));
  };

  const takeawayPoints = [
    "Always check the component API before reaching for custom CSS — SUI components have built-in props for most common patterns like striping, sorting, and row expansion.",
    "Understanding controlled vs uncontrolled props is essential — rowExpansion='controlled' and sort props like sortDir give you full programmatic control when the UI needs to respond to external state.",
    "Exploring a component's API before designing or building tells you what's possible without custom work — this prevents over-engineering solutions that already exist and keeps your implementation aligned with the design system.",
    "As a designer, knowing the API helps you make feasible design decisions. As a developer, it prevents guesswork. In both cases, the documentation is the shared source of truth for what a component can and cannot do.",
  ];

  const inputStyle: CSSProperties = {
    width: "100%",
    maxWidth: 420,
    border: "1px solid #c3cbd4",
    borderRadius: 4,
    padding: "8px 10px",
    fontSize: 14,
    background: "#ffffff",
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
        .api-sim * { box-sizing: border-box; }
        .api-focus:focus-visible { outline: 2px solid #1473e6; outline-offset: 2px; }
        .api-btn {
          border-radius: 4px;
          padding: 6px 16px;
          font-size: 14px;
          font-weight: 400;
          cursor: pointer;
          border: 1px solid #c3cbd4;
          background: #ffffff;
          color: #333333;
        }
        .api-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .api-btn-primary {
          border-color: #1473e6;
          background: #1473e6;
          color: #ffffff;
        }
        .api-btn-primary:hover:not(:disabled) {
          background: #0f5ec4;
          border-color: #0f5ec4;
        }
        .api-btn-secondary:hover:not(:disabled) { background: #f2f4f7; }
      `}</style>

      <div className="api-sim" style={{ maxWidth: 920, margin: "0 auto", padding: "20px 24px 40px" }}>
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
          <span style={{ color: "#333333" }}>API Exploration</span>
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
            Step {step + 1} of 4
          </div>
          <div style={{ height: 4, background: "#c3cbd4", borderRadius: 2, overflow: "hidden" }}>
            <div style={{ width: `${Math.max(5, progress * 100)}%`, height: "100%", background: "#1473e6" }} />
          </div>
        </div>

        {step === 0 ? (
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 600, margin: "16px 0 10px", color: "#1a1a1a" }}>
              Step 1 — Stripe Rows
            </h1>
            <p style={{ margin: "0 0 16px", lineHeight: 1.6, fontSize: 14, color: "#333333" }}>
              You are reviewing a table design for a security dashboard. The table has 10+ rows of alert data and your team is considering
              using striped rows for better readability.
            </p>

            <div style={{ marginBottom: 16 }}>
              <BaseAlertTable striped={s1Done} />
            </div>

            <a href={TABLE_DOCS} target="_blank" rel="noreferrer" style={{ color: "#1473e6", textDecoration: "none" }}>
              View Table API documentation ↗
            </a>

            <p style={{ margin: "12px 0 8px", fontWeight: 600 }}>
              Does the SUI Table component support striped rows out of the box, or would you need custom CSS?
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button
                type="button"
                className="api-btn api-btn-secondary api-focus"
                onClick={() => setS1Choice("builtin")}
              >
                Built-in prop
              </button>
              <button
                type="button"
                className="api-btn api-btn-secondary api-focus"
                onClick={() => setS1Choice("custom")}
              >
                Needs custom CSS
              </button>
            </div>

            {s1Choice === "builtin" ? (
              <div style={{ marginTop: 16 }}>
                <div style={feedbackOk}>
                  <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                  Correct — the Table component has a stripeRows prop (boolean). Setting stripeRows={'{true}'} alternates row backgrounds
                  automatically with no custom CSS needed.
                </div>
                <pre
                  style={{
                    marginTop: 12,
                    background: "#1a1a1a",
                    color: "#e8e8e8",
                    padding: 12,
                    borderRadius: 4,
                    fontSize: 12,
                    overflow: "auto",
                  }}
                >
                  {`<Table stripeRows={true}>`}
                </pre>
              </div>
            ) : null}

            {s1Choice === "custom" ? (
              <div style={{ marginTop: 16 }}>
                <div style={{ ...feedbackErr, marginBottom: 12 }}>
                  <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                  Not quite — SUI Table has a built-in stripeRows boolean prop. No custom CSS needed.
                </div>
                <div style={feedbackOk}>
                  <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                  Correct — the Table component has a stripeRows prop (boolean). Setting stripeRows={'{true}'} alternates row backgrounds
                  automatically with no custom CSS needed.
                </div>
                <pre
                  style={{
                    marginTop: 12,
                    background: "#1a1a1a",
                    color: "#e8e8e8",
                    padding: 12,
                    borderRadius: 4,
                    fontSize: 12,
                    overflow: "auto",
                  }}
                >
                  {`<Table stripeRows={true}>`}
                </pre>
              </div>
            ) : null}
          </div>
        ) : null}

        {step === 1 ? (
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 600, margin: "16px 0 10px", color: "#1a1a1a" }}>
              Step 2 — Row Expansion
            </h1>
            <p style={{ margin: "0 0 16px", lineHeight: 1.6, fontSize: 14, color: "#333333" }}>
              A PM asks you to show extra alert details - affected systems, stack trace, recommended action, when a user clicks a row,
              without navigating away from the table.
            </p>

            <div style={{ marginBottom: 16 }}>
              <BaseAlertTable showExpandColumn expandedRowIndex={s2Correct ? 0 : null} />
            </div>

            <a href={TABLE_DOCS} target="_blank" rel="noreferrer" style={{ color: "#1473e6", textDecoration: "none" }}>
              View Table API documentation ↗
            </a>

            <p style={{ margin: "12px 0 8px", fontWeight: 600 }}>
              The rowExpansion prop controls how rows expand. Which value would you use if only one row should be expanded at a time?
            </p>
            <p style={{ margin: "0 0 10px", fontSize: 13, color: "#6b6b6b", lineHeight: 1.6 }}>
              Hint: look for the <code>rowExpansion</code> prop under the Table API.
            </p>

            <input
              value={s2Input}
              onChange={(e) => setS2Input(e.target.value)}
              placeholder="Type your answer"
              className="api-focus"
              style={inputStyle}
            />

            {s2ShowFeedback && s2Correct ? (
              <div style={{ marginTop: 16 }}>
                <div style={feedbackOk}>
                  <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                  Correct — rowExpansion=&apos;single&apos; allows only one row to be expanded at a time. Clicking another row closes the
                  current one.
                </div>
                <div
                  style={{
                    marginTop: 16,
                    background: "#f2f4f7",
                    border: "1px solid #c3cbd4",
                    borderRadius: 4,
                    padding: 16,
                    fontSize: 13,
                    lineHeight: 1.65,
                  }}
                >
                  <div style={{ fontWeight: 600, marginBottom: 8 }}>rowExpansion values</div>
                  <div>
                    <strong>single</strong> — Only one row expanded at a time ✓ used here
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <strong>multi</strong> — Multiple rows can be expanded simultaneously
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <strong>controlled</strong> — Expansion state managed externally via the expanded prop on Table.Row
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <strong>none</strong> — Default, no row expansion
                  </div>
                </div>
              </div>
            ) : null}

            {s2ShowFeedback && !s2Correct ? (
              <div style={{ marginTop: 16 }}>
                <div style={feedbackErr}>
                  <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                  Not quite. Look at the rowExpansion prop in the Table API docs — there are 4 possible values. Which one limits expansion
                  to a single row at a time?
                </div>
                <div style={{ marginTop: 10 }}>
                  <a href={TABLE_DOCS} target="_blank" rel="noreferrer" style={{ color: "#1473e6", fontSize: 13 }}>
                    View Table API documentation ↗
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {step === 2 ? (
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 600, margin: "16px 0 10px", color: "#1a1a1a" }}>
              Step 3 — Sortable Columns
            </h1>
            <p style={{ margin: "0 0 16px", lineHeight: 1.6, fontSize: 14, color: "#333333" }}>
              Your table fetches alert data from a server. The server handles sorting. A developer asks which props are needed on
              Table.HeadCell to make a column sortable and pass the sort state back to the server.
            </p>

            <div style={{ marginBottom: 12 }}>
              <BaseAlertTable
                sortHeaders={s3Correct ? "severity-active" : "neutral"}
                rows={s3Correct ? SEVERITY_SORTED_ROWS : DEFAULT_ROWS}
              />
            </div>

            <a href={TABLE_DOCS} target="_blank" rel="noreferrer" style={{ color: "#1473e6", textDecoration: "none" }}>
              View Table.HeadCell API ↗
            </a>

            <p style={{ margin: "12px 0 8px", fontSize: 14, lineHeight: 1.6, color: "#333333" }}>
              Hint: Look at the Table.HeadCell props in the API docs. You need one prop that makes the column sortable and one that
              identifies which column was clicked.
            </p>

            <p style={{ margin: "0 0 8px", fontWeight: 600 }}>
              Name the two props on Table.HeadCell that enable sortable columns.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 420 }}>
              <div>
                <label htmlFor="api-s3-p1" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                  Prop 1 — makes the HeadCell sortable (registers a callback)
                </label>
                <input
                  id="api-s3-p1"
                  value={s3Prop1}
                  onChange={(e) => setS3Prop1(e.target.value)}
                  className="api-focus"
                  style={{ ...inputStyle, maxWidth: "100%" }}
                />
              </div>
              <div>
                <label htmlFor="api-s3-p2" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                  Prop 2 — identifies which column was clicked (passed to the callback)
                </label>
                <input
                  id="api-s3-p2"
                  value={s3Prop2}
                  onChange={(e) => setS3Prop2(e.target.value)}
                  className="api-focus"
                  style={{ ...inputStyle, maxWidth: "100%" }}
                />
              </div>
            </div>

            {s3Correct ? (
              <div style={{ marginTop: 16 }}>
                <div style={feedbackOk}>
                  <span style={{ color: "#3c9f3c", fontWeight: 600 }}>✓ </span>
                  Correct — onSort is the callback fired when the column header is clicked, and sortKey is the string identifier passed back
                  in the callback data so you know which column to sort by.
                </div>
                <div
                  style={{
                    marginTop: 16,
                    background: "#f2f4f7",
                    border: "1px solid #c3cbd4",
                    borderRadius: 4,
                    padding: 16,
                    fontSize: 13,
                    lineHeight: 1.65,
                  }}
                >
                  <div style={{ fontWeight: 600, marginBottom: 8 }}>Sorting-related props</div>
                  <div>
                    <strong>onSort</strong> — callback invoked when header is clicked. Makes the HeadCell sortable.
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <strong>sortKey</strong> — string identifier passed to the onSort callback
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <strong>sortDir</strong> — current sort direction: &apos;asc&apos; / &apos;desc&apos; / &apos;none&apos;
                  </div>
                </div>
                <pre
                  style={{
                    marginTop: 12,
                    background: "#1a1a1a",
                    color: "#e8e8e8",
                    padding: 12,
                    borderRadius: 4,
                    fontSize: 12,
                    overflow: "auto",
                  }}
                >
                  {`<Table.HeadCell onSort={handleSort} sortKey="severity" sortDir="asc">`}
                </pre>
              </div>
            ) : null}

            {s3BothFilled && !s3Correct ? (
              <div style={{ marginTop: 16 }}>
                <div style={feedbackErr}>
                  <span style={{ color: "#d41f1f", fontWeight: 600 }}>✗ </span>
                  Not quite — the two props are onSort (the sort callback that makes the HeadCell interactive) and sortKey (the string
                  identifier passed to the callback). Check the Table.HeadCell props in the API docs.
                </div>
                <div style={{ marginTop: 10 }}>
                  <a href={TABLE_DOCS} target="_blank" rel="noreferrer" style={{ color: "#1473e6", fontSize: 13 }}>
                    View Table.HeadCell API ↗
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {step === 3 ? (
          <div style={{ maxWidth: 760 }}>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1a1a1a", margin: "16px 0 16px" }}>
              What to take away from this exercise
            </h1>

            <div>
              {takeawayPoints.map((point, idx) => (
                <div
                  key={`api-takeaway-${idx}`}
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
              className="api-btn api-btn-secondary api-focus"
              onClick={() => window.open(TABLE_DOCS, "_blank", "noopener,noreferrer")}
              style={{ marginTop: 16 }}
            >
              View full Table API ↗
            </button>

            <div style={{ marginTop: 14 }}>
              <button
                type="button"
                className="api-btn api-btn-primary api-focus"
                onClick={() => {
                  markChallengeComplete("api");
                  window.location.href = "/onboarding";
                }}
              >
                Finish
              </button>
            </div>
          </div>
        ) : null}

        {step < 3 ? (
          <div style={{ marginTop: 22, display: "flex", justifyContent: "space-between" }}>
            <button type="button" className="api-btn api-btn-secondary api-focus" disabled={step === 0} onClick={onBack}>
              Back
            </button>
            <button type="button" className="api-btn api-btn-primary api-focus" disabled={!canGoNext} onClick={onNext}>
              Next
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}