export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
  icon?: string;
};

// TODO: 아래는 보여 주기용 더미 값입니다. 실제 정보로 교체하세요.
export const profile = {
  name: "김우찬",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg", // 더미 프로필 사진
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://example.com/" },
];
