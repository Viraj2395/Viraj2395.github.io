import { siteConfig } from "@/config";
import SectionHeading from "./SectionHeading";
import BulletList from "./BulletList";

export default function Education() {
  const { education, accentColor } = siteConfig;
  if (!education?.length) return null;

  return (
    <section id="education" className="p-8 sm:p-12 md:p-16 lg:p-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <SectionHeading title="Education" />
        <div className="lg:col-span-8">
          <div className="space-y-8">
            {education.map((edu) => (
              <div
                key={`${edu.school}-${edu.degree}`}
                className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-5 md:p-6 hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{edu.degree}</h3>
                    <p className="text-base sm:text-lg" style={{ color: accentColor }}>
                      {edu.school}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-500 mt-2 sm:mt-0">{edu.dateRange}</span>
                </div>
                <BulletList items={edu.achievements} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
