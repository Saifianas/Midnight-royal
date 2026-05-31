import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Doors } from "@/components/invitation/Doors";
import { Hero } from "@/components/invitation/Hero";
import { Invitation } from "@/components/invitation/Invitation";
import { Gallery } from "@/components/invitation/Gallery";
import { Countdown } from "@/components/invitation/Countdown";
import { Timeline } from "@/components/invitation/Timeline";
import { Venue } from "@/components/invitation/Venue";
import { DressCode } from "@/components/invitation/DressCode";
import { Events } from "@/components/invitation/Events";
import { Info } from "@/components/invitation/Info";
import { Rsvp } from "@/components/invitation/Rsvp";
import { Footer } from "@/components/invitation/Footer";
import { Stars } from "@/components/invitation/Stars";

const Index = () => {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.title = "Sam & Sofía · Wedding Invitation";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "You're invited to the wedding of Sam & Sofía — June 14, 2026 at The Grand Palace, London. Midnight Royal invitation.");
    if (opened) document.body.style.overflow = "auto";
    else document.body.style.overflow = "hidden";
  }, [opened]);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="fixed inset-0 -z-10" style={{ background: "var(--gradient-royal)" }} />
      <Stars count={70} />

      <AnimatePresence>
        {!opened && <Doors key="doors" onOpen={() => setOpened(true)} />}
      </AnimatePresence>

      <main>
        <Hero />
        <Invitation />
        <Gallery />
        <Countdown />
        <Timeline />
        <Venue />
        <DressCode />
        <Events />
        <Info />
        <Rsvp />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
