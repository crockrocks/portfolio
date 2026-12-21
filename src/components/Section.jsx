import { motion } from "framer-motion";

// A numbered section with a HUD-style heading, fading in once on scroll.
export default function Section({ id, index, title, note, children }) {
  return (
    <section id={id} className="section scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
          <h2 className="font-mono text-xl text-fg md:text-2xl">
            <span className="mr-3 text-lav">{index}</span>
            {title}
          </h2>
          {note && <p className="hud hidden sm:block">{note}</p>}
        </div>
        <div className="mt-8">{children}</div>
      </motion.div>
    </section>
  );
}
