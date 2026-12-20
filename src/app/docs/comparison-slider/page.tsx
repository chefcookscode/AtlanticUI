import { ComparisonSliderDemo } from "@/components/demos/comparison-slider-demo";
import { ComponentPreview } from "@/components/website/component-preview";
import { comparisonSliderCode } from "@/lib/code-snippets";

export const metadata = { title: "Comparison Slider | AtlanticUI" };

const example = `<ComparisonSlider
  label="Compare the old and new dashboard layouts"
  before={<img src="/before.png" alt="" className="size-full object-contain" />}
  after={<img src="/after.png" alt="" className="size-full object-contain" />}
  defaultPosition={40}
/>`;

export default function ComparisonSliderPage() {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">Comparison Slider</h1>
      <p className="mt-3 text-neutral-400">
        Drag the divider or tap either side to reveal more of the scene. Use the arrow keys for
        fine adjustments, or Home and End to see each view in full.
      </p>
      <ComponentPreview code={comparisonSliderCode}>
        <ComparisonSliderDemo />
      </ComponentPreview>
      <h2 className="text-xl font-semibold">Compare your own screenshots</h2>
      <p className="mt-2 text-neutral-300">
        Open <strong>Try your own images</strong> and choose a file for each side. Fit image shows the whole
        screenshot. Fill frame crops the edges to cover the frame. Swap sides to reverse the comparison or
        reset to clear the files and restore the landscape.
      </p>
      <p className="mt-2 text-neutral-400">
        Files stay in this browser tab. The example below uses placeholder paths for images in your project.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Usage</h2>
      <p className="mt-2 text-neutral-300">
        Copy the component into your React project with Tailwind CSS. Give it a descriptive
        label and two non-interactive visuals with matching dimensions. Use <code>object-cover</code> for Fill frame.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-sm text-neutral-200">
        <code>{example}</code>
      </pre>
      <p className="mt-4 text-neutral-300">
        <code>defaultPosition</code> sets the percentage of the left view shown initially (50 by
        default). Set <code>beforeLabel</code> and <code>afterLabel</code> to rename the two views.
        Pass a height or aspect ratio in <code>className</code> to replace the default 16:9 frame.
      </p>
    </article>
  );
}
