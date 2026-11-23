import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full text-center py-16">
        <span className="gold-accent mx-auto mb-4" />
        <p className="text-sm font-bold uppercase tracking-wider text-gold">404 Error</p>
        <h1
          className="text-3xl md:text-4xl font-bold text-navy mt-2 tracking-tight"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Page Not Found
        </h1>
        <p className="text-text-muted text-sm mt-4 leading-relaxed">
          The requested page could not be located or may have been relocated. Please return to the homepage or explore our services.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Button href="/" variant="primary" size="md">
            Return to Homepage
          </Button>
          <Button href="/services" variant="secondary" size="md">
            View Services
          </Button>
        </div>
      </div>
    </div>
  );
}

