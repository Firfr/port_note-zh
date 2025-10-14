(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [974],
  {
    1057: (e, s, a) => {
      "use strict";
      a.r(s), a.d(s, { default: () => d });
      var l = a(5155),
        t = a(2115),
        r = a(3464),
        n = a(8431),
        i = a(7383),
        o = a(5695);
      function d() {
        let [e, s] = (0, t.useState)(""),
          [a, d] = (0, t.useState)(""),
          [c, u] = (0, t.useState)(!1),
          [h, m] = (0, t.useState)(""),
          x = (0, o.useRouter)(),
          b = async () => {
            if (!e || !a) {
              m("请输入邮箱和密码"), u(!0);
              return;
            }
            try {
              let { token: s } = (
                await r.A.post("/api/auth/login", { username: e, password: a })
              ).data;
              i.A.set("token", s, { expires: 7 }), x.push("/dash");
            } catch (e) {
              var s, l;
              m(
                (null == (l = e.response) || null == (s = l.data)
                  ? void 0
                  : s.error) || "登录失败，请重试。"
              ),
                u(!0);
            }
          };
        return (
          (0, t.useEffect)(() => {
            i.A.get("token") && x.push("/dash");
          }, []),
          (0, l.jsxs)("div", {
            className:
              "min-h-screen flex flex-col items-center justify-center p-4",
            children: [
              (0, l.jsxs)("div", {
                className: "flex flex-col items-center mb-8",
                children: [
                  (0, l.jsx)("div", {
                    className:
                      "w-16 h-16 bg-base-300 rounded-full flex items-center justify-center mb-2",
                    children: (0, l.jsx)("svg", {
                      xmlns: "http://www.w3.org/2000/svg",
                      className: "h-8 w-8",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor",
                      children: (0, l.jsx)("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                        d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                      }),
                    }),
                  }),
                  (0, l.jsx)("h1", {
                    className: "text-3xl font-bold",
                    children: "PortNote",
                  }),
                ],
              }),
              (0, l.jsx)("div", {
                className: "w-full max-w-md",
                "aria-label": "Login Form",
                children: (0, l.jsxs)("fieldset", {
                  className:
                    "fieldset bg-base-200 border-base-300 rounded-box border p-8",
                  children: [
                    (0, l.jsx)("legend", {
                      className: "fieldset-legend text-xl font-bold px-4",
                      "aria-label": "登录",
                      children: "登录",
                    }),
                    (0, l.jsxs)("div", {
                      className: "space-y-6",
                      children: [
                        (0, l.jsxs)("div", {
                          children: [
                            (0, l.jsx)("label", {
                              className: "label font-medium",
                              "aria-label": "用户名",
                              children: (0, l.jsx)("span", {
                                className: "label-text text-base",
                                children: "用户名",
                              }),
                            }),
                            (0, l.jsx)("input", {
                              type: "email",
                              className: "input input-bordered w-full",
                              placeholder: "输入您的用户名",
                              onChange: (e) => s(e.target.value),
                              "aria-label": "用户名",
                            }),
                          ],
                        }),
                        (0, l.jsxs)("div", {
                          children: [
                            (0, l.jsx)("label", {
                              className: "label font-medium",
                              "aria-label": "密码",
                              children: (0, l.jsx)("span", {
                                className: "label-text text-base",
                                children: "密码",
                              }),
                            }),
                            (0, l.jsx)("input", {
                              type: "password",
                              className: "input input-bordered w-full",
                              placeholder: "输入您的密码",
                              onChange: (e) => d(e.target.value),
                              "aria-label": "密码",
                            }),
                          ],
                        }),
                        (0, l.jsx)("button", {
                          className: "btn btn-neutral w-full",
                          onClick: b,
                          "aria-label": "登录",
                          children: "登录",
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, l.jsx)(n.A, { message: h, show: c, onClose: () => u(!1) }),
            ],
          })
        );
      }
    },
    8431: (e, s, a) => {
      "use strict";
      a.d(s, { A: () => r });
      var l = a(5155),
        t = a(2115);
      function r(e) {
        let { message: s, show: a, onClose: r } = e;
        return ((0, t.useEffect)(() => {
          if (a) {
            let e = setTimeout(() => {
              r();
            }, 5e3);
            return () => clearTimeout(e);
          }
        }, [a, r]),
        a)
          ? (0, l.jsx)("div", {
              className: "toast toast-end",
              children: (0, l.jsxs)("div", {
                className: "alert alert-error alert-soft",
                children: [
                  (0, l.jsx)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    className: "h-6 w-6 shrink-0 stroke-current",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    children: (0, l.jsx)("path", {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: "2",
                      d: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z",
                    }),
                  }),
                  (0, l.jsxs)("div", {
                    children: [
                      (0, l.jsx)("span", {
                        className: "font-bold",
                        children: "错误: ",
                      }),
                      (0, l.jsx)("span", { children: s }),
                    ],
                  }),
                ],
              }),
            })
          : null;
      }
    },
    8661: (e, s, a) => {
      Promise.resolve().then(a.bind(a, 1057));
    },
  },
  (e) => {
    var s = (s) => e((e.s = s));
    e.O(0, [536, 441, 684, 358], () => s(8661)), (_N_E = e.O());
  },
]);
