import { useState } from "react";
import { motion } from "framer-motion";
import { dailyFrame, profile } from "../content";
import Viewfinder from "./Viewfinder";

function DailyFrame() {
  const [failed, setFailed] = useState(false);
  if (failed) return null; // GitHub unreachable: the hero still reads fine without it
  return (
    <figure className="mt-12">
      <a href={dailyFrame.repo} target="_blank" rel="noreferrer" className="block">
        <img
          src={dailyFrame.src}
          alt="Today's frame: an object detector's boxes and a vision-language model's caption over Wikimedia Commons' picture of the day"
          className="w-full rounded-[14px]"
          onError={() => setFailed(true)}
        />
      </a>
      <figcaption className="mt-3 font-mono text-xs leading-relaxed text-muted">
        <span className="text-lime">live</span> · RF-DETR and Qwen3-VL look at Wikimedia’s picture of the day. A GitHub
        Action redraws this every morning, and every box and caption is the models’ own output.
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <section id="top" className="section pt-14 md:pt-20">
      <Viewfinder className="px-6 py-10 md:px-10 md:py-14">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="hud">{profile.place}</p>
            <p className="flex items-center gap-2 font-mono text-sm text-lime">
              <span className="ping relative h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
              <span className="hud text-muted">now</span>
              {profile.now}
            </p>
          </div>

          <h1 className="mt-8 font-mono text-4xl font-bold uppercase tracking-[0.12em] text-fg sm:text-6xl">
            {profile.name}
            <span className="cursor ml-3 inline-block h-[0.8em] w-[0.38em] translate-y-[0.08em] bg-lav" aria-hidden="true" />
          </h1>
          <p className="mt-4 font-mono text-base text-muted sm:text-lg">
            <span className="text-fg">{profile.role}</span>
            <span className="mx-3">/</span>
            {profile.focus}
          </p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg/85">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-lav">see projects</a>
            <a href="#contact" className="btn-ghost">get in touch</a>
          </div>
        </motion.div>
      </Viewfinder>
      <DailyFrame />
    </section>
  );
}
