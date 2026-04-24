import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

/**
 * Shared page header used across all pages.
 * @param {string} title  - current page label (shown as BreadcrumbPage)
 * @param {Array}  crumbs - optional extra crumbs: [{ label, href }]
 */
export default function PageHeader({ title, crumbs = [] }) {
  return (
    <div className="bg-[#2D1B14] py-5 px-6 mb-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p className="text-white text-sm font-bold uppercase tracking-widest">{title}</p>

        <Breadcrumb>
          <BreadcrumbList className="text-gray-400">
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/" className="text-gray-300 hover:text-white text-xs">
                  Home
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            {crumbs.map((c) => (
              <>
                <BreadcrumbSeparator key={`sep-${c.label}`} className="text-gray-500" />
                <BreadcrumbItem key={c.label}>
                  <BreadcrumbLink asChild>
                    <Link href={c.href} className="text-gray-300 hover:text-white text-xs">
                      {c.label}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </>
            ))}

            <BreadcrumbSeparator className="text-gray-500" />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-yellow-400 text-xs font-semibold">
                {title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
}
