import { Suspense } from "react";
import LinkList, { LinkCards } from "@/components/LinkList";
import Profile from "@/components/Profile";

const profile = {
  name: "책 쓰는 사서 연수",
  bio: "한국 최강 바이브코더",
  photo: "/profile.jpg",
};

export default function Home() {
  return (
    <main className="flex flex-1 justify-center p-4 sm:items-center">
      <div className="w-full max-w-md rounded-4xl border-2 border-foreground px-6 py-16 sm:px-12">
        <Profile {...profile} />
        <Suspense fallback={<LinkCards counts={null} />}>
          <LinkList />
        </Suspense>
      </div>
    </main>
  );
}
