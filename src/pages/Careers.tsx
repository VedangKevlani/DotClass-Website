import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Globe,
  TrendingUp,
  Heart,
  Monitor,
  Clock,
  BookOpen,
  Smile,
  Calendar,
  BarChart2,
  ArrowRight,
  Send,
  Briefcase,
  Mail,
} from "lucide-react";
import { CONTACT_EMAIL } from "../constants/contact";

const perks = [
  { icon: Heart, label: "Comprehensive Health", desc: "Medical, dental and vision for you and your family." },
  { icon: Clock, label: "Flexible Hours", desc: "Work when you are at your best with an async-first culture." },
  { icon: BookOpen, label: "Learning Stipend", desc: "Annual budget for courses, books, and conferences." },
  { icon: Smile, label: "Wellness Programs", desc: "Monthly wellness budget and mental health days." },
  { icon: Calendar, label: "Paid Time Off", desc: "Generous PTO because rest matters." },
  { icon: BarChart2, label: "Equity Options", desc: "Everyone owns a piece of what we are building." },
];

const whyItems = [
  { icon: Globe, title: "Remote First", desc: "Work from anywhere with flexible schedules." },
  { icon: TrendingUp, title: "Growth Driven", desc: "Dedicated learning budgets and clear career progression." },
  { icon: Monitor, title: "Real Impact", desc: "Build tools that help clients grow and operate more effectively." },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: "easeOut" as const },
});

export default function Careers() {
  const openingsRef = useRef<HTMLDivElement>(null);
  const scrollToOpenings = () => openingsRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-[#f4faf6] text-gray-900 antialiased">
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2e21]/80 via-[#1d3b26]/70 to-[#47BA74]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 py-32 flex flex-col items-start gap-6">
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 bg-[#47BA74]/20 border border-[#47BA74]/40 text-[#47BA74] text-sm font-semibold px-4 py-1.5 rounded-full backdrop-blur-sm mb-4">
              <Briefcase size={14} /> Careers
            </span>
          </motion.div>

          <motion.h1 {...fadeUp(0.08)} className="text-5xl md:text-6xl font-bold text-white leading-tight max-w-2xl">
            Build with <span className="text-[#47BA74]">DotClass.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="text-white/75 text-lg max-w-xl leading-relaxed">
            We are a digital solutions team focused on practical software, automation, and long-term client partnerships.
          </motion.p>

          <motion.button
            {...fadeUp(0.22)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToOpenings}
            className="mt-2 bg-[#47BA74] hover:bg-[#3ea664] text-white font-semibold px-8 py-4 rounded-2xl shadow-xl transition-colors flex items-center gap-2"
          >
            View Openings <ArrowRight size={16} />
          </motion.button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 py-24">
        <motion.h2 {...fadeUp()} className="text-3xl font-bold mb-14 text-gray-900">Why Work With Us</motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {whyItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                {...fadeUp(i * 0.1)}
                className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#47BA74]/10 flex items-center justify-center mb-5 group-hover:bg-[#47BA74]/20 transition-colors">
                  <Icon size={22} className="text-[#47BA74]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-8">
          <motion.h2 {...fadeUp()} className="text-3xl font-bold mb-3">Perks &amp; Benefits</motion.h2>
          <motion.p {...fadeUp(0.06)} className="text-gray-500 mb-14 text-base">We invest in the whole person, not just the role.</motion.p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, i) => {
              const Icon = perk.icon;
              return (
                <motion.div
                  key={perk.label}
                  {...fadeUp(i * 0.07)}
                  className="flex items-start gap-4 bg-[#f4faf6] rounded-2xl p-6 border border-[#e2f4eb] hover:border-[#47BA74]/40 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#47BA74]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={18} className="text-[#47BA74]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1">{perk.label}</p>
                    <p className="text-gray-500 text-xs leading-relaxed">{perk.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section ref={openingsRef} className="max-w-7xl mx-auto px-8 py-24">
        <motion.h2 {...fadeUp()} className="text-3xl font-bold mb-2">Current Openings</motion.h2>
        <motion.p {...fadeUp(0.06)} className="text-gray-500 text-sm mb-10">Find your next challenge.</motion.p>

        <motion.div
          {...fadeUp(0.1)}
          className="bg-white rounded-3xl border border-gray-100 px-8 py-16 text-center shadow-sm"
        >
          <p className="text-gray-500 text-base">
            No openings at this time. Check back soon for new opportunities.
          </p>
        </motion.div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-2xl mx-auto px-8">
          <motion.div
            {...fadeUp()}
            className="bg-gradient-to-br from-[#f4faf6] to-white rounded-[32px] border border-[#e2f4eb] shadow-lg p-12 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#47BA74]/10 flex items-center justify-center mx-auto mb-6">
              <Send size={22} className="text-[#47BA74]" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Interested in joining us?</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Send your resume and we will keep you in mind for future roles.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("General Application")}`}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#1a2e21] to-[#2d4a35] text-white font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <Mail size={15} aria-hidden="true" />
              Email us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
