import type { Metadata } from "next";
import { OrderResult } from "@/components/OrderResult";

export const metadata: Metadata = {
  title: "Your download — Gafar Aleshe",
  robots: { index: false },
};

export default function ThanksPage() {
  return <OrderResult />;
}
