import { Section } from "@/components/section";
import { creditCategories, type Resume as ResumeData } from "@/lib/actor";

export function Resume({ resume }: { resume: ResumeData }) {
  const groups = creditCategories
    .map((category) => ({ category, credits: resume.credits[category] ?? [] }))
    .filter((g) => g.credits.length > 0);

  // "Non-union · 6'0" · Hair: Black · Eyes: Brown · Voice: Baritone".
  // Union status and height read on their own; height gets a screen-reader label.
  type Stat = { key: string; value: string; label?: string; srLabel?: string };
  const stats = (
    [
      { key: "union", value: resume.unionStatus },
      { key: "height", value: resume.height, srLabel: "Height" },
      { key: "hair", value: resume.hair, label: "Hair" },
      { key: "eyes", value: resume.eyes, label: "Eyes" },
      { key: "voice", value: resume.voiceType, label: "Voice" },
    ] as const
  ).filter((s): s is Stat & typeof s => Boolean(s.value));

  return (
    <Section id="resume" title="Resume">
      {stats.length > 0 && (
        <ul aria-label="Stats" className="-mt-4 mb-6 flex flex-wrap gap-y-1 text-lede">
          {stats.map((stat, i) => (
            <li key={stat.key}>
              {i > 0 && (
                <span aria-hidden="true" className="px-2 text-muted">
                  ·
                </span>
              )}
              {"srLabel" in stat && <span className="sr-only">{stat.srLabel}: </span>}
              {"label" in stat ? `${stat.label}: ${stat.value}` : stat.value}
            </li>
          ))}
        </ul>
      )}
      <p className={stats.length > 0 ? "mb-10" : "-mt-4 mb-10"}>
        <a className="link" href="/resume.pdf" download="raphael-cabrera-resume.pdf">
          Download PDF
        </a>
      </p>

      <div className="grid gap-10">
        {groups.map(({ category, credits }) => (
          <div key={category}>
            <h3 className="label mb-3 border-b border-rule pb-2">{category}</h3>
            {/*
              Industry-standard three columns from sm up, aligned with the
              Training rows below. On phones: title, then "role · company" on
              one muted line, so even a single credit reads as a complete entry.
            */}
            <ul className="grid gap-3">
              {credits.map((c) => (
                <li key={`${c.project}-${c.role}`} className="grid gap-x-6 sm:grid-cols-3">
                  <cite className="font-medium">{c.project}</cite>
                  <span className="text-muted sm:col-span-2 sm:grid sm:grid-cols-2 sm:gap-x-6">
                    <span className="sm:text-fg">{c.role}</span>
                    <span aria-hidden="true" className="px-2 sm:hidden">
                      ·
                    </span>
                    <span>{c.company}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {resume.training.length > 0 && (
          <div>
            <h3 className="label mb-3 border-b border-rule pb-2">Training</h3>
            <ul className="grid gap-3">
              {/* Stacked on phones; from sm up, course aligns with the credit title column. */}
              {resume.training.map((t) => (
                <li key={`${t.course}-${t.instructor}`} className="grid gap-x-6 sm:grid-cols-3">
                  <span className="font-medium">{t.course}</span>
                  <span className="text-muted sm:col-span-2">{`${t.instructor} (${t.school})`}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {resume.specialSkills.length > 0 && (
          <div>
            <h3 className="label mb-3 border-b border-rule pb-2">Special skills</h3>
            <p className="max-w-measure">{resume.specialSkills.join(" · ")}</p>
          </div>
        )}
      </div>
    </Section>
  );
}
