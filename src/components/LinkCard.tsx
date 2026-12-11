import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  clicks?: number;
  onClick: (id: string) => void;
};

export default function LinkCard({ link, clicks, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onClick(link.id)}
      className="group flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
    >
      {link.icon && (
        <span className="text-xl" aria-hidden>
          {link.icon}
        </span>
      )}
      <span className="flex-1 text-center font-medium">{link.title}</span>
      {typeof clicks === "number" && (
        <span
          className="min-w-[2.5rem] text-right text-xs tabular-nums text-gray-400 dark:text-gray-500"
          title="클릭 수"
        >
          {clicks.toLocaleString()}
        </span>
      )}
    </a>
  );
}
