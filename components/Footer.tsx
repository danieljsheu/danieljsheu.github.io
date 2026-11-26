import { lastUpdated } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto pt-24 text-xs text-muted">
      Last updated {lastUpdated}
    </footer>
  );
}
