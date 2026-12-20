

type Props = {
  category: string;
};

const badgeColors: Record<string, string> = {
  Coding: "rounded-full px-3 py-1 text-xs font-semibold bg-purple-100 text-purple-700",
  Workshop: "rounded-full px-3 py-1 text-xs font-semibold bg-teal-100 text-teal-700",
  Showcase: "rounded-full px-3 py-1 text-xs font-semibold bg-orange-100 text-orange-700",
};

export default function CategoryBadge({ category }: Props) {
  return (
    <span className={badgeColors[category]}>
      {category}
    </span>
  );
}
