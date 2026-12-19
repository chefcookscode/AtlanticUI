import { CodeTabs } from "@/components/ui/code-tabs";

const gradient = "linear-gradient(115deg, #1e1542 4%, #994c90 42%, #f77755 72%, #ffdf96)";

export function CodeTabsDemo() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-xl space-y-3">
      <div
        role="img"
        aria-label="A sunset gradient from violet to gold"
        style={{ backgroundImage: gradient }}
        className="h-28 rounded-xl"
      />
      <CodeTabs
        label="Sunset gradient syntax"
        tabs={[
          { label: "CSS", code: `.sunset {\n  height: 7rem;\n  border-radius: 0.75rem;\n  background-image: ${gradient};\n}` },
          { label: "React", code: `<div style={{\n  height: "7rem",\n  borderRadius: "0.75rem",\n  backgroundImage: "${gradient}"\n}} />` },
          { label: "Tailwind", code: `h-28 rounded-xl bg-[${gradient.replaceAll(" ", "_")}]` },
        ]}
      />
    </div>
  );
}
