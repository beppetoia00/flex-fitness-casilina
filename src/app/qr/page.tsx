import type { Metadata } from "next";
import { qrPromo } from "@/content";
import { Header } from "@/components/Header";
import { QrExperience } from "@/components/qr/QrExperience";

// Pagina del QR stampato sul volantino di Natale: NON cambiare il percorso /qr.
export const metadata: Metadata = {
  title: qrPromo.metaTitle,
  robots: { index: false, follow: false },
};

export default function QrPage() {
  return (
    <>
      <Header variant="minimal" />
      <main className="bg-flex-black">
        <QrExperience />
      </main>
    </>
  );
}
