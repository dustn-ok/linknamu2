"use client";

import { useState, type MouseEvent } from "react";

type LinkCardProps = {
  id: string;
  title: string;
  url: string;
  initialCount: number | null;
};

export default function LinkCard({ id, title, url, initialCount }: LinkCardProps) {
  const [count, setCount] = useState(initialCount);

  async function recordClick() {
    try {
      // keepalive: 페이지를 벗어나도 요청이 끝까지 전송됩니다.
      const response = await fetch(`/api/clicks/${id}`, {
        method: "POST",
        keepalive: true,
      });
      if (!response.ok) return;
      const data: { count: number } = await response.json();
      setCount(data.count);
    } catch {
      // 집계에 실패해도 링크 이동은 그대로 됩니다.
    }
  }

  // 마우스 휠 버튼으로 새 탭에서 여는 경우도 셉니다.
  function handleAuxClick(event: MouseEvent) {
    if (event.button === 1) recordClick();
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={handleAuxClick}
      className="relative flex min-h-17 items-center justify-center rounded-2xl border-2 border-foreground px-14 text-center font-medium transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      {title}
      {count !== null && (
        <span className="absolute right-4 text-xs font-normal opacity-60">
          {count.toLocaleString("ko-KR")}회
        </span>
      )}
    </a>
  );
}
