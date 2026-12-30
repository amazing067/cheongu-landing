import Link from "next/link";

/**
 * 홈의 보메이트 소개 — 상단 띠(BomateBar)와 푸터 위 카드(BomateSlim).
 * 상단 띠는 보메이트 서비스 사이트로 바로 가고(새 창), 하단 카드는 /bomate 소개 페이지로 간다.
 *
 * 대상은 보험설계사다. 체험단 모집(2026-11-27 마감) 때 쓰던 모양을 상시 홍보용으로 바꿨다.
 * 남색·연두는 보메이트 카드뉴스와 같은 색이다(2026-11-16 사장님이 B2 로 정함).
 * 청구닷컴 기본 규칙(어두운 배경 금지)의 예외다.
 */
/** 보메이트 서비스 사이트(어메이징사업부.com). noreferrer 는 붙이지 않는다 — 청구닷컴에서 온 것이 상대 쪽에 남아야 한다. */
export const BOMATE_URL = "https://xn--h32b21du9cf7grcy2k20f.com/";

export function BomateBar() {
  return (
    <section className="maxw bm-bar" aria-label="보메이트 소개">
      <a href={BOMATE_URL} target="_blank" rel="noopener" className="bm-bar-in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/bomate/icon.png" alt="" width={38} height={38} />
        <span className="bm-bar-tx">
          <span className="a">보험설계사 대상 보메이트</span>
          <em>고객이 깜빡한 실손, 찾아 주세요</em>
        </span>
        <span className="bm-bar-dt">청구 기록 없는 진료를 병원별로 짚어 줍니다</span>
        <span className="bm-bar-btn">보메이트 바로가기</span>
      </a>
    </section>
  );
}

export function BomateSlim() {
  return (
    <section className="maxw" aria-label="보메이트 소개">
      <Link href="/bomate?from=slim" className="bm-slim">
        <span className="bm-slim-l">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/bomate/icon.png" alt="" width={36} height={36} />
          <span className="t">
            병원 서류 없이 5년 진료내역 정리
            <span className="s">보험설계사용 보메이트 · 고객이 링크로 동의하고 인증합니다</span>
          </span>
        </span>
        <span className="bm-slim-btn">보메이트 보기</span>
      </Link>
    </section>
  );
}
