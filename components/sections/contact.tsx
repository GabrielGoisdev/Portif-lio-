"use client";

import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Mail, Github, Linkedin, Instagram, Twitter, Copy, Check } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const socialLinks = [
  { name: "GitHub", icon: Github, url: "https://github.com/GabrielGoisdev" },
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/SEU_USUARIO" },
  { name: "Instagram", icon: Instagram, url: "https://instagram.com/gabrielgoisdg"  },
  { name: "Twitter", icon: Twitter, url: "https://x.com/SEU_USUARIO" },
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "gabrielgoisdev@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback for iframes or HTTP contexts where Clipboard API is blocked
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SpotlightCard id="contact" className="h-full">
      <h2 className="text-2xl font-bold mb-6">Contato</h2>

      <div className="space-y-4">
        <button
          onClick={handleCopyEmail}
          className="w-full px-4 py-3.5 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15] rounded-xl flex items-center justify-between group transition-all duration-300"
        >
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-white/50" />
            <span className="text-sm text-white/70">{email}</span>
          </div>
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.div
                key="check"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Check size={18} className="text-green-400" />
              </motion.div>
            ) : (
              <motion.div
                key="copy"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Copy size={18} className="text-white/30 group-hover:text-white/60 transition-colors" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        <div className="pt-4 border-t border-white/[0.06]">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">Redes Sociais</p>
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15] rounded-xl flex items-center justify-center transition-all duration-300 text-white/50 hover:text-white"
                aria-label={social.name}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
