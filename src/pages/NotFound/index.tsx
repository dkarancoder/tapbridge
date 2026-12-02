import { ArrowLeft, Compass } from "lucide-react";
import { useSeo } from "../../hooks/useSeo";
import { Button, Container } from "../../components/common";

export default function NotFoundPage() {
  useSeo("Page Not Found", "The page you are looking for does not exist.", "");
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/5">
        <Compass className="h-7 w-7 text-zinc-300" />
      </span>
      <p className="mt-7 text-xs font-semibold uppercase tracking-[0.32em] text-zinc-600">
        404 Error
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500">
        The link may be outdated or the page may have moved. Return home or explore
        the TapBridge product collection.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button to="/">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
        <Button to="/shop" variant="secondary">
          Explore Products
        </Button>
      </div>
    </Container>
  );
}