"use client";

export function Breadcrumbs({ items, label = "Breadcrumb" }: {
  items: readonly { label: string; href: string }[]; label?: string;
}) {
  if (!items.length) return null;
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => (
          <li key={item.href} className="flex min-w-0 items-center gap-2 wrap-anywhere">
            {index > 0 && <span aria-hidden="true" className="text-neutral-500">/</span>}
            {index === items.length - 1
              ? <span aria-current="page" className="font-semibold">{item.label}</span>
              : <a href={item.href} className="text-neutral-300 underline-offset-4 hover:underline">{item.label}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
