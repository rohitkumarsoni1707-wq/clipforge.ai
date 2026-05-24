"use client";

import Link from "next/link";
import { Zap, AtSign, GitBranch, Video, Globe2 } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "#" },
    { label: "Roadmap", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "GDPR", href: "#" },
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Community", href: "#" },
    { label: "Status", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

const socials = [
  { icon: AtSign, href: "#", label: "Twitter" },
  { icon: GitBranch, href: "#", label: "GitHub" },
  { icon: Video, href: "#", label: "YouTube" },
  { icon: Globe2, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#060610]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-display font-800 text-lg tracking-tight">
                Clip<span className="gradient-text">Forge</span> AI
              </span>
            </Link>
            <p className="text-[#6b6b8a] text-sm leading-relaxed mb-6 max-w-xs">
              AI-powered video clipping platform. Turn long videos into viral short-form content in seconds.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-[#6b6b8a] hover:text-white hover:bg-white/10 transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#6b6b8a] mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#a1a1c0] hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#6b6b8a] text-sm">
            © {new Date().getFullYear()} ClipForge AI. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs text-[#6b6b8a]">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
