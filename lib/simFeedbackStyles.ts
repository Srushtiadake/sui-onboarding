import type { CSSProperties } from "react";

/** Shared “banner” feedback used across onboarding simulators (left accent + tint). */
export const feedbackOk: CSSProperties = {
  borderLeft: "4px solid #3c9f3c",
  background: "#f0faf0",
  padding: "12px 14px",
  fontSize: 14,
  lineHeight: 1.6,
  color: "#333333",
};

export const feedbackErr: CSSProperties = {
  borderLeft: "4px solid #d41f1f",
  background: "#fff5f5",
  padding: "12px 14px",
  fontSize: 14,
  lineHeight: 1.6,
  color: "#333333",
};

export const feedbackWarn: CSSProperties = {
  borderLeft: "4px solid #e68619",
  background: "#fff8f0",
  padding: "12px 14px",
  fontSize: 14,
  lineHeight: 1.6,
  color: "#333333",
};
