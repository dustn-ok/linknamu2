import { connection } from "next/server";
import LinkCard from "@/components/LinkCard";
import { getClickCounts } from "@/lib/clicks";
import { links } from "@/lib/links";

export function LinkCards({ counts }: { counts: Record<string, number> | null }) {
  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard {...link} initialCount={counts ? (counts[link.id] ?? 0) : null} />
        </li>
      ))}
    </ul>
  );
}

export default async function LinkList() {
  await connection(); // 클릭 수는 빌드할 때가 아니라 접속할 때마다 읽습니다.

  let counts: Record<string, number> | null = null;
  try {
    counts = await getClickCounts();
  } catch (error) {
    console.error("클릭 수 조회 실패:", error instanceof Error ? error.name : "unknown");
  }

  return <LinkCards counts={counts} />;
}
