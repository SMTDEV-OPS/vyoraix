import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { CONTACT_INFO, FOOTER_SERVICES, NAV_LINKS } from "@/lib/constants";
import { CompanyAddress } from "@/components/shared/company-address";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-vyora-navy/50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-vyora-blue to-transparent opacity-50" />

      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Image
              src="/brand/vyora-logo.png"
              alt="Vyora IX - Intelligent Experience"
              width={252}
              height={288}
              className="h-[115px] w-auto object-contain"
            />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Premium BPO and AI customer experience solutions. Where human
              excellence meets intelligent automation.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-vyora-blue-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <Link
                    href="#offerings"
                    className="text-sm text-slate-400 transition-colors hover:text-vyora-blue-bright"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition-colors hover:text-vyora-blue-bright"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+91${CONTACT_INFO.phone}`}
                  className="transition-colors hover:text-vyora-blue-bright"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <CompanyAddress variant="footer" />
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Vyora. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Intelligent Customer Experience Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
