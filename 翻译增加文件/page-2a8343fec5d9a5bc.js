(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [779],
  {
    70: (e, a, t) => {
      Promise.resolve().then(t.bind(t, 3714));
    },
    3714: (e, a, t) => {
      "use strict";
      t.r(a), t.d(a, { default: () => y });
      var s = t(5155),
        l = t(2115),
        r = t(7383),
        n = t(5695);
      function i() {
        let e = (0, n.useRouter)(),
          a = async () => {
            r.A.remove("token"), e.push("/");
          };
        return (0, s.jsxs)("div", {
          className: "navbar bg-base-200 shadow-sm",
          children: [
            (0, s.jsx)("div", {
              className: "navbar-start",
              children: (0, s.jsx)("a", {
                className: "btn btn-ghost text-xl",
                children: "PortNote",
              }),
            }),
            (0, s.jsx)("div", { className: "navbar-center hidden lg:flex" }),
            (0, s.jsx)("div", {
              className: "navbar-end",
              children: (0, s.jsx)("a", {
                className: "btn btn-soft btn-error",
                onClick: a,
                children: "退出登录",
              }),
            }),
          ],
        });
      }
      var o = t(8431),
        c = t(7993),
        d = t(4357),
        m = t(4616),
        h = t(3052),
        u = t(5728),
        p = t(3717),
        x = t(4126),
        b = t(3464),
        j = t(607);
      let g = { rE: "1.2.0" };
      function v() {
        return (0, s.jsx)("div", {
          className: "mt-auto pt-4",
          children: (0, s.jsx)("footer", {
            className:
              "footer sm:footer-horizontal footer-center bg-base-200 text-base-content p-4",
            children: (0, s.jsx)("aside", {
              children: (0, s.jsx)("p", {
                children: [
                  (0, s.jsxs)("a", {
                    href: "https://github.com/crocofied/PortNote",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    children: [
                      "PortNote v",
                      g.rE,
                      " | Copyright \xa9 ",
                      new Date().getFullYear(),
                      " - 版权所有 ©  PortNote",
                    ],
                  }),
                  " | ",
                  (0, s.jsx)("a", {
                    href: "https://github.com/Firfr/port_note-zh",
                    target: "_blank",
                    children: "由秦曱凧汉化",
                  }),
                ],
              }),
            }),
          }),
        });
      }
      var N = (function (e) {
        return (e.Alphabet = "alphabet"), (e.IP = "ip"), e;
      })({});
      let f = (e, a) => {
        let t = e.split(".").map((e) => parseInt(e, 10)),
          s = a.split(".").map((e) => parseInt(e, 10));
        for (let e = 0; e < 4; e++) {
          let a = (t[e] || 0) - (s[e] || 0);
          if (0 !== a) return a;
        }
        return 0;
      };
      function w() {
        let [e, a] = (0, l.useState)([]),
          [t, n] = (0, l.useState)(""),
          [g, w] = (0, l.useState)(!1),
          [y, C] = (0, l.useState)(""),
          [k, S] = (0, l.useState)(() => r.A.get("serverSort") || N.Alphabet),
          [A, E] = (0, l.useState)(() => {
            {
              let e = r.A.get("expanded");
              return new Set(e ? JSON.parse(e) : []);
            }
          }),
          [P, I] = (0, l.useState)(!1),
          [M, q] = (0, l.useState)(0),
          [z, _] = (0, l.useState)(""),
          [B, D] = (0, l.useState)(""),
          [R, O] = (0, l.useState)(null),
          [V, L] = (0, l.useState)(null),
          [T, F] = (0, l.useState)(""),
          [G, J] = (0, l.useState)(null),
          [W, Y] = (0, l.useState)(null),
          [H, U] = (0, l.useState)(null),
          [$, K] = (0, l.useState)(!1),
          [Q, X] = (0, l.useState)(!1),
          [Z, ee] = (0, l.useState)(!1);
        (0, l.useEffect)(() => {
          r.A.set("expanded", JSON.stringify(Array.from(A)), {
            expires: 365,
            sameSite: "Lax",
            secure: !0,
          });
        }, [A]),
          (0, l.useEffect)(() => {
            r.A.set("serverSort", k, {
              expires: 365,
              sameSite: "Lax",
              secure: !0,
            });
          }, [k]);
        let ea = (e) => {
            E((a) => {
              let t = new Set(a);
              return t.has(e) ? t.delete(e) : t.add(e), t;
            });
          },
          et = (0, l.useMemo)(
            () =>
              new j.A(e, {
                keys: ["name", "ip", "ports.note", "ports.port"],
                threshold: 0.3,
                includeScore: !0,
              }),
            [e]
          ),
          es = (0, l.useMemo)(() => {
            if (!t) return e;
            if (/^\d+$/.test(t)) {
              let a = parseInt(t, 10);
              return e.filter((e) => e.ports.some((e) => e.port === a));
            }
            return et.search(t).map((e) => e.item);
          }, [t, e, et]),
          el = async () => {
            try {
              let e = await b.A.get("/api/get");
              a(e.data);
            } catch (e) {
              er("加载数据时出错: " + e.message);
            }
          };
        (0, l.useEffect)(() => {
          el();
        }, []);
        let er = (e) => {
            C(e), w(!0);
          },
          en = (0, l.useMemo)(
            () =>
              es
                .filter((e) => null === e.host)
                .sort((e, a) =>
                  k === N.IP
                    ? e.ip.localeCompare(a.ip, void 0, { numeric: !0 })
                    : e.name.localeCompare(a.name)
                ),
            [es, k]
          ),
          ei = (0, l.useMemo)(() => {
            let e = {};
            return (
              es.forEach((a) => {
                null !== a.host &&
                  ((e[a.host] = e[a.host] || []), e[a.host].push(a));
              }),
              Object.values(e).forEach((e) =>
                e.sort((e, a) =>
                  k === N.IP ? f(e.ip, a.ip) : e.name.localeCompare(a.name)
                )
              ),
              e
            );
          }, [es, k]),
          eo = () => {
            if (0 === M) {
              if (!z.trim() || !B.trim()) return er("名称和IP地址为必填项"), !1;
            } else {
              if (!V || !G) return er("服务器和端口为必填项"), !1;
              if (ep.has(G)) return er("端口已被占用"), !1;
            }
            return !0;
          },
          ec = async () => {
            if (eo())
              try {
                var e;
                let a =
                  0 === M
                    ? {
                        type: M,
                        serverName: z,
                        serverIP: B,
                        serverHost: P ? R : null,
                      }
                    : { type: M, portServer: V, portNote: T, portPort: G };
                await b.A.post("/api/add", a),
                  await el(),
                  null == (e = document.getElementById("add")) || e.close(),
                  eu();
              } catch (e) {
                er("创建失败: " + e.message);
              }
          },
          ed = async (e, a) => {
            try {
              await b.A.delete("/api/delete", { data: { type: e, id: a } }),
                await el();
            } catch (e) {
              er("删除失败: " + e.message);
            }
          },
          em = async () => {
            if (W)
              try {
                var e;
                let a =
                  "ports" in W
                    ? {
                        type: 0,
                        id: W.id,
                        data: { name: W.name, ip: W.ip, host: W.host },
                      }
                    : {
                        type: 1,
                        id: W.id,
                        data: { note: W.note, port: W.port },
                      };
                await b.A.put("/api/edit", a),
                  await el(),
                  null == (e = document.getElementById("edit")) || e.close(),
                  Y(null);
              } catch (e) {
                er("更新失败: " + e.message);
              }
          },
          eh = async (e) => {
            try {
              X(!0),
                ee(!1),
                await b.A.post("/api/scan", { serverId: e }),
                setTimeout(() => {
                  ee(!0);
                }, 3e4);
            } catch (e) {
              er("扫描失败: " + e.message), X(!1), ee(!1);
            }
          },
          eu = () => {
            q(0), _(""), D(""), I(!1), O(null), L(null), F(""), J(null);
          },
          ep = (0, l.useMemo)(() => {
            let a = new Set();
            return (
              e.forEach((e) => {
                e.ports.forEach((e) => a.add(e.port));
              }),
              a
            );
          }, [e]),
          ex = (e) => [...e].sort((e, a) => e.port - a.port);
        return (0, s.jsxs)("div", {
          className: "min-h-screen flex flex-col",
          children: [
            (0, s.jsx)(i, {}),
            (0, s.jsx)(o.A, { message: y, show: g, onClose: () => w(!1) }),
            Q &&
              (0, s.jsx)("dialog", {
                className: "modal modal-open",
                "aria-labelledby": "modal-title",
                children: (0, s.jsxs)("div", {
                  className: "modal-box",
                  children: [
                    (0, s.jsx)("div", {
                      className:
                        "flex flex-col items-center justify-center gap-4",
                      id: "modal-title",
                      children: Z
                        ? (0, s.jsx)("p", {
                            className: "text-center",
                            children: "扫描完成。请刷新页面以查看新数据。",
                          })
                        : (0, s.jsxs)(s.Fragment, {
                            children: [
                              (0, s.jsx)("span", {
                                className:
                                  "loading loading-spinner text-primary loading-lg",
                              }),
                              (0, s.jsx)("p", {
                                className: "text-center",
                                children:
                                  "正在扫描端口... 此过程可能需要长达30秒。",
                              }),
                            ],
                          }),
                    }),
                    (0, s.jsx)("div", {
                      className: "modal-action",
                      children: Z
                        ? (0, s.jsxs)(s.Fragment, {
                            children: [
                              (0, s.jsx)("button", {
                                className: "btn btn-primary",
                                onClick: () => {
                                  X(!1), ee(!1), el();
                                },
                                "aria-label": "扫描后刷新数据",
                                children: "刷新数据",
                              }),
                              (0, s.jsx)("button", {
                                className: "btn",
                                onClick: () => {
                                  X(!1), ee(!1);
                                },
                                "aria-label": "关闭扫描对话框",
                                children: "关闭",
                              }),
                            ],
                          })
                        : (0, s.jsx)("button", {
                            className: "btn",
                            onClick: () => {
                              X(!1), ee(!1);
                            },
                            "aria-label": "关闭扫描对话框",
                            children: "关闭",
                          }),
                    }),
                  ],
                }),
              }),
            (0, s.jsx)("div", {
              className: "grid grid-cols-12 pt-12",
              children: (0, s.jsxs)("div", {
                className: "col-start-3 col-end-11",
                role: "main",
                "aria-label": "服务器与端口管理",
                children: [
                  (0, s.jsxs)("div", {
                    className: "w-full flex gap-2",
                    children: [
                      (0, s.jsxs)("select", {
                        value: k,
                        onChange: (e) => S(e.target.value),
                        className: "select select-bordered w-48",
                        "aria-label": "排序方式",
                        children: [
                          (0, s.jsx)("option", {
                            value: N.Alphabet,
                            children: "排序：按字母顺序",
                          }),
                          (0, s.jsx)("option", {
                            value: N.IP,
                            children: "排序：按IP地址",
                          }),
                        ],
                      }),
                      (0, s.jsxs)("label", {
                        className: "input w-full ",
                        children: [
                          (0, s.jsx)("svg", {
                            className: "h-[1em] opacity-50",
                            xmlns: "http://www.w3.org/2000/svg",
                            viewBox: "0 0 24 24",
                            children: (0, s.jsxs)("g", {
                              strokeLinejoin: "round",
                              strokeLinecap: "round",
                              strokeWidth: "2.5",
                              fill: "none",
                              stroke: "currentColor",
                              children: [
                                (0, s.jsx)("circle", {
                                  cx: "11",
                                  cy: "11",
                                  r: "8",
                                }),
                                (0, s.jsx)("path", { d: "m21 21-4.3-4.3" }),
                              ],
                            }),
                          }),
                          (0, s.jsx)("input", {
                            type: "text",
                            placeholder: "搜索...",
                            className:
                              "input input-lg outline-none focus:outline-none focus:ring-0 border-0 focus:border-0",
                            value: t,
                            onChange: (e) => n(e.target.value),
                            "aria-label": "搜索服务器和端口",
                          }),
                        ],
                      }),
                      (0, s.jsx)("button", {
                        className: "btn btn-square",
                        onClick: () => {
                          let e,
                            a = 0;
                          do
                            (e = Math.floor(64511 * Math.random() + 1024)), a++;
                          while (ep.has(e) && a < 1e3);
                          if (a >= 1e3)
                            return void er("尝试1000次后仍未找到可用端口");
                          U(e), K(!0);
                        },
                        title: "生成随机端口",
                        "aria-label": "生成随机端口",
                        children: (0, s.jsx)(c.A, {}),
                      }),
                      $ &&
                        null !== H &&
                        (0, s.jsx)("dialog", {
                          open: !0,
                          className: "modal",
                          "aria-label": "随机端口已生成",
                          children: (0, s.jsxs)("div", {
                            className: "modal-box max-w-xs space-y-4",
                            role: "dialog",
                            "aria-labelledby": "random-port-title",
                            children: [
                              (0, s.jsxs)("div", {
                                className: "text-center",
                                children: [
                                  (0, s.jsx)("h3", {
                                    className: "font-bold text-xl mb-1",
                                    id: "random-port-title",
                                    children: "随机端口生成器",
                                  }),
                                  (0, s.jsx)("p", {
                                    className: "text-sm opacity-75",
                                    children: "为您分配的端口号",
                                  }),
                                ],
                              }),
                              (0, s.jsx)("div", {
                                className:
                                  "bg-base-200 rounded-box p-4 w-full text-center shadow-inner",
                                children: (0, s.jsx)("span", {
                                  className:
                                    "text-4xl font-mono font-bold tracking-wider",
                                  children: H,
                                }),
                              }),
                              (0, s.jsxs)("div", {
                                className: "flex flex-col w-full gap-2",
                                children: [
                                  (0, s.jsxs)("button", {
                                    className: "btn btn-block gap-2",
                                    onClick: () => {
                                      if (null !== H) {
                                        if (
                                          window.location.protocol === "https:"
                                        ) {
                                          navigator.clipboard.writeText(
                                            H.toString()
                                          );
                                        } else {
                                          fn剪切板写入(H.toString());
                                        }
                                      }
                                    },
                                    title: "复制端口",
                                    "aria-label": "复制端口号到剪贴板",
                                    children: [
                                      (0, s.jsx)(d.A, {
                                        size: 18,
                                        className: "mr-1",
                                      }),
                                      "复制端口",
                                    ],
                                  }),
                                  (0, s.jsx)("button", {
                                    className:
                                      "btn btn-ghost btn-sm btn-circle absolute top-2 right-2",
                                    onClick: () => K(!1),
                                    title: "Close",
                                    "aria-label": "关闭随机端口对话框",
                                    children: "✕",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      (0, s.jsx)("button", {
                        className: "btn btn-square",
                        onClick: () => {
                          var e;
                          return null == (e = document.getElementById("add"))
                            ? void 0
                            : e.showModal();
                        },
                        "aria-label": "添加新服务器或端口",
                        children: (0, s.jsx)(m.A, {}),
                      }),
                      (0, s.jsx)("dialog", {
                        id: "add",
                        className: "modal",
                        children: (0, s.jsxs)("div", {
                          className: "modal-box",
                          children: [
                            (0, s.jsx)("h3", {
                              className: "font-bold text-lg pb-2",
                              id: "add-dialog-title",
                              children: "添加...",
                            }),
                            (0, s.jsxs)("div", {
                              className: "tabs tabs-box",
                              children: [
                                (0, s.jsx)("input", {
                                  type: "radio",
                                  name: "type",
                                  className: "tab",
                                  "aria-label": "服务器",
                                  checked: 0 === M,
                                  onChange: () => q(0),
                                }),
                                (0, s.jsxs)("div", {
                                  className:
                                    "tab-content bg-base-100 border-base-300 p-6 space-y-2",
                                  children: [
                                    (0, s.jsx)("input", {
                                      type: "text",
                                      placeholder: "名称",
                                      className: "input w-full",
                                      value: z,
                                      onChange: (e) => _(e.target.value),
                                      required: !0,
                                    }),
                                    (0, s.jsx)("input", {
                                      type: "text",
                                      placeholder: "IP",
                                      className: "input w-full",
                                      value: B,
                                      onChange: (e) => D(e.target.value),
                                      required: !0,
                                    }),
                                    (0, s.jsxs)("div", {
                                      className: "flex gap-2 items-center",
                                      children: [
                                        (0, s.jsxs)("label", {
                                          className: "label cursor-pointer",
                                          children: [
                                            (0, s.jsx)("span", {
                                              className: "label-text",
                                              children: "是否为虚拟机？",
                                            }),
                                            (0, s.jsx)("input", {
                                              type: "checkbox",
                                              className: "checkbox",
                                              checked: P,
                                              onChange: (e) =>
                                                I(e.target.checked),
                                            }),
                                          ],
                                        }),
                                        P &&
                                          (0, s.jsxs)("select", {
                                            className:
                                              "select select-bordered w-full",
                                            value: R || "",
                                            onChange: (e) =>
                                              O(Number(e.target.value)),
                                            required: !0,
                                            children: [
                                              (0, s.jsx)("option", {
                                                disabled: !0,
                                                value: "",
                                                children: "选择主机",
                                              }),
                                              en.map((e) =>
                                                (0, s.jsx)(
                                                  "option",
                                                  {
                                                    value: e.id,
                                                    children: e.name,
                                                  },
                                                  e.id
                                                )
                                              ),
                                            ],
                                          }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, s.jsx)("input", {
                                  type: "radio",
                                  name: "type",
                                  className: "tab",
                                  "aria-label": "端口",
                                  checked: 1 === M,
                                  onChange: () => q(1),
                                }),
                                (0, s.jsxs)("div", {
                                  className:
                                    "tab-content bg-base-100 border-base-300 p-6 space-y-2",
                                  children: [
                                    (0, s.jsxs)("select", {
                                      className: "select w-full",
                                      value: V || "",
                                      onChange: (e) =>
                                        L(Number(e.target.value)),
                                      required: !0,
                                      children: [
                                        (0, s.jsx)("option", {
                                          disabled: !0,
                                          value: "",
                                          children: "选择服务器",
                                        }),
                                        e.map((e) =>
                                          (0, s.jsx)(
                                            "option",
                                            { value: e.id, children: e.name },
                                            e.id
                                          )
                                        ),
                                      ],
                                    }),
                                    (0, s.jsx)("input", {
                                      type: "text",
                                      placeholder: "备注",
                                      className: "input w-full",
                                      value: T,
                                      onChange: (e) => F(e.target.value),
                                    }),
                                    (0, s.jsx)("input", {
                                      type: "number",
                                      placeholder: "端口",
                                      className: "input w-full",
                                      value: G || "",
                                      onChange: (e) =>
                                        J(Number(e.target.value)),
                                      min: "0",
                                      max: "65535",
                                      required: !0,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, s.jsxs)("div", {
                              className: "modal-action mt-auto pt-2",
                              children: [
                                (0, s.jsx)("button", {
                                  className: "btn",
                                  onClick: ec,
                                  "aria-label": "添加新项目",
                                  children: "添加",
                                }),
                                (0, s.jsx)("button", {
                                  className: "btn btn-ghost",
                                  onClick: () => {
                                    var e;
                                    return null ==
                                      (e = document.getElementById("add"))
                                      ? void 0
                                      : e.close();
                                  },
                                  "aria-label": "取消添加新项目",
                                  children: "取消",
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      (0, s.jsx)("dialog", {
                        id: "edit",
                        className: "modal",
                        children: (0, s.jsxs)("div", {
                          className: "modal-box",
                          children: [
                            (0, s.jsx)("h3", {
                              className: "font-bold text-lg pb-2",
                              id: "edit-dialog-title",
                              children:
                                W && "ports" in W ? "编辑服务器" : "编辑端口",
                            }),
                            W &&
                              (0, s.jsxs)("div", {
                                className: "space-y-4",
                                children: [
                                  "ports" in W
                                    ? (0, s.jsxs)("div", {
                                        className: "space-y-2",
                                        children: [
                                          (0, s.jsx)("input", {
                                            type: "text",
                                            placeholder: "名称",
                                            className: "input w-full",
                                            value: W.name,
                                            onChange: (e) =>
                                              Y({ ...W, name: e.target.value }),
                                            required: !0,
                                          }),
                                          (0, s.jsx)("input", {
                                            type: "text",
                                            placeholder: "IP",
                                            className: "input w-full",
                                            value: W.ip,
                                            onChange: (e) =>
                                              Y({ ...W, ip: e.target.value }),
                                            required: !0,
                                          }),
                                          (0, s.jsxs)("div", {
                                            className:
                                              "flex gap-2 items-center",
                                            children: [
                                              (0, s.jsxs)("label", {
                                                className:
                                                  "label cursor-pointer",
                                                children: [
                                                  (0, s.jsx)("span", {
                                                    className: "label-text",
                                                    children: "是否为虚拟机？",
                                                  }),
                                                  (0, s.jsx)("input", {
                                                    type: "checkbox",
                                                    className: "checkbox",
                                                    checked: !!W.host,
                                                    onChange: (e) => {
                                                      if (e.target.checked) {
                                                        let e = en.filter(
                                                            (e) => e.id !== W.id
                                                          ),
                                                          a =
                                                            e.length > 0
                                                              ? e[0].id
                                                              : null;
                                                        Y({ ...W, host: a });
                                                      } else
                                                        Y({ ...W, host: null });
                                                    },
                                                  }),
                                                ],
                                              }),
                                              null !== W.host &&
                                                (0, s.jsxs)("select", {
                                                  className:
                                                    "select select-bordered w-full",
                                                  value: W.host,
                                                  onChange: (e) =>
                                                    Y({
                                                      ...W,
                                                      host: Number(
                                                        e.target.value
                                                      ),
                                                    }),
                                                  required: !0,
                                                  children: [
                                                    (0, s.jsx)("option", {
                                                      disabled: !0,
                                                      value: "",
                                                      children: "选择主机",
                                                    }),
                                                    en
                                                      .filter(
                                                        (e) => e.id !== W.id
                                                      )
                                                      .map((e) =>
                                                        (0, s.jsx)(
                                                          "option",
                                                          {
                                                            value: e.id,
                                                            children: e.name,
                                                          },
                                                          e.id
                                                        )
                                                      ),
                                                  ],
                                                }),
                                            ],
                                          }),
                                        ],
                                      })
                                    : (0, s.jsxs)("div", {
                                        className: "space-y-2",
                                        children: [
                                          (0, s.jsx)("select", {
                                            className: "select w-full",
                                            value: W.serverId,
                                            onChange: (e) =>
                                              Y({
                                                ...W,
                                                serverId: Number(
                                                  e.target.value
                                                ),
                                              }),
                                            required: !0,
                                            children: e.map((e) =>
                                              (0, s.jsx)(
                                                "option",
                                                {
                                                  value: e.id,
                                                  children: e.name,
                                                },
                                                e.id
                                              )
                                            ),
                                          }),
                                          (0, s.jsx)("input", {
                                            type: "text",
                                            placeholder: "备注",
                                            className: "input w-full",
                                            value: W.note || "",
                                            onChange: (e) =>
                                              Y({ ...W, note: e.target.value }),
                                          }),
                                          (0, s.jsx)("input", {
                                            type: "number",
                                            placeholder: "端口",
                                            className: "input w-full",
                                            value: W.port,
                                            onChange: (e) =>
                                              Y({
                                                ...W,
                                                port: Number(e.target.value),
                                              }),
                                            min: "0",
                                            max: "65535",
                                            required: !0,
                                          }),
                                        ],
                                      }),
                                  (0, s.jsxs)("div", {
                                    className: "modal-action",
                                    children: [
                                      (0, s.jsx)("button", {
                                        className: "btn",
                                        onClick: em,
                                        "aria-label": "保存已编辑的项目",
                                        children: "保存",
                                      }),
                                      (0, s.jsx)("button", {
                                        className: "btn btn-ghost",
                                        onClick: () => {
                                          var e;
                                          null ==
                                            (e =
                                              document.getElementById(
                                                "edit"
                                              )) || e.close(),
                                            Y(null);
                                        },
                                        "aria-label": "取消编辑项目",
                                        children: "取消",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  (0, s.jsx)("div", {
                    className: "mt-8 space-y-4",
                    role: "list",
                    "aria-label": "服务器列表",
                    children: en.map((e) => {
                      var a;
                      return (0, s.jsxs)(
                        "div",
                        {
                          className: "bg-base-200 p-4 rounded-lg",
                          role: "listitem",
                          "aria-label": "服务器 ".concat(e.name),
                          children: [
                            (0, s.jsxs)("div", {
                              className: "flex items-center gap-2",
                              children: [
                                (0, s.jsx)("button", {
                                  className: "btn btn-ghost btn-xs p-1",
                                  onClick: () => ea(e.id),
                                  "aria-label": A.has(e.id)
                                    ? "收起服务器 ".concat(e.name)
                                    : "展开服务器 ".concat(e.name),
                                  "aria-expanded": A.has(e.id),
                                  children: (0, s.jsx)(h.A, {
                                    className:
                                      "h-4 w-4 transition-transform ".concat(
                                        A.has(e.id) ? "rotate-90" : ""
                                      ),
                                  }),
                                }),
                                (0, s.jsxs)("div", {
                                  className: "flex items-center gap-2 flex-1",
                                  children: [
                                    (0, s.jsx)("div", {
                                      className: "font-bold text-lg",
                                      children: e.name,
                                    }),
                                    (0, s.jsx)("button", {
                                      className:
                                        "btn btn-xs btn-ghost text-primary",
                                      onClick: () => eh(e.id),
                                      "aria-label": "扫描服务器端口 ".concat(
                                        e.name
                                      ),
                                      children: (0, s.jsx)(u.A, { size: 14 }),
                                    }),
                                  ],
                                }),
                                (0, s.jsx)("button", {
                                  className: "btn btn-xs btn-ghost",
                                  onClick: () => {
                                    var a;
                                    Y(e),
                                      null ==
                                        (a = document.getElementById("edit")) ||
                                        a.showModal();
                                  },
                                  "aria-label": "编辑服务器 ".concat(e.name),
                                  children: (0, s.jsx)(p.A, { size: 14 }),
                                }),
                                (0, s.jsx)("button", {
                                  className: "btn btn-xs btn-ghost text-error",
                                  onClick: () => ed(0, e.id),
                                  "aria-label": "删除服务器r ".concat(e.name),
                                  children: (0, s.jsx)(x.A, { size: 14 }),
                                }),
                              ],
                            }),
                            (0, s.jsx)("div", {
                              className: "text-sm opacity-75",
                              children: e.ip,
                            }),
                            A.has(e.id) &&
                              (0, s.jsxs)("div", {
                                className:
                                  "ml-4 mt-2 bg-base-100 rounded-xl p-3 shadow-sm",
                                role: "region",
                                "aria-label": "服务器的端口 ".concat(e.name),
                                children: [
                                  (0, s.jsx)("div", {
                                    className:
                                      "text-xs font-medium mb-2 text-base-content/70",
                                    children: "端口",
                                  }),
                                  (0, s.jsx)("div", {
                                    className:
                                      "grid grid-cols-1 md:grid-cols-2 gap-2",
                                    children: ex(e.ports).map((a) =>
                                      (0, s.jsxs)(
                                        "div",
                                        {
                                          className:
                                            "flex items-center gap-2 p-2 hover:bg-base-200 rounded-lg transition-colors border border-base-300",
                                          role: "listitem",
                                          "aria-label": "端口 "
                                            .concat(a.port)
                                            .concat(
                                              a.note ? ", ".concat(a.note) : ""
                                            ),
                                          children: [
                                            (0, s.jsx)("div", {
                                              className:
                                                "badge badge-neutral w-16 shrink-0 hover:bg-primary hover:text-primary-content cursor-pointer",
                                              onClick: () => {
                                                window.open(
                                                  "http://"
                                                    .concat(e.ip, ":")
                                                    .concat(a.port),
                                                  "_blank"
                                                );
                                              },
                                              "aria-label": "打开端口 ".concat(
                                                a.port
                                              ),
                                              children: a.port,
                                            }),
                                            (0, s.jsx)("span", {
                                              className:
                                                "text-sm flex-1 truncate",
                                              children: a.note,
                                            }),
                                            (0, s.jsxs)("div", {
                                              className: "flex gap-1",
                                              children: [
                                                (0, s.jsx)("button", {
                                                  className:
                                                    "btn btn-xs btn-ghost",
                                                  onClick: () => {
                                                    var e;
                                                    Y(a),
                                                      null ==
                                                        (e =
                                                          document.getElementById(
                                                            "edit"
                                                          )) || e.showModal();
                                                  },
                                                  "aria-label":
                                                    "编辑端口 ".concat(a.port),
                                                  children: (0, s.jsx)(p.A, {
                                                    size: 14,
                                                  }),
                                                }),
                                                (0, s.jsx)("button", {
                                                  className:
                                                    "btn btn-xs btn-ghost text-error",
                                                  onClick: () => ed(2, a.id),
                                                  "aria-label":
                                                    "删除端口 ".concat(a.port),
                                                  children: (0, s.jsx)(x.A, {
                                                    size: 14,
                                                  }),
                                                }),
                                              ],
                                            }),
                                          ],
                                        },
                                        a.id
                                      )
                                    ),
                                  }),
                                ],
                              }),
                            null == (a = ei[e.id])
                              ? void 0
                              : a.map((e) =>
                                  (0, s.jsxs)(
                                    "div",
                                    {
                                      className: "ml-4 mt-4 border-l-2 pl-4",
                                      role: "listitem",
                                      "aria-label": "虚拟机 ".concat(e.name),
                                      children: [
                                        (0, s.jsxs)("div", {
                                          className: "flex items-center gap-2",
                                          children: [
                                            (0, s.jsx)("button", {
                                              className:
                                                "btn btn-ghost btn-xs p-1",
                                              onClick: () => ea(e.id),
                                              "aria-label": A.has(e.id)
                                                ? "收起虚拟机 ".concat(e.name)
                                                : "展开虚拟机 ".concat(e.name),
                                              "aria-expanded": A.has(e.id),
                                              children: (0, s.jsx)(h.A, {
                                                className:
                                                  "h-4 w-4 transition-transform ".concat(
                                                    A.has(e.id)
                                                      ? "rotate-90"
                                                      : ""
                                                  ),
                                              }),
                                            }),
                                            (0, s.jsxs)("div", {
                                              className: "font-medium",
                                              children: [
                                                "\uD83D\uDDA5️ ",
                                                e.name,
                                              ],
                                            }),
                                            (0, s.jsx)("button", {
                                              className:
                                                "btn btn-xs btn-ghost text-primary",
                                              onClick: () => eh(e.id),
                                              "aria-label":
                                                "扫描虚拟机端口 ".concat(
                                                  e.name
                                                ),
                                              children: (0, s.jsx)(u.A, {
                                                size: 14,
                                              }),
                                            }),
                                            (0, s.jsxs)("div", {
                                              className: "ml-auto flex gap-2",
                                              children: [
                                                (0, s.jsx)("button", {
                                                  className:
                                                    "btn btn-xs btn-ghost",
                                                  onClick: () => {
                                                    var a;
                                                    Y(e),
                                                      null ==
                                                        (a =
                                                          document.getElementById(
                                                            "edit"
                                                          )) || a.showModal();
                                                  },
                                                  "aria-label":
                                                    "编辑虚拟机 ".concat(
                                                      e.name
                                                    ),
                                                  children: (0, s.jsx)(p.A, {
                                                    size: 14,
                                                  }),
                                                }),
                                                (0, s.jsx)("button", {
                                                  className:
                                                    "btn btn-xs btn-ghost text-error",
                                                  onClick: () => ed(1, e.id),
                                                  "aria-label":
                                                    "删除虚拟机 ".concat(
                                                      e.name
                                                    ),
                                                  children: (0, s.jsx)(x.A, {
                                                    size: 14,
                                                  }),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, s.jsx)("div", {
                                          className: "text-sm opacity-75",
                                          children: e.ip,
                                        }),
                                        A.has(e.id) &&
                                          (0, s.jsxs)("div", {
                                            className:
                                              "ml-4 mt-2 bg-base-100 rounded-xl p-3 shadow-sm",
                                            role: "region",
                                            "aria-label":
                                              "虚拟机的端口 ".concat(e.name),
                                            children: [
                                              (0, s.jsx)("div", {
                                                className:
                                                  "text-xs font-medium mb-2 text-base-content/70",
                                                children: "端口",
                                              }),
                                              (0, s.jsx)("div", {
                                                className:
                                                  "grid grid-cols-1 md:grid-cols-2 gap-2",
                                                role: "list",
                                                "aria-label":
                                                  "端口列表 ".concat(e.name),
                                                children: ex(e.ports).map((a) =>
                                                  (0, s.jsxs)(
                                                    "div",
                                                    {
                                                      className:
                                                        "flex items-center gap-2 p-2 hover:bg-base-200 rounded-lg transition-colors border border-base-300",
                                                      role: "listitem",
                                                      "aria-label": "端口 "
                                                        .concat(a.port)
                                                        .concat(
                                                          a.note
                                                            ? ", ".concat(
                                                                a.note
                                                              )
                                                            : ""
                                                        ),
                                                      children: [
                                                        (0, s.jsx)("div", {
                                                          className:
                                                            "badge badge-neutral w-16 shrink-0 hover:bg-primary hover:text-primary-content cursor-pointer",
                                                          onClick: () => {
                                                            window.open(
                                                              "http://"
                                                                .concat(
                                                                  e.ip,
                                                                  ":"
                                                                )
                                                                .concat(a.port),
                                                              "_blank"
                                                            );
                                                          },
                                                          "aria-label":
                                                            "打开端口 ".concat(
                                                              a.port
                                                            ),
                                                          children: a.port,
                                                        }),
                                                        (0, s.jsx)("span", {
                                                          className:
                                                            "text-sm flex-1 truncate",
                                                          children: a.note,
                                                        }),
                                                        (0, s.jsxs)("div", {
                                                          className:
                                                            "flex gap-1",
                                                          children: [
                                                            (0, s.jsx)(
                                                              "button",
                                                              {
                                                                className:
                                                                  "btn btn-xs btn-ghost",
                                                                onClick: () => {
                                                                  var e;
                                                                  Y(a),
                                                                    null ==
                                                                      (e =
                                                                        document.getElementById(
                                                                          "edit"
                                                                        )) ||
                                                                      e.showModal();
                                                                },
                                                                "aria-label":
                                                                  "编辑端口 ".concat(
                                                                    a.port
                                                                  ),
                                                                children: (0,
                                                                s.jsx)(p.A, {
                                                                  size: 14,
                                                                }),
                                                              }
                                                            ),
                                                            (0, s.jsx)(
                                                              "button",
                                                              {
                                                                className:
                                                                  "btn btn-xs btn-ghost text-error",
                                                                onClick: () =>
                                                                  ed(2, a.id),
                                                                "aria-label":
                                                                  "删除端口 ".concat(
                                                                    a.port
                                                                  ),
                                                                children: (0,
                                                                s.jsx)(x.A, {
                                                                  size: 14,
                                                                }),
                                                              }
                                                            ),
                                                          ],
                                                        }),
                                                      ],
                                                    },
                                                    a.id
                                                  )
                                                ),
                                              }),
                                            ],
                                          }),
                                      ],
                                    },
                                    e.id
                                  )
                                ),
                          ],
                        },
                        e.id
                      );
                    }),
                  }),
                ],
              }),
            }),
            (0, s.jsx)(v, {}),
          ],
        });
      }
      function y() {
        let e = (0, n.useRouter)(),
          [a, t] = (0, l.useState)(!1),
          [i, o] = (0, l.useState)(!1);
        return ((0, l.useEffect)(() => {
          let a = r.A.get("token");
          a
            ? (async () => {
                try {
                  let e = await b.A.post("/api/auth/validate", { token: a });
                  200 === e.status && o(!0);
                } catch (a) {
                  r.A.remove("token"), e.push("/");
                }
              })()
            : e.push("/"),
            t(!0);
        }, [e]),
        a)
          ? i
            ? (0, s.jsx)(w, {})
            : null
          : (0, s.jsx)("div", {
              className: "flex items-center justify-center h-screen",
              children: (0, s.jsxs)("div", {
                className: "inline-block",
                role: "status",
                "aria-label": "加载中",
                children: [
                  (0, s.jsxs)("svg", {
                    className: "w-6 h-6 stroke-white animate-spin ",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [
                      (0, s.jsx)("g", {
                        "clip-path": "url(#clip0_9023_61563)",
                        children: (0, s.jsx)("path", {
                          d: "M14.6437 2.05426C11.9803 1.2966 9.01686 1.64245 6.50315 3.25548C1.85499 6.23817 0.504864 12.4242 3.48756 17.0724C6.47025 21.7205 12.6563 23.0706 17.3044 20.088C20.4971 18.0393 22.1338 14.4793 21.8792 10.9444",
                          stroke: "stroke-current",
                          "stroke-width": "1.4",
                          "stroke-linecap": "round",
                          className: "my-path",
                        }),
                      }),
                      (0, s.jsx)("defs", {
                        children: (0, s.jsx)("clipPath", {
                          id: "clip0_9023_61563",
                          children: (0, s.jsx)("rect", {
                            width: "24",
                            height: "24",
                            fill: "white",
                          }),
                        }),
                      }),
                    ],
                  }),
                  (0, s.jsx)("span", {
                    className: "sr-only",
                    children: "加载中...",
                  }),
                ],
              }),
            });
      }
    },
    8431: (e, a, t) => {
      "use strict";
      t.d(a, { A: () => r });
      var s = t(5155),
        l = t(2115);
      function r(e) {
        let { message: a, show: t, onClose: r } = e;
        return ((0, l.useEffect)(() => {
          if (t) {
            let e = setTimeout(() => {
              r();
            }, 5e3);
            return () => clearTimeout(e);
          }
        }, [t, r]),
        t)
          ? (0, s.jsx)("div", {
              className: "toast toast-end",
              children: (0, s.jsxs)("div", {
                className: "alert alert-error alert-soft",
                children: [
                  (0, s.jsx)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    className: "h-6 w-6 shrink-0 stroke-current",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    children: (0, s.jsx)("path", {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: "2",
                      d: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z",
                    }),
                  }),
                  (0, s.jsxs)("div", {
                    children: [
                      (0, s.jsx)("span", {
                        className: "font-bold",
                        children: "错误: ",
                      }),
                      (0, s.jsx)("span", { children: a }),
                    ],
                  }),
                ],
              }),
            })
          : null;
      }
    },
  },
  (e) => {
    var a = (a) => e((e.s = a));
    e.O(0, [536, 263, 441, 684, 358], () => a(70)), (_N_E = e.O());
  },
]);
