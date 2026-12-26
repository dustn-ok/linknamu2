import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";

// 사진은 임시 값: 실제 사진으로 교체하세요.
const profile = {
  name: "책 쓰는 사서 연수",
  bio: "한국 최강 바이브코더",
  photo: "/profile.svg",
};

const links = [
  { title: "GitHub", url: "https://github.com/dustn-ok" },
  { title: "유튜브", url: "https://www.youtube.com/@%EC%B1%85%EB%AC%B8%EC%9E%A5" },
  { title: "블로그", url: "https://blog.naver.com/bandal2009" },
];

export default function Home() {
  return (
    <main className="flex flex-1 justify-center p-4 sm:items-center">
      <div className="w-full max-w-md rounded-4xl border-2 border-foreground px-6 py-16 sm:px-12">
        <Profile {...profile} />
        <ul className="mt-12 flex flex-col gap-5">
          {links.map((link) => (
            <li key={link.url}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
