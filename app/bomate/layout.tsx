import type { Metadata } from "next";

// 보메이트 소개(홍보) 페이지. 체험단 모집은 2026-11-27 에 끝났다.
export const metadata: Metadata = {
  title: "보메이트 | 보험설계사를 위한 고객 자료 정리 프로그램 — 청구닷컴",
  description:
    "어메이징사업부가 개발한 보메이트. 고객이 링크로 동의하고 인증하면 진료내역, 실손 미청구, 보장분석, 건강검진 자료가 설계사 화면에 정리됩니다.",
  alternates: { canonical: "/bomate" },
  openGraph: {
    type: "website",
    siteName: "청구닷컴",
    locale: "ko_KR",
    title: "보메이트 | 보험설계사를 위한 고객 자료 정리 프로그램",
    description: "상담 전 고객 자료를 정리해 드리는 보험설계사용 프로그램.",
    url: "/bomate",
    images: [{ url: "/assets/bomate/icon.png" }],
  },
};

export default function BomateLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
