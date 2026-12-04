import { siteConfig } from "@/config";

export default function SectionHeading({ title }: { title: string }) {
  return (
    <div className="lg:col-span-4">
      <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-gray-900">{title}</h2>
      <div className="w-[75px] h-[5px] mt-2 rounded-full" style={{ backgroundColor: siteConfig.accentColor }} />
    </div>
  );
}
