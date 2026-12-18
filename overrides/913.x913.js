__d(
  function (_g, _r, _i, _a, _m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      (_e.DetailShell = function ({ title: e, area: n, children: a }) {
        const { center: b, employees: j, formerEmployees: D, costs: z, fixed: v, equipment: S } = (0, f.useCenter)(),
          M = (0, w.useLibrary)(n ?? "cabina"),
          B = (0, l.useMemo)(() => (0, r.withEquipment)(v, S), [v, S]),
          { laborPerMin: P, capacity: R } = (0, h.useServices)(),
          [L, A] = (0, l.useState)("mes"),
          [F, O] = (0, l.useState)(new Date()),
          W = (0, p.range)(L, F),
          I = (0, p.title)(L, F),
          $ = new Date(F.getFullYear() - 1, F.getMonth(), F.getDate()),
          H = (0, p.range)(L, $),
          V = (0, x.useAppointments)(W.from, W.to).rows,
          _ = (0, x.useAppointments)(W.prevFrom, W.prevTo).rows,
          Y =
            W.to >= (0, p.iso)(new Date())
              ? (0, p.iso)(new Date(new Date().getFullYear() - 1, new Date().getMonth(), new Date().getDate()))
              : H.to,
          E = (0, x.useAppointments)(H.from, Y).rows,
          N = new Date();
        N.setDate(N.getDate() + 1);
        const q = W.from > (0, p.iso)(N) ? W.from : (0, p.iso)(N),
          K = (0, x.useAppointments)(q, W.to >= q ? W.to : q, !0).rows,
          G = W.to >= q ? K : [],
          J = (0, l.useMemo)(() => {
            const e = B.reduce((e, r) => e + (0, t.fixedMonthly)(r), 0),
              r = R ? (0, g.cabinMinutes)(R, j) : 0;
            return {
              laborPerMin: P,
              fixedPerMin: r ? e / r : 0,
              resalePct: b?.resale_cost_pct ?? 50,
              svc: Object.fromEntries(
                z.map((e) => [e.service_key, { material: e.material_cost ?? 0, disposables: e.disposables_cost ?? 0 }]),
              ),
            };
          }, [B, R, j, P, b, z]),
          U = (0, p.iso)(new Date()),
          Q = (new Date(W.to).getTime() - new Date(W.from).getTime()) / 864e5 + 1,
          X = W.to < U ? Q : W.from > U ? 0 : (new Date(U).getTime() - new Date(W.from).getTime()) / 864e5 + 1,
          Z = [...j, ...D],
          ee = {
            now: (0, r.centerMoney)(V, J, Z, B, b, W.from, W.to),
            prev: (0, r.centerMoney)(_, J, Z, B, b, W.prevFrom, W.prevTo),
            ly: (0, r.centerMoney)(E, J, Z, B, b, H.from, Y),
          },
          te = {
            p: L,
            ref: F,
            r: W,
            t: I,
            cur: V,
            prev: _,
            ly: E,
            fut: G,
            cm: J,
            elapsed: Math.max(1e-4, X / Q),
            center: b,
            employees: j,
            costs: z,
            fixed: B,
            money: ee,
          },
          re =
            n && V.length
              ? (0, C.pick)(
                  M,
                  (0, C.facts)(n, {
                    p: L,
                    cur: V,
                    prev: _,
                    cm: J,
                    elapsed: te.elapsed,
                    center: b,
                    employees: j,
                    costs: z,
                    equipment: S,
                    products: b?.products ?? [],
                    money: ee,
                  }),
                )
              : null,
          le = (e) =>
            (0, k.jsx)(o.default, {
              onPress: () => {
                ((0, m.tap)(), O((t) => (0, p.shift)(L, t, e)));
              },
              hitSlop: 8,
              accessibilityLabel: e < 0 ? "Anterior" : "Siguiente",
              style: {
                width: 36,
                height: 36,
                borderRadius: 20,
                backgroundColor: y.C.surface,
                alignItems: "center",
                justifyContent: "center",
                ...y.shadow,
              },
              children: (0, k.jsx)(c.default, {
                width: 15,
                height: 15,
                viewBox: "0 0 24 24",
                fill: "none",
                children: (0, k.jsx)(u.Path, {
                  d: e < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6",
                  stroke: y.C.text,
                  strokeWidth: 2.4,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                }),
              }),
            });
        return (0, k.jsx)(d.SafeAreaView, {
          edges: ["top"],
          style: { flex: 1, backgroundColor: y.C.bg },
          children: (0, k.jsxs)(i.default, {
            contentContainerStyle: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 60 },
            children: [
              (0, k.jsx)(m.BackHeader, { label: "Volver al resumen" }),
              (0, k.jsxs)(m.T, {
                size: 13,
                color: y.C.muted,
                style: { textTransform: "uppercase", letterSpacing: 0.6 },
                children: [I.eyebrow, " \xb7 ", I.text],
              }),
              (0, k.jsx)(m.T, { w: "bold", size: 30, style: { marginTop: 2 }, children: e }),
              (0, k.jsx)(s.default, {
                style: { flexDirection: "row", backgroundColor: y.C.surface, borderRadius: 16, padding: 4, marginTop: 14, ...y.shadow },
                children: p.PERIODS.map(([e, t]) =>
                  (0, k.jsx)(
                    o.default,
                    {
                      onPress: () => {
                        ((0, m.tap)(), A(e));
                      },
                      style: {
                        flex: 1,
                        height: 34,
                        borderRadius: 12,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: L === e ? y.C.brand : "transparent",
                      },
                      children: (0, k.jsx)(m.T, { w: "semibold", size: 13, color: L === e ? "#fff" : y.C.text, children: t }),
                    },
                    e,
                  ),
                ),
              }),
              (0, k.jsxs)(s.default, {
                style: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 12 },
                children: [
                  le(-1),
                  (0, k.jsx)(s.default, {
                    style: { flex: 1, alignItems: "center" },
                    children: (0, k.jsx)(m.T, { w: "semibold", size: 15, numberOfLines: 1, children: I.text }),
                  }),
                  le(1),
                ],
              }),
              (0, k.jsx)(T.StructuralCard, { idea: re, style: { marginTop: 14 } }),
              V.length
                ? a(te)
                : (0, k.jsx)(m.T, {
                    color: y.C.muted,
                    style: { textAlign: "center", marginTop: 40 },
                    children: "No hay datos en este periodo.",
                  }),
            ],
          }),
        });
      }),
      (_e.Kpis = function ({ items: e }) {
        return (0, k.jsx)(s.default, {
          style: { marginTop: 18, flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 10 },
          children: e.map((e) =>
            (0, k.jsxs)(
              s.default,
              {
                style: { width: "48.5%", backgroundColor: y.C.surface, borderRadius: 20, padding: 14, ...y.shadow },
                children: [
                  (0, k.jsx)(m.T, { size: 13, color: y.C.muted, children: e.label }),
                  (0, k.jsx)(m.T, {
                    w: "bold",
                    size: 22,
                    color: e.color ?? y.C.text,
                    style: { marginTop: 4 },
                    numberOfLines: 1,
                    children: e.value,
                  }),
                  null != e.progress
                    ? (0, k.jsx)(s.default, {
                        style: { height: 5, borderRadius: 3, backgroundColor: y.C.surface2, marginTop: 8, overflow: "hidden" },
                        children: (0, k.jsx)(s.default, {
                          style: {
                            height: 5,
                            width: `${Math.min(100, e.progress)}%`,
                            backgroundColor: e.progress >= 100 ? y.C.up : y.C.mid,
                          },
                        }),
                      })
                    : null,
                  e.sub ? (0, k.jsx)(m.T, { size: 11, color: y.C.muted, style: { marginTop: 6 }, children: e.sub }) : null,
                  null != e.d
                    ? (0, k.jsx)(s.default, {
                        style: { marginTop: 8, alignSelf: "flex-start" },
                        children: (0, k.jsx)(D, { d: e.d, invert: e.invert, vs: e.vs }),
                      })
                    : null,
                ],
              },
              e.label,
            ),
          ),
        });
      }),
      (_e.Pill = D),
      (_e.Box = function ({ title: e, sub: t, children: r, right: l, ask: n }) {
        const i = (0, a.useRouter)();
        return (0, k.jsxs)(s.default, {
          style: { backgroundColor: y.C.surface, borderRadius: 24, padding: 16, marginTop: 16, ...y.shadow },
          children: [
            (0, k.jsxs)(s.default, {
              style: { flexDirection: "row", alignItems: "center", gap: 8 },
              children: [
                (0, k.jsx)(m.T, { w: "bold", size: 20, style: { flex: 1 }, children: e }),
                l,
                n
                  ? (0, k.jsx)(o.default, {
                      onPress: () => i.push({ pathname: "/asistente", params: { q: n } }),
                      hitSlop: 8,
                      accessibilityLabel: "Preguntar a la IA",
                      style: {
                        width: 30,
                        height: 30,
                        borderRadius: 15,
                        backgroundColor: y.C.brandTint,
                        alignItems: "center",
                        justifyContent: "center",
                      },
                      children: (0, k.jsx)(c.default, {
                        width: 14,
                        height: 14,
                        viewBox: "0 0 24 24",
                        children: (0, k.jsx)(u.Path, { d: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", fill: y.C.brand }),
                      }),
                    })
                  : null,
              ],
            }),
            t ? (0, k.jsx)(m.T, { size: 13, color: y.C.muted, style: { marginTop: 3 }, children: t }) : null,
            (0, k.jsx)(s.default, { style: { marginTop: 14 }, children: r }),
          ],
        });
      }),
      Object.defineProperty(_e, "Legend", {
        enumerable: !0,
        get: function () {
          return z;
        },
      }),
      (_e.buckets = function (e) {
        const t = (0, p.iso)(new Date()),
          r = [],
          l = new Set(e.cur.filter((e) => "servicio" === e.kind).map((e) => e.date));
        if ("dia" === e.p)
          for (let l = 9; l < 20; l++)
            r.push({ key: String(l), label: String(l), future: e.r.from > t || (e.r.from === t && l > new Date().getHours()), closed: !1 });
        else if ("ano" === e.p) {
          const t = +e.r.from.slice(0, 4),
            l = new Date().getMonth();
          for (let e = 0; e < 12; e++) {
            const n = t > new Date().getFullYear() || (t === new Date().getFullYear() && e > l);
            r.push({
              key: `${t}-${String(e + 1).padStart(2, "0")}`,
              label: "EFMAMJJASOND"[e],
              future: n,
              closed: !1,
              today: t === new Date().getFullYear() && e === l,
            });
          }
        } else if ("trimestre" === e.p) {
          let l = new Date(e.r.from),
            n = 1;
          for (; (0, p.iso)(l) <= e.r.to;) {
            const e = (0, p.iso)(l),
              o = new Date(l);
            (o.setDate(o.getDate() + 6),
              r.push({ key: e, label: "S" + n++, future: e > t, closed: !1, today: e <= t && t <= (0, p.iso)(o) }),
              (l = new Date(l.getFullYear(), l.getMonth(), l.getDate() + 7)));
          }
        } else
          for (let n = new Date(e.r.from); (0, p.iso)(n) <= e.r.to; n.setDate(n.getDate() + 1)) {
            const o = (0, p.iso)(n),
              i = o > t;
            r.push({
              key: o,
              label: "semana" === e.p ? "LMXJVSD"[(n.getDay() + 6) % 7] : String(n.getDate()),
              future: i,
              closed: (!i && !l.has(o) && o !== t) || (i && (0 === n.getDay() || ((e.center?.days_open ?? 6) < 6 && 6 === n.getDay()))),
              today: o === t,
            });
          }
        return r;
      }),
      (_e.bucketOf = v),
      (_e.StackBars = function ({
        bks: e,
        series: t,
        values: r,
        profit: i,
        objective: a,
        objLabel: d,
        objective2: f,
        obj2Label: h,
        under: x,
        fmt: p = j.eur,
        height: g = 200,
        onPick: C,
        picked: w,
      }) {
        const [T, D] = (0, l.useState)(0),
          [v, B] = (0, l.useState)(null),
          P = void 0 !== w ? w : v,
          R = { l: 34, r: 6, t: 10, b: 22 },
          L = e.length,
          A = T - R.l - R.r,
          F = g - R.t - R.b,
          O = r.map((e) => e.reduce((e, t) => e + t, 0)),
          W = 1.08 * Math.max(1, ...O, a ?? 0, f ?? 0, ...(i ?? [])),
          I = (e) => R.t + F - (e / W) * F,
          $ = L ? A / L : 0,
          H = Math.max(3, $ * (i ? 0.5 : 0.62)),
          V = Math.max(2, 0.2 * $),
          _ = [50, 100, 200, 250, 500, 1e3, 2e3, 2500, 5e3, 1e4, 2e4, 25e3, 5e4, 1e5].find((e) => W / e <= 4) ?? 2e5,
          Y = Array.from({ length: Math.floor(W / _) + 1 }, (e, t) => t * _),
          E = e.findIndex((e) => e.today),
          N = (e) => {
            ((0, m.tap)(), C ? C(e) : B(e));
          },
          q = O.reduce((t, r, l) => (!e[l].future && r > (O[t] ?? -1) ? l : t), -1),
          K = O.map((e, t) => [e, t]).filter(([t, r]) => !e[r].future && !e[r].closed && t > 0 && !e[r].today),
          G = K.length ? K.reduce((e, t) => (t[0] < e[0] ? t : e))[1] : -1,
          J = L > 20 ? 2 : 1;
        return (0, k.jsxs)(s.default, {
          children: [
            (0, k.jsx)(z, {
              items: [...t, ...(i ? [{ label: "Beneficio", color: y.C.up }] : []), { label: "Previsto", color: y.C.brandTint, dashed: !0 }],
            }),
            (0, k.jsxs)(s.default, {
              onLayout: (e) => D(e.nativeEvent.layout.width),
              style: { height: g },
              children: [
                T > 0 &&
                  (0, k.jsxs)(c.default, {
                    width: T,
                    height: g,
                    children: [
                      Y.map((e) =>
                        (0, k.jsxs)(
                          n.default.Fragment,
                          {
                            children: [
                              (0, k.jsx)(u.Line, { x1: R.l, x2: T - R.r, y1: I(e), y2: I(e), stroke: y.C.line2 }),
                              (0, k.jsx)(u.Text, {
                                x: R.l - 5,
                                y: I(e) + 3,
                                fontSize: 9,
                                fill: y.C.faint,
                                textAnchor: "end",
                                fontFamily: y.F.regular,
                                children: (0, j.num)(e),
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                      e.map((e, l) => {
                        const o = R.l + $ * l + ($ - H - (i ? V + 1 : 0)) / 2;
                        let s = 0;
                        const a = null != P && P !== l ? 0.35 : 1;
                        return e.closed && !O[l]
                          ? (0, k.jsx)(
                              u.Text,
                              {
                                x: o + H / 2,
                                y: R.t + F - 4,
                                fontSize: 8,
                                fill: y.C.faint,
                                textAnchor: "middle",
                                fontFamily: y.F.regular,
                                children: "cerr.",
                              },
                              e.key,
                            )
                          : (0, k.jsxs)(
                              n.default.Fragment,
                              {
                                children: [
                                  e.future
                                    ? (0, k.jsx)(u.Rect, {
                                        x: o,
                                        y: I(O[l]),
                                        width: H,
                                        height: Math.max(0, R.t + F - I(O[l])),
                                        rx: 2,
                                        fill: y.C.brandTint,
                                        stroke: y.C.brandSoft,
                                        strokeDasharray: "3 2",
                                        opacity: a,
                                      })
                                    : r[l].map((e, r) => {
                                        const n = I(s + e),
                                          i = (e / W) * F;
                                        return (
                                          (s += e),
                                          e > 0
                                            ? (0, k.jsx)(
                                                u.Rect,
                                                {
                                                  x: o,
                                                  y: n,
                                                  width: H,
                                                  height: i,
                                                  fill: t[r].color,
                                                  opacity: a * (null != x && O[l] < x ? 0.45 : 1),
                                                },
                                                r,
                                              )
                                            : null
                                        );
                                      }),
                                  i && !e.future && i[l] > 0
                                    ? (0, k.jsx)(u.Rect, {
                                        x: o + H + 1,
                                        y: I(i[l]),
                                        width: V,
                                        height: (i[l] / W) * F,
                                        rx: 1,
                                        fill: y.C.up,
                                        opacity: a,
                                      })
                                    : null,
                                  l === q && O[l] > 0
                                    ? (0, k.jsx)(u.Text, {
                                        x: o + H / 2,
                                        y: I(O[l]) - 4,
                                        fontSize: 10,
                                        fill: y.C.up,
                                        textAnchor: "middle",
                                        children: "\u2605",
                                      })
                                    : null,
                                  l === G && G !== q
                                    ? (0, k.jsx)(u.Text, {
                                        x: o + H / 2,
                                        y: I(O[l]) - 4,
                                        fontSize: 10,
                                        fill: y.C.low,
                                        textAnchor: "middle",
                                        children: "\u2193",
                                      })
                                    : null,
                                  l % J === 0 || e.today
                                    ? (0, k.jsx)(u.Text, {
                                        x: o + H / 2,
                                        y: g - 6,
                                        fontSize: 9,
                                        fill: e.today ? y.C.text : y.C.faint,
                                        fontWeight: e.today ? "700" : "400",
                                        textAnchor: "middle",
                                        fontFamily: y.F.medium,
                                        children: e.label,
                                      })
                                    : null,
                                ],
                              },
                              e.key,
                            );
                      }),
                      a
                        ? (0, k.jsx)(k.Fragment, {
                            children: (0, k.jsx)(u.Line, {
                              x1: R.l,
                              x2: T - R.r,
                              y1: I(a),
                              y2: I(a),
                              stroke: y.C.text,
                              strokeDasharray: "5 4",
                              strokeWidth: 1,
                            }),
                          })
                        : null,
                      f
                        ? (0, k.jsx)(u.Line, {
                            x1: R.l,
                            x2: T - R.r,
                            y1: I(f),
                            y2: I(f),
                            stroke: y.C.brand,
                            strokeDasharray: "2 3",
                            strokeWidth: 1.2,
                          })
                        : null,
                      E >= 0 && E < L - 1
                        ? (0, k.jsx)(u.Line, {
                            x1: R.l + $ * (E + 1),
                            x2: R.l + $ * (E + 1),
                            y1: R.t,
                            y2: R.t + F,
                            stroke: y.C.text,
                            strokeDasharray: "2 3",
                            strokeWidth: 1,
                          })
                        : null,
                    ],
                  }),
                T > 0 &&
                  (0, k.jsx)(s.default, {
                    style: { position: "absolute", left: R.l, top: 0, bottom: R.b, right: R.r, flexDirection: "row" },
                    children: e.map((e, t) =>
                      (0, k.jsx)(
                        o.default,
                        { style: { flex: 1 }, onPress: () => N(P === t ? null : t), accessibilityLabel: `${e.label}: ${p(O[t])}` },
                        e.key,
                      ),
                    ),
                  }),
              ],
            }),
            f
              ? (0, k.jsxs)(m.T, {
                  size: 11,
                  color: y.C.brand,
                  style: { marginTop: 4 },
                  children: ["\xb7\xb7\xb7\xb7\xb7 ", h, " \xb7 ", p(f)],
                })
              : null,
            a
              ? (0, k.jsxs)(m.T, {
                  size: 11,
                  color: y.C.muted,
                  style: { marginTop: 4 },
                  children: ["- - - ", d ?? "Objetivo", " \xb7 ", p(a), E >= 0 && E < L - 1 ? "   \u2506 a partir de hoy, previsto" : ""],
                })
              : null,
            null != P &&
              e[P] &&
              (0, k.jsxs)(s.default, {
                style: { backgroundColor: b.DARK, borderRadius: 16, padding: 12, marginTop: 10 },
                children: [
                  (0, k.jsxs)(m.T, {
                    w: "semibold",
                    size: 13,
                    color: "#fff",
                    children: [e[P].future ? "Previsto" : "Has pulsado", " \xb7 ", e[P].label],
                  }),
                  e[P].future
                    ? (0, k.jsx)(S, { l: "Reservado", v: p(O[P]) })
                    : t.map((e, t) => (r[P][t] > 0 ? (0, k.jsx)(S, { l: e.label, v: p(r[P][t]) }, e.label) : null)),
                  !e[P].future && (0, k.jsx)(S, { l: "Total", v: p(O[P]), bold: !0 }),
                  i && !e[P].future ? (0, k.jsx)(S, { l: "Beneficio", v: p(i[P]) }) : null,
                  a ? (0, k.jsx)(S, { l: "Objetivo", v: `${p(a)} \xb7 ${(0, j.pct)((O[P] / a) * 100)}` }) : null,
                ],
              }),
            (0, k.jsxs)(s.default, {
              style: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 },
              children: [
                q >= 0 && O[q] > 0 ? (0, k.jsx)(M, { tone: "up", text: `\u2605 Mejor: ${e[q].label} \xb7 ${p(O[q])}` }) : null,
                G >= 0 && G !== q ? (0, k.jsx)(M, { tone: "low", text: `\u2193 M\xe1s flojo: ${e[G].label} \xb7 ${p(O[G])}` }) : null,
              ],
            }),
          ],
        });
      }),
      Object.defineProperty(_e, "Tag", {
        enumerable: !0,
        get: function () {
          return M;
        },
      }),
      (_e.Quadrants = function ({ groups: e, onPick: t }) {
        return (0, k.jsx)(s.default, {
          style: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
          children: e.map((e) => {
            const r = { up: y.C.upBg, low: y.C.lowBg, mid: y.C.midBg, brand: y.C.brandTint }[e.tone],
              l = { up: y.C.up, low: y.C.low, mid: y.C.mid, brand: y.C.brand }[e.tone];
            return (0, k.jsxs)(
              s.default,
              {
                style: { width: "48.5%", backgroundColor: r, borderRadius: 16, padding: 12 },
                children: [
                  (0, k.jsx)(m.T, { w: "bold", size: 15, color: l, children: e.title }),
                  (0, k.jsx)(m.T, { size: 11, color: l, style: { marginTop: 2, opacity: 0.85 }, children: e.sub }),
                  (0, k.jsx)(s.default, {
                    style: { gap: 6, marginTop: 8 },
                    children: e.names.length
                      ? e.names.map((e) =>
                          (0, k.jsx)(
                            o.default,
                            {
                              onPress: () => t?.(e),
                              style: {
                                backgroundColor: "#fff",
                                borderRadius: 999,
                                paddingHorizontal: 12,
                                paddingVertical: 5,
                                alignSelf: "flex-start",
                                maxWidth: "100%",
                              },
                              children: (0, k.jsx)(m.T, { w: "medium", size: 13, numberOfLines: 1, children: e }),
                            },
                            e,
                          ),
                        )
                      : (0, k.jsx)(m.T, { size: 13, color: l, style: { opacity: 0.7 }, children: "Ninguno" }),
                  }),
                ],
              },
              e.title,
            );
          }),
        });
      }),
      Object.defineProperty(_e, "KV", {
        enumerable: !0,
        get: function () {
          return B;
        },
      }),
      Object.defineProperty(_e, "Tile", {
        enumerable: !0,
        get: function () {
          return P;
        },
      }),
      Object.defineProperty(_e, "Tiles", {
        enumerable: !0,
        get: function () {
          return R;
        },
      }),
      Object.defineProperty(_e, "DarkBox", {
        enumerable: !0,
        get: function () {
          return L;
        },
      }),
      Object.defineProperty(_e, "Note", {
        enumerable: !0,
        get: function () {
          return A;
        },
      }),
      Object.defineProperty(_e, "Bar", {
        enumerable: !0,
        get: function () {
          return F;
        },
      }),
      Object.defineProperty(_e, "Ini", {
        enumerable: !0,
        get: function () {
          return O;
        },
      }),
      (_e.Choice = function ({ options: e, value: t, onChange: r }) {
        return (0, k.jsx)(i.default, {
          horizontal: !0,
          showsHorizontalScrollIndicator: !1,
          contentContainerStyle: { gap: 6 },
          children: e.map((e) =>
            (0, k.jsx)(
              o.default,
              {
                onPress: () => {
                  ((0, m.tap)(), r(e));
                },
                style: {
                  paddingHorizontal: 12,
                  height: 32,
                  borderRadius: 999,
                  justifyContent: "center",
                  backgroundColor: t === e ? y.C.text : y.C.surface2,
                },
                children: (0, k.jsx)(m.T, { w: "semibold", size: 13, color: t === e ? "#fff" : y.C.muted, children: e }),
              },
              e,
            ),
          ),
        });
      }),
      (_e.Compare = function ({ rows: e, cols: t }) {
        return (0, k.jsxs)(s.default, {
          children: [
            (0, k.jsxs)(s.default, {
              style: { flexDirection: "row", paddingBottom: 6 },
              children: [
                (0, k.jsx)(s.default, { style: { flex: 1.3 } }),
                (0, k.jsx)(m.T, { size: 11, color: y.C.muted, style: { flex: 1 }, children: t[0] }),
                (0, k.jsx)(m.T, { size: 11, color: y.C.muted, style: { flex: 1 }, children: t[1] }),
              ],
            }),
            e.map(([e, t, r, l]) =>
              (0, k.jsxs)(
                s.default,
                {
                  style: { flexDirection: "row", alignItems: "center", paddingVertical: 10, borderTopWidth: 1, borderColor: y.C.line2 },
                  children: [
                    (0, k.jsx)(m.T, { w: "medium", size: 15, style: { flex: 1.3 }, children: e }),
                    (0, k.jsx)(s.default, { style: { flex: 1 }, children: (0, k.jsx)(D, { d: t, invert: l }) }),
                    (0, k.jsx)(s.default, { style: { flex: 1 }, children: (0, k.jsx)(D, { d: r, invert: l }) }),
                  ],
                },
                e,
              ),
            ),
          ],
        });
      }),
      (_e.Calc = function ({ title: e, children: t }) {
        return (0, k.jsxs)(s.default, {
          style: { borderWidth: 1, borderColor: y.C.line, borderRadius: 20, padding: 16, marginTop: 12 },
          children: [(0, k.jsx)(m.T, { w: "bold", size: 17, style: { marginBottom: 8 }, children: e }), t],
        });
      }),
      (_e.Lever = function ({ label: e, value: t, unit: r, step: l, min: n = 0, max: i, onChange: a }) {
        const d = (r, l) =>
          (0, k.jsx)(o.default, {
            accessibilityLabel: `${l > 0 ? "Subir" : "Bajar"} ${e}`,
            onPress: () => {
              ((0, m.tap)(), a(Math.round(100 * Math.max(n, Math.min(i, t + l))) / 100));
            },
            style: ({ pressed: e }) => ({
              width: 36,
              height: 36,
              borderRadius: 20,
              backgroundColor: e ? y.C.line : y.C.surface2,
              alignItems: "center",
              justifyContent: "center",
            }),
            children: (0, k.jsx)(m.T, { w: "bold", size: 17, children: r }),
          });
        return (0, k.jsxs)(s.default, {
          style: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 8 },
          children: [
            (0, k.jsx)(m.T, { w: "medium", size: 15, style: { flex: 1 }, children: e }),
            d("\u2212", -l),
            (0, k.jsx)(m.NumBox, { value: t, unit: r, min: n, max: i, onChange: a, label: e }),
            d("+", l),
          ],
        });
      }),
      (_e.seeded = function (e) {
        let t = 2166136261;
        for (const r of e) ((t ^= r.charCodeAt(0)), (t = Math.imul(t, 16777619)));
        return () => ((t ^= t << 13), (t ^= t >>> 17), (t ^= t << 5), ((t >>> 0) % 1e4) / 1e4);
      }),
      (_e.reservedBy = function (e, t, r) {
        const l = t.map(() => 0);
        for (const n of e.fut) {
          if ("servicio" !== n.kind) continue;
          const o = t.findIndex((t) => t.key === v(e, n));
          o >= 0 && t[o].future && (l[o] += r(n));
        }
        return l;
      }),
      (_e.Action = function ({ label: e, done: t = "Hecho \u2713", onPress: r }) {
        const [n, i] = (0, l.useState)(!1);
        return (0, k.jsx)(o.default, {
          onPress: () => {
            ((0, m.tap)(), i(!0), r?.());
          },
          style: {
            alignSelf: "flex-start",
            backgroundColor: n ? y.C.upBg : "#fff",
            borderRadius: 999,
            paddingHorizontal: 16,
            paddingVertical: 8,
            marginTop: 10,
            borderWidth: 1,
            borderColor: n ? y.C.upBg : y.C.line,
          },
          children: (0, k.jsx)(m.T, { w: "semibold", size: 13, color: n ? y.C.up : y.C.text, children: n ? t : e }),
        });
      }),
      (_e.Btn = function ({ label: e, onPress: t, done: r }) {
        return (0, k.jsx)(o.default, {
          onPress: () => {
            ((0, m.tap)(), t());
          },
          style: {
            alignSelf: "flex-start",
            backgroundColor: r ? y.C.upBg : "#fff",
            borderRadius: 999,
            paddingHorizontal: 16,
            paddingVertical: 9,
            marginTop: 10,
            borderWidth: 1,
            borderColor: r ? y.C.upBg : y.C.line,
          },
          children: (0, k.jsx)(m.T, { w: "semibold", size: 13, color: r ? y.C.up : y.C.text, children: r || e }),
        });
      }));
    var t = _r(_d[0]),
      r = _r(_d[1]),
      l = _r(_d[2]),
      n = e(l),
      o = e(_r(_d[3])),
      i = e(_r(_d[4])),
      s = e(_r(_d[5])),
      a = _r(_d[6]),
      d = _r(_d[7]),
      u = _r(_d[8]),
      c = e(u),
      f = _r(_d[9]),
      h = _r(_d[10]),
      x = _r(_d[11]),
      p = _r(_d[12]),
      g = _r(_d[13]),
      m = _r(_d[14]),
      b = _r(_d[15]),
      y = _r(_d[16]),
      j = _r(_d[17]),
      C = _r(_d[18]),
      w = _r(_d[19]),
      T = _r(_d[20]),
      k = _r(_d[21]);
    function D({ d: e, invert: t, vs: r }) {
      if (null == e || !isFinite(e)) return (0, k.jsx)(m.T, { size: 13, color: y.C.faint, children: "\u2014" });
      const l = t ? e <= 0 : e >= 0;
      return (0, k.jsx)(s.default, {
        style: {
          backgroundColor: l ? y.C.upBg : y.C.lowBg,
          borderRadius: 999,
          paddingHorizontal: 8,
          paddingVertical: 3,
          alignSelf: "flex-start",
        },
        children: (0, k.jsxs)(m.T, {
          w: "semibold",
          size: 11,
          color: l ? y.C.up : y.C.low,
          children: [e >= 0 ? "\u25b2" : "\u25bc", " ", (0, j.pct)(Math.abs(e)), r ? ` vs. ${r}` : ""],
        }),
      });
    }
    const z = ({ items: e }) =>
      (0, k.jsx)(s.default, {
        style: { flexDirection: "row", flexWrap: "wrap", columnGap: 12, rowGap: 6, marginBottom: 10 },
        children: e.map((e) =>
          (0, k.jsxs)(
            s.default,
            {
              style: { flexDirection: "row", alignItems: "center", gap: 5 },
              children: [
                (0, k.jsx)(s.default, {
                  style: {
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    backgroundColor: e.color,
                    borderWidth: e.dashed ? 1 : 0,
                    borderColor: y.C.brandSoft,
                    borderStyle: "dashed",
                  },
                }),
                (0, k.jsx)(m.T, { size: 13, color: y.C.muted, children: e.label }),
              ],
            },
            e.label,
          ),
        ),
      });
    function v(e, t) {
      if ("dia" === e.p) return String(+t.start.slice(0, 2));
      if ("ano" === e.p) return t.date.slice(0, 7);
      if ("trimestre" === e.p) {
        const r = new Date(t.date),
          l = new Date(e.r.from),
          n = Math.floor((r.getTime() - l.getTime()) / 6048e5),
          o = new Date(l.getFullYear(), l.getMonth(), l.getDate() + 7 * n);
        return (0, p.iso)(o);
      }
      return t.date;
    }
    const S = ({ l: e, v: t, bold: r }) =>
        (0, k.jsxs)(s.default, {
          style: { flexDirection: "row", justifyContent: "space-between", marginTop: 4 },
          children: [
            (0, k.jsx)(m.T, { size: 13, color: "rgba(255,255,255,0.75)", children: e }),
            (0, k.jsx)(m.T, { w: r ? "bold" : "semibold", size: 13, color: "#fff", children: t }),
          ],
        }),
      M = ({ text: e, tone: t = "brand" }) => {
        const r = { up: y.C.upBg, low: y.C.lowBg, mid: y.C.midBg, brand: y.C.brandTint }[t],
          l = { up: y.C.up, low: y.C.low, mid: y.C.mid, brand: y.C.brand }[t];
        return (0, k.jsx)(s.default, {
          style: { backgroundColor: r, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6, alignSelf: "flex-start" },
          children: (0, k.jsx)(m.T, { w: "semibold", size: 13, color: l, children: e }),
        });
      };
    const B = ({ l: e, v: t, color: r, bold: l, sub: n }) =>
        (0, k.jsxs)(s.default, {
          style: {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingVertical: 9,
            borderBottomWidth: 1,
            borderColor: y.C.line2,
            gap: 10,
          },
          children: [
            (0, k.jsxs)(s.default, {
              style: { flex: 1, minWidth: 120 },
              children: [
                (0, k.jsx)(m.T, { size: 15, color: y.C.muted, children: e }),
                n ? (0, k.jsx)(m.T, { size: 11, color: y.C.faint, children: n }) : null,
              ],
            }),
            (0, k.jsx)(s.default, {
              style: { flexShrink: 1, maxWidth: "60%" },
              children: (0, k.jsx)(m.T, {
                w: l ? "bold" : "semibold",
                size: 15,
                color: r ?? y.C.text,
                style: { textAlign: "right" },
                children: t,
              }),
            }),
          ],
        }),
      P = ({ label: e, value: t, sub: r, tone: l }) => {
        const n = l ? { up: y.C.upBg, low: y.C.lowBg, mid: y.C.midBg, brand: y.C.brandTint }[l] : y.C.surface2,
          o = l ? { up: y.C.up, low: y.C.low, mid: y.C.mid, brand: y.C.brand }[l] : y.C.text;
        return (0, k.jsxs)(s.default, {
          style: { flex: 1, minWidth: "30%", backgroundColor: n, borderRadius: 16, padding: 12 },
          children: [
            (0, k.jsx)(m.T, { size: 11, color: l ? o : y.C.muted, children: e }),
            (0, k.jsx)(m.T, { w: "bold", size: t.length > 9 ? 17 : 20, color: o, style: { marginTop: 2 }, numberOfLines: 1, children: t }),
            r ? (0, k.jsx)(m.T, { size: 11, color: l ? o : y.C.muted, style: { marginTop: 2, opacity: 0.9 }, children: r }) : null,
          ],
        });
      },
      R = ({ children: e }) => (0, k.jsx)(s.default, { style: { flexDirection: "row", flexWrap: "wrap", gap: 8 }, children: e }),
      L = ({ eyebrow: e, value: t, sub: r }) =>
        (0, k.jsxs)(s.default, {
          style: { backgroundColor: b.DARK, borderRadius: 20, padding: 16, marginTop: 12 },
          children: [
            (0, k.jsx)(m.T, {
              w: "semibold",
              size: 11,
              color: "rgba(255,255,255,0.7)",
              style: { letterSpacing: 0.8 },
              children: e.toUpperCase(),
            }),
            (0, k.jsx)(m.T, { w: "bold", size: 30, color: "#fff", style: { marginTop: 4 }, children: t }),
            r ? (0, k.jsx)(m.T, { size: 13, color: "rgba(255,255,255,0.8)", style: { marginTop: 4 }, children: r }) : null,
          ],
        }),
      A = ({ children: e, tone: t = "brand" }) => {
        const r = { up: y.C.upBg, low: y.C.lowBg, mid: y.C.midBg, brand: y.C.brandTint }[t],
          l = { up: y.C.up, low: y.C.low, mid: y.C.mid, brand: y.C.brandDark }[t];
        return (0, k.jsx)(s.default, {
          style: { backgroundColor: r, borderRadius: 16, padding: 12, marginTop: 12 },
          children: (0, k.jsx)(m.T, { size: 13, color: l, style: { lineHeight: 19 }, children: e }),
        });
      },
      F = ({ value: e, color: t = y.C.brand, h: r = 6, mark: l }) =>
        (0, k.jsxs)(s.default, {
          style: { height: r, borderRadius: r / 2, backgroundColor: y.C.surface2, overflow: "visible", marginTop: 6 },
          children: [
            (0, k.jsx)(s.default, {
              style: { height: r, borderRadius: r / 2, width: `${Math.max(0, Math.min(100, e))}%`, backgroundColor: t },
            }),
            null != l
              ? (0, k.jsx)(s.default, {
                  style: {
                    position: "absolute",
                    left: `${Math.min(100, l)}%`,
                    top: -3,
                    width: 2,
                    height: r + 6,
                    backgroundColor: y.C.text,
                  },
                })
              : null,
          ],
        }),
      O = ({ name: e, size: t = 34 }) =>
        (0, k.jsx)(s.default, {
          style: {
            width: t,
            height: t,
            borderRadius: t / 2,
            backgroundColor: y.C.brandTint,
            alignItems: "center",
            justifyContent: "center",
          },
          children: (0, k.jsx)(m.T, {
            w: "bold",
            size: 0.36 * t,
            color: y.C.brand,
            children: e
              .split(" ")
              .map((e) => e[0])
              .slice(0, 2)
              .join("")
              .toUpperCase(),
          }),
        });
  },
  913,
  [868, 869, 11, 194, 118, 26, 298, 290, 263, 866, 885, 887, 870, 886, 296, 914, 287, 896, 892, 893, 897, 6],
);
