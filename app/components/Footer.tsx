"use client";

import React, { useState } from "react";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterProps {
  brandName?: string;
  topLinks?: FooterLink[];
  serviceLinks?: FooterLink[];
  usefulLinks?: FooterLink[];
  addressLines?: string[];
  openingHours?: string;
  phone?: string;
  email?: string;
  copyrightText?: string;
  newsletterEndpoint?: string;
}

const DEFAULT_TOP_LINKS: FooterLink[] = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Events", href: "#events" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
  { label: "Portfolio", href: "#portfolio" },
];

const DEFAULT_SERVICE_LINKS: FooterLink[] = [
  { label: "Apply for a City Job", href: "#job" },
  { label: "Request a 311 Service", href: "#311" },
  { label: "Get a Parking Permit", href: "#parking-1" },
  { label: "Get a Parking Permit", href: "#parking-2" },
  { label: "Online Birth Certificate", href: "#birth-certificate" },
  { label: "Trade License", href: "#trade-license" },
];

const DEFAULT_USEFUL_LINKS: FooterLink[] = [
  { label: "Our Blog", href: "#blog" },
  { label: "Town Gallery", href: "#gallery" },
  { label: "Our History", href: "#history" },
  { label: "Department", href: "#department" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Donate", href: "#donate" },
];

export const Footer: React.FC<FooterProps> = ({
  brandName = "EGovt",
  topLinks = DEFAULT_TOP_LINKS,
  serviceLinks = DEFAULT_SERVICE_LINKS,
  usefulLinks = DEFAULT_USEFUL_LINKS,
  addressLines = ["95 FF3, App Street Avenue", "NSW 96209, Canada"],
  openingHours = "Mon – Fri: 8:00 am – 6:00 pm",
  phone = "1800 123 4567",
  email = "demo@example.com",
  copyrightText = "EGovt Template - Mad UX © 2022. All Rights Reserved",
  newsletterEndpoint = "/api/newsletter/subscribe",
}) => {
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!subscriberEmail.trim()) return;

    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch(newsletterEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: subscriberEmail.trim() }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Could not subscribe. Please try again.");
      }

      setStatus("success");
      setMessage("Thanks for subscribing!");
      setSubscriberEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <footer className="w-full bg-dark-green text-white">
        <div className="container mx-auto">
                  {/* Top Utility Bar */}
      <div className="border-b border-white/[0.08] bg-dark-green py-4 text-sm">
        <div className="w-full mx-auto flex flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {topLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-medium text-white transition-colors hover:text-[#e03a2f]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3.5">
            <span className="font-medium text-white">Connect With Us</span>
            <div className="flex items-center gap-2.5">
              <a
                href="#facebook"
                aria-label="Facebook"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs text-[#0c1d46] transition hover:-translate-y-0.5 hover:bg-[#e03a2f] hover:text-white"
              >
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a
                href="#twitter"
                aria-label="Twitter"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs text-[#0c1d46] transition hover:-translate-y-0.5 hover:bg-[#e03a2f] hover:text-white"
              >
                <i className="fa-brands fa-twitter" />
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs text-[#0c1d46] transition hover:-translate-y-0.5 hover:bg-[#e03a2f] hover:text-white"
              >
                <i className="fa-brands fa-instagram" />
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs text-[#0c1d46] transition hover:-translate-y-0.5 hover:bg-[#e03a2f] hover:text-white"
              >
                <i className="fa-brands fa-youtube" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="py-16">
        <div className="w-full mx-auto grid grid-cols-1 gap-10 px-6 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.45fr]">
          {/* Column 1: Brand & Contact */}
          <div>
            <a href="#" className="mb-6 inline-flex items-center gap-3 text-white">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#e03a2f] text-lg text-white">
                <i className="fa-solid fa-landmark" />
              </span>
              <span className="text-[28px] font-bold tracking-tight">{brandName}</span>
            </a>

            <p className="mb-4 text-[14.5px] leading-[1.65] text-[#b8c2d9]">
              {addressLines.map((line, idx) => (
                <React.Fragment key={idx}>
                  {line}
                  {idx < addressLines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>

            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <i className="fa-regular fa-clock mt-1 w-4 text-center text-white" />
                <div>
                  <span className="block font-semibold text-white">Opening Hours:</span>
                  <span className="text-[#b8c2d9]">{openingHours}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-phone-volume mt-1 w-4 text-center text-white" />
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="text-[#b8c2d9] transition-colors hover:text-white"
                >
                  Phone: {phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-envelope mt-1 w-4 text-center text-white" />
                <a
                  href={`mailto:${email}`}
                  className="text-[#b8c2d9] transition-colors hover:text-white"
                >
                  Email: {email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Service Request */}
          <div>
            <h3 className="mb-5 text-xl font-bold text-white">Service Request</h3>
            <ul className="space-y-3">
              {serviceLinks.map((link, idx) => (
                <li key={`${link.label}-${idx}`}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[14.5px] text-[#b8c2d9] transition-colors hover:text-white"
                  >
                    <span className="text-base leading-none text-[#b8c2d9] transition-transform group-hover:translate-x-0.5 group-hover:text-[#e03a2f]">
                      ›
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Useful Links */}
          <div>
            <h3 className="mb-5 text-xl font-bold text-white">Useful Links</h3>
            <ul className="space-y-3">
              {usefulLinks.map((link, idx) => (
                <li key={`${link.label}-${idx}`}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[14.5px] text-[#b8c2d9] transition-colors hover:text-white"
                  >
                    <span className="text-base leading-none text-[#b8c2d9] transition-transform group-hover:translate-x-0.5 group-hover:text-[#e03a2f]">
                      ›
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="mb-5 text-xl font-bold text-white">City News &amp; Updates</h3>
            <p className="mb-5 text-[14.5px] leading-[1.65] text-[#b8c2d9]">
              The latest Egovt news, articles, and resources, sent straight to your inbox every month.
            </p>
            <form onSubmit={handleSubscribe} className="flex w-full flex-col gap-2.5 sm:flex-row sm:gap-0">
              <input
                type="email"
                name="email"
                value={subscriberEmail}
                onChange={(e) => setSubscriberEmail(e.target.value)}
                placeholder="Enter Your Email"
                aria-label="Enter Your Email"
                required
                disabled={status === "submitting"}
                className="min-w-0 flex-1 bg-white px-4 py-3.5 text-[14.5px] text-gray-900 placeholder-gray-500 outline-none disabled:opacity-70"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="cursor-pointer whitespace-nowrap bg-dark-red px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-dark-red/80 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "submitting" ? "Sending..." : "Subscribe"}
              </button>
            </form>
            {message && (
              <p
                role="status"
                className={`mt-2.5 text-sm ${
                  status === "success" ? "text-emerald-300" : "text-rose-300"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-dark-green py-5 text-center text-sm text-[#b8c2d9]">
        <div className="w-full mx-auto px-6">{copyrightText}</div>
      </div>
        </div>
    </footer>
  );
};

export default Footer;