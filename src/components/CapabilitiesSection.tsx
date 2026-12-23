import { motion } from 'framer-motion';
import { Award, ArrowUpRight, BookOpen, FileText, Globe2 } from 'lucide-react';
import { CERTIFICATIONS, LANGUAGES, PROFILE, SKILL_GROUPS } from '../data/story';

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-16 border-t border-white/10 px-5 py-24 sm:px-8 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-3">
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#A855F7] uppercase">
            Toolkit &amp; Credentials
          </span>
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#F1EDE4] sm:text-5xl">
            What I bring{' '}
            <span className="font-serif-accent font-normal italic text-[#F1EDE4]/80">
              to the table.
            </span>
          </h2>
        </div>

        {/* Skills Bento */}
        <div className="grid gap-4 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="rounded-2xl border border-white/10 bg-[#0D0F15]/80 p-6 transition hover:border-white/20"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: group.accent, boxShadow: `0 0 10px ${group.accent}` }}
                />
                <h3 className="text-lg font-semibold text-[#F1EDE4]">{group.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono-tech text-xs text-[#D0D6E2]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Publication + Certs + Languages Row */}
        <div className="mt-5 grid gap-4 lg:grid-cols-12">
          {/* Published Paper Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#14B8A6]/35 bg-[#0A1314]/80 p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#5EEAD4] uppercase">
                <BookOpen className="h-3.5 w-3.5" />
                Peer-Reviewed Publication · IJETER
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-[#F1EDE4]">
                An IoT Based Intelligent Traffic Management System and Its Implementation on CupCarbon for Smart Cities
              </h3>
              <p className="mt-2 font-mono-tech text-xs text-[#98A0B2]">
                Oguz Aydıner, Adnan Kavak · Vol. 9, No. 11, Nov 2021 · pp. 1387–1394
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.paperPdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/45 bg-[#14B8A6]/15 px-4 py-2 font-mono-tech text-xs text-[#5EEAD4] transition hover:bg-[#14B8A6]/25"
              >
                <FileText className="h-3.5 w-3.5" />
                Read PDF
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.paperDoi}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono-tech text-xs text-[#D0D6E2] transition hover:bg-white/10"
              >
                DOI Link
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Certifications */}
          <div className="rounded-2xl border border-white/10 bg-[#0D0F15]/80 p-6 lg:col-span-4">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#98A0B2] uppercase">
              <Award className="h-3.5 w-3.5 text-[#F59E0B]" />
              Certifications
            </div>
            <ul className="mt-4 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="rounded-xl border border-white/8 bg-white/[0.025] p-3.5"
                >
                  <div className="text-sm font-medium text-[#F1EDE4]">{cert.title}</div>
                  <div className="mt-1 font-mono-tech text-[10px] text-[#98A0B2]">
                    Issued by {cert.issuer}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div className="rounded-2xl border border-white/10 bg-[#0D0F15]/80 p-6 lg:col-span-3">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#98A0B2] uppercase">
              <Globe2 className="h-3.5 w-3.5 text-[#38BDF8]" />
              Languages
            </div>
            <ul className="mt-4 space-y-3">
              {LANGUAGES.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.025] px-4 py-3.5"
                >
                  <span className="text-sm font-medium text-[#F1EDE4]">{lang.name}</span>
                  <span className="font-mono-tech text-xs text-[#7DD3FC]">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
