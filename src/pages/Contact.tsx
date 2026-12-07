import type { JSX } from "react";
import { Send, MessageSquare, User, AtSign, Github } from "lucide-react";

export function Contact(): JSX.Element {
  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 border-b border-line pb-4">
        <h1 className="text-2xl font-bold text-orange">Contact</h1>
        <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-overlay text-orange">
          sh ./contact.sh
        </div>
      </div>

      <div className="bg-deep border border-line rounded-lg overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-2 px-4 bg-line border-b border-line">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red" />
            <div className="w-3 h-3 rounded-full bg-yellow" />
            <div className="w-3 h-3 rounded-full bg-green" />
          </div>
          <span className="text-[10px] text-muted font-bold uppercase tracking-widest">zsh</span>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-accent font-bold">
              <span className="text-green">➜</span>
              <span className="text-accent">~/portfolio</span>
              <span className="text-fg">git:(</span>
              <span className="text-red">main</span>
              <span className="text-fg">)</span>
              <span className="text-purple">sh contact.sh</span>
            </div>
          </div>

          <form className="space-y-6">
            <div className="group border-b border-line hover:border-accent transition-colors pb-2">
              <label
                htmlFor="input_yourName"
                className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1"
              >
                Your Name
              </label>
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-accent" />
                <input
                  id="input_yourName"
                  type="text"
                  placeholder="name"
                  className="bg-transparent border-none outline-none text-fg w-full text-sm font-mono placeholder-muted"
                />
              </div>
            </div>

            <div className="group border-b border-line hover:border-accent transition-colors pb-2">
              <label
                htmlFor="input_yourEmail"
                className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1"
              >
                Your Email
              </label>
              <div className="flex items-center gap-3">
                <AtSign className="w-4 h-4 text-accent" />
                <input
                  id="input_yourEmail"
                  type="email"
                  placeholder="email"
                  className="bg-transparent border-none outline-none text-fg w-full text-sm font-mono placeholder-muted"
                />
              </div>
            </div>

            <div className="group border-b border-line hover:border-accent transition-colors pb-2">
              <label
                htmlFor="textarea_message"
                className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1"
              >
                Message
              </label>
              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-accent mt-1" />
                <textarea
                  id="textarea_message"
                  rows={4}
                  placeholder="Send me a message..."
                  className="bg-transparent border-none outline-none text-fg w-full text-sm font-mono placeholder-muted resize-none"
                />
              </div>
            </div>

            <button
              type="button"
              className="w-full py-3 bg-accent text-deep font-bold text-sm uppercase flex items-center justify-center gap-2 hover:bg-cyan transition-colors group"
            >
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 text-muted">
        <a
          href="https://github.com/felipe-agomes"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          <Github className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
