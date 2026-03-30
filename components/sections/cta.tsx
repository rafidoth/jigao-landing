import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-20 lg:py-32">
      <Container size="md">
        <div className="relative overflow-hidden rounded-3xl bg-foreground text-background p-8 sm:p-12 lg:p-16">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-1/2 -right-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-1/2 -left-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Ready to get started?
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-lg opacity-80">
              Join thousands of users who are already experiencing the difference.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
              >
                Start for free
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-background/20 text-background hover:bg-background/10"
              >
                Contact sales
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
