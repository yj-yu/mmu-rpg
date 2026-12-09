# HANDOFF: 목포해양대 RPG

국립목포해양대학교(Mokpo National Maritime University) 목포캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(지역중심 국립대)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/mmu-rpg/ (main push → `.github/workflows/pages.yml` 배포)
- 2026-12-03 지도: 국립목포해양대학교 목포캠퍼스. `tools/site.json` 원점 126.3624E 34.7942N, 캠퍼스 경계 OSM relation 19118176. 캠퍼스 안 건물 29동(OSM 이름 그대로, 번호 없음).
- 바다: `site.json`의 `sea`가 있으면 `build_campus.py`가 OSM 해안선(natural=coastline, 진행 방향 오른쪽이 바다)으로 바다 칸을 정해 해저(-4m)로 낮춘다. 고도 타일은 매립지도 0m로 두어 높이만으로는 못 가른다. 언덕 위 해안선 사이 오판은 고도 1m 넘으면 땅으로 거른다. 격자가 12.5m라 예전에는 해안선이 칸마다 톱니였다. 2026-12-05부터 해안선 1.6칸 안 꼭짓점은 '수면 + 0.15 x 해안선까지 부호 거리'로 높이를 다시 잡아(땅은 낮추기만) 지형이 실제 해안선을 따라 수면과 만난다(site.json sea.smooth, sea.shore_slope). campus.json은 hm만 새로 넣었다(b의 영어 이름은 손으로 넣은 것이라 그대로 둠).
- 2026-12-03 KAIST RPG의 GTA식 놀이를 시립대 이식본(uos-rpg 59a6cd9) 그대로 옮겼다: 사람 캐릭터, 주먹(F), 차 타기와 뺏기(E), 운전, 차종 넷과 로드스터, 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바. 지거국 공용 `gta.js`는 뺐다.
- 학교 특색: 바다 수면, 실습선 새누리호와 세계로호(모양은 지어냄)와 부두, 역할 승선 실습생과 기관 전공생, 명소 정문, 두 부두, 대운동장, 캠퍼스 언덕.

## 파일(이 저장소에서 다른 것)
| 파일 | 내용 |
| --- | --- |
| `mmu-gta.js` | KAIST 모듈이 기대하는 고리: `K.walkHeightAt`, `K.roadAt`(20m 격자), `K.waterAt`(바다 수면, 사람과 차는 못 들어감), `K.waterBodies`(미니맵 바다), 바다 수면과 실습선 메시(그리기 2번), `K.createShuttleRoute`(정류장 정문, 대학본부, 중앙도서관, 학생회관, 후문, 해양학사, 해사과학관) |
| `mmu-traffic.js` | `window.CampusTraffic` 차 고리(east/west 캠퍼스 큰 고리 2.1km는 정문 앞에서 시작, 나머지는 `tools/traffic_loops.py` 후보), `window.CampusPeople` 보행자 자리. 고리는 residential, unclassified, service 길만 된다(vehicles.js makeRoute) |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css` | uos-rpg에서 복사. 학교 이름, 시작 자리, 저장 키는 `window.SCHOOL`에서 읽게 고쳤다. 시작과 저장 복원 때 `cam.yaw = yaw + π` |
| `tests/gta.js` | 차종, 차 뺏기, 운전 |

## 남은 일
- `rpg.js`의 "건물 40곳/80곳 발견" 퀘스트는 캠퍼스 건물이 29동이라 깰 수 없다(엔진 공용 파일이라 그대로 둠). 엔진에서 캠퍼스 건물 수에 맞추면 좋다.
- 다리(고하대로 바다 위 구간)는 땅 높이를 따라 물 밑에 그려진다. 다리 높이 처리.

## 생활 기능

| 파일 | 학교마다? | 내용 |
| --- | --- | --- |
| `campus-audio.js`, `campus-food.js`, `campus-critters.js`, `campus-daily.js`, `campus-photo.js`, `campus-lamps.js` | 같음 | 생활 기능. 파일 없는 Web Audio 소리(🔊), 식당 카드의 학식 버프(K.speedMul, 체력 회복, 하루 세 끼), 고양이와 비둘기(InstancedMesh, E로 쓰다듬기), 오늘의 도전 3개(🎯, K.clock.day마다), 사진(P, 사진첩 Shift+P, 📷), 큰길 가로등(InstancedMesh 2개, 밤에 발광). ui.js가 카드를 열 때 `K.emit("card", {B, res, row})`를 내서 카드에 단추를 단다. 저장 키는 `SCHOOL.id + ".food"` 처럼 학교별. 테스트 `tests/featurestest.js`, 다른 저장소에는 `gen/add_features.py` |
| `campus-talk.js`, `campus-encounters.js` | 같음 | 걷는 사람(K.combat.pedestrians)에게 E로 말 걸기, 가끔 심부름 부탁(K.errand: 목적지 빛기둥, 남은 거리와 시간). 돌발 사건(K.encounters.spawn: 잃어버린 지갑, 버스킹, 소나기)이 몇 분마다, 자동 테스트에서는 꺼짐. 걷는 사람이 붙을 건물은 school-routes.js가 `window.CampusPeople`로 정한다(학교 파일에 있으면 그것). 테스트 `tests/talktest.js` |
| `campus-travel.js` | 같음 | 캠퍼스 여권과 여행. 허브(yj-yu/univ-rpg)의 passport.js(localStorage `univ.passport.v1`, 같은 출처라 모든 게임이 공유)를 불러 쓰고, 못 불러오면 같은 형식의 대체판. 시작 때 stamp(SCHOOL.id), 학교 XP를 Passport.xp로. 🧭 창은 허브 games.json의 캠퍼스를 가나다 순으로 보여 주고 Passport.travel로 이동(멀티 방에 있으면 ?room=&autojoin=1). ?from=으로 오면 환영과 첫 방문 30 XP. 멀티 이름과 여권 이름을 서로 채운다. SCHOOL.id는 games.json id와 같아야 한다. 테스트 `tests/traveltest.js` |
| `campus-chat.js`, `server/chat.js` | 같음 | 쉬운 온라인과 전체 채팅. 시작 2.5초 뒤 이 학교 광장 방(plaza)에 여권 이름으로 자동 접속(localStorage `univ.online`=off면 안 함, 자동 테스트에서도 안 함). 같은 서버 `/ws?chat=1`(Cloudflare ChatHub DO 하나, 로컬은 index.js)로 모든 캠퍼스 한 채널, 최근 80개 기록, 200자, 1.5초에 한 번. 탭: 전체, 우리 학교, 우리 방. T 키, 💬. 테스트 `node tests/chattest.js`, `node --test server/chat.test.js` |

- `campus-clock.js`: 게임 시계(K.clock: hour, day, night, setTime)와 아침 저녁 하늘빛. 키 `SCHOOL.id + ".worldclock.v1"`. HUD에 시각과 빠르기 단추. 오늘의 도전, 가로등이 이 시계를 읽는다.
## 상징물과 로딩 화면
- `mascot.js`: `SCHOOL.mascot`(kind, name, about, 색, cast)을 읽어 상징물을 낮은 폴리곤 도형으로 만들어 캠퍼스에 풀어 놓는다(캐릭터마다 InstancedMesh 하나). 다가가면 인사하고 처음 만날 때 경험치, 모두 만나면 보너스.
- `loading.js`: 학교 색(`SCHOOL.colors`), 이름, 상징물 3D 미리 보기, `content/facts.json` 상식과 꿀팁. API `window.KaistLoading`.
- 학교별 값은 `school.js` 끝의 `school-mascot` 블록. kind 목록은 mascot.js 머리말. 공식 마스코트가 없는 학교는 이름에 "(게임 창작)"을 붙인다.

## 휴대폰 성능과 살아 있는 사람(2026-12-03)
- `campus-perf.js`: 휴대폰이나 `?gfx=low`면 도는 차를 220m 안에서만 그린다(`K.trafficRange`, vehicles.js `displayTraffic`가 읽음). 차와 사람 수는 줄이지 않는다. 멀티플레이(campus-session.js)가 번호로 맞추므로 모든 기기에서 같아야 한다. 걷는 사람은 InstancedMesh라 그리기 호출이 거의 늘지 않는다. 노는 동안 3초마다 rAF로 fps를 재서 목표(휴대폰 30, 그 밖 45)보다 낮으면 해상도, 그림자, 차 범위 순으로 한 단계씩 내리고 넉넉하면 되돌린다. `?perf=off` 끄기, `?perf=full` 휴대폰도 처음 범위 그대로, 자동 테스트에서는 런타임 조절을 쉰다(`?perf=auto`로 강제). `K.perf.calls()`로 그리기 호출 수.
- `campus-mind.js`: 관악 RPG `npc-mind.js`를 학교 공용으로 줄여 옮긴 것. 걷는 사람(번호와 SCHOOL.id로 이름, 말투, 취미, 고민 고정)이 호감 4단계, 기분, 기억, 대화 기록을 갖는다. 날마다 학교 건물 이름으로 소문 3개(+레벨 5 이상이면 플레이어 소문). 카드 단추: 요즘 어때요, 들은 소문, 직접 말하기, ⚙️ AI 대화 설정. campus-talk.js의 `K.emit("talk", {offer, person})`에 붙는다(부탁 카드는 그대로).
- Claude 대화는 선택: 플레이어가 자기 API 키를 넣는다(localStorage `campus.claudeKey`, 같은 github.io라 다른 학교 판과 공유, 관악판 `gwanak.claudeKey`도 읽음). SDK `vendor/anthropic-sdk.js`(관악판과 같은 번들)는 키가 있을 때 처음 말할 때만 받는다. 기본 모델 claude-opus-5-5, effort low, JSON 스키마 출력, Opus는 `fallbacks:"default"`. 키가 없거나 실패하면 미리 쓴 대답. 저장소 어디에도 키를 넣지 않는다.
- 테스트 `tests/mindtest.js`.

## 캠퍼스 랜드마크
- `campus-landmarks.js` + `SCHOOL.landmarks`: 정문, 시계탑, 석탑, 조형물 등 대표 랜드마크를 실제 OSM 자리에. 자세한 것은 `docs/LANDMARKS.md`.

## 2026-12-10 RIG-005 자산 버전 전달 후보
- 기준 b6442404f039442ce59762eeb06665825776277f, 원본 3a9fd1029d384810f0eca6da7b173b1a3022b93d의 실제 URL 변경만 선택 이식. 원본 CI [48344843416](https://github.com/yj-yu/univ-rpg-template/actions/runs/48344843416) 캐릭터/승차 및 자산 URL 128개 검사 success. 학교별 코드/지도/교통/저장/멀티/GLB 및 기존 fallback 유지. 변경 JS 2개 V8 구문 통과. 기존 브라우저 회귀에 Pages처럼 local HTML의 script v를 붙인 초기 manifest/GLB 실제 요청과 부착/기존 figure 숨김을 확인하는 단언 추가, 기존 검사 그대로. 실제 브라우저/Pages 새 결과 및 사용자 기기 원인 미확인; route는 HTTP 캐시 동작 자체를 검증하지 않는다. 테스트 우회 및 force push 없음.


## 2026-12-10 RIG-005 초기 로딩 복구 표본
- 공용 원본 688399630ed1c86bbff44a6fe17f8ff61e30001e CI 48370776378 success의 초기 복구 gate와 loader만 선택 이식. 기존 MMU 첫 방문/이동/좌석/네트워크 및 학교 데이터 보존. 실제 함수 격리 모의 검사 44개 및 JS 2개 구문 통과, 기존 코드 실패 확인. 기존 브라우저 검사는 유지하고 실제 HTTP 503 manifest/GLB, 수동 중복 차단, 저장 외형 복구 및 모바일 영구 실패 대체 의상 선택을 새 테스트에 추가. 새 브라우저 및 Pages는 검증 대기, 로컬 DNS 제한으로 직접 실행 불가. 실패 시 추가 확산 금지, 테스트 우회/force push 없음.
