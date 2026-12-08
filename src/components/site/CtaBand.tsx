import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBand() {
  return (
    <section className="px-6 py-24">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-primary px-8 py-20 text-center text-primary-foreground md:px-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/20" />
        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-primary-foreground/5" />
        <h2 className="relative mx-auto max-w-3xl text-4xl leading-tight md:text-6xl">Give Your Child a Great Place to Begin.</h2>
        <p className="relative mx-auto mt-6 max-w-xl text-lg text-primary-foreground/80">Tell us a little about your child and our admissions team will be in touch to arrange a visit.</p>
        <Link to="/admissions" className="relative mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5">
          Start Your Admission Enquiry <ArrowRight className="h-5 w-5" />
        </Link>
      </Reveal>
    </section>
  );
}
