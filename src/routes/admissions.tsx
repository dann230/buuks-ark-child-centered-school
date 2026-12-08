import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { IMG } from "@/lib/images";
import { CLASS_LEVELS, SCHOOL } from "@/lib/site";
import { admissionSchema } from "@/lib/enquiry-schema";
import { submitAdmission } from "@/lib/enquiries.functions";
import { PageHero, SectionHeading } from "@/components/site/Section";
import { FormField, inputCls } from "@/components/site/FormField";
export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [{ title: "Admissions | Apply to Buuk's Ark School, Ajah Lagos" }, { name: "description", content: "Start your admission enquiry for nursery and primary school places at Buuk's Ark School in Ajah, Lagos." }, { property: "og:title", content: "Admissions | Apply to Buuk's Ark School, Ajah Lagos" }, { property: "og:description", content: "Start your admission enquiry for nursery and primary school places at Buuk's Ark School in Ajah, Lagos." }, { property: "og:type", content: "website" }, { property: "og:url", content: "/admissions" }, { name: "twitter:card", content: "summary_large_image" }],
    links: [{ rel: "canonical", href: "/admissions" }],
  }),
  component: Page,
});

const levels = [
  { t: "Early Years", d: "Our youngest learners" },
  { t: "Nursery", d: "Pre-nursery to reception" },
  { t: "Primary", d: "Primary 1 to 6" },
  { t: "After-School", d: "Extended day care" },
];
const steps = ["Send your enquiry using the form", "Our admissions team contacts you", "Visit the school and meet our team", "Receive guidance on next steps"];

function Page() {
  const send = useServerFn(submitAdmission);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const m = useMutation({ mutationFn: send, onError: (e) => toast.error(e instanceof Error ? e.message : "Something went wrong. Please try again.") });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = admissionSchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) { const k = String(issue.path[0]); errs[k] ??= issue.message; }
      setErrors(errs);
      return;
    }
    setErrors({});
    m.mutate({ data: parsed.data });
  };

  return (
    <>
      <PageHero eyebrow="Admissions" title={<>Begin your child's journey <em className="text-accent">with us</em></>} intro="We welcome enquiries throughout the year. Tell us about your child and we'll guide you through the next steps personally." image={IMG.nursery} />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="Levels" title="Classes we offer" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {levels.map((l) => <div key={l.t} className="rounded-[1.5rem] bg-secondary p-7"><h3 className="text-2xl">{l.t}</h3><p className="mt-1 text-muted-foreground">{l.d}</p></div>)}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">For school fees, entry requirements and dates, please ask our admissions team — they'll share the current details with you directly.</p>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="How it works" title="A simple, personal process" />
            <ol className="mt-10 space-y-6">
              {steps.map((s, i) => <li key={s} className="flex gap-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg text-primary-foreground">{i + 1}</span><p className="pt-2 text-lg">{s}</p></li>)}
            </ol>
            <p className="mt-10 text-muted-foreground">Prefer to talk? Call <a className="font-semibold text-primary" href={`tel:${SCHOOL.phoneTel}`}>{SCHOOL.phoneDisplay}</a></p>
          </div>

          <div id="enquiry" className="rounded-[2rem] bg-card p-8 shadow-soft md:p-12">
            {m.isSuccess ? (
              <div className="py-12 text-center animate-rise" role="status">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="mt-6 text-4xl">Thank you!</h2>
                <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">Your admission enquiry has been received. Our admissions team will contact you shortly.</p>
                <button onClick={() => m.reset()} className="mt-8 rounded-full border border-border px-6 py-3 font-semibold hover:bg-secondary">Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5 md:grid-cols-2">
                <h2 className="text-3xl md:col-span-2">Admission enquiry</h2>
                <div className="md:col-span-2"><FormField id="parentName" label="Parent / guardian name" error={errors["parentName"]}><input id="parentName" name="parentName" className={inputCls} autoComplete="name" /></FormField></div>
                <FormField id="childName" label="Child's name" error={errors["childName"]}><input id="childName" name="childName" className={inputCls} /></FormField>
                <FormField id="childAge" label="Child's age" error={errors["childAge"]}><input id="childAge" name="childAge" className={inputCls} placeholder="e.g. 4 years" /></FormField>
                <div className="md:col-span-2"><FormField id="classApplying" label="Class applying for" error={errors["classApplying"]}>
                  <select id="classApplying" name="classApplying" className={inputCls} defaultValue=""><option value="" disabled>Select a class</option>{CLASS_LEVELS.map((c) => <option key={c}>{c}</option>)}</select>
                </FormField></div>
                <FormField id="phone" label="Parent's phone number" error={errors["phone"]}><input id="phone" name="phone" type="tel" className={inputCls} autoComplete="tel" placeholder="+234 ..." /></FormField>
                <FormField id="email" label="Email address" error={errors["email"]}><input id="email" name="email" type="email" className={inputCls} autoComplete="email" /></FormField>
                <div className="md:col-span-2"><FormField id="message" label="Additional message (optional)" error={errors["message"]}><textarea id="message" name="message" rows={4} className={inputCls} /></FormField></div>
                <button type="submit" disabled={m.isPending} className="flex items-center justify-center gap-2 rounded-full bg-primary py-4 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60 md:col-span-2">
                  {m.isPending && <Loader2 className="h-5 w-5 animate-spin" />}Submit enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
