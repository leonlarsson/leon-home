import { Fragment } from "react";
import type { CVEmploymentRole, CVEmploymentSection, CVLocale } from "../../../../types";
import { CVDateRange } from "../DateRange";
import { CVSectionDescription } from "../SectionDescription";
import { CVSectionTitle } from "../SectionTitle";

// Company date range spans all roles: earliest start, and latest end (or ongoing if any role is)
const getCompanyRange = (roles: CVEmploymentRole[]) => {
  const start = roles.map((r) => r.start).sort()[0];
  const end = roles.some((r) => !r.end)
    ? undefined
    : roles
        .map((r) => r.end as string)
        .sort()
        .at(-1);
  return { start, end };
};

// LinkedIn-style timeline of roles at one company: dot + connecting line, dates under each title
const RolesTimeline = ({ roles, locale }: { roles: CVEmploymentRole[]; locale: CVLocale }) => (
  <ol className="mt-1 flex flex-col">
    {roles.map((role, i) => (
      <li key={role.title + role.start} className="flex gap-2.5 pb-2 last:pb-0">
        <div className="flex w-1.5 flex-col items-center">
          <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-neutral-400" />

          {i !== roles.length - 1 && <span className="-mb-[9px] mt-1 w-px flex-1 bg-neutral-300" />}
        </div>

        <div className="flex flex-col">
          <span className="font-mono text-sm">{role.title}</span>

          <CVDateRange locale={locale} start={role.start} end={role.end} precision="month" />

          {role.description && (
            <div className="mt-1 flex flex-col gap-2">
              {role.description[locale].map((text) => (
                <CVSectionDescription key={text} description={[text]} />
              ))}
            </div>
          )}
        </div>
      </li>
    ))}
  </ol>
);

export const EmploymentSection = ({
  data,
  locale,
}: {
  data: CVEmploymentSection;
  locale: CVLocale;
}) => {
  if (!data.history.length) return null;

  return (
    <div className="flex flex-col gap-2">
      <CVSectionTitle title={data.sectionTitle[locale]} url={data.sectionTitleUrl} />
      <CVSectionDescription description={data.sectionDescription?.[locale]} />

      <div className="flex flex-col gap-3">
        {data.history.map(({ company, companyUrl, logo, description, roles }, i) => {
          const { start, end } = getCompanyRange(roles);

          return (
            // biome-ignore lint/suspicious/noArrayIndexKey: it's fine
            <Fragment key={i}>
              <div className="flex flex-col gap-2">
                <div className="flex flex-col">
                  {/* Company and dates */}
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-center gap-1.5">
                      {logo && (
                        <img
                          className="size-4 object-contain"
                          src={logo}
                          alt={`${company} logo`}
                          width={16}
                          height={16}
                          draggable={false}
                        />
                      )}

                      <a href={companyUrl} target="_blank" rel="noreferrer" className="link">
                        {company}
                      </a>
                    </div>

                    <CVDateRange locale={locale} start={start} end={end} />
                  </div>

                  {/* Title, or a timeline when there are several roles */}
                  {roles.length > 1 ? (
                    <RolesTimeline roles={roles} locale={locale} />
                  ) : (
                    <span className="font-mono text-sm">{roles[0].title}</span>
                  )}
                </div>

                {/* Description */}
                <div className="flex flex-col gap-2">
                  {description[locale].map((text) => (
                    <CVSectionDescription key={text} description={[text]} />
                  ))}
                </div>
              </div>

              {i !== data.history.length - 1 && <hr />}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
};
