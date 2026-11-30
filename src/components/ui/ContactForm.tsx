"use client";

import { useState, useRef, type FormEvent, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { services } from "@/data/services";
import { companyInfo, getWhatsAppUrl } from "@/data/company";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CheckCircle2, AlertCircle, Phone, Send } from "lucide-react";

interface FormData {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  honeypot: string;
}

const initialFormData: FormData = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  honeypot: "",
};

function formatWhatsAppEnquiry(data: FormData, refId?: string) {
  return [
    "Hello M/S Ridhimanvika Enterprises,",
    "",
    refId ? `*New Service Enquiry* (Ref: ${refId})` : "*New Service Enquiry*",
    `*Name:* ${data.fullName.trim() || "Client"}`,
    data.company.trim() ? `*Company:* ${data.company.trim()}` : null,
    `*Phone:* ${data.phone.trim()}`,
    data.email.trim() ? `*Email:* ${data.email.trim()}` : null,
    `*Service Required:* ${data.service || "Contract Services"}`,
    "",
    "*Requirement Details:*",
    data.message.trim() || "I would like to enquire about your services.",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

function ContactFormInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const errorBannerRef = useRef<HTMLDivElement | null>(null);

  const [formData, setFormData] = useState<FormData>(() => ({
    ...initialFormData,
    service: serviceParam || "",
  }));
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMessage) {
      setErrorMessage("");
      setStatus("idle");
    }
  };

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const failValidation = (msg: string) => {
    setStatus("error");
    setErrorMessage(msg);
    requestAnimationFrame(() => {
      errorBannerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.fullName.trim()) {
      failValidation("Please enter your full name.");
      return;
    }
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      failValidation("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (formData.email.trim() && !validateEmail(formData.email)) {
      failValidation("Please enter a valid email address.");
      return;
    }
    if (!formData.service) {
      failValidation("Please select a service requirement.");
      return;
    }
    if (!formData.message.trim()) {
      failValidation("Please describe your project or service requirement.");
      return;
    }

    const refId = `RME-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    const enquiryText = formatWhatsAppEnquiry(formData, refId);
    const whatsappUrl = getWhatsAppUrl(companyInfo.whatsapp, enquiryText);

    // Best-effort background log to API without blocking the WhatsApp redirect
    if (typeof navigator !== "undefined" && navigator.sendBeacon && formData.email.trim()) {
      const payload = new Blob(
        [
          JSON.stringify({
            fullName: formData.fullName,
            company: formData.company,
            email: formData.email,
            phone: formData.phone,
            service: formData.service,
            message: formData.message,
          }),
        ],
        { type: "application/json" }
      );
      navigator.sendBeacon("/api/contact", payload);
    }

    setReferenceId(refId);
    setStatus("success");

    window.location.assign(whatsappUrl);
  };

  const whatsappMessage = formatWhatsAppEnquiry(formData, referenceId || undefined);

  if (status === "success") {
    return (
      <div className="bg-white border-2 border-[#25D366]/40 rounded-xl p-7 md:p-9 shadow-sm text-center">
        <div className="w-16 h-16 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={36} />
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-[#142B45] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          Enquiry Ready on WhatsApp!
        </h3>
        <p className="text-sm text-[#6B7280] max-w-lg mx-auto leading-relaxed mb-4">
          Thank you for reaching out to <strong>M/S Ridhimanvika Enterprises</strong>. Your enquiry reference is{" "}
          <span className="font-mono font-bold text-[#142B45] bg-[#F5F6F7] px-2 py-0.5 rounded border border-[#E5E7EB]">
            {referenceId}
          </span>
          . Please tap <strong>Send</strong> in WhatsApp to complete your message, or use the button below if WhatsApp did not open automatically.
        </p>

        {/* Immediate WhatsApp Connect Button */}
        <div className="mt-6 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={getWhatsAppUrl(companyInfo.whatsapp, whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-bold text-sm shadow hover:bg-[#20ba5a] hover:scale-[1.03] hover:shadow-md active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <WhatsAppIcon size={18} className="fill-white" />
            <span>Open WhatsApp &amp; Send Enquiry</span>
          </a>
          <a
            href={`tel:${companyInfo.phone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#142B45] text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-[#1C3A5C] hover:scale-[1.03] hover:shadow-md active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <Phone size={16} />
            <span>Call {companyInfo.phone}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setErrorMessage("");
            setReferenceId("");
            setFormData(initialFormData);
          }}
          className="mt-6 text-xs text-[#6B7280] hover:text-[#142B45] underline font-medium block mx-auto"
        >
          Submit another requirement
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input
          type="text"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={formData.honeypot}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-xs font-bold text-[#142B45] uppercase tracking-wider mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Rajesh Kumar"
            className="w-full px-4 py-2.5 rounded border border-[#E5E7EB] bg-white text-sm text-[#142B45] placeholder:text-[#6B7280]/60 focus:border-[#142B45] focus:ring-1 focus:ring-[#142B45] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-xs font-bold text-[#142B45] uppercase tracking-wider mb-1.5">
            Organization / Company Name
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g. ABC Industries Ltd."
            className="w-full px-4 py-2.5 rounded border border-[#E5E7EB] bg-white text-sm text-[#142B45] placeholder:text-[#6B7280]/60 focus:border-[#142B45] focus:ring-1 focus:ring-[#142B45] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-xs font-bold text-[#142B45] uppercase tracking-wider mb-1.5">
            Phone / Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 96768 98930"
            className="w-full px-4 py-2.5 rounded border border-[#E5E7EB] bg-white text-sm text-[#142B45] placeholder:text-[#6B7280]/60 focus:border-[#142B45] focus:ring-1 focus:ring-[#142B45] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-bold text-[#142B45] uppercase tracking-wider mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="client@organization.com (optional)"
            className="w-full px-4 py-2.5 rounded border border-[#E5E7EB] bg-white text-sm text-[#142B45] placeholder:text-[#6B7280]/60 focus:border-[#142B45] focus:ring-1 focus:ring-[#142B45] transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-xs font-bold text-[#142B45] uppercase tracking-wider mb-1.5">
          Select Service Required <span className="text-red-500">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-2.5 rounded border border-[#E5E7EB] bg-white text-sm text-[#142B45] focus:border-[#142B45] focus:ring-1 focus:ring-[#142B45] transition-colors"
        >
          <option value="">Choose one of our 9 registered activities</option>
          {services.map((svc) => (
            <option key={svc.slug} value={svc.title}>
              {svc.title}
            </option>
          ))}
          <option value="Multi-Service / Turnkey Project">Multi-Service / Turnkey Project</option>
          <option value="Government / Corporate Tender Proposal">Government / Corporate Tender Proposal</option>
          <option value="Other Requirement">Other Requirement</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-bold text-[#142B45] uppercase tracking-wider mb-1.5">
          Project Requirements &amp; Scope Details <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Please describe project location, estimated fleet/labor requirements, expected timelines or tender details..."
          className="w-full px-4 py-2.5 rounded border border-[#E5E7EB] bg-white text-sm text-[#142B45] placeholder:text-[#6B7280]/60 focus:border-[#142B45] focus:ring-1 focus:ring-[#142B45] transition-colors resize-y"
        />
      </div>

      {status === "error" && errorMessage && (
        <div
          ref={errorBannerRef}
          role="alert"
          className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-xs font-medium"
        >
          <AlertCircle size={16} className="shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#142B45] text-white px-8 py-3 rounded font-bold text-sm tracking-wide hover:bg-[#1C3A5C] hover:scale-[1.03] hover:shadow-md active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-sm"
        >
          <Send size={15} />
          <span>Send Enquiry</span>
        </button>
        <span className="text-xs text-[#6B7280]">
          Redirects to WhatsApp with your enquiry ready to send
        </span>
      </div>
    </form>
  );
}

export function ContactForm() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-gray-500 bg-gray-50 rounded border border-gray-200 animate-pulse">
          Loading contact form...
        </div>
      }
    >
      <ContactFormInner />
    </Suspense>
  );
}
