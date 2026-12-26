import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";

// 임시 값: 실제 사진과 링크로 교체하세요.
const profile = {
  name: "책 쓰는 사서 연수",
  bio: "한국 최강 바이브코더",
  photo: "/profile.svg",
};

const links = [
  { title: "블로그", url: "https://example.com/blog" },
  { title: "인스타그램", url: "https://example.com/instagram" },
  { title: "GitHub", url: "https://example.com/github" },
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
