/* 목포해양대 바다
   - K.waterAt(x,z): 바다면 수면 높이, 아니면 null. 사람과 차는 바다로 못 들어간다(player.js openWater)
   - K.waterBodies: 미니맵에 칠할 바다(고도 격자에서 바다 칸을 줄 단위 네모로)
   - 바다 수면 1장, 실습선 두 척과 부두(메시 하나로 합침): 그리기 호출 2번
   school-routes.js 다음에 둔다(onBuilt 순서). */
(function () {
  "use strict";
  const K = window.KRPG, L = (a, b) => window.I18N ? I18N.L(a, b) : a;
  const WIDTH = { motorway: 14, trunk: 12, primary: 11, secondary: 9, tertiary: 8, residential: 6.5, unclassified: 6, service: 5, living_street: 5, pedestrian: 5, footway: 2.4, path: 1.8, cycleway: 2.2, steps: 2.2, track: 3 };
  const DRIVE = new Set(["motorway", "trunk", "primary", "secondary", "tertiary", "residential", "unclassified", "service", "living_street"]);

  // 실습선 두 척. 이름은 학교 실습선(새누리호 2003년 취항 4,701톤, 세계로호 2018년 인도)이고 모양과 길이는 어림으로 지어냈다. 자리는 바다 칸 안에서 미리 골랐다(campus.json 고도 격자 기준)
  const SHIPS = [
    { id: "ship1", name: "실습선 새누리호", en: "Training Ship Saenuri", c: [-130, 276], len: 103, beam: 16, shore: [-98, 255], hull: [0.13, 0.22, 0.38] },
    { id: "ship2", name: "실습선 세계로호", en: "Training Ship Segero", c: [-52, 441], len: 133, beam: 18, shore: [-32, 428], hull: [0.10, 0.27, 0.33] }
  ];
  K.ships = SHIPS;

  K.onBuilt(function () { // 길 판정과 셔틀은 공용 school-routes.js
    const D = K.D, T = window.THREE;
    K.walkHeightAt = (x, z) => K.hAt(x, z);
    for (const B of K.buildings) { B.holes = B.holes || []; B.floors = B.floors || B.b.fl; }

    /* 바다: 수면은 해발 sea.y(m). 땅 높이가 수면보다 0.4m 넘게 낮으면 물 */
    const sea = D.sea || null, seaY = sea ? (sea.y ?? -0.6) - K.BASE : null;
    K.seaY = seaY;
    K.waterAt = (x, z) => seaY != null && K.hAt(x, z) < seaY - .4 ? seaY : null;
    K.waterIslandAt = () => null; K.accessibleWaterIslands = new Set(); K.waterBodies = [];
    if (sea) {
      const [X0, Z0, X1, Z1] = D.bounds, n = D.hm.n, v = D.hm.v, cw = (X1 - X0) / (n - 1), ch = (Z1 - Z0) / (n - 1);
      const deep = (sea.y ?? -0.6) - .4; // 물 판정(K.waterAt)과 같은 높이. 해안 다듬기로 바닷가 칸은 해저보다 얕다
      for (let r = 0; r < n; r++) {
        let c = 0;
        while (c < n) {
          if (v[r * n + c] > deep) { c++; continue; }
          const c0 = c; while (c < n && v[r * n + c] <= deep) c++;
          const x0 = X0 + (c0 - .5) * cw, x1 = X0 + (c - .5) * cw, z0 = Z0 + (r - .5) * ch, z1 = Z0 + (r + .5) * ch;
          K.waterBodies.push({ outer: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], holes: [] });
        }
      }
      const W = X1 - X0 + 400, H = Z1 - Z0 + 400, g = new T.PlaneGeometry(W, H, 1, 1); g.rotateX(-Math.PI / 2);
      const m = new T.MeshStandardMaterial({ color: 0x2f6f8c, roughness: .22, metalness: .15, transparent: true, opacity: .9 });
      const water = new T.Mesh(g, m); water.position.set((X0 + X1) / 2, seaY, (Z0 + Z1) / 2); water.receiveShadow = false; water.renderOrder = 1;
      water.name = "sea"; K.scene.add(water); K.sea = water;
      buildShips(T, seaY);
    }

  });

  /* 실습선: 선체(아래 붉은 칠, 위 남색), 갑판, 흰 선교, 굴뚝, 돛대, 구명정, 부두를 꼭짓점 색 메시 하나로 합친다 */
  function buildShips(T, seaY) {
    const parts = [];
    const add = (geo, color, m) => { const g = geo.index ? geo.toNonIndexed() : geo; g.applyMatrix4(m); const n = g.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set(color, i * 3); g.setAttribute("color", new T.BufferAttribute(c, 3)); g.deleteAttribute("uv"); parts.push(g); };
    const M = (x, y, z, ry = 0) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), new T.Vector3(1, 1, 1));
    const hullShape = (len, beam, taper) => {
      const s = new T.Shape(), h = len / 2, b = beam / 2;
      s.moveTo(-h, -b * .9); s.lineTo(h * taper, -b); s.quadraticCurveTo(h * .97, -b * .7, h, 0); s.quadraticCurveTo(h * .97, b * .7, h * taper, b); s.lineTo(-h, b * .9); s.closePath();
      return s;
    };
    const extrude = (shape, depth) => { const g = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 6 }); g.rotateX(-Math.PI / 2); return g; };
    const WHITE = [0.93, 0.94, 0.95], RED = [0.55, 0.13, 0.12], DECK = [0.42, 0.36, 0.30], ORANGE = [0.93, 0.45, 0.12], GREY = [0.55, 0.57, 0.6], BLACK = [0.12, 0.12, 0.13];
    for (const S of SHIPS) {
      const yaw = Math.atan2(-0.83, 0.55); // 배 길이 방향을 해안선(남서 해안, 방향 0.55, 0.83)에 나란히
      const base = new T.Matrix4().compose(new T.Vector3(S.c[0], seaY, S.c[1]), new T.Quaternion().setFromEuler(new T.Euler(0, yaw, 0)), new T.Vector3(1, 1, 1));
      const at = (x, y, z, ry) => base.clone().multiply(M(x, y, z, ry));
      const L2 = S.len / 2, B = S.beam;
      add(extrude(hullShape(S.len, B, .62), 3), RED, at(0, -3, 0));                       // 물에 잠긴 쪽
      add(extrude(hullShape(S.len, B, .62), 6.2), S.hull, at(0, 0, 0));                  // 건현
      add(extrude(hullShape(S.len - 1.2, B - 1.2, .6), .3), DECK, at(0, 6.2, 0));         // 갑판
      add(new T.BoxGeometry(S.len * .30, 7.5, B * .82), WHITE, at(-L2 * .30, 6.5 + 3.75, 0)); // 거주 구역
      add(new T.BoxGeometry(S.len * .18, 3.2, B * .9), WHITE, at(-L2 * .22, 14 + 1.6, 0));   // 선교
      add(new T.BoxGeometry(S.len * .17, 1.2, B * .95), [0.16, 0.22, 0.28], at(-L2 * .22, 15.4, 0)); // 선교 창 띠
      add(new T.BoxGeometry(S.len * .07, 6, B * .28), S.hull, at(-L2 * .58, 14 + 3, 0));     // 굴뚝
      add(new T.BoxGeometry(S.len * .072, 1.2, B * .29), BLACK, at(-L2 * .58, 20.4, 0));
      add(new T.CylinderGeometry(.35, .45, 16, 6), GREY, at(L2 * .45, 6.5 + 8, 0));         // 앞 돛대
      add(new T.CylinderGeometry(.3, .4, 10, 6), GREY, at(-L2 * .22, 17 + 5, 0));           // 선교 위 돛대
      add(new T.BoxGeometry(.3, .3, B * .6), GREY, at(-L2 * .22, 20, 0));                   // 레이더 가로대
      for (const side of [-1, 1]) add(new T.BoxGeometry(7, 2.2, 2.4), ORANGE, at(-L2 * .36, 9.5, side * (B * .41 + 1.3))); // 구명정
      add(new T.BoxGeometry(S.len * .12, 2.4, B * .5), WHITE, at(L2 * .25, 6.5 + 1.2, 0));   // 앞 갑판 실습실
      // 부두: 해안에서 배 옆까지 다리(폭 6m)와 배 옆 접안 데크
      const sx = S.shore[0], sz = S.shore[1], dx = S.c[0] - sx, dz = S.c[1] - sz, d = Math.hypot(dx, dz) - B / 2 - 1.5;
      const ry = Math.atan2(-dz, dx), ux = dx / Math.hypot(dx, dz), uz = dz / Math.hypot(dx, dz);
      const pier = new T.Matrix4().compose(new T.Vector3(sx + ux * d / 2, seaY + 1.6, sz + uz * d / 2), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), new T.Vector3(1, 1, 1));
      add(new T.BoxGeometry(d + 4, 1.2, 6), [0.62, 0.6, 0.56], pier);
      const quay = new T.Matrix4().compose(new T.Vector3(sx + ux * (d + 1), seaY + 1.6, sz + uz * (d + 1)), new T.Quaternion().setFromEuler(new T.Euler(0, yaw, 0)), new T.Vector3(1, 1, 1));
      add(new T.BoxGeometry(S.len * .8, 1.2, 4), [0.6, 0.58, 0.54], quay);
      for (let i = -3; i <= 3; i++) add(new T.CylinderGeometry(.5, .5, 1.2, 6), BLACK, quay.clone().multiply(M(i * S.len * .12, 1.2, 1.4))); // 계선주
    }
    let n = 0; for (const g of parts) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3); let o = 0;
    for (const g of parts) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); col.set(g.attributes.color.array, o * 3); o += g.attributes.position.count; g.dispose(); }
    const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.BufferAttribute(pos, 3)); geo.setAttribute("normal", new T.BufferAttribute(nor, 3)); geo.setAttribute("color", new T.BufferAttribute(col, 3));
    geo.computeBoundingSphere();
    const mesh = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, metalness: .05 }));
    mesh.name = "training-ships"; mesh.castShadow = true; mesh.receiveShadow = true; K.scene.add(mesh); K.shipMesh = mesh;
    // 배와 부두는 밟을 수 없는 곳이지만 가까이 가서 볼 수 있다. 부두 끝 갑판은 걸을 수 있게 땅 높이를 덮지 않는다(단순하게)
  }

  void L;
})();
