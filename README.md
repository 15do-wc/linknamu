# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 시작하기

```bash
npm install
cp .env.local.example .env.local   # MongoDB Atlas 연결 문자열 입력
npm run dev                        # http://localhost:3000
```

`MONGODB_URI`가 없어도 페이지는 정상 동작하며, 클릭 수만 표시되지 않습니다.

## 내 정보 바꾸기

- 이름 · 소개 · 링크 목록: `src/data/profile.ts`
- 프로필 사진: `public/` 에 이미지를 넣고 `profile.image` 경로 수정

링크의 `id`는 클릭 수 집계 키이므로 한 번 정하면 바꾸지 마세요.

## 구조

```
src/
  app/
    page.tsx              메인 페이지
    layout.tsx            테마 깜빡임 방지 스크립트 포함
    api/clicks/route.ts   GET: 클릭 수 조회 / POST: 클릭 1회 기록
  components/
    Profile.tsx           원형 프로필 사진 · 이름 · 한 줄 소개
    LinkList.tsx          링크 목록 + 클릭 집계 (클라이언트)
    LinkCard.tsx          링크 카드
    ThemeToggle.tsx       다크모드 토글 (localStorage 저장)
  lib/mongodb.ts          MongoDB 클라이언트 (연결 캐시)
  data/profile.ts         프로필 · 링크 데이터
```

## 배포 (Vercel)

Vercel 프로젝트의 Environment Variables에 `MONGODB_URI`, `MONGODB_DB`를 등록하세요.
