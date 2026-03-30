import { Container } from "@/components/ui/container";
import type { Feature } from "@/types";

const features: Feature[] = [
  {
    id: "1",
    title: "Feature One",
    description: "Brief description of the feature and its benefits to the user.",
  },
  {
    id: "2",
    title: "Feature Two",
    description: "Brief description of the feature and its benefits to the user.",
  },
  {
    id: "3",
    title: "Feature Three",
    description: "Brief description of the feature and its benefits to the user.",
  },
  {
    id: "4",
    title: "Feature Four",
    description: "Brief description of the feature and its benefits to the user.",
  },
  {
    id: "5",
    title: "Feature Five",
    description: "Brief description of the feature and its benefits to the user.",
  },
  {
    id: "6",
    title: "Feature Six",
    description: "Brief description of the feature and its benefits to the user.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-zinc-50">
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Everything you need
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            A comprehensive set of features designed to help you succeed.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="group relative p-6 bg-white rounded-2xl border border-zinc-200 hover:border-zinc-300 transition-all duration-300 hover:shadow-lg"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Icon placeholder */}
              <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-6 h-6 text-zinc-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                  />
                </svg>
              </div>

              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-zinc-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
