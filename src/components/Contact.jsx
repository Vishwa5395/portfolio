import React, { useEffect, useId, useRef } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Calendar, ExternalLink, Download, Clock, Globe } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const CAL_ORIGIN = 'https://app.cal.com';
const CAL_EMBED_JS = 'https://app.cal.com/embed/embed.js';
const CAL_LINK = 'vishwanath-tiwari-gyyt8x';
const CAL_PUBLIC_URL = `https://cal.com/${CAL_LINK}`;

const loadCalScript = () => {
  if (typeof window === 'undefined') return;
  (function (C, A, L) {
    let p = function (a, ar) {
      a.q.push(ar);
    };
    let d = C.document;
    C.Cal =
      C.Cal ||
      function () {
        let cal = C.Cal;
        let ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const script = d.createElement('script');
          script.async = true;
          script.src = A;
          d.head.appendChild(script);
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () {
            p(api, arguments);
          };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === 'string') {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ['initNamespace', namespace]);
          } else {
            p(cal, ar);
          }
          return;
        }
        p(cal, ar);
      };
  })(window, CAL_EMBED_JS, 'init');
};

const Contact = () => {
  const { isDark } = useTheme();
  const rawId = useId();
  const namespace = `cal_${rawId.replace(/[^a-zA-Z0-9_]/g, '')}`;
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    loadCalScript();
    window.Cal('init', namespace, { origin: CAL_ORIGIN });
    window.Cal.ns[namespace]('ui', {
      theme: isDark ? 'dark' : 'light',
      layout: 'month_view',
      hideEventTypeDetails: false,
    });
  }, [namespace, isDark]);

  useEffect(() => {
    if (!initializedRef.current || !window.Cal?.ns?.[namespace]) return;
    window.Cal.ns[namespace]('ui', {
      theme: isDark ? 'dark' : 'light',
      layout: 'month_view',
      hideEventTypeDetails: false,
    });
  }, [isDark, namespace]);

  const handleOpenBooking = () => {
    loadCalScript();
    if (!initializedRef.current) {
      initializedRef.current = true;
      window.Cal('init', namespace, { origin: CAL_ORIGIN });
    }
    const theme = isDark ? 'dark' : 'light';
    window.Cal.ns[namespace]('ui', {
      theme,
      layout: 'month_view',
      hideEventTypeDetails: false,
    });
    window.Cal.ns[namespace]('modal', {
      calLink: CAL_LINK,
      config: {
        layout: 'month_view',
        theme,
      },
    });
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'tiwarivishwanath5395@gmail.com',
      href: 'mailto:tiwarivishwanath5395@gmail.com',
      accent: 'bg-brutal-blue',
      shadow: 'shadow-brutal-blue'
    },
    {
      icon: <Phone size={24} />,
      title: 'Phone',
      value: '+91 6396689012',
      href: 'tel:+916396689012',
      accent: 'bg-brutal-lime',
      shadow: 'shadow-brutal-lime'
    },
    {
      icon: <MapPin size={24} />,
      title: 'Location',
      value: 'Kanpur, Uttar Pradesh, India',
      href: 'https://maps.google.com/?q=Kanpur,UP,India',
      accent: 'bg-brutal-pink',
      shadow: 'shadow-brutal-pink'
    }
  ];

  const socialLinks = [
    {
      icon: <Github size={24} />,
      name: 'GitHub',
      href: 'https://github.com/Vishwa5395',
      accent: 'bg-brutal-black text-white hover:bg-brutal-yellow hover:text-brutal-black'
    },
    {
      icon: <Linkedin size={24} />,
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vishwanath-tiwari-779528287/',
      accent: 'bg-brutal-blue text-white hover:bg-brutal-lime hover:text-brutal-black'
    },
    {
      icon: <Twitter size={24} />,
      name: 'Twitter',
      href: 'https://x.com/Vishwanath5395',
      accent: 'bg-brutal-purple text-white hover:bg-brutal-mint hover:text-brutal-black'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-cream-dark dark:bg-dark-card relative overflow-hidden">
      {/* Dot Grid Background */}
      <div className="dot-grid absolute inset-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="font-mono text-sm bg-brutal-black text-white px-3 py-1 border-3 border-brutal-black uppercase tracking-widest">
              💬 Contact
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-grotesk font-bold text-brutal-black dark:text-dark-text mb-4">
            Let's Work{' '}
            <span className="bg-brutal-lime px-2 -rotate-1 inline-block border-3 border-brutal-black dark:border-dark-border">Together</span>
          </h2>
          <p className="text-lg text-brutal-black/70 dark:text-dark-text/70 max-w-3xl mx-auto font-mono text-sm">
            Have a project or opportunity in mind? Pick a time slot on my calendar and let's chat about how we can bring your ideas to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-grotesk font-bold text-brutal-black dark:text-dark-text mb-6">
              Contact <span className="bg-brutal-yellow px-1 border-b-3 border-brutal-black">Information</span>
            </h3>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : '_self'}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : ''}
                  className={`group flex items-center gap-4 p-4 bg-white dark:bg-dark-card rounded-md border-3 border-brutal-black dark:border-dark-border shadow-brutal dark:shadow-brutal-dark hover:-translate-y-1 hover:shadow-brutal-lg transition-all duration-200`}
                >
                  <div className={`p-3 rounded-md ${info.accent} border-3 border-brutal-black text-white flex-shrink-0`}>
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-brutal-black/60 dark:text-dark-text/60 text-sm font-mono uppercase tracking-wider">{info.title}</div>
                    <div className="text-brutal-black dark:text-dark-text font-grotesk font-bold text-sm sm:text-base break-all group-hover:text-brutal-blue transition-colors duration-200">
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-grotesk font-bold text-brutal-black dark:text-dark-text mb-4">
                Follow Me
              </h3>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-md border-3 border-brutal-black dark:border-dark-border shadow-brutal-sm dark:shadow-brutal-dark-sm ${social.accent} transition-all duration-200 hover:-translate-y-1 hover:shadow-brutal hover:animate-wobble`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="relative">
              <div className="p-5 bg-white dark:bg-dark-card rounded-md border-3 border-brutal-black dark:border-dark-border shadow-brutal dark:shadow-brutal-dark rotate-[-0.5deg]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse border-2 border-brutal-black"></div>
                  <span className="text-brutal-black dark:text-dark-text font-grotesk font-bold text-lg uppercase">Available for Work</span>
                </div>
                <p className="text-brutal-black/70 dark:text-dark-text/70 font-mono text-sm">
                  I'm currently available for freelance projects and remote internship opportunities.
                  Let's discuss your next project!
                </p>
              </div>
              {/* Sticker accent */}
              <div className="absolute -top-3 -right-3 bg-brutal-lime text-brutal-black font-grotesk font-bold text-xs px-3 py-1 border-3 border-brutal-black rotate-6 shadow-brutal-sm">
                OPEN ✦
              </div>
            </div>
          </div>

          {/* Cal.com Popup Booking Card */}
          <div className="bg-white dark:bg-dark-card rounded-md p-6 sm:p-8 border-3 border-brutal-black dark:border-dark-border shadow-brutal-lg dark:shadow-brutal-dark-lg flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <h3 className="text-2xl font-grotesk font-bold text-brutal-black dark:text-dark-text">
                  Book a <span className="bg-brutal-pink text-white px-2 border-3 border-brutal-black inline-block -rotate-1">Call</span>
                </h3>
                <span className="bg-brutal-lime text-brutal-black border-3 border-brutal-black rounded-md px-3 py-1 font-mono text-xs font-bold rotate-2 shadow-brutal-sm">
                  CAL.COM
                </span>
              </div>

              <div className="bg-cream dark:bg-dark-surface border-3 border-brutal-black dark:border-dark-border rounded-md p-6 shadow-brutal-sm mb-6">
                <div className="w-14 h-14 bg-brutal-yellow border-3 border-brutal-black rounded-md shadow-brutal-sm flex items-center justify-center mb-4">
                  <Calendar size={28} className="text-brutal-black" />
                </div>
                <h4 className="text-xl font-grotesk font-black text-brutal-black dark:text-dark-text mb-2">
                  Schedule a 1-on-1 Chat
                </h4>
                <p className="text-brutal-black/75 dark:text-dark-text/75 font-grotesk text-base leading-relaxed">
                  Want to talk about a project, internship opportunity, or collaboration? Open the scheduler to grab a time slot that works for you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-3 p-3 bg-brutal-mint border-3 border-brutal-black rounded-md shadow-brutal-sm">
                  <Clock size={18} className="text-brutal-black flex-shrink-0" />
                  <span className="font-mono text-xs font-bold text-brutal-black uppercase">Instant Booking</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-brutal-yellow border-3 border-brutal-black rounded-md shadow-brutal-sm">
                  <Globe size={18} className="text-brutal-black flex-shrink-0" />
                  <span className="font-mono text-xs font-bold text-brutal-black uppercase">Auto Timezone</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleOpenBooking}
                className="btn-brutal-pink w-full flex items-center justify-center gap-3 py-4 text-lg"
              >
                <Calendar size={22} />
                <span className="font-grotesk font-bold">Book a Call</span>
              </button>

              <a
                href={CAL_PUBLIC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal-outline w-full flex items-center justify-center gap-2 py-3 text-sm"
              >
                <ExternalLink size={16} />
                <span className="font-mono font-bold">Open cal.com/{CAL_LINK}</span>
              </a>

              <p className="pt-1 text-center font-mono text-xs text-brutal-black/50 dark:text-dark-text/50 uppercase tracking-wider">
                ⚡ Opens interactive calendar popup - instant invite
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-block p-4 sm:p-8 bg-white dark:bg-dark-card rounded-md border-3 border-brutal-black dark:border-dark-border shadow-brutal-xl dark:shadow-brutal-dark-lg">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-grotesk font-bold text-brutal-black dark:text-dark-text mb-4">
              Ready to start your{' '}
              <span className="bg-brutal-yellow px-2 border-3 border-brutal-black inline-block rotate-1">next project</span>?
            </h3>
            <p className="text-brutal-black/70 dark:text-dark-text/70 mb-6 max-w-2xl font-mono text-sm">
              Whether you need a new website, mobile app, or want to improve your existing digital presence,
              I'm here to help bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:tiwarivishwanath5395@gmail.com"
                className="btn-brutal flex items-center justify-center gap-2"
              >
                <Mail size={20} />
                <span className="font-grotesk font-bold">Email Me</span>
              </a>
              <a
                href="/Ref Resume 11.pdf"
                download
                className="btn-brutal-outline flex items-center justify-center gap-2"
              >
                <Download size={20} />
                <span className="font-grotesk font-bold">Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;