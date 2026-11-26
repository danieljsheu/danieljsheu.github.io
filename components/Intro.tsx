import { site } from "@/lib/site";

export default function Intro() {
  return (
    <section>
      <h1 className="text-xl font-semibold tracking-tight">{site.name}</h1>
      <p className="mt-1 text-muted">{site.tagline}</p>
      <p className="mt-6 leading-relaxed">{site.blurb}</p>
    </section>
  );
}
