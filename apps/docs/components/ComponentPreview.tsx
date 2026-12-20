import React from "react";
import { Tabs } from "nextra/components";

interface ComponentPreviewProps {
  /** Live interactive React component rendered inside the Preview tab. */
  preview: React.ReactNode;
  /** Real MDX fenced code block rendered with Nextra Shiki syntax highlighting inside the Code tab. */
  children: React.ReactNode;
}

/**
 * Nextra-native Preview / Code playground using `nextra/components` Tabs
 * and Nextra's built-in Shiki syntax-highlighted fenced code blocks.
 */
export function ComponentPreview({ preview, children }: ComponentPreviewProps) {
  return (
    <Tabs items={["Preview", "Code"]}>
      <Tabs.Tab>
        <div className="mt-3 flex min-h-[220px] w-full flex-col items-center justify-center gap-4 rounded-[var(--radius-xl)] border border-border bg-card p-8 text-card-foreground shadow-xs">
          {preview}
        </div>
      </Tabs.Tab>
      <Tabs.Tab>{children}</Tabs.Tab>
    </Tabs>
  );
}
