export default function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 mr-3 flex-shrink-0" />
          <span className="text-sm sm:text-base text-gray-600">{item}</span>
        </li>
      ))}
    </ul>
  );
}
