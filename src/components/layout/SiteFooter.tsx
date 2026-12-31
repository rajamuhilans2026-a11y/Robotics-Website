import Link from "next/link";
import { OfficialFieldPattern } from "@/components/ui/OfficialFieldPattern";
import { ContactForm } from "./ContactForm";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-16 overflow-hidden border-t border-rc-line"
    >
      <OfficialFieldPattern variant="footer" />

      <div className="site-gutter mx-auto grid max-w-[96rem] gap-12 pb-14 pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:pb-16 lg:pt-24">
        <div>
          <h2 className="text-[clamp(2.25rem,4.6vw,4rem)] font-extrabold leading-[1.02] text-rc-ink [font-stretch:118%]">
            Show your interest
          </h2>
          <p className="mt-5 max-w-[34em] text-lg text-rc-text">
            Want to join, work with us or just ask something? Leave a message and
            we’ll write back.
          </p>

          <ul role="list" className="mt-9 space-y-4">
            <li>
              <a href="mailto:contact@rcvitc.in" className="group block w-fit">
                <span className="block text-[15px] text-rc-muted">Email</span>
                <span className="text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold text-rc-ink underline decoration-transparent underline-offset-[6px] transition-colors group-hover:decoration-rc-accent">
                  contact@rcvitc.in
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/robotics_club_vitc/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-fit"
              >
                <span className="block text-[15px] text-rc-muted">Instagram</span>
                <span className="text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold text-rc-ink underline decoration-transparent underline-offset-[6px] transition-colors group-hover:decoration-rc-accent">
                  @robotics_club_vitc
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href="https://in.linkedin.com/company/robotics-club-vitc"
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-fit"
              >
                <span className="block text-[15px] text-rc-muted">LinkedIn</span>
                <span className="text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold text-rc-ink underline decoration-transparent underline-offset-[6px] transition-colors group-hover:decoration-rc-accent">
                  Robotics Club, VIT Chennai
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:pt-3">
          <ContactForm />
        </div>
      </div>

      <div className="site-gutter mx-auto flex max-w-[96rem] flex-col gap-4 border-t border-rc-line py-8 text-rc-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            className="inline-flex min-h-11 items-center hover:text-rc-ink"
            href="/about"
          >
            About the club
          </Link>
          <a
            className="inline-flex min-h-11 items-center hover:text-rc-ink"
            href="https://rcvitc.in/team"
          >
            Team
          </a>
          <a
            className="inline-flex min-h-11 items-center hover:text-rc-ink"
            href="https://rcvitc.in/events"
          >
            Events
          </a>
        </div>
        <p>© 2026 Robotics Club, VIT Chennai</p>
      </div>
    </footer>
  );
}
