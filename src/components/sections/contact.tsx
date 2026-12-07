"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Particles } from "@/components/magicui/particles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Icons } from "@/components/icons";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
} from "lucide-react";

const INTENT_TOPICS = [
  "Just saying hi",
  "Project or collaboration",
  "Career opportunity",
  "Recommendation or feedback",
  "Something else",
] as const;

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  topic: z.string().optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(1000, "Message must not exceed 1000 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

function getPhilippinesTime(): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function ContactSection() {
  const { personalInfo, contact } = portfolioData;
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();

  const [copied, setCopied] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSent, setIsSent] = React.useState(false);
  const [selectedTopic, setSelectedTopic] = React.useState<string>("Just saying hi");
  const [phTime, setPhTime] = React.useState<string>("");

  React.useEffect(() => {
    setPhTime(getPhilippinesTime());
    const interval = setInterval(() => {
      setPhTime(getPhilippinesTime());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      topic: "Just saying hi",
      message: "",
    },
  });

  const messageValue = watch("message") || "";
  const charCount = messageValue.length;

  const handleCopyEmail = async () => {
    const email = personalInfo.email;
    let didCopy = false;

    try {
      if (navigator.clipboard?.writeText && document.hasFocus()) {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.pointerEvents = "none";
        document.body.appendChild(textarea);
        textarea.select();
        didCopy = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } else if (document.hasFocus()) {
      toast.error("Couldn't copy automatically", {
        description: `Please copy manually: ${email}`,
      });
    }
  };

  const handleSelectTopic = (topic: string) => {
    if (selectedTopic === topic) {
      setSelectedTopic("");
      setValue("topic", "");
    } else {
      setSelectedTopic(topic);
      setValue("topic", topic);
    }
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.error || "Failed to send message. Please try again.");
      }

      setIsSubmitting(false);
      setIsSent(true);

      toast.success("Message sent successfully!", {
        description: `Thank you for reaching out! ${personalInfo.preferredName} will review your message and reply soon.`,
      });

      reset({
        name: "",
        email: "",
        phone: "",
        topic: selectedTopic,
        message: "",
      });

      setTimeout(() => setIsSent(false), 4000);
    } catch (err) {
      setIsSubmitting(false);
      const errorMessage =
        err instanceof Error ? err.message : `Please try again or email directly at ${personalInfo.email}`;
      toast.error("Failed to send message", {
        description: errorMessage,
      });
    }
  };

  const socialChannels = [
    {
      name: "GitHub",
      url: personalInfo.socials.find((s) => s.icon === "github")?.url || "https://github.com/efondo-aaronkyle",
      handle: "@efondo-aaronkyle",
      icon: Icons.gitHub,
    },
    {
      name: "LinkedIn",
      url: personalInfo.socials.find((s) => s.icon === "linkedin")?.url || "https://www.linkedin.com/in/aaron-kyle-efondo-7048ba264/",
      handle: "Aaron Kyle Efondo",
      icon: Icons.linkedIn,
    },
    {
      name: "Instagram",
      url: personalInfo.socials.find((s) => s.icon === "instagram")?.url || "https://www.instagram.com/kyleeefondo/",
      handle: "@kyleeefondo",
      icon: Icons.instagram,
    },
    {
      name: "Facebook",
      url: personalInfo.socials.find((s) => s.icon === "facebook")?.url || "https://www.facebook.com/Ronkyleee7/",
      handle: "@Ronkyleee7",
      icon: Icons.facebook,
    },
  ];

  const particleColor = mounted && resolvedTheme === "dark" ? "#a0a0a8" : "#737373";

  return (
    <section id="contact" className="relative pt-14 pb-20 sm:pt-16 sm:pb-20 lg:py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full overflow-hidden">
      {/* Ambient background particles */}
      <Particles
        className="absolute inset-0 -z-10 pointer-events-none opacity-25"
        quantity={35}
        ease={80}
        color={particleColor}
        refresh={mounted}
      />

      {/* Section Header */}
      <BlurFade delay={0.05}>
        <div className="flex flex-col gap-1.5 sm:gap-2 mb-5 sm:mb-8">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
            <span>{contact.eyebrow || "Get in touch"}</span>
          </div>

          {/* Headline */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
            {contact.heading}
          </h2>
        </div>
      </BlurFade>

      {/* Main Two-Column Layout (Open, Clean, Full-Width) */}
      <BlurFade delay={0.1}>
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative z-10">
            {/* Left Column: Direct Channels & Profiles (6 cols on desktop) */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-6">
                {/* Intro Copy */}
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {contact.subheading}
                </p>

                {/* Direct Email */}
                <div className="flex flex-col gap-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                    Write to me directly
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="group/mail inline-flex items-center gap-1.5 text-base sm:text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors border-b border-foreground/30 hover:border-primary pb-0.5"
                    >
                      <Mail className="size-4 text-primary shrink-0" />
                      <span>{personalInfo.email}</span>
                      <ArrowUpRight className="size-4 text-muted-foreground group-hover/mail:text-primary transition-transform group-hover/mail:translate-x-0.5 group-hover/mail:-translate-y-0.5 shrink-0" />
                    </a>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleCopyEmail}
                      className="h-7 px-3 rounded-full text-xs font-mono gap-1.5 hover:bg-muted/80 cursor-pointer shrink-0 border-border/60"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <Check className="size-3 text-foreground" />
                      ) : (
                        <Copy className="size-3 text-muted-foreground" />
                      )}
                      <span>Copy</span>
                    </Button>
                  </div>
                </div>

                {/* Social Profiles 2x2 Grid */}
                <div className="flex flex-col gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                    Social profiles
                  </span>
                  <div className="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-3.5 sm:gap-y-4">
                    {socialChannels.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <a
                          key={item.name}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-2 sm:gap-3 py-1 transition-colors min-w-0"
                        >
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            <IconComponent className="size-4.5 sm:size-5 text-foreground/80 group-hover:text-foreground transition-colors shrink-0" />
                            <div className="flex flex-col min-w-0">
                              <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                                {item.name}
                              </span>
                              <span className="text-[11px] font-mono text-muted-foreground truncate">
                                {item.handle}
                              </span>
                            </div>
                          </div>
                          <ArrowUpRight className="size-3.5 text-muted-foreground/60 group-hover:text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* CV Download Hyperlink */}
                <div className="pt-1">
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/resume inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors cursor-pointer w-fit"
                  >
                    <Download className="size-4 text-foreground/80 group-hover/resume:text-foreground transition-colors shrink-0" />
                    <span className="underline underline-offset-4 decoration-foreground/30 group-hover/resume:decoration-primary">
                      Download CV
                    </span>
                    <Badge
                      variant="secondary"
                      className="text-[10px] font-mono uppercase px-1.5 py-0 rounded text-muted-foreground group-hover/resume:text-foreground transition-all group-hover/resume:-translate-y-0.5 shrink-0"
                    >
                      PDF
                    </Badge>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Contact Form (6 cols on desktop) */}
            <div className="lg:col-span-6 pt-6 border-t border-border/50 lg:pt-0 lg:border-t-0 flex flex-col justify-between gap-6">
              <form
                suppressHydrationWarning
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-3.5"
              >
                  {/* Intent Topic Selection Chips */}
                  <div className="space-y-2.5">
                    <span className="text-xs font-medium text-foreground block">
                      What&apos;s on your mind?{" "}
                      <span className="text-muted-foreground text-[11px] font-normal">(optional)</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {INTENT_TOPICS.map((topic) => {
                        const isSelected = selectedTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => handleSelectTopic(topic)}
                            className={cn(
                              "inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11.5px] sm:text-xs font-medium transition-all cursor-pointer border",
                              isSelected
                                ? "bg-foreground text-background border-foreground shadow-xs font-semibold"
                                : "bg-background/40 text-muted-foreground border-border/50 hover:border-border hover:text-foreground hover:bg-muted/40"
                            )}
                          >
                            {isSelected && (
                              <span className="size-1.5 rounded-full bg-background shrink-0" />
                            )}
                            <span>{topic}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Form Inputs: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="name"
                        className="text-xs font-medium text-foreground flex items-center gap-1"
                      >
                        <span>Name</span>
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        autoComplete="name"
                        placeholder="Jane Doe"
                        {...register("name")}
                        aria-invalid={!!errors.name}
                        className="h-10 rounded-lg bg-background/40 border-border/60 hover:border-border focus-visible:border-foreground transition-colors"
                      />
                      {errors.name && (
                        <span className="text-[11px] text-destructive">
                          {errors.name.message}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="text-xs font-medium text-foreground flex items-center gap-1"
                      >
                        <span>Email</span>
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="jane@example.com"
                        {...register("email")}
                        aria-invalid={!!errors.email}
                        className="h-10 rounded-lg bg-background/40 border-border/60 hover:border-border focus-visible:border-foreground transition-colors"
                      />
                      {errors.email && (
                        <span className="text-[11px] text-destructive">
                          {errors.email.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Phone (optional) */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="phone"
                      className="text-xs font-medium text-foreground flex items-center gap-1.5"
                    >
                      <span>Phone</span>
                      <span className="text-muted-foreground text-[11px] font-normal">(optional)</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+63 912 345 6789"
                      {...register("phone")}
                      className="h-10 rounded-lg bg-background/40 border-border/60 hover:border-border focus-visible:border-foreground transition-colors"
                    />
                  </div>

                  {/* Message with Live Character Counter */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label
                        htmlFor="message"
                        className="text-xs font-medium text-foreground flex items-center gap-1"
                      >
                        <span>Message</span>
                        <span className="text-destructive">*</span>
                      </Label>
                      <span
                        className={cn(
                          "text-[11px] font-mono transition-colors",
                          charCount > 900
                            ? "text-amber-500 font-semibold"
                            : "text-muted-foreground/70"
                        )}
                      >
                        {charCount}/1000
                      </span>
                    </div>
                    <Textarea
                      id="message"
                      rows={4}
                      maxLength={1000}
                      placeholder="Tell me about your project, idea, or role..."
                      {...register("message")}
                      aria-invalid={!!errors.message}
                      className="resize-none min-h-28 rounded-lg bg-background/40 border-border/60 hover:border-border focus-visible:border-foreground transition-colors"
                    />
                    {errors.message && (
                      <span className="text-[11px] text-destructive">
                        {errors.message.message}
                      </span>
                    )}
                  </div>

                  {/* Action Row: Send Button */}
                  <div className="flex justify-end pt-1 sm:pt-0">
                    <Button
                      type="submit"
                      disabled={isSubmitting || isSent}
                      className={cn(
                        "group relative w-full sm:w-auto h-10 sm:h-9 px-4 rounded-lg font-semibold text-xs cursor-pointer shadow-sm transition-all duration-300 overflow-hidden min-w-[138px]",
                        isSent
                          ? "bg-emerald-600 hover:bg-emerald-600 text-white border-emerald-500 shadow-emerald-500/25 ring-2 ring-emerald-500/20"
                          : "hover:shadow-md"
                      )}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isSubmitting ? (
                          <motion.span
                            key="submitting"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.15 }}
                            className="flex items-center gap-1.5"
                          >
                            <span className="size-3.5 animate-spin rounded-full border-2 border-background border-t-transparent" />
                            <span>Sending...</span>
                          </motion.span>
                        ) : isSent ? (
                          <motion.span
                            key="sent"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            className="flex items-center gap-1.5 text-white font-semibold"
                          >
                            <Check className="size-3.5 stroke-[3]" />
                            <span>Message Sent!</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="idle"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.15 }}
                            className="flex items-center gap-1.5"
                          >
                            <span>Send Message</span>
                            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </Button>
                  </div>
                </form>
            </div>
          </div>

          {/* Horizontally Aligned Bottom Row: Local Time & Availability SLA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 border-t border-border/40 pt-5 mt-6 lg:border-t-0 lg:mt-0 lg:pt-8 text-xs font-mono text-muted-foreground text-center sm:text-left">
            {/* Left: Local Time */}
            <div className="flex items-center gap-2">
              <span className="uppercase tracking-wider text-[10px] font-semibold text-muted-foreground/80">
                Local time
              </span>
              <span className="font-semibold text-foreground">
                {phTime || "10:00 PM"}
              </span>
              <span className="text-muted-foreground/70 text-[11px]">in the Philippines</span>
            </div>

            {/* Right: Availability SLA */}
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
              </span>
              <span className="text-[11px]">{contact.responseTime}</span>
            </div>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
