import { AvatarStackDemo } from "@/components/demos/avatar-stack-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { avatarStackCode } from "@/lib/code-snippets";

export const metadata = { title: "Avatar Stack | AtlanticUI" };

export default function AvatarStackPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Avatar Stack</h1>
      <p className="mt-3 text-neutral-400">Show a bounded list of initials with an expandable overflow control. Use unique member IDs.</p>
      <ComponentPreview code={avatarStackCode}>
        <AvatarStackDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>avatar-stack.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { AvatarStack } from \"./avatar-stack\";\n\nexport function AvatarStackDemo() {\n  const names = [\"Mira Lee\", \"Kai Rao\", \"Ada Wu\", \"Sam Fox\", \"Dev Shah\"];\n  return <AvatarStack members={names.map(name => ({ id: name, name }))} />;\n}\n"}</code></pre>
    </article>
  );
}
