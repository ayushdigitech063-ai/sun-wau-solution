import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="relative flex min-h-[75vh] flex-1 items-center overflow-hidden bg-background py-20">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-light-blue/80 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-light-green/80 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-xl rounded-3xl border border-border bg-white p-8 text-center shadow-lg sm:p-12">
          <span className="inline-block rounded-full bg-light-green px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-primary">
            Error 404
          </span>

          <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-navy sm:text-6xl">
            404
          </h1>
          <h2 className="mt-2 text-xl font-bold text-navy sm:text-2xl">
            Page Not Found
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            The page you are looking for might have been moved, removed, or is
            temporarily unavailable.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/" size="lg">
              Back to Home
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button href="/services/" variant="outline" size="lg">
              Explore Services
            </Button>
          </div>
        </div>
      </Container>
    </main>
    <Footer />
    </>
  );
}
