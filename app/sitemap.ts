import type { MetadataRoute } from "next";
import { carriers, carrierUrl } from "@/lib/carriers";
import { calcUrl, calculators } from "@/lib/calculators";
import { guideUrl, guides } from "@/lib/guides";

// 네이버·구글 검색로봇에 청구닷컴의 페이지 목록을 알려주는 사이트맵.
// 소유확인된 도메인(www.청구.com)과 동일하게 www + punycode 로 표기한다.
// (/tools/*.html 은 next.config 에서 홈으로 redirect 되므로 제외, /api/* 는 페이지 아님)
const BASE = "https://www.xn--2e0br60d.com"; // www.청구.com
// 수정일은 실제로 마지막에 고친 날(git 기록)을 적는다. 오래된 날짜를 그대로 두면
// 검색로봇이 "바뀐 게 없다"고 보고 재방문을 미룬다. 페이지를 고치면 해당 줄 날짜도 같이 고친다.
const HOME_MODIFIED = new Date("2026-12-30"); // 보험사 로고·바로가기 주소 정비
const JOIN_MODIFIED = new Date("2026-11-26"); // 설계사 지원 안내·동의 문구
const ABOUT_MODIFIED = new Date("2026-09-10"); // 소개·문의
const PRIVACY_MODIFIED = new Date("2026-11-26"); // 개인정보처리방침
const HISTORY_MODIFIED = new Date("2026-11-22"); // 실손 변천사(1·2세대 할인 등 11월 확정 반영)
const TOOLS_MODIFIED = new Date("2026-09-18"); // 병원·수술코드 도구
const CALC_MODIFIED = new Date("2026-09-21"); // 계산기
const CARRIER_MODIFIED = new Date("2026-12-30"); // 보험사 목록·상세(로고, 바로가기 주소)
const BOMATE_MODIFIED = new Date("2026-12-30"); // 보메이트 소개 페이지

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE}/`,
      lastModified: HOME_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE}/join`,
      lastModified: JOIN_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // 보험설계사용 보메이트 소개 페이지(홍보용)
    {
      url: `${BASE}/bomate`,
      lastModified: BOMATE_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    // 소개·문의·개인정보처리방침 — 검색 유입용은 아니지만 신뢰도(E-E-A-T) 신호라
    // 크롤러가 반드시 발견해야 한다. 보험은 YMYL 이라 이게 순위에 실제로 작용한다.
    ...["/about", "/contact", "/privacy"].map((path) => ({
      url: `${BASE}${path}`,
      lastModified: path === "/privacy" ? PRIVACY_MODIFIED : ABOUT_MODIFIED,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    // 검색 유입용 정보 페이지 — 홈 다음으로 검색량이 큰 콘텐츠들이라 우선순위를 높게 준다.
    // (e-enroll.html 은 noindex 유지, claim-autofill/pdf-* 는 미완성이라 제외)
    {
      url: `${BASE}/tools/history.html`,
      lastModified: HISTORY_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      // 이미지 사이트맵 — 세대별 비교 인포그래픽을 구글 이미지검색에 직접 물려준다.
      images: [`${BASE}/assets/silson-generation-compare.png`],
    },
    {
      url: `${BASE}/tools/op-surgery-codes.html`,
      lastModified: TOOLS_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE}/tools/tertiary-hospitals.html`,
      lastModified: TOOLS_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE}/tools/care-hospitals.html`,
      lastModified: TOOLS_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    // 가이드 — 여러 회사를 한 번에 비교하는 검색("보험사 팩스번호 총정리")을 받는다.
    // 보험사별 상세페이지는 단일 회사 검색만 잡아서 이 수요를 놓치고 있었다.
    ...guides.map((g) => ({
      url: guideUrl(g.slug),
      // 가이드마다 조사한 날이 다르다 — 그 날짜를 그대로 준다
      lastModified: new Date(g.updated.replace(/\./g, "-")),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // 계산기 단독 페이지 — "보험나이 계산기" 처럼 그 자체로 검색량이 있는 키워드용.
    ...calculators.map((c) => ({
      url: calcUrl(c.slug),
      lastModified: CALC_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // 보험사별 상세 페이지 — "삼성화재 팩스번호" 같은 롱테일 검색을 각 페이지가 나눠 맡는다.
    // links.json 에 보험사를 추가하면 여기도 자동으로 늘어난다.
    {
      url: `${BASE}/carrier`,
      lastModified: CARRIER_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...carriers.map((c) => ({
      url: carrierUrl(c.name),
      lastModified: CARRIER_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
