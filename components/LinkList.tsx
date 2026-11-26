import { links } from "@/lib/site";

export default function LinkList() {
  return (
    <nav aria-label="Links" className="mt-8">
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map((l) => {
          const external = l.href.startsWith("http");
          return (
            <li key={l.label}>
              <a
                href={l.href}
                className="underline decoration-rule underline-offset-4 hover:decoration-current"
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {l.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
