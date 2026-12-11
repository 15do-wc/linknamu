"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Props = {
  links: LinkItem[];
};

export default function LinkList({ links }: Props) {
  // null이면 클릭 수를 불러오지 못한 상태(DB 미설정 등) → 숫자를 숨깁니다.
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setCounts(data?.counts ?? null))
      .catch(() => setCounts(null));
  }, []);

  const handleClick = (id: string) => {
    // 새 탭으로 이동하는 동안에도 요청이 유실되지 않도록 sendBeacon을 우선 사용
    const body = JSON.stringify({ id });
    const sent =
      typeof navigator.sendBeacon === "function" &&
      navigator.sendBeacon(
        "/api/clicks",
        new Blob([body], { type: "application/json" }),
      );
    if (!sent) {
      fetch("/api/clicks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
    setCounts((prev) =>
      prev ? { ...prev, [id]: (prev[id] ?? 0) + 1 } : prev,
    );
  };

  return (
    <ul className="mt-10 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            clicks={counts ? (counts[link.id] ?? 0) : undefined}
            onClick={handleClick}
          />
        </li>
      ))}
    </ul>
  );
}
