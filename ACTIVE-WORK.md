# ACTIVE WORK

## RIG-004 / QA-001 P0 — 2026-12-06, verify
- 기준 main 9ae17740afde52b18b6fb30b432dd46edc3c0158; 열린 PR 0. 이전 Pages [47611555502](https://github.com/yj-yu/mmu-rpg/actions/runs/47611555502) build/deploy 성공(브라우저 검사 아님).
- 실제 학교 브라우저 [47611555528](https://github.com/yj-yu/mmu-rpg/actions/runs/47611555528): avatar-browser.js PC/mobile PASS, skinCount=10, attached/hidden=true, wardrobe persisted. 실제 starter-entry.js PC/mobile 모두 실패: 정문 기준 starter distance=411.6268m >150m; E/터치 동작 단계에 도달하지 못함.
- 원인: campus-traffic.js의 explicit parked 좌표(-23.2,170.1) 우선 사용. 기존 엔진/차량 ID 유지하고 실제 campus.json blob 21d2415bfbb04a28778b6ac4e8a569501f814875의 정문 인근 parking 면 내부 (289,384), yaw -0.7853981633974483로 게임용 주차 위치만 수정. 출처: 기존 OSM 및 Mapzen 지형 데이터, 실제 주차 칸 실측은 아님.
- 실제 starterSpot 함수와 기존 지도 높이/건물/바다 판정 모의 실행: 기존 411.63m 실패 및 후보 46.53m 통과, 총 69개 조건 통과. 차체 높이 편차 0.241m, 문 여유 높이 편차 0.334m, 시작점 접근 표본 48개 비충돌, JS 구문 및 나머지 교통 설정 동일 확인. 전체 fleet/door arc/실제 주행은 미검증.
- 변경: campus-traffic.js 및 기존 mmu-avatar-qa.yml에 해당 데이터 변경 경로 추가(새 workflow 없음, 검사 유지). 변경 SHA는 이 문서를 포함한 커밋의 Git history 참조. 로컬 GitHub DNS 제한으로 전체 브라우저 미실행.
- 다음 한 가지: 새 main의 실제 PC E/모바일 버튼 승하차 검사와 Pages 결과를 확인하고 실패 시 주차 위치/접근 경로 원인 수정. 이전 성공 캡처 보존. 신규 배포/실제 두 클라이언트 및 실기기 FPS 미확인. 추가 학교 확산 보류.
- 보호: 학교 지도/저장키/공용 엔진/차량 물리/네트워크/기존 워크플로 검증 강도 유지.
