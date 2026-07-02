import { ArrowUpRight } from 'lucide-react';

const links = {
  Company: [
    { label: 'About', href: '/#services' },
    { label: 'Courses', href: '/#courses' },
    { label: 'For Teams', href: '/#services' },
    { label: 'For Governments', href: '/#services' },
    { label: 'Careers', href: 'mailto:hello@still-studio.ai?subject=Careers%20at%20Still%20Studio' },
  ],
  Resources: [
    { label: 'AI Diagnostics', href: '/#services' },
    { label: 'Case Studies', href: '/#blog' },
    { label: 'Blog', href: '/#blog' },
    { label: 'Documentation', href: '/#courses' },
    { label: 'Webinars', href: 'mailto:hello@still-studio.ai?subject=Webinar%20Request' },
  ],
  Industries: [
    { label: 'FMCG & Consumer', href: '/industry/fmcg' },
    { label: 'Supply Chain', href: '/industry/supply-chain' },
    { label: 'Manufacturing', href: '/industry/manufacturing' },
    { label: 'Logistics', href: '/industry/supply-chain' },
    { label: 'Retail', href: '/industry/fmcg' },
  ],
};

const legalLinks = [
  { label: 'Privacy Policy', href: 'mailto:hello@still-studio.ai?subject=Privacy%20Policy%20Request' },
  { label: 'Terms of Service', href: 'mailto:hello@still-studio.ai?subject=Terms%20of%20Service%20Request' },
  { label: 'Cookie Policy', href: 'mailto:hello@still-studio.ai?subject=Cookie%20Policy%20Request' },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary text-white px-6 md:px-12 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">

        {/* Top grid */}
        <div className="grid md:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div>
            <div className="font-display font-semibold text-2xl mb-4 tracking-tight">
              still<span className="opacity-50">.</span>studio
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Architecting AI-native workforces for enterprise operations leaders
              across FMCG, manufacturing, and supply chain.
            </p>
            <a
              href="mailto:hello@still-studio.ai"
              className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white transition-colors"
            >
              hello@still-studio.ai <ArrowUpRight size={12} />
            </a>

          </div>

          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/35 mb-5">{heading}</h4>
              <ul className="flex flex-col gap-3">
                {items.map(item => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm text-white/55 hover:text-white transition-colors">{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-[11px] text-white/30">© 2026 Still Studio. Architecting Operational Evolution.</span>
          <div className="flex items-center gap-6">
            {legalLinks.map(item => (
              <a key={item.label} href={item.href} className="text-[11px] text-white/30 hover:text-white/60 transition-colors">{item.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
