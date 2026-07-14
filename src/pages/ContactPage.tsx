import { Mail, MessageCircle } from "lucide-react";
import {
  CONTACT_EMAIL,
  WHATSAPP_HREF,
} from "../constants/contact";

export default function ContactPage() {
  return (
    <section className="pt-8 md:pt-12 pb-24 px-4 sm:px-8">
      <div className="min-h-[60vh] bg-gradient-to-br from-[#E0EADB] via-white to-[#F6F9F3] flex items-center justify-center py-12 md:p-12 antialiased">
        <div className="w-full max-w-2xl bg-white/70 backdrop-blur-3xl border border-white/40 shadow-2xl rounded-[32px] md:rounded-[44px] p-8 sm:p-12 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-4">
            Contact Our Team
          </h1>
          <p className="text-gray-600 text-sm leading-relaxed mb-10 max-w-md mx-auto">
            Reach us directly by email or WhatsApp. We respond to business enquiries,
            support requests, and project discussions during business hours.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#47BA74] to-[#3ea664] text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow w-full sm:w-auto justify-center"
            >
              <Mail size={20} aria-hidden="true" />
              Email
            </a>
            <a
              href={WHATSAPP_HREF}
              rel="noopener noreferrer"
              target="_blank"
              className="inline-flex items-center gap-3 border-2 border-[#47BA74] text-[#47BA74] font-semibold px-8 py-4 rounded-2xl hover:bg-[#47BA74]/5 transition-colors w-full sm:w-auto justify-center"
            >
              <MessageCircle size={20} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
