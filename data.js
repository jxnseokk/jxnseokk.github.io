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
  sample: true,

  videos: [
    { id: "v1", date: null, insta: null, youtube: null,
      title: { ko: "일본에서 온 옷 1, 친구가 사다 준 아우터", en: "From Japan 1: the jacket a friend brought back", ja: "日本から来た服 1、友達が買ってきてくれたアウター" } },
    { id: "v2", date: null, insta: null, youtube: null,
      title: { ko: "일본에서 온 옷 2, 고베에서 산 셔츠", en: "From Japan 2: the shirt I bought in Kobe", ja: "日本から来た服 2、神戸で買ったシャツ" } },
    { id: "v3", date: null, insta: null, youtube: null,
      title: { ko: "일본에서 온 옷 3, 고베에서 산 신발", en: "From Japan 3: the shoes I bought in Kobe", ja: "日本から来た服 3、神戸で買った靴" } }
  ],

  products: [
    { kind: "outer", img: null, art: "jacket",
      brand: { ko: "브랜드 이름", en: "Brand name", ja: "ブランド名" },
      title: { ko: "친구가 일본에서 사다 준 아우터", en: "The jacket a friend brought back from Japan", ja: "友達が日本で買ってきてくれたアウター" },
      price: "¥00,000",
      place: { ko: "일본", en: "Japan", ja: "日本" },
      size:  { ko: "미정", en: "TBD", ja: "未定" },
      memo:  { ko: "친구가 사다 줌", en: "from a friend", ja: "友達のおみやげ" },
      pos: "tr", videos: ["v1"], shop: null },

    { kind: "top", img: null, art: "shirt",
      brand: { ko: "브랜드 이름", en: "Brand name", ja: "ブランド名" },
      title: { ko: "고베에서 산 셔츠", en: "The shirt I bought in Kobe", ja: "神戸で買ったシャツ" },
      price: "¥0,000",
      place: { ko: "고베", en: "Kobe", ja: "神戸" },
      size:  { ko: "미정", en: "TBD", ja: "未定" },
      memo:  { ko: "고베에서 삼", en: "got it in Kobe", ja: "神戸で購入" },
      pos: "bl", videos: ["v2"], shop: null },

    { kind: "shoes", img: null, art: "shoe",
      brand: { ko: "브랜드 이름", en: "Brand name", ja: "ブランド名" },
      title: { ko: "고베에서 산 신발", en: "The shoes I bought in Kobe", ja: "神戸で買った靴" },
      price: "¥00,000",
      place: { ko: "고베", en: "Kobe", ja: "神戸" },
      size:  { ko: "미정", en: "TBD", ja: "未定" },
      memo:  { ko: "이것도 고베", en: "Kobe again", ja: "これも神戸" },
      pos: "tl", videos: ["v3"], shop: null }
  ]
};
