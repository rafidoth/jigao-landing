"use client";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { WordGlow } from "@/components/ui/word-glow";
import { FloatingCard } from "@/components/ui/floating-card";
import { Bricolage_Grotesque } from "next/font/google";
import { cn } from "@/lib/utils";

const bricolage = Bricolage_Grotesque({
    subsets: ['latin'],
    weight: ["800", "500"]
})

const audienceWords = ["learners", "educators", "hiring teams"];

const studentAvatars = [
    "/images/avatar1.png",
    "/images/avatar2.png",
    "/images/avatar3.png",
];

const studentQuote =
    "Covered the syllabus twice. Solved past papers. Still no signal on what I actually know vs what I guessed. Practicing blind isn't confidence—it's noise.";

const educatorQuote =
    "Spent hours creating a test, only to realize half the questions were too easy and the other half too obscure. Balancing rigor and fairness shouldn't feel like guesswork.";

const hiringQuote =
    "We can test candidates at scale. Without monitoring, we can’t trust the scores for shortlisting.";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-zinc-100 to-transparent rounded-full blur-3xl opacity-50" />
            </div>

            {/* Floating Card - Students (Top Left) */}
            <FloatingCard
                audience="Students"
                avatars={studentAvatars}
                quote={studentQuote}
                className="hidden lg:block absolute left-4 xl:left-12 top-1/4 animate-float z-10"
            />

            {/* Floating Card - Educators (Right) */}
            <FloatingCard
                audience="Educators"
                avatars={studentAvatars}
                quote={educatorQuote}
                className="hidden lg:block absolute right-4 xl:right-12 top-1/3 animate-float-reverse z-10"
            />

            {/* Floating Card - Hiring Teams (Bottom Left) */}
            <FloatingCard
                audience="Hiring Teams"
                avatars={studentAvatars}
                quote={hiringQuote}
                className="hidden xl:block absolute left-4 xl:left-20 bottom-8 animate-float z-10"
                style={{ animationDelay: "1s" }}
            />

            <Container>
                <div className="flex flex-col items-center text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 text-sm font-medium mb-8">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Now available for early access</span>
                    </div>

                    {/* Headline */}
                    <h1 className={cn("max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-5xl xl:text-5xl", bricolage.className)}>
                        One platform for{" "}
                        <br />
                        <WordGlow words={audienceWords} interval={2000} className="text-4xl" />{" "}
                        <br />
                        to make exams.
                    </h1>

                    {/* Subheadline */}
                    <p className="mt-6 max-w-2xl text-lg text-black sm:text-xl lg:text-sm">
                        Make exams or self-tests on demand with AI, enforce integrity with live proctoring and screen monitoring, and produce verifiable performance signals for learning, teaching, and hiring decisions.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
                        <Button >
                            Get Started Free
                        </Button>
                        <Button variant="outline" >
                            See Demo
                        </Button>
                    </div>

                </div>
            </Container>
        </section>
    );
}
