import { siteConfig } from "@/config";
import SectionHeading from "./SectionHeading";
import BulletList from "./BulletList";

export default function Experience() {
  const { experience, accentColor } = siteConfig;
  if (!experience?.length) return null;

  return (
    <section id="experience" className="p-8 sm:p-12 md:p-16 lg:p-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <SectionHeading title="Experience" />
        <div className="lg:col-span-8">
          <div className="relative">
            {experience.map((exp, index) => (
              <div key={`${exp.company}-${exp.title}`} className="relative mb-12 last:mb-0">
                {/* Timeline dot at top of card */}
                <div
                  className="absolute left-1/2 -top-2 w-4 h-4 bg-white border-2 rounded-full -translate-x-1/2 z-20 transition-all duration-300"
                  style={{ borderColor: accentColor, backgroundColor: accentColor }}
                />
                {/* Connecting line below card */}
                {index < experience.length - 1 && (
                  <div className="absolute left-1/2 bottom-0 w-0.5 h-12 bg-gray-300 -translate-x-1/2 translate-y-full z-10" />
                )}
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-5 md:p-6 hover:shadow-md transition-shadow duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{exp.title}</h3>
                      <p className="text-base sm:text-lg" style={{ color: accentColor }}>
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-xs sm:text-sm text-gray-500 mt-2 sm:mt-0">{exp.dateRange}</span>
                  </div>
                  <BulletList items={exp.bullets} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
