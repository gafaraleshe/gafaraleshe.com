import type { Metadata } from "next";
import { Row, Rows, SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "Cinema — Gafar Aleshe",
  description:
    "Film and photography by Gafar Aleshe, through Gaffy Studios and SHOTBYGAFAR.",
};

export default function CinemaPage() {
  return (
    <SimplePage
      title="Cinema"
      intro="Film, photo and colour. No films up yet, they're on the way. Until then, the stills and studio live here:"
    >
      <Rows>
        <Row
          label="Gaffy Studios"
          detail="The film studio, with stills — gaffystudios.com"
          href="https://gaffystudios.com"
        />
        <Row
          label="SHOTBYGAFAR"
          detail="Photography and video bookings — shotbygafar.com"
          href="https://shotbygafar.com"
        />
        <Row
          label="Instagram"
          detail="@shot.by.gafar"
          href="https://www.instagram.com/shot.by.gafar/"
        />
        <Row label="Contact" detail="Book a shoot or say hello" href="/contact" />
      </Rows>
    </SimplePage>
  );
}
