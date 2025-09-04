import Image from "next/image";
import { Button } from "./ui/button";
import { site } from "@/lib/utils";
export default function Hero() {
  return (
    <section className="section">
      <div className="container grid md:grid-cols-[1.2fr,0.8fr] gap-10 items-center">
        <div>
          <p className="subtle">Hello, I’m</p>
          <h1 className="h1 mt-2">Samarth Prajapati</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{site.tagline}</p>
          <div className="mt-6 flex gap-3">
            <Button asChild><a href="#projects">View Projects</a></Button>
            <Button asChild variant="outline"><a href={site.social.resume} target="_blank" rel="noreferrer">Download Résumé</a></Button>
          </div>
          <div className="mt-6 flex gap-4 text-sm">
            <a className="link" href={site.social.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={site.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link" href={`mailto:${site.email}`}>Email</a>
          </div>
        </div>
        <div className="relative mx-auto w-48 h-48 md:w-60 md:h-60 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg">
          <Image src="/headshot.png" alt="Samarth headshot" fill className="object-cover" />
        </div>
      </div>
    </section>
  );
}
