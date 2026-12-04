/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   지도는 국립목포해양대학교 목포캠퍼스(OSM relation 19118176). start 는 남동쪽 정문 안쪽에서 캠퍼스(북서쪽)를 본다. */
window.SCHOOL = {
 "id": "mmu",
 "short": [
  "목포해양대",
  "MMU"
 ],
 "full": [
  "국립목포해양대학교",
  "Mokpo National Maritime University"
 ],
 "campus": [
  "목포캠퍼스",
  "Mokpo campus"
 ],
 "start": [
  296,
  430
 ],
 "yaw": -2.36,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "부두 산책러",
   "Pier Stroller"
  ],
  [
   5,
   "해도 읽는 사람",
   "Chart Reader"
  ],
  [
   8,
   "고하도 노을 감상가",
   "Gohado Sunset Watcher"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "기관실 야행성",
   "Engine Room Night Owl"
  ],
  [
   20,
   "승선실습 다녀온 사람",
   "Back From Sea Training"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "목포해양대 전설",
   "MMU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관 찾아가기",
    "Visit the Central Library"
   ],
   "rx": "중앙도서관",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "sea",
   "t": [
    "바다 공부 세 곳(해사과학관, 해양공학관, 기관공학관)",
    "Three halls of the sea (Maritime Science, Ocean Engineering, Marine Engineering)"
   ],
   "rx": "해사과학관|해양공학관|기관공학관",
   "goal": 3,
   "xp": 120
  },
  {
   "id": "shop",
   "t": [
    "기관공장과 공학실습관에서 손 기름 묻히기",
    "Get your hands oily at the engine workshop and engineering practice hall"
   ],
   "rx": "기관공장|공학실습관",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "union",
   "t": [
    "학생회관과 실내체육관 들르기",
    "Drop by the Student Union and the gym"
   ],
   "rx": "학생회관|실내체육관",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "dorm",
   "t": [
    "생활관 네 곳 둘러보기",
    "Tour four residence halls"
   ],
   "kind": "dorm",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "labs",
   "t": [
    "연구동 2곳 들여다보기",
    "Peek into 2 research buildings"
   ],
   "kind": "lab",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "qagri",
   "t": [
    "농생명, 바다 계열 건물 3곳",
    "3 agriculture and ocean science buildings"
   ],
   "rx": "농업|농생명|수산|해양|산림|동물|수의",
   "goal": 3,
   "xp": 75
  },
  {
   "id": "ships",
   "t": [
    "실습선 이름을 딴 세계로관, 새누리관 찾기",
    "Find Segyero and Saenuri halls, named like the training ships"
   ],
   "rx": "세계로관|새누리관",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "yudal",
   "t": [
    "유달관과 새유달관 들르기",
    "Visit Yudal Hall and New Yudal Hall"
   ],
   "rx": "유달관",
   "goal": 2,
   "xp": 50
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#002d72");
document.documentElement.style.setProperty("--c2", "#00a0e9");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#003c71",
  "accent": "#7fd3ff"
 },
 "mascot": {
  "kind": "dolphin",
  "name": [
   "돌고래",
   "Dolphin"
  ],
  "about": [
   "목포해양대의 마스코트는 바다를 누비는 돌고래예요.",
   "Mokpo National Maritime University's mascot is a dolphin that roams the sea."
  ],
  "source": "https://www.mmu.ac.kr/main/contents/character",
  "emoji": "🐬"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "arch", "at": [296, 430], "name": ["목포해양대학교 정문", "MMU Main Gate"], "plate": ["국립목포해양대학교", "MOKPO NATIONAL MARITIME UNIVERSITY"], "about": ["목포해양대학교 정문. 학교 이름판 아래로 오늘도 많은 사람이 드나들어요.", "MMU Main Gate. Plenty of people pass under the school sign every day."]},
 {"id": "ship", "kind": "ship", "at": [-116.5, 352.5], "name": ["실습선", "Training Ship"], "about": ["바다를 낀 캠퍼스 부두에 실습선이 들어와 있어요. 승선 실습이 이 학교의 자랑이에요.", "A training ship is in port by the seaside campus. Shipboard training is the school's pride."], "rot": 0, "model": "models/landmarks/ship.json", "ml": 120, "mrot": -90},
 {"id": "anchor", "kind": "anchor", "at": [80, 370], "name": ["닻 조형물", "Anchor Monument"], "about": ["바다로 나가는 학교를 상징하는 닻. 게임에서 세운 조형물이에요.", "An anchor for a school that sails out to sea. A monument made for the game."]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "east", stops: [
    ["gate", "정문", "Main Gate", null, [298, 435], 3.5],
    ["hq", "대학본부", "University Headquarters", "대학본부", null, 3.5],
    ["lib", "중앙도서관", "Central Library", "중앙도서관", null, 3.5],
    ["union", "학생회관", "Student Union", "학생회관", null, 3.5],
    ["back", "후문", "Back Gate", null, [250, 85], 3.5],
    ["dorm", "해양학사", "Haeyang Residence Hall", "해양학사", null, 3.5],
    ["mar", "해사과학관", "Maritime Science Hall", "해사과학관", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["낙지볶음", "Spicy stir-fried octopus", "🐙", 1.17, 130], ["갈치조림", "Braised hairtail", "🐟", 1.13, 170]];

/* 화면(공용 갈래 줄 campus-dock.js): 학교 대표 기능을 아래 줄에 바로 꺼내 둔다 */
window.SCHOOL.ui = Object.assign({ pin: ["fishing"] }, window.SCHOOL.ui || {});
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 학교 영문 누리집 시설 안내와 위키미디어 공용(국립목포해양대 본관 사진)에서 외벽 재료 묘사는 찾지 못함. 바닷가 공학 캠퍼스라 콘크리트를 바탕으로 벽돌을 섞고, 본부는 화강석, 새 융합 건물은 유리로 둠 로드뷰(2026-12-04): 본관은 흰 석재 벽에 기둥 현관, 둘레 강의동도 흰 칠 벽.
window.SCHOOL.facades = { mix: {ribbon:.45, stone:.3, brick:.15, glass:.1}, names: [["대학본부","stone"], ["중앙도서관","stone"], ["글로벌창의융합관|미래융복합관|창업지원관","glass"], ["기관공장|공학실습관|선박수리지원센터|체력단련실","ribbon"], ["실내체육관|학생회관|학생쉼터","ribbon"]], tint: {stone:"#f2f1ee", ribbon:"#f2f1ee"} };
