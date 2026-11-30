import Link from "next/link";

export interface ResourceItem {
  id: number | string;
  title: string;
  description: string;
  href: string;
}

interface PopularResourcesProps {
  heading?: string;
  subheading?: string;
  resources?: ResourceItem[];
  imageUrl?: string;
  imageAlt?: string;
}

const DEFAULT_RESOURCES: ResourceItem[] = [
  {
    id: 1,
    title: "City Council",
    description:
      "Meetings are arranged by date, with the most recent at the top of the list.",
    href: "/city-council",
  },
  {
    id: 2,
    title: "Public Works",
    description:
      "The Public Works Department is responsible for the operation and maintenance of public infrastructure.",
    href: "/public-works",
  },
  {
    id: 3,
    title: "Chamber of Commerce",
    description:
      "Shop at any of our Lockport Chamber member businesses by purchasing any good or service.",
    href: "/chamber-of-commerce",
  },
  {
    id: 4,
    title: "Code Enforcement",
    description:
      "Enforcing building codes, zoning codes and municipal ordinances adopted for the safety",
    href: "/code-enforcement",
  },
];

export default function PopularResources({
  heading = "Popular Resources",
  subheading = "Quickly find what you are looking for",
  resources = DEFAULT_RESOURCES,
  imageUrl = "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80",
  imageAlt = "City skyline at dusk",
}: PopularResourcesProps) {
  return (
    <section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Header + Numbered Resource Rows */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
                {heading}
              </h2>
              <p className="mt-2 text-lg sm:text-xl text-neutral-700">
                {subheading}
              </p>
            </div>

            <div className="divide-y divide-neutral-200 border-b border-neutral-200">
              {resources.map((item, index) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-center"
                >
                  {/* Number badge + Title */}
                  <div className="flex items-center gap-4 sm:col-span-5">
                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-900 text-xs font-semibold text-white"
                    >
                      {index + 1}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold leading-snug text-neutral-900">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-neutral-600 sm:col-span-5 sm:pl-2">
                    {item.description}
                  </p>

                  {/* MORE CTA Button */}
                  <div className="sm:col-span-2 sm:flex sm:justify-end">
                    <Link
                      href={item.href}
                      aria-label={`More about ${item.title}`}
                      className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#f2645a] px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e05248] focus:outline-none focus:ring-2 focus:ring-[#f2645a] focus:ring-offset-2"
                    >
                      <span>MORE</span>
                      <span aria-hidden="true" className="text-xs leading-none">
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Vertical Cityscape Image */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="overflow-hidden bg-neutral-100 shadow-sm">
              <img
                src={imageUrl}
                alt={imageAlt}
                className="h-[460px] sm:h-[540px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}