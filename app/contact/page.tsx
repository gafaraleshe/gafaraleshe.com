import type { Metadata } from "next";
import { Row, Rows, SimplePage } from "@/components/SimplePage";
import {
  CV_PDF,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION,
  PHONE,
  PHONE_HREF,
} from "@/lib/cv";

export const metadata: Metadata = {
  title: "Contact — Gafar Aleshe",
  description: "Get in touch with Gafar Aleshe.",
};

export default function ContactPage() {
  return (
    <SimplePage
      title="Contact"
      intro={`${LOCATION}. Open to work, shoots and collaborations — I usually reply within a day.`}
    >
      <Rows>
        <Row label="Email" detail={EMAIL} href={`mailto:${EMAIL}`} />
        <Row label="Phone" detail={PHONE} href={PHONE_HREF} />
        <Row
          label="WhatsApp"
          detail={PHONE}
          href="https://wa.me/447882655541"
        />
        <Row label="LinkedIn" detail="in/gafaraleshe" href={LINKEDIN_URL} />
        <Row label="GitHub" detail="gafaraleshe" href={GITHUB_URL} />
        <Row
          label="Instagram"
          detail="@shot.by.gafar"
          href="https://www.instagram.com/shot.by.gafar/"
        />
        <Row label="Résumé" detail="PDF" href={CV_PDF} />
      </Rows>
    </SimplePage>
  );
}
