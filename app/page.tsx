/*
 * Home — the plain index. Same look as /cinema: the name, one line, and a
 * list of everywhere to go. The software portfolio lives at /code.
 */

import { Row, Rows, SimplePage } from "@/components/SimplePage";
import { CV_PDF, EMAIL } from "@/lib/cv";

export default function Home() {
  return (
    <SimplePage
      title="Gafar Aleshe"
      intro="Software engineer and filmmaker. Pick where to go:"
    >
      <Rows>
        <Row label="Code" detail="Experience, projects and skills" href="/code" />
        <Row label="Cinema" detail="Film, photo and colour" href="/cinema" />
        <Row label="Shop" detail="Wallpaper packs" href="/shop" />
        <Row label="CV" detail="Download the PDF" href={CV_PDF} />
        <Row label="Links" detail="Socials, gear and everything else" href="/links" />
        <Row label="Contact" detail={EMAIL} href="/contact" />
      </Rows>
    </SimplePage>
  );
}
