import type { Metadata } from "next";
import { Row, Rows, SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Page not found — Gafar Aleshe" };

export default function NotFound() {
  return (
    <SimplePage
      title="Page not found"
      intro="This page doesn't exist, or it has moved."
    >
      <Rows>
        <Row label="Home" detail="Back to the start" href="/" />
      </Rows>
    </SimplePage>
  );
}
