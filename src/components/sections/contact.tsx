"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { portfolioData } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Card } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Globe2,
  Send,
} from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const { personalInfo, contact } = portfolioData;
  const [copied, setCopied] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate submission delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Form submitted successfully:", data);
    setIsSubmitting(false);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 6000);
  };

  const githubUrl = personalInfo.socials.find((s) => s.icon === "github")?.url;
  const linkedinUrl = personalInfo.socials.find((s) => s.icon === "linkedin")?.url;

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      {/* Section Header */}
      <BlurFade delay={0.05}>
        <div className="flex flex-col gap-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
            <span>Contact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {contact.heading}
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            {contact.subheading}
          </p>
        </div>
      </BlurFade>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Left Column: Direct Contact Info (2 cols on desktop) */}
        <BlurFade delay={0.1} className="md:col-span-2 flex flex-col gap-5">
          {/* Email Quick Action Card */}
          <Card className="border-border/60 bg-card/60 backdrop-blur-sm p-5 hover:border-border transition-all">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">
              Direct Contact
            </span>
            <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-muted/40 border border-border/40">
              <span className="text-xs sm:text-sm font-mono font-medium text-foreground truncate select-all">
                {personalInfo.email}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopyEmail}
                className="size-8 shrink-0 rounded-md hover:bg-muted"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check className="size-3.5 text-emerald-500" />
                ) : (
                  <Copy className="size-3.5 text-muted-foreground" />
                )}
              </Button>
            </div>
            {copied && (
              <span className="text-[11px] text-emerald-500 font-mono mt-1.5 inline-block">
                Copied to clipboard!
              </span>
            )}
          </Card>

          {/* Availability & Response Time */}
          <Card className="border-border/60 bg-card/60 backdrop-blur-sm p-5 space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0">
                <Clock className="size-4" />
              </div>
              <div>
                <span className="text-xs font-medium text-muted-foreground">Response Time</span>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  {contact.responseTime}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-border/40">
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                <Globe2 className="size-4" />
              </div>
              <div>
                <span className="text-xs font-medium text-muted-foreground">Location & Remote</span>
                <p className="text-xs text-foreground mt-0.5 leading-relaxed">
                  {contact.locationNote}
                </p>
              </div>
            </div>
          </Card>

          {/* Social Profiles & Resume */}
          <div className="flex items-center gap-2">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "flex-1 gap-2 text-xs font-medium"
                )}
              >
                <Icons.gitHub className="size-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "flex-1 gap-2 text-xs font-medium"
                )}
              >
                <Icons.linkedIn className="size-3.5" />
                <span>LinkedIn</span>
              </a>
            )}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "gap-1.5 text-xs font-medium"
              )}
            >
              <Download className="size-3.5" />
              <span>CV</span>
            </a>
          </div>
        </BlurFade>

        {/* Right Column: Validated Contact Form (3 cols on desktop) */}
        <BlurFade delay={0.16} className="md:col-span-3">
          <Card className="border-border/60 bg-card/60 backdrop-blur-sm p-6 sm:p-8">
            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center gap-3 animate-in fade-in zoom-in-95">
                <div className="size-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                  <CheckCircle2 className="size-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Message Sent Successfully!</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  Thank you for reaching out, {personalInfo.preferredName} will review your message and respond shortly.
                </p>
              </div>
            ) : (
              <form
                suppressHydrationWarning
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-xs">
                      Your Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      autoComplete="name"
                      placeholder="Jane Doe"
                      {...register("name")}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <span className="text-[11px] text-destructive">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-xs">
                      Your Email <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jane@example.com"
                      {...register("email")}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <span className="text-[11px] text-destructive">
                        {errors.email.message}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <Label htmlFor="subject" className="text-xs">
                    Subject <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="subject"
                    autoComplete="off"
                    placeholder="Project Inquiry / Job Opportunity"
                    {...register("subject")}
                    aria-invalid={!!errors.subject}
                  />
                  {errors.subject && (
                    <span className="text-[11px] text-destructive">
                      {errors.subject.message}
                    </span>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-xs">
                    Message <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    rows={4}
                    placeholder="Tell me about your project, timeline, or open role..."
                    {...register("message")}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <span className="text-[11px] text-destructive">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gap-2 font-medium cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="size-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </Button>
              </form>
            )}
          </Card>
        </BlurFade>
      </div>
    </section>
  );
}
