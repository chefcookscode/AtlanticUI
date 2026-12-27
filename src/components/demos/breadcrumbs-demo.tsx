"use client";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export function BreadcrumbsDemo() {
  return <Breadcrumbs items={[
    { label: "Home", href: "/" },
    { label: "Components", href: "/docs/components" },
    { label: "Breadcrumbs", href: "/docs/breadcrumbs" },
  ]} />;
}
