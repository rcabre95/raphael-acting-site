import { Section } from "@/components/section";
import { creditCategories, type Resume as ResumeData } from "@/lib/actor";

export function Resume({ resume }: { resume: ResumeData }) {
  const groups = creditCategories
    .map((category) => ({ category, credits: resume.credits[category] ?? [] }))
    .filter((g) => g.credits.length > 0);

  return (
    <Section id="resume" title="Resume">
      <p className="-mt-4 mb-10">
        <a className="link" href="/resume.pdf" download="raphael-cabrera-resume.pdf">
          Download PDF
        </a>
      </p>

      <div className="grid gap-10">
        {groups.map(({ category, credits }) => (
          <div key={category}>
            <h3 className="label mb-3 border-b border-rule pb-2">{category}</h3>
            {/* Industry-standard three columns on wider screens; stacked on phones. */}
            <ul className="grid gap-3">
              {credits.map((c) => (
                <li
                  key={`${c.project}-${c.role}`}
                  className="grid gap-x-6 sm:grid-cols-3"
                >
                  <span className="font-medium">{c.project}</span>
                  <span className="text-muted sm:text-fg">{c.role}</span>
                  <span className="text-muted">{c.company}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {resume.training.length > 0 && (
          <div>
            <h3 className="label mb-3 border-b border-rule pb-2">Training</h3>
            <ul className="grid gap-3">
              {resume.training.map((t) => (
                <li key={`${t.school}-${t.detail}`} className="grid gap-x-6 sm:grid-cols-3">
                  <span className="font-medium">{t.school}</span>
                  <span className="text-muted sm:col-span-2">{t.detail}</span>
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
