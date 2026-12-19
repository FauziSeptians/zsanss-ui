import React from "react";
import type { DocsThemeConfig } from "nextra-theme-docs";

const config: DocsThemeConfig = {
  logo: (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 700 }}>
      <span
        style={{
          display: "inline-grid",
          placeItems: "center",
          width: 24,
          height: 24,
          borderRadius: 6,
          background: "#18181b",
          color: "#fafafa",
          fontSize: 13,
          fontWeight: 800,
        }}
      >
        Z
      </span>
      <span>zsanss-ui v2.0</span>
    </span>
  ),
  project: {
    link: "https://github.com/FauziSeptians/zsanss-ui",
  },
  docsRepositoryBase: "https://github.com/FauziSeptians/zsanss-ui/tree/main/apps/docs",
  footer: {
    content: "MIT © Fauzi Septians — Zero-dependency Native React UI Library.",
  },
};

export default config;
