(() => {
  const host = document.querySelector(".avatar"),
    canvas = host.querySelector("canvas"),
    ctx = canvas.getContext("2d");
  if (!ctx) return;
  const tones = [
    "eeeeeeeeeeeeeeeeeeeeeeefhhhhhhhhhhhfeeeeeeeeeeeeeeeeeeeeeee",
    "eeeeeeeeeeeeeeeefhhhhhhhhhhhhhhhhhhhhhhhhhfeeeeeeeeeeeeeeee",
    "eeeeeeeeeeeeeghhhhhh\x94\x94\x94\x97\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x98\x94\x94\x94hhhhhhgeeeeeeeeeeeee",
    "eeeeeeeeeefhhhhm\x83\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x98\x83mhhhhfeeeeeeeeee",
    "eeeeeeeehhhhh\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x96hhhhheeeeeeee",
    "eeeeeeghhhs\x94\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9d\x8dthhhgeeeeee",
    "eeeeeehhn\x89\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x99\x87mhheeeeee",
    "eeefhhhh\x97\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9b\x93hhhhfeee",
    "eeghhh\x94\x9e\x9e\x9e\x9e\x9emm\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x80mm\x9e\x9e\x9e\x9e\x9e\x9e\x9ebbm\x8c\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x95mbb\x9e\x9e\x9d\x9c\x96\x8dhhhgee",
    "eeghhh\x9e\x9e\x9e\x9e\x9e\x9ejbb\x89\x9a\x9e\x9e\x9e\x97fbej\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9ejcbs\x97\x9e\x9e\x9e\x98|bbj\x9e\x9e\x9e\x9e\x9e\x97\x96hhhgee",
    "ehhho\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9ebbbj\x9ebbb\x88\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9eybbb\x9ebbbm\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x96\x96qhhhe",
    "ehhho\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x96~bbb\x93\x9d\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9a\x93bbb\x8a\x98\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x96\x96qhhhe",
    "hhh|\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x97obcjbb\x93\x9b\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x99\x86bbjbb|\x98\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x97\x96\x96|hhh",
    "hhh|\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9ebbb|\x9e\x9e\x9ebbbu\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9efbbb\x9e\x9e\x9embbb\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x96\x96|hhh",
    "hhh|\x9e\x9e\x9e\x9e\x9e\x9e\x92mbb\x93\x9b\x9e\x9e\x9e\x9e\x9e\x93tbbm\x9e\x9e\x9e\x9e\x9e\x9embb\x81\x96\x9e\x9e\x9e\x9e\x9e\x98\x8abbm\x9e\x9e\x9e\x9e\x9e\x9e\x96\x96|hhh",
    "hhh|\x9e\x9e\x9e\x9e\x9e|bbj\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x8ejj\x9e\x9e\x9e\x9e\x9e\x9ejj\x9b\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9ejj\x9e\x9c\x9c\x9d\x8c\x96\x96\x96|hhh",
    "hhh|\x9e\x9e\x9e\x8a\x9b\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x8a\x9e\x9e\x9e\x9e\x9d\x8a\x96\x96\x96|hhh",
    "hhh|\x9e\x9e\x9e\x8e\x9c\x95\x92\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9eolnooo\x96\x96\x96|hhh",
    "ehhhn\x9b\x9e\x9e\x9e\x9e\x9e\x9e\x9b\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9d\x97\x97\x97\x97\x97\x97\x97\x97eeeeeeeelllkk\x96\x96qhhhe",
    "ehhho\x9e\x9e\x8a\x9b\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9ezeeeeeeeeeeeeeeeeee\x93\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9b\x96\x96\x96\x96qhhhe",
    "eeghhh\x9e\x9e\x9e\x9e\x92oooogeeeeeees\x93\x93\x93\x93\x93|ee\x97\x97\x92\x87\x87\x97\x97ee\x93\x9e\x9e\x9e\x9e\x9e\x9e\x99\x96\x96\x96\x96hhhgee",
    "eeghhh\x97\x9e\x9e\x9e\x91lllll\x82\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x85ll\x91\x91\x97\x88\x85\x94\x97\x97\x97neo\x9e\x9e\x9d\x96\x96\x96\x96\x96\x90hhhgee",
    "eeefhhhh\x97\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9eee\x94\x97\x97\x97{\x97\x97neo\x9e\x96\x96\x96\x96\x96\x93hhhhfeee",
    "eeeeeehhq\x8b\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9eee\x94\x97\x97\x97\x92\x97\x97nen\x98\x96\x96\x96\x96\x88phheeeeee",
    "eeeeeehhhht\x97\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9eheeeeee\x92\x9a\x96\x96\x96\x96\x90uhhhheeeeee",
    "eeeeeeeehhhhh\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x96\x96\x96\x96\x96\x96hhhhheeeeeeee",
    "eeeeeeeeeefhhhhp\x85\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9e\x9a\x98\x98\x96\x96\x96\x96\x83ohhhhfeeeeeeeeee",
    "eeeeeeeeeeeeehhhhhhh\x97\x97\x97\x99\x9e\x9e\x9e\x9d\x9d\x9d\x9d\x9d\x96\x96\x96\x92\x90\x90\x90hhhhhhheeeeeeeeeeeee",
    "eeeeeeeeeeeeeeeefhhhhhhhhhhhhhhhhhhhhhhhhhfeeeeeeeeeeeeeeee",
    "eeeeeeeeeeeeeeeeeeeeeeefhhhhhhhhhhhfeeeeeeeeeeeeeeeeeeeeeee",
  ];
  const chars = [
    ".......................'^^^^^^^^^^^'.......................",
    "................'^^^^^^^^^^^^^^^^^^^^^^^^^'................",
    ".............^^^^^^^JJJQqqqqqqqqqqq0JJJ^^^^^^^.............",
    "..........'^^^^I/qqqqqqqqqqqqqqqqqqqqqqqq0\\I^^^^'..........",
    "........^^^^^qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqC^^^^^........",
    "......^^^^\u003cJqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqwv\u003c^^^^......",
    "......^^lxqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq0fI^^......",
    "...'^^^^QqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqZU^^^^'...",
    "..`^^^Jqqqqq{{qqqqqqqqx{{qqqqqqq++}Yqqqqqqq0{++qqqmCv^^^`..",
    "..`^^^qqqqqq]++XmqqqO-+_]qqqqqqqq]++(OqqqZj++]qqqqqLC^^^^..",
    ".^^^lqqqqqqqqq+++]q+++zqqqqqqqqqqqqt+++q+++{qqqqqqqqCCi^^^.",
    ".^^^lqqqqqqqqqq0r+++LqqqqqqqqqqqqqqqmL+++XZqqqqqqqqqCCi^^^.",
    "^^^}qqqqqqqqqqO1++]++QwqqqqqqqqqqqqZc++]++jZqqqqqqqqLCC}^^^",
    "^^^}qqqqqqqqq+++jqqq+++|qqqqqqqqqq-+++qqq{+++qqqqqqqqCC}^^^",
    "^^^}qqqqqqL{++LwqqqqqQ|++{qqqqqq{++xOqqqqqZX++{qqqqqqCC}^^^",
    "^^^}qqqqqj++]qqqqqqqqqqU]]qqqqqq]]mqqqqqqqqqq]]qwwwnCCC}^^^",
    "^^^}qqqjmqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqjqqqqwjCCC}^^^",
    "^^^}qqqumJXqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqql,IlllCCC}^^^",
    ".^^^lmqqqqqqmqqqqqqqqqqqqqqqqqwQQQQQQQQ........::,,,CCi^^^.",
    ".^^^lqqjmqqqqqqqqqqqqq]..................JqqqqqqqZCCCCi^^^.",
    "..`^^^qqqqUllll`.......\u003cJJJJJ[..||1--||..Jqqqqqq0CCCC^^^^..",
    '..`^^^QqqqY:::::|qqqqqqqqqqqqt::11|-_)|||".lqqwCCCCCz^^^`..',
    "...'^^^^Qqqqqqqqqqqqqqqqqqqqqqqq..(|||!||\".lqCCCCCU^^^^'...",
    '......^^inqqqqqqqqqqqqqqqqqqqqqq..(|||1||".IQCCCCj!^^......',
    "......^^^^~Qqqqqqqqqqqqqqqqqqqqqqq^......UOCCCCz~^^^^......",
    "........^^^^^qqqqqqqqqqqqqqqqqqqqqqqqqqqCCCCCC^^^^^........",
    "..........'^^^^!tqqqqqqqqqqqqqqqqqqOQQCCCC\\l^^^^'..........",
    ".............^^^^^^^QQQOqqqwwwwwCCCYzzz^^^^^^^.............",
    "................'^^^^^^^^^^^^^^^^^^^^^^^^^'................",
    ".......................'^^^^^^^^^^^'.......................",
  ];
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  const pitchStart = -0.26,
    camera = 5.4;
  let yaw = 0.34,
    pitch = pitchStart,
    idle = 0,
    rx = 0,
    ry = 0,
    pointer = null,
    lastX = 0,
    lastY = 0,
    raf = 0,
    prev = 0,
    onScreen = true;
  const cols = 66,
    step = 10,
    size = cols * step,
    dxCache = [],
    dyCache = [];
  canvas.width = canvas.height = size;

  const atlas = document.createElement("canvas"),
    symbols = Array.from(new Set((".:+*" + chars.join("")).split("")));
  atlas.width = symbols.length * step;
  atlas.height = step * 32;
  const ac = atlas.getContext("2d");
  ac.font = "bold 12px Menlo, monospace";
  ac.textAlign = "center";
  ac.textBaseline = "middle";
  const glyphIndex = new Map(symbols.map((s, i) => [s, i]));
  for (let band = 0; band < 32; band++) {
    const t = band / 31;
    ac.fillStyle =
      "rgb(" +
      [Math.round(96 + 159 * t), Math.round(99 + 110 * t), Math.round(98 - 65 * t)].join(",") +
      ")";
    for (let j = 0; j < symbols.length; j++)
      ac.fillText(symbols[j], step * (j + 0.5), step * (band + 0.54));
  }
  function render() {
    ctx.clearRect(0, 0, size, size);
    const sy = Math.sin(yaw),
      cy = Math.cos(yaw),
      sp = Math.sin(pitch),
      cp = Math.cos(pitch);
    // Fit the projected cube, including its far corners, to the space on the right.
    let left = Infinity,
      right = -Infinity,
      bottom = Infinity,
      top = -Infinity;
    for (const x of [-1, 1])
      for (const y of [-1, 1])
        for (const z of [-1, 1]) {
          const wx = cy * x + sy * z,
            depth = -sy * x + cy * z;
          const wy = cp * y - sp * depth,
            wz = sp * y + cp * depth;
          const perspective = camera / (camera - wz);
          left = Math.min(left, wx * perspective);
          right = Math.max(right, wx * perspective);
          bottom = Math.min(bottom, wy * perspective);
          top = Math.max(top, wy * perspective);
        }
    const span = Math.max(right - left, top - bottom) / 0.91;
    for (let k = 0; k < cols; k++) {
      const offset = ((k + 0.5) / cols - 0.5) * span;
      dxCache[k] = (left + right) / 2 + offset;
      dyCache[k] = (top + bottom) / 2 - offset;
    }
    const ox = -sy * cp * camera,
      oy = sp * camera,
      oz = cy * cp * camera;
    for (let r = 0; r < cols; r++) {
      const v = dyCache[r],
        dy = cp * v - sp * camera,
        dz0 = -sp * v - cp * camera;
      for (let c = 0; c < cols; c++) {
        const u = dxCache[c],
          dx = cy * u - sy * dz0,
          dz = sy * u + cy * dz0;
        const ax = (-1 - ox) / dx,
          bx = (1 - ox) / dx,
          ay = (-1 - oy) / dy,
          by = (1 - oy) / dy,
          az = (-1 - oz) / dz,
          bz = (1 - oz) / dz;
        const tx = Math.min(ax, bx),
          ty = Math.min(ay, by),
          tz = Math.min(az, bz),
          hit = Math.max(tx, ty, tz);
        if (hit < 0 || hit > Math.min(Math.max(ax, bx), Math.max(ay, by), Math.max(az, bz)))
          continue;
        const x = ox + hit * dx,
          y = oy + hit * dy,
          z = oz + hit * dz;
        let a,
          b,
          nx = 0,
          ny = 0,
          nz = 0;
        if (hit === tx) {
          nx = dx < 0 ? 1 : -1;
          a = -nx * z;
          b = -y;
        } else if (hit === ty) {
          ny = dy < 0 ? 1 : -1;
          a = x;
          b = ny * z;
        } else {
          nz = dz < 0 ? 1 : -1;
          a = nz * x;
          b = -y;
        }
        const ix = Math.max(0, Math.min(58, Math.floor((a + 1) * 29.5))),
          iy = Math.max(0, Math.min(29, Math.floor((b + 1) * 15)));
        const intensity = (tones[iy].charCodeAt(ix) - 97) / 61;
        const wx = cy * nx + sy * nz,
          wz = -sy * nx + cy * nz;
        const light = Math.max(
          0,
          0.24 * wx + 0.52 * (cp * ny - sp * wz) + 0.82 * (sp * ny + cp * wz),
        );
        const band =
          intensity > 0.28
            ? Math.max(1, Math.min(31, Math.round(intensity * (14 + 17 * light))))
            : 0;
        const mark = band ? chars[iy][ix] : ".";
        ctx.globalAlpha = band ? 0.74 + 0.26 * light : 0.24 + 0.32 * light;
        ctx.drawImage(
          atlas,
          glyphIndex.get(mark) * step,
          band * step,
          step,
          step,
          c * step,
          r * step,
          step,
          step,
        );
      }
    }
    ctx.globalAlpha = 1;
  }
  function active() {
    return !reduced.matches && !document.hidden && onScreen;
  }
  function tick(ms) {
    raf = 0;
    const dt = prev ? Math.min((ms - prev) / 1000, 0.05) : 0;
    prev = ms;
    if (active() && pointer === null) {
      idle += dt;
      yaw += dt * (0.37 + ry);
      pitch += rx * dt + 0.07 * (pitchStart + 0.22 * Math.sin(idle * 0.55) - pitch) * dt;
      rx *= Math.exp(-4.2 * dt);
      ry *= Math.exp(-4.2 * dt);
    }
    render();
    if (active() && pointer === null) raf = requestAnimationFrame(tick);
  }
  function reset() {
    cancelAnimationFrame(raf);
    raf = 0;
    prev = 0;
    render();
    if (active() && pointer === null) raf = requestAnimationFrame(tick);
  }
  host.addEventListener("pointerdown", (e) => {
    if (pointer !== null) return;
    pointer = e.pointerId;
    host.setPointerCapture(pointer);
    lastX = e.clientX;
    lastY = e.clientY;
    rx = ry = 0;
    reset();
  });
  host.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pointer) return;
    const k = 3.3 / host.clientWidth,
      dx = (e.clientX - lastX) * k,
      dy = (e.clientY - lastY) * k;
    yaw += dx;
    pitch = Math.max(-1.45, Math.min(1.45, pitch + dy));
    ry = Math.max(-3, Math.min(3, dx * 22));
    rx = Math.max(-2, Math.min(2, dy * 22));
    lastX = e.clientX;
    lastY = e.clientY;
    render();
  });
  host.addEventListener("lostpointercapture", () => {
    pointer = null;
    reset();
  });
  host.addEventListener("keydown", (e) => {
    const dirs = {
      ArrowLeft: [-0.14, 0],
      ArrowRight: [0.14, 0],
      ArrowUp: [0, -0.14],
      ArrowDown: [0, 0.14],
    };
    const d = dirs[e.key];
    if (!d) return;
    e.preventDefault();
    yaw += d[0];
    pitch += d[1];
    render();
  });
  reduced.addEventListener("change", reset);
  document.addEventListener("visibilitychange", reset);
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      reset();
    }).observe(host);
  host.classList.add("live");
  reset();
})();
