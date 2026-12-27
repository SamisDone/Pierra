"use client";

import { useState, type FormEvent } from "react";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

import { useLanguage } from "@/i18n/LanguageContext";

const FORM_KEY = process.env.NEXT_PUBLIC_STATICFORMS_KEY;

const Contact = () => {
  const { messages } = useLanguage();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      if (!FORM_KEY) throw new Error("NEXT_PUBLIC_STATICFORMS_KEY is not set");
      const response = await fetch("https://api.staticforms.dev/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          apiKey: FORM_KEY,
          subject: "Consultation request",
          ...Object.fromEntries(new FormData(form)),
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(`Form service: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative w-full flex flex-col items-center justify-center py-12 md:py-16 overflow-hidden snap-start">
      <div className="container relative z-10 mx-auto px-6 h-full flex flex-col justify-center pt-8 md:pt-12 pb-8 md:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", stiffness: 80, damping: 20 }}
          className="bg-card rounded-3xl p-6 md:p-8 shadow-xl border border-border/50 text-center w-full max-w-4xl mx-auto"
        >
          <p className="section-tagline">
            {messages.contact.tagline}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-4 text-foreground tracking-tight">
            {messages.contact.title}
          </h2>
          <p className="text-muted-foreground mb-6 text-sm md:text-base max-w-xl mx-auto">
            {messages.contact.description}
          </p>
          
          <form className="space-y-4 mx-auto text-left" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium leading-none text-foreground">{messages.contact.nameLabel}</label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  className="flex h-10 w-full rounded-full border border-input bg-background px-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder={messages.contact.namePlaceholder}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium leading-none text-foreground">{messages.contact.emailLabel}</label>
                <input
                  id="email"
                  name="email"
                  autoComplete="email"
                  type="email"
                  className="flex h-10 w-full rounded-full border border-input bg-background px-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder={messages.contact.emailPlaceholder}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium leading-none text-foreground">{messages.contact.messageLabel}</label>
              <textarea
                id="message"
                name="message"
                className="flex min-h-[100px] w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-y"
                placeholder={messages.contact.messagePlaceholder}
                required
              />
            </div>
            
            <div className="text-center pt-2">
              <Button type="submit" size="lg" className="w-full sm:w-auto px-12 text-xs" disabled={status === "sending"}>
                {messages.contact.submit}
              </Button>
              <p role="status" className="notranslate mt-4 min-h-5 text-sm text-foreground">
                {status !== "idle" && <span key={status}>{messages.contact[status]}</span>}
              </p>
            </div>
          </form>
        </motion.div>
      </div>
      
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-secondary/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
};

export default Contact;
