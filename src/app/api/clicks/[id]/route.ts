import { addClick } from "@/lib/clicks";
import { links } from "@/lib/links";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!links.some((link) => link.id === id)) {
    return Response.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  try {
    return Response.json({ count: await addClick(id) });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error instanceof Error ? error.name : "unknown");
    return Response.json({ error: "저장하지 못했습니다." }, { status: 500 });
  }
}
