"use client";

import { companyInfo } from "@/data/company";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function WhatsAppFloatingButton() {
  const digits = companyInfo.whatsapp.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${digits}?text=${encodeURIComponent("Hello M/S Ridhimanvika Enterprises, I would like to enquire about your services.")}`;

  return (
    <aside aria-label="WhatsApp Contact" className="fixed bottom-6 right-6 z-50 group">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with M/S Ridhimanvika Enterprises on WhatsApp at ${companyInfo.whatsapp}`}
        className="flex items-center gap-3 bg-[#25D366] text-white hover:bg-[#20ba5a] px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 border border-white/20"
      >
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <WhatsAppIcon className="w-5 h-5 fill-white" size={20} />
        </div>
        <div className="flex flex-col text-left pr-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/90 leading-none">Chat on WhatsApp</span>
          <span className="text-xs font-bold leading-tight mt-0.5 tracking-wide text-white">{companyInfo.whatsapp}</span>
        </div>
      </a>
    </aside>
  );
}

