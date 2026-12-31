import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Send } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { PORTFOLIO_PROFILE } from '@/constants/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'fallback' | 'error';
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Please enter a subject.';
    if (values.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${PORTFOLIO_PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!formEndpoint) {
      setFeedback({
        type: 'fallback',
        message:
          'No backend email service is configured in this static build. Use the direct email draft button or copy your message below.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Failed to send');
      }

      setFeedback({
        type: 'success',
        message: 'Message sent successfully. Thank you for reaching out.',
      });
      setValues(INITIAL_VALUES);
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Could not submit via the configured endpoint. Please use direct email or WhatsApp below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${PORTFOLIO_PROFILE.contact.email}\nSubject: ${values.subject}\nFrom: ${values.name} (${values.email})\n\n${values.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full border-t border-theme-subtle bg-theme-primary px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          index="08"
          eyebrow="Get In Touch"
          title="LET'S"
          highlight="CONNECT"
          subtitle="Open to frontend engineering, full-stack web development, and collaborative opportunities."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-theme-subtle bg-theme-secondary p-6">
              <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#FF6B35]">
                Direct Channels
              </span>

              <div className="mt-5 divide-y divide-white/[0.06]">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                  className="group flex items-center justify-between py-4 transition-colors hover:text-[#FF6B35]"
                >
                  <div>
                    <span className="block font-mono-code text-[10px] uppercase tracking-wider text-theme-muted">
                      Email
                    </span>
                    <span className="mt-1 block font-heading text-sm sm:text-base text-theme-primary group-hover:text-[#FF6B35]">
                      {PORTFOLIO_PROFILE.contact.email}
                    </span>
                  </div>
                  <Mail className="h-4 w-4 text-theme-muted group-hover:text-[#FF6B35]" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 transition-colors hover:text-[#FF6B35]"
                >
                  <div>
                    <span className="block font-mono-code text-[10px] uppercase tracking-wider text-theme-muted">
                      WhatsApp
                    </span>
                    <span className="mt-1 block font-heading text-sm sm:text-base text-theme-primary group-hover:text-[#FF6B35]">
                      {PORTFOLIO_PROFILE.contact.whatsapp}
                    </span>
                  </div>
                  <MessageSquare className="h-4 w-4 text-theme-muted group-hover:text-[#FF6B35]" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 transition-colors hover:text-[#FF6B35]"
                >
                  <div>
                    <span className="block font-mono-code text-[10px] uppercase tracking-wider text-theme-muted">
                      GitHub
                    </span>
                    <span className="mt-1 block font-heading text-sm sm:text-base text-theme-primary group-hover:text-[#FF6B35]">
                      github.com/{PORTFOLIO_PROFILE.contact.githubUsername}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-theme-muted group-hover:text-[#FF6B35]" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 transition-colors hover:text-[#FF6B35]"
                >
                  <div>
                    <span className="block font-mono-code text-[10px] uppercase tracking-wider text-theme-muted">
                      Instagram
                    </span>
                    <span className="mt-1 block font-heading text-sm sm:text-base text-theme-primary group-hover:text-[#FF6B35]">
                      @pranavhari007_
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-theme-muted group-hover:text-[#FF6B35]" />
                </a>
              </div>
            </div>
          </div>

          {/* Editorial Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => void handleSubmit(e)}
              noValidate
              className="border border-theme-subtle bg-theme-secondary p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-code text-[11px] uppercase tracking-[0.18em] text-theme-muted mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, name: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className="w-full border border-theme-subtle bg-theme-primary px-4 py-3 text-sm text-theme-primary placeholder:text-theme-muted/60 focus:border-[#FF6B35] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono-code text-[11px] text-[#FF3030]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-code text-[11px] uppercase tracking-[0.18em] text-theme-muted mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, email: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className="w-full border border-theme-subtle bg-theme-primary px-4 py-3 text-sm text-theme-primary placeholder:text-theme-muted/60 focus:border-[#FF6B35] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono-code text-[11px] text-[#FF3030]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-code text-[11px] uppercase tracking-[0.18em] text-theme-muted mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Project inquiry or collaboration"
                  className="w-full border border-theme-subtle bg-theme-primary px-4 py-3 text-sm text-theme-primary placeholder:text-theme-muted/60 focus:border-[#FF6B35] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 font-mono-code text-[11px] text-[#FF3030]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-code text-[11px] uppercase tracking-[0.18em] text-theme-muted mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, message: e.target.value }))
                  }
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Tell me about your idea or project..."
                  className="w-full resize-y border border-theme-subtle bg-theme-primary px-4 py-3 text-sm text-theme-primary placeholder:text-theme-muted/60 focus:border-[#FF6B35] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono-code text-[11px] text-[#FF3030]">
                    {errors.message}
                  </p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`border-l-2 p-4 text-xs leading-relaxed ${
                    feedback.type === 'success'
                      ? 'border-[#FF6B35] bg-[#FF6B35]/10 text-theme-primary'
                      : feedback.type === 'error'
                        ? 'border-[#FF3030] bg-[#FF3030]/10 text-theme-primary'
                        : 'border-[#FF6B35] bg-theme-primary text-theme-muted'
                  }`}
                >
                  <p>{feedback.message}</p>
                  {feedback.type === 'fallback' && (
                    <div className="mt-3 flex flex-wrap gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 bg-[#FF6B35] px-4 py-2 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#080808]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Email Draft</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleCopyMessage()}
                        className="inline-flex items-center gap-2 border border-theme-subtle px-4 py-2 font-mono-code text-[11px] uppercase tracking-wider text-theme-primary hover:border-[#FF6B35]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#FF6B35]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-3 bg-[#F5F5F5] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#FF6B35] disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
