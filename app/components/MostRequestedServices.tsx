import Link from "next/link";
import React from "react";
import {
  PiBuildingsLight,
  PiTrashLight,
  PiCoinVerticalLight,
  PiHandshakeLight,
  PiFileTextLight,
  PiParkLight,
} from "react-icons/pi";

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

interface MostRequestedServicesProps {
  heading?: string;
  subheading?: string;
  backgroundImageUrl?: string;
  services?: ServiceCardItem[];
}

const DEFAULT_SERVICES: ServiceCardItem[] = [
  {
    id: "311-services",
    title: "311 Services",
    description:
      "As a resident, 311 is your one stop shop for all non-emergency City services.",
    href: "/services/311",
    icon: <PiBuildingsLight className="h-9 w-9" aria-hidden="true" />,
  },
  {
    id: "trash-recycling",
    title: "Trash and Recycling",
    description:
      "The City collects trash from households to pick up and empty collection containers.",
    href: "/services/trash-and-recycling",
    icon: <PiTrashLight className="h-9 w-9" aria-hidden="true" />,
  },
  {
    id: "make-payment",
    title: "Make a Payment",
    description:
      "Provides a way to identify charges on services provided to a specific property.",
    href: "/services/make-a-payment",
    icon: <PiCoinVerticalLight className="h-9 w-9" aria-hidden="true" />,
  },
  {
    id: "apply-job",
    title: "Apply for a Job",
    description:
      "Take a few minutes to explore the information and resources.",
    href: "/services/jobs",
    icon: <PiHandshakeLight className="h-9 w-9" aria-hidden="true" />,
  },
  {
    id: "get-permit",
    title: "Get a Permit",
    description:
      "View how to apply for a permit to build a new home or expand your existing home.",
    href: "/services/permits",
    icon: <PiFileTextLight className="h-9 w-9" aria-hidden="true" />,
  },
  {
    id: "find-park",
    title: "Find a Park",
    description:
      "A wide range of recreation needs based on the surrounding community.",
    href: "/services/parks",
    icon: <PiParkLight className="h-9 w-9" aria-hidden="true" />,
  },
];

export default function MostRequestedServices({
  heading = "Most Requested Services",
  subheading = "A vibrant destination where innovations in design and technology are born. A place for you.",
  backgroundImageUrl = "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1800&q=80",
  services = DEFAULT_SERVICES,
}: MostRequestedServicesProps) {
  return (
    <section className="relative  overflow-hidden py-20 px-4 sm:px-6 lg:px-10">
      {/* Aerial Cityscape Background Image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${backgroundImageUrl}')` }}
      />

      {/* Dark Atmospheric Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/60"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Centered Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center text-white">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight drop-shadow-sm">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm sm:text-base leading-relaxed text-white/90">
            {subheading}
          </p>
        </div>

        {/* 6-Column Service Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {services.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group flex flex-col justify-start rounded-[2px] border border-white/10 bg-slate-900/45 p-5 text-white backdrop-blur-[3px] transition-all duration-200 hover:-translate-y-1 hover:border-white/30 hover:bg-slate-900/65 focus:outline-none focus:ring-2 focus:ring-white/70"
            >
              {/* Icon */}
              <div className="mb-4 text-white/95 transition-transform duration-200 group-hover:scale-105">
                {service.icon}
              </div>

              {/* Card Title */}
              <h3 className="text-[17px] font-bold leading-snug text-white">
                {service.title}
              </h3>

              {/* Card Description */}
              <p className="mt-2.5 text-xs leading-relaxed text-white/85">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}