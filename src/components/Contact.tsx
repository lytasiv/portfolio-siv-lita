import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal, SectionHeading } from './MotionPrimitives';

interface ContactProps {
  onNotify: (text: string, tone?: 'info' | 'success') => void;
}

interface FormState {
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

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact({ onNotify }: ContactProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onNotify(
        field === 'email' ? 'Email address copied to clipboard.' : 'Phone / Telegram number copied.',
        'success'
      );
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(`Copy manually: ${value}`, 'info');
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitted(true);
    onNotify(
      'Demo form validated! Use the email link to send your message directly.',
      'success'
    );
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi ${PROFILE.fullName},\n\n${form.message}\n\nBest regards,\n${form.name}`
  )}`;

  const socialIcon = (id: string) => {
    if (id === 'github') return Github;
    if (id === 'linkedin') return Linkedin;
    return Facebook;
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-slate-200 dark:border-[#0757B5]/24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="06 / Contact"
          title="Let's connect and build something useful"
          description="Have a project idea or an opportunity? Feel free to contact me. I'd love to connect and collaborate!"
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Contact Column */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              {/* Email */}
              <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#020B35]/58 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/30 hover:border-[#0757B5]/40 dark:hover:border-[#006AC2]/60 transition-colors shadow-sm shadow-slate-900/[0.02] dark:shadow-none flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-[#0757B5]/25 text-[#0757B5] dark:text-sky-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-slate-900 dark:text-white hover:text-[#0757B5] dark:hover:text-sky-300 transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#071B55]/80 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#0757B5] dark:text-sky-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone / Telegram */}
              <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#020B35]/58 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/30 hover:border-[#0757B5]/40 dark:hover:border-[#006AC2]/60 transition-colors shadow-sm shadow-slate-900/[0.02] dark:shadow-none flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-[#0757B5]/25 text-[#0757B5] dark:text-sky-300 flex items-center justify-center shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Phone / Telegram</p>
                    <a
                      href={`tel:${PROFILE.phoneRaw}`}
                      className="text-sm font-medium text-slate-900 dark:text-white hover:text-[#0757B5] dark:hover:text-sky-300 transition-colors tabular-nums truncate block"
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                  aria-label="Copy phone and Telegram number"
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#071B55]/80 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-[#0757B5] dark:text-sky-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#020B35]/58 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/30 shadow-sm shadow-slate-900/[0.02] dark:shadow-none flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-[#071B55]/80 text-slate-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-4.5 h-4.5" />
                </span>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Profiles */}
            <div className="pt-4 border-t border-slate-200 dark:border-[#0757B5]/25">
              <p className="text-xs text-slate-500 dark:text-sky-400/80 uppercase tracking-wider mb-3">
                Social Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                {PROFILE.socials.map((social) => {
                  const Icon = socialIcon(social.id);
                  return (
                    <button
                      key={social.id}
                      type="button"
                      onClick={() =>
                        onNotify(`${social.label}: ${social.placeholderNote}`, 'info')
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#0757B5]/35 bg-white dark:bg-[#020B35]/58 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-[#006AC2]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0757B5] dark:focus-visible:ring-sky-400"
                    >
                      <Icon className="w-4 h-4 text-[#0757B5] dark:text-sky-400" />
                      <span>{social.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
                Social links can be added once published. Email and Telegram above are active.
              </p>
            </div>
          </Reveal>

          {/* Contact Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#020B35]/62 dark:backdrop-blur-md border border-slate-200 dark:border-[#0757B5]/35 shadow-lg shadow-slate-900/[0.03] dark:shadow-[#000118]/50">
              {submitted ? (
                <div className="py-6 space-y-5">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-[#0757B5]/25 text-[#0757B5] dark:text-sky-300 flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                      Message ready to send
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300/85 leading-relaxed max-w-lg">
                      Thanks, {form.name}. Because this portfolio runs purely on the frontend, this
                      form does not send messages automatically. Click below to open your email
                      client pre-filled with your message, or copy my address directly.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold btn-electric transition-all"
                    >
                      <Mail className="w-4 h-4" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-100 border border-slate-300 dark:border-[#0757B5]/45 hover:bg-slate-100 dark:hover:bg-[#071B55]/80 transition-colors"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your full name"
                        className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#000118]/65 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#0757B5]/60 dark:focus:ring-sky-400/70 ${
                          errors.name
                            ? 'border-rose-500/70'
                            : 'border-slate-200 dark:border-[#0757B5]/35 focus:border-[#0757B5]/60 dark:focus:border-[#006AC2]'
                        }`}
                      />
                      {errors.name ? (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#000118]/65 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#0757B5]/60 dark:focus:ring-sky-400/70 ${
                          errors.email
                            ? 'border-rose-500/70'
                            : 'border-slate-200 dark:border-[#0757B5]/35 focus:border-[#0757B5]/60 dark:focus:border-[#006AC2]'
                        }`}
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, subject: e.target.value }));
                        if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                      }}
                      placeholder="Internship opportunity, collaboration, or question"
                      className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-[#000118]/65 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#0757B5]/60 dark:focus:ring-sky-400/70 ${
                        errors.subject
                          ? 'border-rose-500/70'
                          : 'border-slate-200 dark:border-[#0757B5]/35 focus:border-[#0757B5]/60 dark:focus:border-[#006AC2]'
                      }`}
                    />
                    {errors.subject ? (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me about your project or opportunity..."
                      className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#000118]/65 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-[#0757B5]/60 dark:focus:ring-sky-400/70 ${
                        errors.message
                          ? 'border-rose-500/70'
                          : 'border-slate-200 dark:border-[#0757B5]/35 focus:border-[#0757B5]/60 dark:focus:border-[#006AC2]'
                      }`}
                    />
                    {errors.message ? (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-electric transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      Send Message
                      <Send className="w-4 h-4" />
                    </button>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Frontend demo form with email handoff
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
