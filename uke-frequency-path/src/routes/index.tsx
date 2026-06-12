import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import guitarImage from "@/assets/uke-guitar.jpg";
import ukuleleImage from "@/assets/uke-identity.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://ukelalala.lovable.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://ukelalala.lovable.app/" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "UKE — Frequency Path",
        url: "https://ukelalala.lovable.app/",
        description: "Enter UKE, a cinematic journey where sound evolves from emotion into identity.",
        publisher: {
          "@type": "Organization",
          name: "UKE",
          url: "https://ukelalala.lovable.app/",
        },
      }),
    }],
  }),
  component: Index,
});

const notes = ["♪", "·", "♫", "·", "♩", "♪", "·", "♫", "♩", "·", "♪", "♫"];
const notePositions = ["left-[8%] top-[30%]","left-[18%] top-[67%]","left-[30%] top-[20%]","left-[41%] top-[76%]","left-[57%] top-[14%]","left-[68%] top-[69%]","left-[82%] top-[27%]","left-[91%] top-[58%]","left-[12%] top-[82%]","left-[75%] top-[87%]","left-[49%] top-[34%]","left-[88%] top-[78%]"];

function Index() {
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<{ context: AudioContext; nodes: AudioNode[] } | null>(null);

  useEffect(() => () => {
    audioRef.current?.nodes.forEach((node) => node.disconnect());
    void audioRef.current?.context.close();
  }, []);

  const toggleSound = () => {
    if (audioRef.current) {
      audioRef.current.nodes.forEach((node) => node.disconnect());
      void audioRef.current.context.close();
      audioRef.current = null;
      setSoundOn(false);
      return;
    }
    const context = new window.AudioContext();
    const master = context.createGain();
    const filter = context.createBiquadFilter();
    master.gain.setValueAtTime(0, context.currentTime);
    master.gain.linearRampToValueAtTime(0.035, context.currentTime + 2.5);
    filter.type = "lowpass";
    filter.frequency.value = 520;
    filter.connect(master).connect(context.destination);
    const oscillators = [110, 164.81, 220].map((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.42 : 0.08;
      oscillator.connect(gain).connect(filter);
      oscillator.start();
      return oscillator;
    });
    audioRef.current = { context, nodes: [...oscillators, filter, master] };
    setSoundOn(true);
  };

  return <main className="relative bg-background text-foreground">
    <div className="noise pointer-events-none fixed inset-0 z-50 opacity-[0.025] mix-blend-screen" />
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-6 md:px-10">
      <a href="#origin" className="font-display text-lg tracking-[0.38em]">UKE</a>
      <div className="flex items-center gap-3"><span className="hidden text-[0.58rem] uppercase tracking-[0.24em] text-muted-foreground sm:block">Frequency Path</span><Button onClick={toggleSound} aria-label={soundOn ? "Mute ambient sound" : "Play ambient sound"} variant="cinematicGhost" size="icon">{soundOn ? <Volume2 /> : <VolumeX />}</Button></div>
    </header>

    <section id="origin" className="relative flex min-h-[100svh] items-end overflow-hidden px-6 pb-14 pt-28 md:items-center md:px-12 md:pb-0 lg:px-20">
      <div className="absolute left-1/2 top-1/2 h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[140px] glow-breathe" />
      <div className="absolute left-1/2 top-[52%] h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15 shadow-[0_0_120px_var(--primary)] opacity-20" />
      <div className="absolute inset-0 z-10">{notes.map((note, index) => <span key={`${note}-${index}`} className={`note absolute float-slow font-display text-primary/40 ${notePositions[index]}`}>{note}</span>)}</div>
      <img src={guitarImage} alt="A mahogany guitar floating in cyan and gold light" width={1024} height={1536} className="instrument-mask float-slow absolute left-1/2 top-[48%] h-[86vh] w-auto max-w-[82vw] -translate-x-1/2 -translate-y-1/2 object-contain opacity-90 mix-blend-screen md:h-[100vh]" />
      <div className="relative z-20 max-w-2xl cinematic-reveal">
        <p className="mb-5 text-[0.6rem] uppercase tracking-[0.42em] text-primary">01 — The origin of sound</p>
        <h1 className="font-display text-4xl leading-[1.08] tracking-[-0.02em] sm:text-6xl lg:text-7xl">Every sound<br /><span className="text-primary">begins somewhere.</span></h1>
        <p className="mt-6 max-w-md text-sm font-light leading-7 text-muted-foreground md:text-base">UKE is not an instrument. It is a journey from emotion to expression.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Button asChild variant="cinematic" size="cinematic"><a href="#journey"><Play className="fill-current" />Enter experience</a></Button><Button asChild variant="cinematicGhost" size="cinematic"><a href="#journey">Explore journey <ArrowDown /></a></Button></div>
      </div>
      <p className="absolute bottom-8 right-10 z-20 hidden text-[0.55rem] uppercase tracking-[0.35em] text-muted-foreground [writing-mode:vertical-rl] md:block">Scroll to follow the frequency</p>
    </section>

    <section id="journey" className="relative min-h-[140vh] overflow-hidden px-6 py-36 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl"><div className="max-w-lg"><p className="mb-5 text-[0.6rem] uppercase tracking-[0.42em] text-accent">02 — Frequency path</p><h2 className="font-display text-4xl leading-tight md:text-6xl">Sound does not<br />stay still.</h2><p className="mt-6 text-sm leading-7 text-muted-foreground">It evolves as emotion travels.</p></div>
        <div className="relative mt-20 grid min-h-[720px] grid-cols-2 items-center gap-4 md:mt-0">
          <figure className="relative z-10 self-start md:w-3/4"><img src={guitarImage} alt="Guitar, the origin of sound" loading="lazy" width={1024} height={1536} className="instrument-mask h-[430px] w-full object-contain opacity-60 mix-blend-screen md:h-[620px]" /><figcaption className="text-center"><span className="font-display text-lg">Origin</span><span className="mt-2 block text-[0.55rem] uppercase tracking-[0.3em] text-muted-foreground">Depth · Emotion · Foundation</span></figcaption></figure>
          <figure className="relative z-10 mt-64 justify-self-end md:w-3/4"><img src={ukuleleImage} alt="Ukulele, sound becoming identity" loading="lazy" width={1024} height={1536} className="instrument-mask h-[430px] w-full object-contain mix-blend-screen md:h-[620px]" /><figcaption className="text-center"><span className="font-display text-lg text-accent">Identity</span><span className="mt-2 block text-[0.55rem] uppercase tracking-[0.3em] text-muted-foreground">Lightness · Freedom · UKE</span></figcaption></figure>
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 700" fill="none" aria-hidden="true"><path d="M150 330 C 360 80, 570 650, 850 360" stroke="var(--border)" strokeWidth="1" /><path className="path-flow" d="M150 330 C 360 80, 570 650, 850 360" stroke="var(--accent)" strokeWidth="2" /></svg>
        </div>
      </div>
    </section>

    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-28 text-center"><div className="absolute h-[40rem] w-[40rem] rounded-full bg-accent/10 blur-[120px] glow-breathe" /><img src={ukuleleImage} alt="The UKE identity ukulele in a cyan aura" loading="lazy" width={1024} height={1536} className="instrument-mask float-slow absolute h-[90vh] w-auto max-w-[90vw] object-contain opacity-65 mix-blend-screen" /><div className="relative z-10"><p className="mb-7 text-[0.6rem] uppercase tracking-[0.42em] text-accent">03 — Identity</p><h2 className="font-display text-4xl leading-tight md:text-7xl">UKE is where sound<br /><span className="text-accent">becomes identity.</span></h2></div></section>

    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center"><div className="sound-wave absolute inset-y-0 left-0 flex w-[200%] items-center opacity-20">{[0,1].map((item) => <svg key={item} viewBox="0 0 1600 300" className="w-1/2 shrink-0" fill="none"><path d="M0 150 Q100 20 200 150 T400 150 T600 150 T800 150 T1000 150 T1200 150 T1400 150 T1600 150" stroke="var(--accent)" /><path d="M0 150 Q80 90 160 150 T320 150 T480 150 T640 150 T800 150 T960 150 T1120 150 T1280 150 T1440 150 T1600 150" stroke="var(--primary)" /></svg>)}</div><div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--surface),transparent_62%)]" /><div className="relative z-10 max-w-4xl"><p className="mb-8 text-[0.6rem] uppercase tracking-[0.42em] text-primary">04 — Emotional soundspace</p><h2 className="font-display text-4xl leading-tight md:text-7xl">Close your eyes.<br /><span className="italic text-muted-foreground">Listen with your imagination.</span></h2><Button onClick={toggleSound} variant="cinematicGhost" size="cinematic" className="mt-12">{soundOn ? <><Pause />Pause soundscape</> : <><Music2 />Hear soundscape</>}</Button></div></section>

    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center"><div className="absolute h-80 w-80 rounded-full bg-primary/10 blur-[100px] glow-breathe" /><div className="relative z-10"><p className="mb-8 text-[0.6rem] uppercase tracking-[0.42em] text-primary">05 — The final moment</p><h2 className="font-display text-5xl md:text-8xl">Become UKE.</h2><p className="mx-auto mt-6 max-w-sm text-sm leading-7 text-muted-foreground">The frequency was always yours.<br />Now give it a voice.</p><Button asChild variant="cinematic" size="cinematic" className="mt-10"><a href="#origin">Enter UKE <Play className="fill-current" /></a></Button></div></section>
    <footer className="flex items-center justify-between border-t border-border/40 px-6 py-8 text-[0.55rem] uppercase tracking-[0.25em] text-muted-foreground md:px-10"><span>UKE © 2026</span><span>Emotion → Expression</span></footer>
  </main>;
}
