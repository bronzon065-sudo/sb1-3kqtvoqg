import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

interface FooterProps {
  onContact?: () => void;
}

export default function Footer({ onContact }: FooterProps) {
  return (
    <footer className="relative bg-gradient-to-b from-black to-purple-950/20 border-t border-purple-500/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="flex items-center space-x-3">
            <img
              src="/WhatsApp Image 2025-11-05 at 11.46.48 PM.jpeg"
              alt="METAREACH AI Logo"
              className="h-10 w-10 object-contain"
            />
            <span className="text-2xl font-bold text-gradient">METAREACH AI</span>
          </div>

          <p className="text-gray-400 leading-relaxed max-w-2xl">
            Transforming businesses through intelligent automation and cutting-edge AI solutions.
          </p>

          <div className="flex space-x-4">
            {[
              { icon: Twitter, href: '#' },
              { icon: Linkedin, href: '#' },
              { icon: Github, href: '#' },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="w-10 h-10 bg-purple-950/50 border border-purple-500/30 rounded-lg flex items-center justify-center hover:bg-purple-900/50 hover:border-purple-500/50 transition-all duration-300"
              >
                <social.icon className="w-5 h-5 text-purple-400" />
              </a>
            ))}
            <button
              onClick={onContact}
              className="w-10 h-10 bg-purple-950/50 border border-purple-500/30 rounded-lg flex items-center justify-center hover:bg-purple-900/50 hover:border-purple-500/50 transition-all duration-300"
            >
              <Mail className="w-5 h-5 text-purple-400" />
            </button>
          </div>

          <div className="pt-6 border-t border-purple-500/20 w-full">
            <p className="text-gray-500 text-sm">
              © 2025 MetaReach AI. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
