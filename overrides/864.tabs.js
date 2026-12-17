__d(
  function (g, _r, i, a, m, _e, _d) {
    "use strict";
    function e(e) {
      return e && e.__esModule ? e : { default: e };
    }
    (Object.defineProperty(_e, "__esModule", { value: !0 }),
      Object.defineProperty(_e, "default", {
        enumerable: !0,
        get: function () {
          return w;
        },
      }));
    var n = _r(_d[0]),
      t = _r(_d[1]),
      s = e(_r(_d[2])),
      r = e(_r(_d[3])),
      o = _r(_d[4]),
      l = _r(_d[5]),
      c = (function (e) {
        if (e && e.__esModule) return e;
        var n = {};
        return (
          e &&
            Object.keys(e).forEach(function (t) {
              if ("default" !== t) {
                var s = Object.getOwnPropertyDescriptor(e, t);
                Object.defineProperty(
                  n,
                  t,
                  s.get
                    ? s
                    : {
                        enumerable: !0,
                        get: function () {
                          return e[t];
                        },
                      },
                );
              }
            }),
          (n.default = e),
          n
        );
      })(_r(_d[6])),
      d = _r(_d[7]),
      u = _r(_d[8]),
      f = _r(_d[9]),
      b = _r(_d[10]),
      h = _r(_d[11]),
      x = _r(_d[12]),
      y = _r(_d[13]),
      PV = e(_r(_d[14])),
      PA = _r(_d[15]),
      PS = _r(_d[16]);
    const j = {
        index: { label: "Inicio", icon: "home" },
        agenda: { label: "Agenda", icon: "clock" },
        informes: { label: "An\xe1lisis", icon: "trend" },
        mas: { label: "Mi centro", icon: "sliders" },
      },
      p = ["index", "agenda"],
      C = ["informes", "mas"];
    function k({ state: e }) {
      const n = (0, l.useSafeAreaInsets)(),
        t = (0, o.useRouter)(),
        k = e.routes[e.index]?.name,
        w = (0, h.useRole)(),
        S = "empleada" === w.kind,
        { fixed: FX, center: CX, employees: EX, costs: CO, connections: CN } = (0, x.useCenter)(),
        PN = (() => {
          if (S) return { agenda: [], informes: [], mas: [] };
          const r = (0, PA.pendientes)({ fixed: FX }),
            pasos = (0, PS.setupSteps)({ center: CX, employees: EX, costs: CO, fixed: FX, connections: CN }).filter((x) => !x.done);
          return { ...r, mas: [...r.mas, ...pasos.slice(0, 1)] };
        })(),
        I =
          ((0, h.usePerms)("empleada" === w.kind ? w.id : null),
          (n) => {
            const s = e.routes.find((e) => e.name === n);
            if (!s) return null;
            const o = "mas" === n && S ? { label: "Yo", icon: "team" } : j[n],
              l = k === n;
            return (0, y.jsxs)(
              r.default,
              {
                accessibilityRole: "tab",
                accessibilityState: { selected: l },
                onPress: () => {
                  (c.selectionAsync().catch(() => {}), t.navigate("index" === n ? "/" : `/${n}`));
                },
                style: { flex: 1, alignItems: "center", gap: 3 },
                children: [
                  (0, y.jsxs)(PV.default, {
                    children: [
                      (0, y.jsx)(d.Icon, { name: o.icon, color: l ? f.C.brand : f.C.muted, stroke: l ? 2.3 : 2 }),
                      PN[n]?.length
                        ? (0, y.jsx)(PV.default, {
                            style: {
                              position: "absolute",
                              top: -4,
                              right: -9,
                              minWidth: 17,
                              height: 17,
                              borderRadius: 9,
                              paddingHorizontal: 4,
                              backgroundColor: f.C.low,
                              borderWidth: 2,
                              borderColor: "#fff",
                              alignItems: "center",
                              justifyContent: "center",
                            },
                            children: (0, y.jsx)(u.T, { w: "bold", size: 9, color: "#fff", children: String(PN[n].length) }),
                          })
                        : null,
                    ],
                  }),
                  (0, y.jsx)(u.T, { w: l ? "bold" : "semibold", size: 11, color: l ? f.C.brand : f.C.muted, children: o.label }),
                ],
              },
              s.key,
            );
          }),
        { employees: O } = (0, x.useCenter)(),
        _ = S ? O.find((e) => e.id === w.id) : null;
      return (
        s.default.useEffect(() => {
          S && O.length && !_ && (0, h.setRole)({ kind: "duena" });
        }, [S, O.length, _]),
        (0, y.jsx)(y.Fragment, {
          children: (0, y.jsxs)(b.Glass, {
            radius: 33,
            style: {
              position: "absolute",
              left: 14,
              right: 14,
              bottom: n.bottom + 10,
              height: 66,
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 6,
            },
            children: [
              (S ? p.filter((e) => "agenda" !== e) : p).map(I),
              S
                ? null
                : (0, y.jsx)(r.default, {
                    accessibilityLabel: "Asistente",
                    onPress: () => {
                      (c.impactAsync(c.ImpactFeedbackStyle.Medium).catch(() => {}), t.push("/asistente"));
                    },
                    style: {
                      width: 50,
                      height: 50,
                      borderRadius: 18,
                      backgroundColor: f.C.brand,
                      alignItems: "center",
                      justifyContent: "center",
                      shadowColor: f.C.brand,
                      shadowOpacity: 0.35,
                      shadowRadius: 12,
                      shadowOffset: { width: 0, height: 6 },
                      elevation: 6,
                    },
                    children: (0, y.jsx)(d.Icon, { name: "spark", color: "#fff", size: 24 }),
                  }),
              (S ? C.filter((e) => "informes" !== e) : C).map(I),
            ],
          }),
        })
      );
    }
    function w() {
      return (0, y.jsxs)(o.Tabs, {
        screenLayout: (e) => (0, y.jsx)(t.SetupGate, { route: e.route?.name, children: (0, n.tabLayout)(e) }),
        tabBar: (e) => (0, y.jsx)(k, { ...e }),
        screenOptions: { headerShown: !1, sceneStyle: { backgroundColor: f.C.bg } },
        children: [
          (0, y.jsx)(o.Tabs.Screen, { name: "index" }),
          (0, y.jsx)(o.Tabs.Screen, { name: "agenda" }),
          (0, y.jsx)(o.Tabs.Screen, { name: "informes" }),
          (0, y.jsx)(o.Tabs.Screen, { name: "mas" }),
        ],
      });
    }
  },
  864,
  [297, 865, 11, 194, 298, 290, 879, 882, 296, 287, 883, 876, 866, 6, 26, 919, 877],
);
