import thumbs from "./logo-thumbs.json";
import type { Carrier } from "@/types/carrier";

// /carrier 목록(s)·상세(m)에 쓰는 로고 썸네일. 만드는 곳: scripts/make-logo-thumbs.py
// 원본 로고(assets/logos)는 1.5MB 라서 그대로 쓰지 않는다.

type Size = "s" | "m";
const SIZES: Record<string, Partial<Record<Size, number[]>>> = thumbs;

export type CarrierLogo = { src: string; width: number; height: number };

/** 썸네일이 없으면 null — 호출하는 쪽이 로고 없이 글자만 보여주면 된다. */
export function carrierLogo(c: Carrier, size: Size): CarrierLogo | null {
  // links.json 의 logo 필드(예: 예별손해보험)가 있으면 그 파일명을 따른다.
  const base = c.logo ? decodeURIComponent(c.logo.split("/").pop() ?? "") : `${c.name}.png`;
  const key = base.replace(/\.png$/i, "");
  const wh = SIZES[key]?.[size];
  if (!wh) return null;
  return { src: `/assets/logos-${size}/${encodeURIComponent(key)}.png`, width: wh[0], height: wh[1] };
}
