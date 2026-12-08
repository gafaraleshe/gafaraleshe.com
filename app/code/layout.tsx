import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Code — Gafar Aleshe",
  description:
    "Software engineering portfolio of Gafar Aleshe: experience, projects, skills and CV.",
};

export default function CodeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
