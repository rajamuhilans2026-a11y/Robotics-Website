import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { Reveal } from "@/components/ui/MotionReveal";
import { Eyebrow, LeadText, SectionHeading } from "@/components/ui/Typography";
import { EncoderRings } from "./EncoderRings";

const BOARD_AVATARS = [
  {
    name: "Ihsan Hashir",
    role: "President",
    src: "https://ik.imagekit.io/rcvitc/rcweb/members/wwww_dRH4bBtuf.jpeg?tr=w-160,h-160,fo-face,q-80",
  },
  {
    name: "Grace Maria James",
    role: "Vice President",
    src: "https://ik.imagekit.io/rcvitc/rcweb/team/members/grace.webp?tr=w-160,h-160,fo-face,q-80",
  },
  {
    name: "Vinayak Saxena",
    role: "Secretary",
    src: "https://ik.imagekit.io/rcvitc/rcweb/team/members/vinayak.webp?tr=w-160,h-160,fo-face,q-80",
  },
  {
    name: "Dr. Arockia Selvakumar",
    role: "Faculty Coordinator",
    src: "https://ik.imagekit.io/rcvitc/rcweb/team/faculty.webp?tr=w-160,h-160,fo-face,q-80",
  },
];

export function MeetTeamBanner() {
  return (
    <section
      aria-labelledby="team-cta-title"
      className="site-gutter pb-20 sm:pb-24 lg:pb-28"
    >
      <Reveal className="mx-auto max-w-[80rem]">
        <div
          className="relative overflow-hidden rounded-2xl border border-[#bfc7ce29] px-6 py-10 sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14"
          style={{
            background:
              "linear-gradient(125deg, #bfc7ce0f 0%, #bfc7ce0f 48%, #4a8db738 100%)",
          }}
        >
          <EncoderRings />
          <div className="relative z-10 max-w-[36rem]">
            <Eyebrow>People behind the builds</Eyebrow>
            <SectionHeading id="team-cta-title" className="mt-3">
              Meet our team
            </SectionHeading>
            <LeadText className="mt-4">
              3 board members, 15 core team leads, and our faculty coordinator
              working across hardware, software, teaching, design and outreach.
            </LeadText>
          </div>

          <div className="relative z-10 mt-8 flex flex-col gap-6 sm:flex-row sm:items-center lg:mt-0 lg:shrink-0">
            <div className="flex -space-x-3" aria-label="Club leadership portraits">
              {BOARD_AVATARS.map((person) => (
                <div
                  key={person.name}
                  className="relative size-12 overflow-hidden rounded-full border-2 border-rc-bg bg-rc-surface sm:size-14"
                  title={`${person.name} — ${person.role}`}
                >
                  <Image
                    src={person.src}
                    alt={`${person.name}, ${person.role}`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <MagneticWrap>
              <ButtonLink href="https://rcvitc.in/team" variant="primary">
                <span>Meet the team</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </MagneticWrap>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
