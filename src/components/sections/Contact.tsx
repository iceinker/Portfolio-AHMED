
import type { ReactElement } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Send,
  MessageCircle,
} from "lucide-react";

import SectionHeading from "../ui/SectionHeading";

const socialLinks = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: Send,
  },
];

function Contact(): ReactElement {
  const email = "fftspuamabsns@gmail.com";
  const phone = "201108058287";
  const whatsappUrl = `https://wa.me/${phone}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 px-5 py-28 sm:px-8 sm:py-36 lg:px-12"
    >
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[600px] w-[600px] rounded-full bg-[#B7FF35]/[0.045] blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's make something great"
          description="Have a project, an idea, or just want to connect? I'd love to hear what you're working on."
          number="04 / 04"
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          {/* Main Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/35">
                Have a project in mind?
              </p>

              <h3 className="mt-6 max-w-3xl text-4xl font-black leading-[1.05] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
                Let's turn your
                <br />
                <span className="text-[#B7FF35]">vision into reality.</span>
              </h3>
            </div>

            <div className="mt-12 flex flex-col items-start gap-6">
              <a
                href={`mailto:${email}?subject=${encodeURIComponent("Video Editing Project Inquiry")}`}
                className="group flex w-fit items-center gap-5 border-b border-[#B7FF35] pb-4 text-sm font-semibold text-white transition-colors hover:text-[#B7FF35] sm:text-base"
              >
                <Mail size={19} className="text-[#B7FF35]" />
                {email}
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex w-fit items-center gap-5 border-b border-[#B7FF35] pb-4 text-sm font-semibold text-white transition-colors hover:text-[#B7FF35] sm:text-base"
              >
                <MessageCircle size={19} className="text-[#B7FF35]" />
                WhatsApp
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </motion.div>

          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-7 sm:p-9"
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B7FF35]">
                Contact Information
              </p>

              <div className="mt-9 space-y-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                    Email
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="mt-3 inline-block text-sm font-medium text-white transition-colors hover:text-[#B7FF35]"
                  >
                    {email}
                  </a>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                    WhatsApp
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#B7FF35]"
                  >
                    +20 110 805 8287
                    <ArrowUpRight size={14} />
                  </a>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                    Availability
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#B7FF35]" />
                    <span className="text-sm font-medium text-white">
                      Open to new projects
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-white/10 pt-7">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                Find me online
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="flex items-center gap-2 border border-white/10 px-4 py-3 text-xs font-medium text-white/60 transition-all duration-300 hover:border-[#B7FF35]/40 hover:text-[#B7FF35]"
                    >
                      <Icon size={15} />
                      {social.label}
                      <ArrowUpRight size={13} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Back to Top */}
        <div className="mt-24 flex justify-center">
          <a
            href="#home"
            className="group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/35 transition-colors hover:text-[#B7FF35]"
          >
            Back to the top
            <ArrowDown
              size={14}
              className="rotate-180 transition-transform duration-300 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
