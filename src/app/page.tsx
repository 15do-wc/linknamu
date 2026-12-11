import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

/**
 * 메인 페이지 (wireframe.png 기준)
 * ┌───────────────┐
 * │  ( 원형 사진 )  │
 * │     이름       │
 * │   한 줄 소개    │
 * │ [ 링크 카드 1 ] │
 * │ [ 링크 카드 2 ] │
 * │ [ 링크 카드 3 ] │
 * └───────────────┘
 */
export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 py-14 sm:py-20">
      <div className="fixed right-4 top-4">
        <ThemeToggle />
      </div>

      {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
      <Profile {...profile} />

      {/* 하단: 링크 카드 목록 (세로 배치) */}
      <LinkList links={links} />
    </main>
  );
}
