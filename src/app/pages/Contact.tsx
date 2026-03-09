import { Send, MessageSquare, User, AtSign, Github } from "lucide-react";

export function Contact() {
  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 border-b border-[#24283b] pb-4">
        <h1 className="text-2xl font-bold text-[#ff9e64]">Contact</h1>
        <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#3b4261] text-[#ff9e64]">
          sh ./contact.sh
        </div>
      </div>

      <div className="bg-[#16161e] border border-[#24283b] rounded-lg overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-2 px-4 bg-[#24283b] border-b border-[#24283b]">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#f7768e]" />
            <div className="w-3 h-3 rounded-full bg-[#e0af68]" />
            <div className="w-3 h-3 rounded-full bg-[#9ece6a]" />
          </div>
          <span className="text-[10px] text-[#565f89] font-bold uppercase tracking-widest">
            zsh
          </span>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#7aa2f7] font-bold">
              <span className="text-[#9ece6a]">➜</span>
              <span className="text-[#7aa2f7]">~/portfolio</span>
              <span className="text-[#a9b1d6]">git:(</span>
              <span className="text-[#f7768e]">main</span>
              <span className="text-[#a9b1d6]">)</span>
              <span className="text-[#bb9af7]">sh contact.sh</span>
            </div>
          </div>

          <form className="space-y-6">
            <div className="group border-b border-[#24283b] hover:border-[#7aa2f7] transition-colors pb-2">
              <label
                htmlFor="input_yourName"
                className="text-[10px] font-bold text-[#565f89] uppercase tracking-wider block mb-1"
              >
                Your Name
              </label>
              <div className="flex items-center gap-3">
                <User className="w-4 h-4 text-[#7aa2f7]" />
                <input
                  id="input_yourName"
                  type="text"
                  placeholder="name"
                  className="bg-transparent border-none outline-none text-[#a9b1d6] w-full text-sm font-mono placeholder-[#565f89]"
                />
              </div>
            </div>

            <div className="group border-b border-[#24283b] hover:border-[#7aa2f7] transition-colors pb-2">
              <label
                htmlFor="input_yourEmail"
                className="text-[10px] font-bold text-[#565f89] uppercase tracking-wider block mb-1"
              >
                Your Email
              </label>
              <div className="flex items-center gap-3">
                <AtSign className="w-4 h-4 text-[#7aa2f7]" />
                <input
                  id="input_yourEmail"
                  type="email"
                  placeholder="email"
                  className="bg-transparent border-none outline-none text-[#a9b1d6] w-full text-sm font-mono placeholder-[#565f89]"
                />
              </div>
            </div>

            <div className="group border-b border-[#24283b] hover:border-[#7aa2f7] transition-colors pb-2">
              <label
                htmlFor="textarea_message"
                className="text-[10px] font-bold text-[#565f89] uppercase tracking-wider block mb-1"
              >
                Message
              </label>
              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-[#7aa2f7] mt-1" />
                <textarea
                  id="textarea_message"
                  rows={4}
                  placeholder="Send me a message..."
                  className="bg-transparent border-none outline-none text-[#a9b1d6] w-full text-sm font-mono placeholder-[#565f89] resize-none"
                />
              </div>
            </div>

            <button
              type="button"
              className="w-full py-3 bg-[#7aa2f7] text-[#16161e] font-bold text-sm uppercase flex items-center justify-center gap-2 hover:bg-[#7dcfff] transition-colors group"
            >
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 text-[#565f89]">
        <a
          href="https://github.com/felipe-agomes"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#7aa2f7] transition-colors"
        >
          <Github className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
