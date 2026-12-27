import { CharacterCounterDemo } from "@/components/demos/character-counter-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { characterCounterCode } from "@/lib/code-snippets";

export const metadata = { title: "Character Counter | AtlanticUI" };

export default function CharacterCounterPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Character Counter</h1>
      <p className="mt-3 text-neutral-400">Write a short message with a native length limit and visible remaining character count.</p>
      <ComponentPreview code={characterCounterCode}>
        <CharacterCounterDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Usage</h2>
      <p className="my-3 text-neutral-300">
        Save the source as <code>character-counter.tsx</code> beside this example in a React project with Tailwind CSS.
      </p>
      <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm"><code>{"\"use client\";\n\nimport { useState } from \"react\";\nimport { CharacterCounter } from \"./character-counter\";\n\nexport function CharacterCounterDemo() {\n  const [bio, setBio] = useState(\"Building tools for creators.\");\n  return <CharacterCounter label=\"Short bio\" limit={80} value={bio} onChange={setBio} />;\n}\n"}</code></pre>
    </article>
  );
}
