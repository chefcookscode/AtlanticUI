import { CodeTabsDemo } from "@/components/demos/code-tabs-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { codeTabsCode } from "@/lib/code-snippets";

export const metadata = { title: "Code Tabs | AtlanticUI" };

const example = `import { CodeTabs } from "./code-tabs";

export function InstallCommand() {
  return (
    <CodeTabs
      label="Install React"
      tabs={[
        { label: "npm", code: "npm install react react-dom" },
        { label: "pnpm", code: "pnpm add react react-dom" },
      ]}
    />
  );
}`;

export default function CodeTabsPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Code Tabs</h1>
      <p className="mt-3 text-neutral-400">
        Switch between ways to build the same gradient. The Copy button below the snippet
        copies only the selected version.
      </p>
      <ComponentPreview code={codeTabsCode}>
        <CodeTabsDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">
        Save the source as <code>code-tabs.tsx</code> in your React project with Tailwind CSS.
        Give the group a descriptive label and each tab a unique label and a code string.
        The first tab opens by default.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-neutral-300">
        Focus a tab and press Left or Right to move between snippets. Home and End jump to
        the first and last tabs. If clipboard access is blocked, the code stays selectable.
      </p>
    </article>
  );
}
