import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, MapPin, Phone, MessageCircle, Navigation } from "lucide-react";
import { toast } from "sonner";
import { IMG } from "@/lib/images";
import { SCHOOL } from "@/lib/site";
import { contactSchema } from "@/lib/enquiry-schema";
import { submitContact } from "@/lib/enquiries.functions";
import { PageHero } from "@/components/site/Section";
import { FormField, inputCls } from "@/components/site/FormField";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [{ title: "Contact Buuk's Ark School | Royal View Estate, Ajah, Lagos" }, { name: "description", content: "Call, WhatsApp or visit Buuk's Ark School at Royal View Estate, Susan Orji Street, Ajah, Lagos. Get directions and send us a message." }, { property: "og:title", content: "Contact Buuk's Ark School | Royal View Estate, Ajah, Lagos" }, { property: "og:description", content: "Call, WhatsApp or visit Buuk's Ark School at Royal View Estate, Susan Orji Street, Ajah, Lagos. Get directions and send us a message." }, { property: "og:type", content: "website" }, { property: "og:url", content: "/contact" }, { name: "twitter:card", content: "summary_large_image" }],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Page,
});

function Page() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const m = useMutation({ mutationFn: send, onError: (e) => toast.error(e instanceof Error ? e.message : "Something went wrong. Please try again.") });
  const wa = `https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent("Hello Buuk's Ark School, I'd like to make an enquiry.")}`;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) { const k = String(issue.path[0]); errs[k] ??= issue.message; }
      setErrors(errs);
      return;
    }
    setErrors({});
    m.mutate({ data: parsed.data });
  };

  const cards = [
    { icon: Phone, t: "Call us", d: SCHOOL.phoneDisplay, href: `tel:${SCHOOL.phoneTel}`, ext: false },
    { icon: MessageCircle, t: "WhatsApp", d: "Chat with the school", href: wa, ext: true },
    { icon: Navigation, t: "Directions", d: "Open in Google Maps", href: SCHOOL.directionsUrl, ext: true },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title={<>We'd love to <em className="text-accent">hear from you</em></>} intro="Questions, visits or admissions — reach us by phone, WhatsApp or the form below." image={IMG.bus} />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <a key={c.t} href={c.href} {...(c.ext ? { target: "_blank", rel: "noreferrer" } : {})} className="group flex items-center gap-5 rounded-[1.5rem] border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-soft">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><c.icon /></span>
              <span><span className="block font-display text-xl">{c.t}</span><span className="text-muted-foreground">{c.d}</span></span>
            </a>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <div className="flex gap-4 rounded-[1.5rem] bg-secondary p-7">
              <MapPin className="h-6 w-6 shrink-0 text-primary" />
              <div><p className="font-display text-xl">{SCHOOL.name}</p><p className="text-muted-foreground">{SCHOOL.address}</p></div>
            </div>
            <iframe title="Map showing Buuk's Ark School" src={SCHOOL.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-5 h-[420px] w-full rounded-[1.5rem] border border-border" />
          </div>
          <div className="rounded-[2rem] bg-card p-8 shadow-soft md:p-10">
            {m.isSuccess ? (
              <div className="py-12 text-center animate-rise" role="status">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="mt-6 text-4xl">Message received</h2>
                <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">Thank you for contacting us. A member of our team will reply soon.</p>
                <button onClick={() => m.reset()} className="mt-8 rounded-full border border-border px-6 py-3 font-semibold hover:bg-secondary">Send another message</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5">
                <h2 className="text-3xl">Send us a message</h2>
                <FormField id="name" label="Your name" error={errors["name"]}><input id="name" name="name" className={inputCls} autoComplete="name" /></FormField>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField id="email" label="Email address" error={errors["email"]}><input id="email" name="email" type="email" className={inputCls} autoComplete="email" /></FormField>
                  <FormField id="phone" label="Phone (optional)" error={errors["phone"]}><input id="phone" name="phone" type="tel" className={inputCls} autoComplete="tel" /></FormField>
                </div>
                <FormField id="subject" label="Subject" error={errors["subject"]}><input id="subject" name="subject" className={inputCls} /></FormField>
                <FormField id="message" label="Message" error={errors["message"]}><textarea id="message" name="message" rows={5} className={inputCls} /></FormField>
                <button type="submit" disabled={m.isPending} className="flex items-center justify-center gap-2 rounded-full bg-primary py-4 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60">
                  {m.isPending && <Loader2 className="h-5 w-5 animate-spin" />}Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
