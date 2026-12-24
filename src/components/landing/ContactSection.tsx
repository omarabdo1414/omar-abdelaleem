"use client";

import { ArrowUpRight, Mail, Linkedin, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sendEmail } from '@/lib/resend';
import { useRef, useState } from 'react';

type FormState = {
  isSubmitting: boolean;
  isSuccess: boolean;
  error: string | null;
};

const contactLinks = [
  { label: 'Email', detail: 'oabdo6063@gmail.com', href: 'mailto:oabdo6063@gmail.com', icon: Mail },
  { label: 'LinkedIn', detail: 'Omar Abd El-Aleem Ahmed', href: 'https://www.linkedin.com/in/omar-abd-el-aleem/', icon: Linkedin, external: true },
  { label: 'GitHub', detail: 'Omar Abdo', href: 'https://github.com/omarabdo1414', icon: Github, external: true },
];

const fieldClassName = 'w-full rounded-md border border-input bg-background px-4 py-2 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring';

const ContactSection = () => {
  const [formState, setFormState] = useState<FormState>({
    isSubmitting: false,
    isSuccess: false,
    error: null,
  });
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (formData: FormData) => {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;

    setFormState({ isSubmitting: true, isSuccess: false, error: null });

    try {
      const result = await sendEmail(name, email, subject, message);
      
      if (result.error) {
        throw new Error(result.error);
      }
      
      setFormState({ isSubmitting: false, isSuccess: true, error: null });
      formRef.current?.reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setFormState(prev => ({ ...prev, isSuccess: false }));
      }, 5000);
      
    } catch (error) {
      console.error('Error sending email:', error);
      setFormState({
        isSubmitting: false,
        isSuccess: false,
        error: 'Failed to send message. Please try again later.'
      });
    }
  };
  return (
    <section id="contact" className="py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Let&apos;s Build Something Great Together
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Have a project in mind or just want to say hello? I&apos;d love to hear from you. 
            Fill out the form below or reach out through my socials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="rounded-xl border border-border bg-card p-6 shadow-lg">
            {formState.isSuccess && (
              <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-md">
                Message sent successfully! I&apos;ll get back to you soon.
              </div>
            )}
            {formState.error && (
              <div className="mb-6 p-4 bg-red-100 text-red-800 rounded-md">
                {formState.error}
              </div>
            )}
            <form className="space-y-6" action={handleSubmit} ref={formRef}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={fieldClassName}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={fieldClassName}
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className={fieldClassName}
                  placeholder="How can I help you?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={fieldClassName}
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-white"
                disabled={formState.isSubmitting}
              >
                {formState.isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>

          <div>
            <h3 className="mb-4 text-xl font-semibold text-foreground">Other ways to reach me</h3>
            <ul className="space-y-3">
              {contactLinks.map(({ label, detail, href, icon: Icon, external }) => (
                <li key={href}>
                  <Button asChild variant="outline" className="h-auto w-full justify-start gap-3 rounded-xl border-border bg-card px-4 py-3 text-start whitespace-normal dark:border-border dark:bg-card dark:hover:bg-accent">
                    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-blue-700 dark:text-blue-300">
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{label}</span>
                        <span className="block wrap-break-word text-sm text-muted-foreground">{detail}</span>
                      </span>
                      {external && <ArrowUpRight aria-hidden="true" className="text-muted-foreground" />}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
