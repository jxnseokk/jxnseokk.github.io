/* ─────────────────────────────────────────────────────────────
   jxnseokk 옷 정보: 내용은 이 파일만 고치면 됩니다.

   영상을 올리면
     1) videos 맨 아래에 영상을 한 줄 추가하고
     2) products 맨 아래에 그 영상에 나온 제품을 추가합니다.
   화면에는 최근 것이 맨 위에 나옵니다.

   videos
     id      : "v1", "v2" … 겹치지 않게. 주소 끝에 #v3 처럼 붙이면 그 영상으로 바로 열립니다.
     title   : 영상 제목
     date    : "2026-12" 같은 올린 달. 아직 안 올렸으면 null
     insta   : 릴스 주소. 없으면 null
     youtube : 유튜브(쇼츠) 주소. 없으면 null

   products
     kind    : "outer"(아우터) | "top"(상의) | "bottom"(하의) | "shoes"(신발) | "etc"(그 외)
     img     : 배경을 지운 사진 경로. 예) "images/kobe-shirt.png"  없으면 null
     art     : 사진이 없을 때 쓰는 그림. "jacket" | "shirt" | "shoe" | "tag"
     brand   : 브랜드
     title   : 제품 이름
     price   : 가격. 예) "¥12,000" 또는 "89,000원"
     place   : 산 곳
     size    : 입는 사이즈
     memo    : 스티커 옆에 펜으로 적을 한마디 (짧게)
     pos     : 메모 위치. "tr"(오른쪽 위) | "tl"(왼쪽 위) | "bl"(왼쪽 아래)
     videos  : 이 제품이 나온 영상 id 목록. 예) ["v1"] 또는 ["v2", "v5"]
     shop    : 공식 판매 페이지 주소. 없으면 null

   세 가지 언어
     글자로 적는 칸(title, brand, place, size, memo)은 두 가지로 쓸 수 있습니다.
       "고베"                                      → 어느 언어로 봐도 그대로 나옵니다.
       { ko: "고베", en: "Kobe", ja: "神戸" }      → 보는 언어에 맞춰 나옵니다. 빠진 언어는 한국어로 나옵니다.
     브랜드 이름, 가격처럼 번역이 필요 없는 칸은 그냥 글자로 적으면 됩니다.
   ───────────────────────────────────────────────────────────── */
window.KJ = {

  /* true 로 두면 "지금은 예시예요" 안내가 보입니다. 실제 정보로 바꾼 뒤 false 로 고치세요. */
  sample: false,

  videos: [
    { id: "v1", date: null, insta: null, youtube: null,
      title: { ko: "크롬하츠 써멀 롱슬리브", en: "Chrome Hearts thermal long sleeve", ja: "クロムハーツ サーマル ロングスリーブ" } }
  ],

  products: [
    { kind: "top", img: null, art: "shirt",
      brand: "Chrome Hearts",
      title: { ko: "홀스슈 로고 와플 써멀 플로럴 롱슬리브 티셔츠 블랙",
               en: "Horseshoe Logo Waffle Thermal Floral Long Sleeve T-Shirt Black",
               ja: "ホースシュー ロゴ ワッフル サーマル フローラル ロングスリーブ Tシャツ ブラック" },
      price: { ko: "확인 중", en: "To be added", ja: "確認中" },   /* 긴자점에서 산 가격(엔)을 알게 되면 "¥000,000" 으로 바꿉니다 */
      place: { ko: "크롬하츠 긴자점 (도쿄)", en: "Chrome Hearts Ginza, Tokyo", ja: "クロムハーツ 銀座店" },
      size:  "L",
      memo:  { ko: "긴자에서 삼", en: "got it in Ginza", ja: "銀座で購入" },
      pos: "tr", videos: ["v1"],
      shop: "https://kream.co.kr/products/462422" }
  ]
};
