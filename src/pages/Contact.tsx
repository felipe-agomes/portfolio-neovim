import { useState } from "react";
import type { FormEvent, JSX } from "react";
import { AtSign, MessageSquare, Send, User } from "lucide-react";
import { ContactField } from "../components/ContactField";
import { PageHeader } from "../components/PageHeader";
import { TerminalWindow } from "../components/TerminalWindow";
import { app } from "../config/app";
import { env } from "../config/env";
import { socialIcons } from "../config/socials";
import { profile } from "../lib/profile";

export function Contact(): JSX.Element {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const subject = encodeURIComponent(`Contato via portfólio: ${name}`);
    const body = encodeURIComponent(`Nome: ${name}\nE-mail: ${email}\n\n${message}`);

    window.location.href = `mailto:${profile.person.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <PageHeader title="Contact" badge="sh ./contact.sh" tone="orange" />

      <TerminalWindow title="zsh">
        <div className="flex items-center gap-2 text-accent font-bold">
          <span className="text-green">➜</span>
          <span className="text-accent">{app.projectPath}</span>
          <span className="text-fg">git:(</span>
          <span className="text-red">{env.gitBranch}</span>
          <span className="text-fg">)</span>
          <span className="text-purple">sh contact.sh</span>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <ContactField
            id="input_yourName"
            label="Your Name"
            placeholder="name"
            icon={User}
            value={name}
            onChange={setName}
          />
          <ContactField
            id="input_yourEmail"
            label="Your Email"
            placeholder="email"
            icon={AtSign}
            type="email"
            value={email}
            onChange={setEmail}
          />
          <ContactField
            id="textarea_message"
            label="Message"
            placeholder="Send me a message..."
            icon={MessageSquare}
            multiline
            value={message}
            onChange={setMessage}
          />

          <button
            type="submit"
            className="w-full py-3 bg-accent text-deep font-bold text-sm uppercase flex items-center justify-center gap-2 hover:bg-cyan transition-colors group"
          >
            <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            Send Message
          </button>
        </form>
      </TerminalWindow>

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted">
        <a href={`mailto:${profile.person.email}`} className="hover:text-accent">
          {profile.person.email}
        </a>
        <a href={`tel:${profile.person.phone.replace(/\s/g, "")}`} className="hover:text-accent">
          {profile.person.phone}
        </a>
      </div>

      <div className="flex items-center justify-center gap-8 text-muted">
        {profile.person.links.map((link) => {
          const Icon = socialIcons[link.id];

          if (!Icon) {
            return null;
          }

          return (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="hover:text-accent transition-colors"
            >
              <Icon className="w-6 h-6" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
