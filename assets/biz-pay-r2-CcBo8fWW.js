import {
    em as Xt,
    bT as Sa,
    eK as Qo,
    p as Yt,
    eL as ua,
    aP as ve,
    eM as Jo,
    h as In,
    J as ws,
    d8 as Nt,
    eN as pt,
    dd as Vt,
    eO as Xo,
    eP as Cs,
    eQ as Zo,
    bz as xa,
    aK as el,
    e as Ye,
    eR as $s,
    eS as tl,
    D as Le,
    $ as Lt,
    eT as al,
    eU as nl,
    eV as Is,
    a0 as $e,
    aN as Ts,
    c as kt,
    bg as Tn,
    Q as ht,
    g as We,
    M as re,
    eW as As,
    eX as ks,
    eY as ls,
    aH as sl,
    eZ as ol,
    bA as fn,
    dZ as Ss,
    m as Xe,
    e_ as _n,
    t as An,
    e$ as Zt,
    P as kn,
    aW as qt,
    bo as ll,
    O as q,
    aM as rt,
    f0 as Sn,
    e7 as il,
    de as xn,
    bi as He,
    f1 as xs,
    bH as qe,
    f2 as Ls,
    f3 as Ns,
    _ as oa,
    b0 as Ps,
    S as et,
    f4 as Rs,
    f5 as Pa,
    f6 as Ln,
    f7 as Ua,
    f8 as Vs,
    f9 as Bt,
    d4 as La,
    fa as is,
    y as Na,
    fb as wn,
    s as ha,
    fc as rl,
    fd as ot,
    fe as Ms,
    ff as ul,
    fg as cl,
    fh as dl,
    fi as ml,
    fj as pl,
    fk as rs,
    br as Ka,
    fl,
    fm as hl,
    fn as vl,
    fo as bl,
    fp as gl,
    fq as Mt,
    U as Ot,
    fr as yl,
    fs as Qa,
    aA as Os,
    ft as _l,
    fu as Es,
    fv as wl,
    bP as va,
    fw as Ds,
    fx as hn,
    fy as Cl,
    ae as Bs,
    as as Fa,
    bC as Ja,
    bD as Qt,
    dy as Nn,
    fz as Xa,
    fA as Pn,
    fB as Za,
    fC as ma,
    bZ as Ht,
    fD as us,
    fE as Hs,
    bR as Rn,
    fF as $l,
    aT as Il,
    aU as Tl,
    b as Vn,
    aV as Al,
    fG as kl,
    fH as Sl,
    fI as xl,
    bn as Ll,
    fJ as Nl,
    fK as Mn,
    aQ as On,
    fL as En,
    fM as Pl,
    fN as Rl,
    i as Vl,
    fO as Ml,
    fP as Dn,
    fQ as Ol,
    fR as Ws,
    fS as El,
    e1 as Dl,
    fT as Us,
    fU as Bl,
    fV as cs,
    fW as Fs,
    fX as Hl
} from "./index-r2-CNR0MqWA.js";
import {
    f as I,
    ai as De,
    Z as Aa,
    g as F,
    i as lt,
    k as Wl,
    l as zt,
    d as G,
    a_ as Se,
    a$ as ct,
    s as _,
    o as c,
    a as i,
    w as b,
    F as ee,
    G as fe,
    c as N,
    u as e,
    a5 as Tt,
    L as H,
    E as S,
    v as r,
    a3 as At,
    x as Q,
    t,
    z as yt,
    a4 as Z,
    a7 as Ul,
    O as Wt,
    Y as ba,
    K as ae,
    aj as pa,
    aS as Fl,
    b0 as jl,
    H as Ra,
    ag as it,
    ac as Ut,
    b1 as js,
    m as la,
    e as ia,
    n as Gs,
    p as ds,
    aH as ga,
    b2 as Gl,
    U as Bn,
    C as ja,
    b3 as Hn,
    al as Jt,
    I as ce,
    a6 as en,
    aJ as tn,
    y as Et,
    r as Va,
    A as Dt,
    b as Pe,
    b4 as zl,
    V as ql,
    h as ut,
    B as Ft,
    W as Yl,
    X as an,
    b5 as zs,
    M as qs,
    b6 as vn,
    J as Kl,
    P as Cn,
    b7 as Ql,
    j as Wn,
    ae as Jl,
    ao as nn,
    ap as sn,
    aq as Xl,
    aP as Zl,
    aw as ea,
    av as ta,
    az as Pt,
    aA as ft,
    aB as jt,
    aO as Un,
    ar as Fn,
    b8 as jn,
    as as Ma,
    at as Oa,
    b9 as Ys,
    ba as Ks,
    bb as ms,
    aQ as ei,
    q as Qs,
    aC as Js,
    ay as da,
    bc as ti,
    bd as ai,
    be as ni,
    bf as si
} from "./vendor_modules-r2-C-DYaFZY.js";
const ps = {
        needPhone: {
            name: "phone",
            label: "walletNumber",
            placeholder: "enterWalletNumber",
            errorText: "invalidWalletNumber",
            type: "phone",
            rule: {}
        },
        needEmail: {
            name: "email",
            label: "email",
            placeholder: "tipEmail",
            errorText: "invalidEmail",
            type: "email",
            rule: {
                maxlength: 64
            }
        },
        needRealName: {
            name: "realName",
            label: "name",
            placeholder: "tipName",
            errorText: "invalidName",
            type: "text",
            rule: {
                maxlength: Xt
            }
        }
    },
    oi = (a = {}) => Object.keys(ps).flatMap(l => a[l] ? [{ ...ps[l]
    }] : []),
    fs = I("0.00"),
    Xs = I(""),
    li = I(!1),
    hs = I(!1),
    Ga = I(!1),
    Zs = (a, l) => {
        const s = {
            CPF: "cpf",
            REALNAME: "realName"
        };
        ua.value = a.map(o => s[o]), ve.push("/bindCPF/".concat(l))
    },
    ii = Sa(async (a = Xs.value, l = !0) => {
        if (a) {
            hs.value = !0;
            try {
                const s = await Qo(a);
                fs.value = Yt(s.balance || 0);
                const o = {
                    FAIL: () => {
                        Ga.value = !1, l && Zs(s.msg, "THREE_PARTY_WALLET")
                    },
                    SUCCESS: () => {
                        Ga.value = !0
                    }
                };
                s.code && s.code in o && o[s.code]()
            } catch (s) {
                fs.value = "0.00"
            } finally {
                hs.value = !1
            }
        }
    }, 300),
    ri = a => {
        In().isIOS ? location.href = a : ws(a, "OPEN_URL")
    },
    ui = Sa(async (a = Xs.value) => {
        if (!a) return;
        const l = await Jo(a),
            s = {
                FAIL: () => Zs(l.msg, "enterWallet"),
                SUCCESS: () => {
                    ri(l.hallUrl)
                }
            };
        l.code && l.code in s && s[l.code]()
    }, 300),
    eo = async (a, l) => {
        var p, h, v;
        const s = Nt();
        s.channelId = a;
        const {
            channelMap: o,
            bankMap: u,
            bankCode: n
        } = De(s);
        if (pt.emit("recharge/channel-changed", {
                currentChannel: o.value.get(a)
            }), Vt.processMode === "THREE_PARTY_WALLET") return;
        s.bankCode = "";
        let d = "",
            m = u.value.get(a) || [];
        if (m.length && (d = ((p = m.find(y => y.code === n.value)) == null ? void 0 : p.code) || m[0].code), s.bankList = m, s.bankCode = d, u.value.has(a)) return;
        let f = l;
        if (!f && o.value.has(a)) {
            const y = o.value.get(a);
            f = y == null ? void 0 : y.allowBankCode
        }
        if (f) {
            const y = await Xo({
                    bankCodes: f.split(",")
                }),
                g = (h = y == null ? void 0 : y.bankList) == null ? void 0 : h.map(w => Cs(w, ["name", "id", "logo", "code"]));
            s.bankList = g, s.bankCode = ((v = g.find(w => w.code === n.value)) == null ? void 0 : v.code) || g[0].code, u.value.set(a, g)
        }
    },
    ci = (a, l) => {
        var m;
        const s = Nt(),
            {
                isNoCycle: o
            } = De(s);
        s.bankList = [], s.bankCode = "";
        const u = () => {
                s.channelId = 0, s.channelList = []
            },
            n = async f => {
                s.channelLoading = !0;
                try {
                    const p = await Zo({
                        payTypeSubId: f
                    });
                    if (!p.length) return u();
                    const {
                        channelId: h,
                        allowBankCode: v
                    } = p[0];
                    s.channelId = h;
                    const y = [];
                    p.forEach(g => {
                        const {
                            tagValue: w,
                            tags: C,
                            channelId: x,
                            channelName: $
                        } = g, A = C !== "NOTHING" ? C == "GIVE_AWAY" ? "+".concat(xa(Number(w), 2), "%") : el("tags.".concat(C)) : "";
                        y.push({
                            id: x,
                            name: $,
                            tagValue: A
                        }), s.channelMap.set(g.channelId, { ...g
                        })
                    }), s.channelList = y, eo(h, v)
                } finally {
                    s.channelLoading = !1
                }
            },
            d = {
                TRANSFER: () => {
                    n(a)
                },
                THREE_PARTY_PAYMENT: () => {
                    if (o.value) {
                        n(a);
                        return
                    }
                    u()
                }
            };
        (m = d[l]) == null || m.call(d)
    },
    di = (a, l) => {
        if (!(l != null && l.byDevice)) return a;
        const s = In();
        return s.isIOS || s.os === "Mac OS" || s.isIOSApp ? /Chrome/i.test(s.browser) && !/WebView/i.test(s.browser) ? l.iosChrome : l.iosSafari : l.android
    },
    Gn = (a, l, s) => {
        const o = In(),
            u = a.startsWith("{"),
            n = di(l, s),
            d = p => (o.isIOS ? location.href = p : ws(p, "OPEN_URL"), {
                url: "",
                isQRCode: !1,
                isRedirect: !0
            }),
            m = p => {
                const h = p.startsWith("http");
                return {
                    isQRCode: !h,
                    url: h ? p : "",
                    isRedirect: !1
                }
            };
        return {
            json: () => {
                const p = JSON.parse(a);
                return (n || p.redirectType) === "REDIRECT" ? d(p.payUrl) : m(p.payUrl)
            },
            plain: () => n === "REDIRECT" ? d(a) : m(a)
        }[u ? "json" : "plain"]()
    },
    mi = (a, l) => {
        const s = Nt(),
            o = Ye(),
            {
                channelId: u,
                channelMap: n
            } = De(s),
            d = p => {
                var g, w;
                const h = Lt(p.createTime, "YYYY-MM-DD HH:mm:ss"),
                    v = Lt(p.expireTime).unix() - Aa().unix();
                s.orderNo = p.orderNo, s.orderInfo = { ...s.orderInfo,
                    orderNo: p.orderNo,
                    status: "BE_PAID",
                    createTime: h,
                    expireTime: v,
                    isTransfer: !1
                };
                const y = Gn(p.payUrl, p.redirectType, p.deviceRedirectConfig);
                s.thirdUrl = y == null ? void 0 : y.url, s.isQRCode = y.isQRCode, y.isRedirect && ((g = o.tenantInfo) == null ? void 0 : g.code) === "BD" && (s.isOpenOrderInfoModal = !0), (w = l == null ? void 0 : l.THREE_PARTY_PAYMENT) == null || w.call(l, p)
            },
            f = {
                THREE_PARTY_PAYMENT: d,
                TRANSFER: p => {
                    var w;
                    const {
                        transferRealName: h,
                        transferCompany: v,
                        transferAccount: y,
                        qrCodeUrl: g
                    } = n.value.get(u.value);
                    s.orderInfo = { ...s.orderInfo,
                        transferRealName: h,
                        transferCompany: v,
                        transferAccount: y,
                        qrCodeUrl: g,
                        voucher: "",
                        isTransfer: !0,
                        payerRealName: "",
                        transferVoucher: "",
                        payerName: "",
                        status: "BE_PAID"
                    }, (w = l == null ? void 0 : l.TRANSFER) == null || w.call(l, p), s.isOpenOrderModal = !0
                },
                THREE_PARTY_WALLET: d
            };
        s.QRCodeInfo.amount = a, s.orderInfo.amount = "".concat(Number(a) * 100), $s(f[Vt.processMode])
    },
    pi = async () => {
        const a = Nt(),
            l = Ye(),
            {
                transferConfig: s,
                orderInfo: o
            } = De(a);
        if (o.value.isTransfer) {
            if (s.value.transferNameRequired === "ON" && !o.value.payerName) return Le("depositWithdrawal.000032"), !1;
            if (!o.value.voucher) return Le("depositWithdrawal.000028"), !1;
            await al({
                tenantId: Number(l.tenantId),
                orderNo: a.orderInfo.orderNo,
                transferVoucher: a.orderInfo.voucher,
                payerRealName: a.orderInfo.payerName
            })
        }
        const u = await nl({
            orderNo: a.orderInfo.orderNo
        });
        return u && "status" in u ? (Le("status.SUCCESS"), !0) : !1
    },
    to = async () => {
        var o, u;
        const a = Nt(),
            l = Ye(),
            s = await tl({
                orderNo: a.orderNo
            });
        if (s && "message" in s) return Le((o = s.message) != null ? o : ""), !1;
        if (s && "payUrl" in s) {
            a.orderInfo = { ...a.orderInfo,
                createTime: Lt(s.createTime, "YYYY-MM-DD HH:mm:ss"),
                expireTime: Lt(s.expireTime).unix() - Aa().unix()
            };
            const n = await Gn(s.payUrl, s.redirectType, s.deviceRedirectConfig);
            return a.isQRCode = n.isQRCode, a.thirdUrl = n.url, n.isRedirect && ((u = l.tenantInfo) == null ? void 0 : u.code) === "BD" && (a.isOpenOrderInfoModal = !0), n.isQRCode && (console.log(Lt(s.expireTime).unix() - Lt(s.createTime).unix(), "result"), a.QRCodeInfo = {
                QRCode: s.payUrl,
                orderNo: s.orderNo,
                expireTime: Aa(s.expireTime).diff(Aa(s.createTime), "s"),
                createTime: Lt(s.createTime, "YYYY-MM-DD HH:mm:ss"),
                amount: "".concat(Number(a.orderInfo.amount) / 100)
            }), !0
        }
        return !1
    },
    fi = (a, l, s) => a >= l && a <= s,
    hi = a => Number.isInteger(a),
    vi = (a, l, s) => {
        const o = Number(a);
        return !a || Number.isNaN(o) ? {
            isValid: !1,
            message: "toast.invalidInputAmount"
        } : fi(o, l, s) ? hi(o) ? {
            isValid: !0,
            amount: o
        } : {
            isValid: !1,
            message: "toast.0001"
        } : {
            isValid: !1,
            message: "toast.invalidInputAmount"
        }
    },
    bi = a => ({
        amount: a.amount * 100,
        participateReward: a.isParticipate,
        payTypeSubId: a.subTabId,
        processMode: a.processMode
    }),
    gi = a => a.isParticipate && a.rechargeRewardInfo ? {
        extend: {
            activityId: a.rechargeRewardInfo.id,
            activityType: a.rechargeRewardInfo.type,
            type: "activity"
        }
    } : null,
    yi = a => {
        const l = {};
        return a.channelId && (l.payChannelId = a.channelId), a.isSelectedChannel && a.hasBankList && a.bankCode && (l.bankCode = a.bankCode), l
    },
    _i = (a, l = ["bankCode"]) => {
        const s = { ...a
        };
        return l.forEach(o => {
            s[o] || delete s[o]
        }), s
    },
    wi = a => {
        const l = bi({
                amount: a.amount,
                isParticipate: a.isParticipate,
                subTabId: a.subTabId,
                processMode: a.processMode
            }),
            s = gi({
                isParticipate: a.isParticipate,
                rechargeRewardInfo: a.rechargeRewardInfo
            }),
            o = yi({
                channelId: a.channelId,
                bankCode: a.bankCode,
                isSelectedChannel: a.isSelectedChannel,
                hasBankList: a.hasBankList
            });
        let u = { ...l,
            ...o
        };
        return s ? u = { ...u,
            ...s
        } : delete u.extend, _i(u)
    };
let Ea = null;
const Ci = 60 * 1e3,
    ao = async () => {
        const a = Date.now();
        if (Ea && a - Ea.timestamp < Ci) return Ea.data;
        const l = await Is();
        return Ea = {
            data: l,
            timestamp: a
        }, l
    },
    $i = (a, l) => {
        var w, C;
        const {
            limitType: s,
            timesType: o,
            times: u,
            payAmountLimit: n,
            minAmount: d,
            maxAmount: m
        } = l, {
            rechargeCount: f,
            historicalPay: p,
            amount: h
        } = a;
        if (s === "NO_LIMIT") return !0;
        const v = () => (o === ">" ? f > u : f < u) && p >= n,
            y = () => h >= d / 100 && h <= m / 100,
            g = {
                ANY_ONE: () => v() || y(),
                ALL_MATCH: () => v() && y()
            };
        return (C = (w = g[s]) == null ? void 0 : w.call(g)) != null ? C : !1
    },
    Ii = async (a, l, s) => {
        try {
            const o = JSON.parse(s),
                {
                    historicalPay: u,
                    rechargeCount: n
                } = await ao(),
                d = $i({
                    rechargeCount: n,
                    historicalPay: u,
                    amount: l
                }, o);
            return a.filter(m => m.isNative ? d : !0)
        } catch (o) {
            return console.error("Failed to check native pay:", o), a
        }
    },
    Ti = async a => {
        const {
            subTabList: l,
            amount: s,
            nativePayConfig: o,
            onSuccess: u
        } = a, n = await Ii(l, s, o);
        n.length ? u(n) : Le("depositWithdrawal.000037")
    },
    Ai = (a, l) => !a && l,
    ki = {
        NOTHING: () => "",
        GIVE_AWAY: a => "+".concat(xa(Number(a), 2), "%"),
        RECOMMEND: (a, l) => l ? "" : "recommend"
    },
    no = (a, l, s, o = !1) => {
        const u = ki[a];
        if (u) {
            const n = u(l, o, s);
            return n === "recommend" ? s("tags.".concat(a)) : n
        }
        return s("tags.".concat(a))
    },
    Si = (a, l) => {
        const s = [],
            o = {
                RECOMMEND: "img/recharge/best.svg"
            };
        return o[a] && s.push($e(o[a])), l && s.push($e("img/recharge/hot.svg")), s
    },
    xi = a => {
        const {
            payTypeSubList: l,
            isWeightCycle: s,
            t: o,
            parentId: u
        } = a;
        l.sort((d, m) => m.sort - d.sort);
        const n = [];
        return l.forEach(d => {
            const {
                showName: m,
                id: f,
                tags: p,
                tagValue: h,
                icon: v,
                isHot: y,
                isNative: g
            } = d, w = no(p, h, o, s);
            n.push({
                id: f,
                name: m,
                tagValue: w,
                icon: v,
                isNative: !!g,
                tags: Si(p, !!y),
                ...u != null && {
                    parentId: u
                }
            })
        }), n
    },
    so = (a, l, s, o) => xi({
        payTypeSubList: a,
        isWeightCycle: l,
        t: s,
        parentId: o
    }),
    Li = (a, l, s) => {
        a.sort((u, n) => n.sort - u.sort);
        const o = a.reduce((u, n) => (u.push(...so(n.payTypeSubList, l, s, n.id)), u), []);
        return console.log(o, "list"), o
    },
    oo = () => {
        const a = ve.currentRoute,
            l = Ts(),
            s = kt(),
            o = Ye(),
            u = Tn(),
            n = Nt(),
            d = I(-1),
            m = I([]),
            f = I(-1),
            p = I([]),
            h = I([]);
        let v = [];
        const y = I([]),
            g = I(0),
            w = I(0),
            C = I(!1),
            x = I(!1),
            $ = I(!1),
            A = I(""),
            E = I(""),
            P = I(0),
            k = I(0),
            R = I(""),
            W = I(""),
            M = I(!1),
            V = I(!1),
            T = I([]),
            L = I(!1),
            X = I(!1);
        let U = "",
            O = [],
            B = {};
        const oe = new Map,
            ue = new Map;
        let ke = !1;
        const {
            t: Ie
        } = ht();
        let Re = 0;
        const Ke = I(!1),
            {
                theme: Ue
            } = We();
        let ge = {};
        const ye = I([]),
            {
                QRCodeInfo: Be,
                isNoCycle: Ne,
                channelId: Me,
                channelList: Ze,
                channelLoading: D,
                bankList: Y,
                bankCode: _e,
                thirdUrl: ie,
                isQRCode: le,
                orderNo: Oe,
                isOpenOrderModal: he,
                isOpenOrderInfoModal: Te,
                isFromActivity: me
            } = De(n),
            Fe = F(() => {
                var z;
                return ((z = o.tenantInfo) == null ? void 0 : z.code) === "BD"
            }),
            we = F(() => !!ie.value && !Fe.value || le.value),
            _t = F(() => a.value.meta.hasBottomTab),
            at = F(() => a.value.meta.hasBottomTab === void 0 ? !1 : !a.value.meta.hasBottomTab),
            nt = F(() => "".concat(re(w.value, {
                fixed: 0
            }), " - ").concat(re(g.value, {
                fixed: 0
            }))),
            vt = F(() => {
                var z;
                return (z = o.tenantInfo) == null ? void 0 : z.merchantCy
            }),
            Rt = F(() => l.homeGames),
            {
                rechargeRatio: j,
                isVirtualCurrency: te,
                isOnlyPayTypeSub: ne
            } = De(o),
            Ce = I([]),
            Qe = I(!1),
            {
                rewardType: je,
                rewardPayParams: st,
                isShowDoubleReward: K
            } = As(),
            {
                afterRechargeRewardPayParams: J,
                isRechargeClaim: xe
            } = ks(),
            wt = F(() => {
                var z;
                return !!je.value || !!((z = J == null ? void 0 : J.value) != null && z.rewardType)
            }),
            Gt = F(() => {
                var Ae;
                const z = {
                        wallet: Ga.value ? Ie("label.depositNow") : Ie("viewsAssets.000004"),
                        default: Ie("label.depositNow")
                    },
                    de = Number(E.value) < Number(w.value),
                    se = {
                        wallet: Ga.value ? de : !1,
                        default: de
                    },
                    be = (Ae = oe.get(d.value)) == null ? void 0 : Ae.name,
                    pe = !L.value && !ue.has(f.value);
                return {
                    btnText: z[be] || z.default,
                    disabled: pe || (be in se ? se[be] : de)
                }
            }),
            Ct = F(() => Vt.processMode === "TRANSFER" ? !0 : Ne.value),
            dt = (z, de) => fn(z) / 100 * _n(de),
            tt = (z = Number(E.value), de = C.value) => {
                var be;
                let se = 0;
                if (!z) {
                    W.value = "", P.value = 0, k.value = Xe(se);
                    return
                }
                if (de) {
                    const pe = O.findLast(Je => z >= Je.amount);
                    if (!pe) {
                        P.value = 0, W.value = "", k.value = Xe(se);
                        return
                    }
                    const {
                        rate: Ae,
                        amount: Ve,
                        betMultiple: Ge
                    } = pe;
                    se = Ae / 100 * _n(Ve), P.value = Ae, W.value = Ie("viewsTabbar.rechargeCenter1", {
                        multiple: Ge
                    }), k.value = Xe(se);
                    return
                }
                if (Ce.value.length) {
                    const pe = Ce.value.findLast(Ae => z >= Xe(Ae.conditionAmount));
                    k.value = pe ? Xe(pe.rewardAmount) : 0, M.value = !!pe;
                    return
                }
                if (W.value = "", P.value = 0, z >= w.value && f.value !== -1) {
                    const {
                        discountRatio: pe
                    } = ue.get(f.value);
                    if (se = dt(pe, z), Qe.value && Ne.value) {
                        const Ae = (be = ge == null ? void 0 : ge.discountRatio) != null ? be : 0;
                        se += dt(Ae, z)
                    }
                }
                k.value = Xe(se)
            };
        lt(() => E.value, z => {
            const de = Number(z);
            tt(de)
        });
        const Ee = z => {
                if (!$.value || !E.value) return;
                z.find(se => Number(se.amount) === Number(E.value)) || (E.value = "")
            },
            bt = async (z = Number(E.value), de = C.value) => {
                var Ve, Ge;
                if (de) {
                    T.value = O, M.value = !0, tt(z, de);
                    return
                }
                const se = {
                        weightCycle: (Ve = oe.get(d.value)) == null ? void 0 : Ve.fixedAmount,
                        channel: ge == null ? void 0 : ge.fixedAmount,
                        default: (Ge = ue.get(f.value)) == null ? void 0 : Ge.fixedAmount
                    },
                    be = Ne.value ? "channel" : L.value ? "weightCycle" : "default",
                    pe = se[be],
                    Ae = () => {
                        var Je;
                        return Qe.value && Ne.value && (Je = ge == null ? void 0 : ge.discountRatio) != null ? Je : 0
                    };
                if (f.value !== -1 && !Ce.value.length) {
                    const Je = ue.get(f.value).discountRatio || Ae();
                    M.value = Je > 0
                }
                T.value = ((pe == null ? void 0 : pe.split(",").map(Je => ({
                    amount: be === "channel" ? Number(Je) / 100 : Number(Je)
                }))) || []).map(Je => {
                    const xt = Ce.value.findLast(gt => Je.amount >= gt.conditionAmount / 100);
                    return xt ? { ...Je,
                        bonus: fn(xt.rewardAmount)
                    } : Je
                }), Ee(T.value), tt(z, de)
            },
            St = ({
                maxAmount: z,
                minAmount: de,
                isInputAmount: se
            }) => {
                g.value = z / 100, w.value = de / 100, $.value = !se
            },
            mt = z => {
                const {
                    moneyType: de,
                    maxAmount: se,
                    minAmount: be,
                    payMethodConfig: pe
                } = z.currentChannel;
                ge = z.currentChannel;
                const Ae = de !== "FIXED";
                let Ve = {};
                try {
                    pe && (Ve = JSON.parse(pe))
                } catch (Ge) {
                    console.warn("[recharge] payMethodConfig parse failed", Ge)
                }
                ye.value = oi(Ve), St({
                    maxAmount: se,
                    minAmount: be,
                    isInputAmount: Ae
                }), bt()
            };
        pt.on("recharge/channel-changed", mt), Wl(() => pt.off("recharge/channel-changed", mt));
        const $t = z => {
                if (Ct.value && D.value) return;
                const {
                    id: de,
                    isInputAmount: se,
                    processMode: be,
                    description: pe,
                    maxAmount: Ae,
                    minAmount: Ve
                } = ue.get(z);
                f.value = de, n.subTypeId = de, L.value || St({
                    maxAmount: Ae,
                    minAmount: Ve,
                    isInputAmount: se
                }), A.value = pe, li.value = be === "THREE_PARTY_WALLET", Vt.processMode = be, ci(de, be), !Ne.value && bt()
            },
            na = z => {
                const de = {
                    single: () => z[0].id,
                    found: be => be.id,
                    default: () => z[0].id
                };
                if (z.length === 1) return de.single();
                const se = z.find(be => be.id === n.subTypeId);
                return se ? de.found(se) : de.default()
            },
            ss = z => {
                d.value = z, n.typeId = z;
                const {
                    payTypeSubList: de,
                    isInputAmount: se,
                    maxAmount: be,
                    minAmount: pe
                } = oe.get(z);
                p.value = so(de, L.value, Ie), v = sl(p.value), L.value ? (St({
                    maxAmount: be,
                    minAmount: pe,
                    isInputAmount: se
                }), bt()) : $t(na(p.value))
            },
            Bo = (z, de) => {
                const se = [],
                    be = new Map(z.map(pe => [pe.gameType, pe]));
                return de.forEach(pe => {
                    var Ve;
                    const Ae = be.get(pe.gameType);
                    if (Ae) {
                        const Ge = Ae == null ? void 0 : Ae.gameType;
                        let Je = new Map((Ve = Ae.platformList) == null ? void 0 : Ve.map(xt => [xt.id, xt.name]));
                        pe.platformData.forEach(xt => {
                            const gt = Je.get(xt.platformId);
                            gt && se.push("".concat(gt).concat(ll(Ge)))
                        })
                    }
                }), se
            };
        lt(() => a.value.path, async z => {
            var de;
            if (z == "/main/entrar" || z === "/recharge/apply") {
                E.value = "", n.bankMap.clear(), await o.getTenantInfo(), l.getHomeGames(), s.getUser();
                const se = await o.getPayList();
                B = se == null ? void 0 : se.rechargeRewardInfo, Ce.value = (de = se == null ? void 0 : se.firstRechargeRewardLevels) != null ? de : [];
                const be = se == null ? void 0 : se.tenantPayTypeList;
                U = se == null ? void 0 : se.nativePayConfig, L.value = (se == null ? void 0 : se.rechargeMode) === "WeightCycle", Qe.value = (se == null ? void 0 : se.channelDiscountSwitch) === "ON";
                const pe = [];
                if (qt(B)) x.value = !1;
                else {
                    const {
                        rewardRate: Ve,
                        id: Ge,
                        isJumpDetail: Je,
                        bannerUrl: xt,
                        auditLimitGame: gt,
                        imageType: pn
                    } = B;
                    O = Ve.map(sa => ({
                        amount: Xe(sa.amount),
                        rate: fn(sa.rate),
                        betMultiple: sa.betMultiple
                    })), R.value = xt, x.value = !0, ke = Je, Re = Ge, Ke.value = pn === "DEFAULT", qt(gt) || "status" in gt && "limitData" in gt && (gt.status === "OFF" || qt(gt.limitData) ? y.value = [] : y.value = Bo(Rt.value, gt.limitData))
                }
                qt(be) || (oe.clear(), ue.clear(), be.forEach(Ve => {
                    const {
                        id: Ge,
                        name: Je,
                        tags: xt,
                        tagValue: gt
                    } = Ve;
                    oe.set(Ge, Ve);
                    const pn = no(xt, gt, Ie);
                    pe.push({
                        id: Ge,
                        name: Je,
                        tagValue: pn
                    }), Ve.payTypeSubList.forEach(sa => {
                        ue.set(sa.id, sa)
                    })
                })), m.value = pe;
                const Ae = oe.has(n.typeId) ? n.typeId : pe[0].id;
                ss(Ae), ne.value && (h.value = Li(be, L.value, Ie))
            }
        }, {
            immediate: !0
        });

        function Ho() {
            ve.push("/rechargeRecord")
        }
        const Wo = z => {
                if (z.detail.value > g.value) {
                    setTimeout(() => {
                        E.value = g.value.toString()
                    }, 0);
                    return
                }
                if (z.detail.value <= 0) {
                    setTimeout(() => {
                        E.value = ""
                    }, 0);
                    return
                }
                E.value = z.detail.value
            },
            Uo = z => {
                var de;
                E.value = z.amount.toString(), Ce.value.length && (k.value = (de = z.bonus) != null ? de : 0, M.value = !!z.bonus)
            },
            Fo = z => {
                const de = z.detail.checked;
                bt(Number(E.value), de), Ee(T.value)
            },
            jo = () => {
                ke && ve.push({
                    path: "/activity/RechargeReward/".concat(Re)
                })
            },
            Go = z => {
                Oe.value === z.orderNo && An({
                    type: kn.TIPS,
                    msg: Ie("popup.tips15"),
                    leftBtnText: Ie("main.confirm"),
                    leftBtnCallback: Zt
                })
            },
            os = z => {
                Go(z), u.APKTaskPopupTime = "Recharge"
            },
            zo = () => {
                V.value = !0, ls.value = !1, s.isRechargeing = !0, pt.on("user/pay-success", os)
            },
            mn = () => {
                V.value = !1, n.thirdUrl = "", n.isQRCode = !1, s.isRechargeing = !1, pt.off("user/pay-success", os)
            },
            qo = () => {
                if (console.error("customBack", K.value, xe.value), K.value || xe.value) {
                    ve.push("/main/inicio");
                    return
                }
                if (V.value) {
                    mn();
                    return
                }
                ol()
            },
            Yo = () => {
                var se, be, pe, Ae;
                if (!ye.value.some(Ve => Ve.name === "phone")) return !0;
                const z = (pe = (be = (se = Vt.userPayInfoList) == null ? void 0 : se.find(Ve => Ve.code === "PHONE")) == null ? void 0 : be.value) != null ? pe : "",
                    de = z.startsWith("0") ? z.slice(1) : z;
                return Ss(de, (Ae = o.tenantInfo) == null ? void 0 : Ae.code, !0) ? !0 : (Le(Ie("hint.invalidWalletNumber")), !1)
            },
            Ko = async (z, de = !1) => {
                var Ve;
                z == null || z.preventDefault();
                const se = vi(E.value, w.value, g.value);
                if (!se.isValid) return Le(se.message);
                if (!Yo()) return;
                const be = se.amount;
                if (Ai(de, L.value)) return Ti({
                    subTabList: v,
                    amount: be,
                    nativePayConfig: U,
                    onSuccess: Ge => {
                        X.value = !0, p.value = Ge, $t(na(Ge))
                    }
                });
                const pe = wi({
                    amount: be,
                    isParticipate: C.value,
                    subTabId: f.value,
                    processMode: ue.get(f.value).processMode,
                    rechargeRewardInfo: C.value ? B : null,
                    channelId: Me.value,
                    bankCode: _e.value,
                    isSelectedChannel: Ct.value,
                    hasBankList: Y.value.length > 0
                });
                if (wt.value) {
                    const Ge = je.value ? st.value : J.value;
                    pe.rewardType = Ge.rewardType, pe.rewardId = Ge.rewardId
                } else delete pe.rewardType, delete pe.rewardId;
                Object.assign(Vt, pe), !C.value && "extend" in Vt && delete Vt.extend;
                const Ae = p.value.find(Ge => Ge.id === f.value);
                n.orderInfo = { ...n.orderInfo,
                    payTypeName: (Ve = Ae == null ? void 0 : Ae.name) != null ? Ve : ""
                }, mi(E.value, {
                    THREE_PARTY_PAYMENT: () => {
                        X.value = !1
                    }
                })
            };
        return lt(ie, async z => {
            if (!z || !Fe.value) return;
            const de = a.value.path;
            de !== "/main/entrar" && de !== "/recharge/apply" || (sessionStorage.setItem("bdPayUrl", z), await ve.push("/recharge/pay"))
        }), zt(z => {
            z.path !== "/recharge/pay" && n.isOpenOrderInfoModal && !n.orderInfoNavigating && (n.orderInfoNavigating = !0, setTimeout(() => {
                n.isOpenOrderInfoModal = !1, n.orderInfoNavigating = !1
            }, 360)), mn(), X.value = !1
        }), {
            isShowThirdParty: we,
            isBDRegion: Fe,
            isHasBottomTab: _t,
            showCloseBtn: at,
            channelLoading: D,
            isParticipate: C,
            thirdUrl: ie,
            tabId: d,
            tabList: m,
            description: A,
            readOnly: $,
            amountInput: E,
            placeholder: nt,
            maxAmount: g,
            minAmount: w,
            subTabList: p,
            subTabId: f,
            channelList: Ze,
            channelId: Me,
            amountList: T,
            isHasBonus: M,
            activityIsOpen: x,
            amountOfGift: k,
            rateOfGift: P,
            bannerUrl: R,
            merchantCy: vt,
            withdrawFlowStr: W,
            limitPlatformList: y,
            btnLoading: ls,
            iframeLoaded: V,
            isOpenOrderModal: he,
            isOpenOrderInfoModal: Te,
            theme: Ue,
            isQRCode: le,
            isSelectedChannel: Ct,
            bankCode: _e,
            isFromActivity: me,
            bankList: Y,
            rechargeRatio: j,
            isVirtualCurrency: te,
            QRCodeInfo: Be,
            payChannelChange: eo,
            amountHandle: Uo,
            iframeCloseHandle: mn,
            recordHandle: Ho,
            mainTabChange: ss,
            amountInputChange: Wo,
            subTabChange: $t,
            handleRechargeActivity: Fo,
            bannerHandle: jo,
            iframeLoadHandle: zo,
            submitForm: Ko,
            transferSuccessCb: () => {
                ve.push("/rechargeRecord")
            },
            bankChange: z => {
                n.bankCode = z
            },
            dismissWeight: z => {
                X.value = z
            },
            isWeightCycle: L,
            isShowWeight: X,
            btnInfo: Gt,
            t: Ie,
            isDefaultBanner: Ke,
            hiddenActivitySwitch: wt,
            customBack: qo,
            isOnlyPayTypeSub: ne,
            subTabListAll: h,
            firstRechargeRewardLevelsList: Ce,
            payConfigData: ye
        }
    },
    Ni = {
        key: 0,
        class: "tag"
    },
    Pi = G({
        __name: "Tab",
        props: Se({
            tabList: {},
            loading: {
                type: Boolean
            },
            activeBgColor: {}
        }, {
            tabId: {
                required: !0
            },
            tabIdModifiers: {}
        }),
        emits: Se(["tabChange", "update:tabId"], ["update:tabId"]),
        setup(a, {
            emit: l
        }) {
            const {
                theme: s
            } = We(), o = l, u = ct(a, "tabId"), n = d => {
                const m = d.detail.value;
                m !== u.value && (o("tabChange", m), o("update:tabId", m))
            };
            return (d, m) => (c(), _("div", {
                class: Q(["pay-list", e(s)])
            }, [i(e(At), {
                value: u.value,
                scrollable: !0,
                mode: "ios",
                onIonChange: n,
                disabled: a.loading
            }, {
                default: b(() => [(c(!0), _(ee, null, fe(a.tabList, f => (c(), N(e(Tt), {
                    value: f.id
                }, {
                    default: b(() => [H(r(f.name) + " ", 1), f.tagValue ? (c(), _("div", Ni, r(f.tagValue), 1)) : S("", !0)]),
                    _: 2
                }, 1032, ["value"]))), 256))]),
                _: 1
            }, 8, ["value", "disabled"])], 2))
        }
    }),
    lo = q(Pi, [
        ["__scopeId", "data-v-0d7aa69e"]
    ]),
    Qy = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: lo
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Ri = {
        class: "text"
    },
    Vi = {
        class: "rate"
    },
    Mi = {
        class: "bottom flex-between"
    },
    Oi = {
        class: "rate"
    },
    Ei = {
        class: "amount"
    },
    Di = G({
        __name: "BannerArea",
        props: {
            bannerUrl: {},
            rateOfGift: {},
            amountOfGift: {},
            merchantCy: {},
            isDefaultBanner: {
                type: Boolean
            }
        },
        emits: ["clickHandle"],
        setup(a, {
            emit: l
        }) {
            const s = l,
                o = () => {
                    s("clickHandle")
                };
            return (u, n) => (c(), _("div", {
                class: "banner",
                style: yt({
                    backgroundImage: 'url("'.concat(a.bannerUrl, '")')
                }),
                onClick: o
            }, [t("p", Ri, [t("span", null, r(u.$t("viewsTabbar.depositLeft")), 1), t("span", Vi, r(" ".concat(e(xa)(a.rateOfGift), "% ")), 1), t("span", null, r(u.$t("viewsTabbar.depositRight")), 1)]), t("p", Mi, [t("span", null, r(u.$t("viewsTabbar.discountReward")), 1), t("span", null, [t("span", Oi, r(e(xa)(a.rateOfGift)) + "%", 1), t("span", Ei, r("".concat(a.merchantCy, " +").concat(e(re)(a.amountOfGift, {
                showSuffix: !0
            }))), 1)])])], 4))
        }
    }),
    io = q(Di, [
        ["__scopeId", "data-v-eec8738b"]
    ]),
    Bi = {
        class: Q(["checkbox-area"])
    },
    Hi = G({
        __name: "ActivitySwitch",
        props: {
            isParticipate: {
                type: Boolean,
                required: !0
            },
            isParticipateModifiers: {}
        },
        emits: Se(["handleSwitch", "update:isParticipate"], ["update:isParticipate"]),
        setup(a, {
            emit: l
        }) {
            const s = l,
                o = ct(a, "isParticipate"),
                u = I(o.value),
                n = d => {
                    let m = d.detail.checked;
                    s("handleSwitch", d), s("update:isParticipate", m)
                };
            return (d, m) => (c(), _("div", Bi, [i(e(Ul), {
                class: "",
                justify: "start",
                "label-placement": "end",
                modelValue: e(u),
                "onUpdate:modelValue": m[0] || (m[0] = f => Z(u) ? u.value = f : null),
                onIonChange: n,
                mode: "md"
            }, {
                default: b(() => [H(r(d.$t("viewsTabbar.rechargeBonus")), 1)]),
                _: 1
            }, 8, ["modelValue"])]))
        }
    }),
    ro = q(Hi, [
        ["__scopeId", "data-v-5e6fd62f"]
    ]),
    Wi = {
        class: "recharge-qr-code-content"
    },
    Ui = {
        class: "recharge-qr-code-detail"
    },
    Fi = {
        class: "qr-area"
    },
    ji = {
        class: "amount"
    },
    Gi = {
        class: "symbol"
    },
    zi = {
        class: "amount-num"
    },
    qi = {
        class: "qr-code"
    },
    Yi = {
        key: 0,
        class: "qr-code-info"
    },
    Ki = {
        class: "code"
    },
    Qi = {
        key: 1,
        class: "count-down"
    },
    Ji = {
        class: "count-down-text"
    },
    Xi = {
        class: "count-down-time"
    },
    Zi = {
        class: "hour"
    },
    er = {
        class: "minute"
    },
    tr = {
        class: "second"
    },
    ar = {
        class: "recharge-order-detail"
    },
    nr = {
        class: "left"
    },
    sr = G({
        __name: "index",
        props: {
            orderNo: {},
            QRCode: {},
            expireTime: {},
            createTime: {},
            amount: {},
            merchantCy: {}
        },
        setup(a) {
            const {
                t: l
            } = ht(), s = a, o = F(() => "QR".concat(s.QRCode.slice(-11))), u = C => typeof C == "string" && /^data:image\/[a-z+]+;base64,/i.test(C.trim()), n = F(() => u(s.QRCode)), d = () => {
                const C = document.createElement("a");
                C.href = s.QRCode, C.download = "qrcode-".concat(s.orderNo || Date.now(), ".png"), document.body.appendChild(C), C.click(), document.body.removeChild(C)
            }, m = F(() => n.value ? {
                label: "toggle.saveqrcode",
                onClick: d
            } : {
                label: "rechargeQR.000009",
                onClick: () => rt(s.QRCode)
            }), f = I("BE_PAID"), p = I([]), h = Sn([], ["MANUALLY-END", "TIMEOUT", "CANCEL", "LIMIT_EXCEEED"]), v = F(() => [{
                name: "".concat(l("rechargeQR.000006")),
                value: l("status.".concat(f.value)),
                statusColor: h(f.value)
            }, {
                name: "".concat(l("rechargeQR.000007")),
                value: s.createTime
            }, {
                name: "".concat(l("rechargeQR.000008")),
                value: s.orderNo,
                isCopy: !0
            }]);
            let y = null,
                g = !1;
            const w = C => {
                if (console.log(C, "expireTime"), !g)
                    if (g = !0, C > 0) {
                        f.value = "BE_PAID";
                        const x = Math.floor(C / 3600),
                            $ = Math.floor(C % 3600 / 60),
                            A = C % 60;
                        p.value = [...[x, $, A].map(E => E.toString().padStart(2, "0"))], y = setTimeout(() => {
                            g = !1, w(C - 1)
                        }, 1e3)
                    } else p.value = [], f.value = "TIMEOUT", clearTimeout(y), g = !0
            };
            return Wt(() => {
                w(s.expireTime)
            }), ba(() => {
                console.log(y, "expireTime"), g = !0, y && (clearTimeout(y), y = null)
            }), (C, x) => (c(), _("div", Wi, [t("ul", Ui, [(c(), _(ee, null, fe(3, $ => t("li", null, [x[3] || (x[3] = t("span", {
                class: "dotted"
            }, null, -1)), H(" " + r(C.$t("rechargeQR.00000".concat($))), 1)])), 64))]), t("div", Fi, [t("div", ji, [t("span", Gi, r(a.merchantCy), 1), t("span", zi, r(e(re)(Number(a.amount), 2)), 1), i(e(ae), {
                class: "copy-icon",
                src: "./first/svg/assets/copy.svg",
                onClick: x[0] || (x[0] = $ => e(rt)(a.amount))
            })]), t("div", qi, [e(n) ? (c(), N(e(pa), {
                key: 0,
                src: a.QRCode
            }, null, 8, ["src"])) : (c(), N(Fl, {
                key: 1,
                value: a.QRCode,
                size: e(il)(9.375),
                margin: 2,
                color: "#000000",
                bgColor: "#FFFFFF"
            }, null, 8, ["value", "size"]))]), t("div", {
                class: "qr-btn",
                onClick: x[1] || (x[1] = (...$) => e(m).onClick && e(m).onClick(...$))
            }, r(C.$t(e(m).label)), 1), e(n) ? S("", !0) : (c(), _("div", Yi, [t("span", null, r(C.$t("rechargeQR.000005")), 1), t("span", Ki, r(e(o)), 1), i(e(ae), {
                class: "copy-icon",
                src: "./first/svg/assets/copy.svg",
                onClick: x[2] || (x[2] = $ => e(rt)(a.QRCode))
            })])), e(p).length > 0 ? (c(), _("div", Qi, [i(e(ae), {
                class: "time-icon",
                icon: e(jl)
            }, null, 8, ["icon"]), t("span", Ji, r(C.$t("rechargeQR.000004")) + ":", 1), t("div", Xi, [t("span", Zi, r(e(p)[0]) + "h", 1), t("span", er, r(e(p)[1]) + "m", 1), t("span", tr, r(e(p)[2]) + "s", 1)])])) : S("", !0)]), t("ul", ar, [(c(!0), _(ee, null, fe(e(v), $ => (c(), _("li", null, [t("span", nr, r($.name), 1), t("span", {
                class: "right",
                style: yt({
                    color: $.statusColor
                })
            }, [H(r($.value) + " ", 1), $.isCopy ? (c(), N(e(ae), {
                key: 0,
                class: "copy-icon ml-1",
                src: "./first/svg/assets/copy.svg",
                onClick: A => e(rt)($.value)
            }, null, 8, ["onClick"])) : S("", !0)], 4)]))), 256))])]))
        }
    }),
    on = q(sr, [
        ["__scopeId", "data-v-02bdc264"]
    ]),
    or = {
        class: "transfer-wrap"
    },
    lr = {
        class: "title-wrap"
    },
    ir = {
        class: "stats-text-area"
    },
    rr = {
        key: 0,
        class: "waiting-text-desc"
    },
    ur = {
        class: "count-down-text"
    },
    cr = {
        class: "count-down-time"
    },
    dr = {
        class: "hour"
    },
    mr = {
        class: "minute"
    },
    pr = {
        class: "second"
    },
    fr = {
        class: "amount-area"
    },
    hr = {
        key: 0,
        class: "amount-desc"
    },
    vr = {
        class: "order-info"
    },
    br = {
        key: 0
    },
    gr = {
        class: "sub-text"
    },
    yr = {
        class: "right-area"
    },
    _r = {
        class: "text"
    },
    wr = {
        key: 1
    },
    Cr = {
        class: "sub-text"
    },
    $r = {
        class: "right-area"
    },
    Ir = {
        class: "text"
    },
    Tr = {
        key: 2
    },
    Ar = {
        class: "sub-text"
    },
    kr = {
        class: "right-area"
    },
    Sr = {
        class: "text"
    },
    xr = {
        key: 3
    },
    Lr = {
        class: "sub-text"
    },
    Nr = {
        class: "text"
    },
    Pr = {
        key: 4
    },
    Rr = {
        class: "sub-text"
    },
    Vr = {
        class: "right-area qr-code-area"
    },
    Mr = ["src"],
    Or = {
        class: "sub-text"
    },
    Er = {
        class: "text"
    },
    Dr = {
        key: 5
    },
    Br = {
        class: "sub-text"
    },
    Hr = {
        class: "text"
    },
    Wr = {
        key: 6
    },
    Ur = ["src"],
    Fr = {
        class: "sub-text"
    },
    jr = {
        class: "right-area"
    },
    Gr = {
        class: "text"
    },
    zr = {
        key: 1,
        class: "real-name-area"
    },
    qr = {
        class: "desc-text"
    },
    Yr = {
        class: "input-area"
    },
    Kr = {
        key: 2,
        class: "upload-wrap"
    },
    Qr = {
        class: "title"
    },
    Jr = {
        class: "upload-area"
    },
    Xr = {
        class: "rules"
    },
    Zr = {
        key: 3,
        class: "btn-warp"
    },
    eu = {
        key: 1
    },
    tu = G({
        __name: "orderModal",
        props: {
            isOpen: {
                type: Boolean
            },
            merchantCy: {},
            isVirtualCurrency: {
                type: Boolean
            }
        },
        emits: ["paySuccessCb"],
        setup(a, {
            emit: l
        }) {
            const {
                t: s
            } = ht(), o = Nt(), u = Ye(), {
                orderInfo: n,
                transferConfig: d
            } = De(o), m = I(0), f = I(""), p = I(null), h = I([]), v = ["NOT_ARRIVED", "BE_PAID"], y = ["SUCCESS", "PAID", "HAVE_ARRIVED"], g = ["MANUALLY-END", "TIMEOUT", "CANCEL", "LIMIT_EXCEEED"];
            F(() => {
                var O;
                return (O = u.tenantInfo) == null ? void 0 : O.legalTender
            }), F(() => {
                var O;
                return (O = u.tenantInfo) == null ? void 0 : O.currencyConfig
            });
            const w = l,
                C = F(() => v.includes(n.value.status)),
                x = F(() => n.value.isTransfer && C.value),
                $ = F(() => n.value.isTransfer && C.value && (d.value.transferNameRequired === "ON" || d.value.showTransferName === "ON")),
                A = F(() => {
                    const O = {
                        success: {
                            status: "success",
                            text: s("depositWithdrawal.000020"),
                            iconPath: "./first/svg/assets/success.svg"
                        },
                        fail: {
                            status: "fail",
                            text: s("status.".concat(n.value.status)),
                            iconPath: "./first/svg/assets/fail.svg"
                        },
                        waiting: {
                            status: "waiting",
                            text: s("depositWithdrawal.000002"),
                            iconPath: "".concat($e("./svg/waiting.svg"))
                        },
                        pending: {
                            status: "waiting",
                            text: s("status.".concat(n.value.status)),
                            iconPath: "".concat($e("./svg/waiting.svg"))
                        }
                    };
                    return y.includes(n.value.status) ? O.success : g.includes(n.value.status) ? O.fail : C.value ? O.waiting : O.pending
                }),
                E = F(() => n.value.isTransfer ? s("status.CONFIRM-TRANSFER") : s("label.continuePay")),
                P = () => {
                    o.isOpenOrderModal = !1
                },
                k = async () => {
                    n.value.qrCodeUrl && (f.value = await js.toDataURL(n.value.qrCodeUrl, {
                        width: 100,
                        margin: 2,
                        color: {
                            dark: "#000",
                            light: "#fff"
                        }
                    }))
                };
            let R = null,
                W = !1;
            const M = O => {
                    if (!W)
                        if (W = !0, O > 0) {
                            const B = Math.floor(O / 3600),
                                oe = Math.floor(O % 3600 / 60),
                                ue = O % 60;
                            h.value = [...[B, oe, ue].map(ke => ke.toString().padStart(2, "0"))], R = setTimeout(() => {
                                W = !1, M(O - 1)
                            }, 1e3)
                        } else h.value = [], C.value && (o.orderInfo.status = "TIMEOUT"), clearTimeout(R), W = !0
                },
                V = () => {
                    const O = "".concat(n.value.transferCompany, "-qrcode.png"),
                        B = document.createElement("a");
                    B.href = f, B.download = O, document.body.appendChild(B), B.click(), document.body.removeChild(B)
                },
                T = O => {
                    var B, oe, ue, ke;
                    console.log("上传成功:", (oe = (B = O[0]) == null ? void 0 : B.response) == null ? void 0 : oe.urls[0]), o.orderInfo.voucher = (ke = (ue = O[0]) == null ? void 0 : ue.response) == null ? void 0 : ke.urls[0]
                },
                L = O => {
                    console.error("上传失败:", O)
                },
                X = I(!1),
                U = async () => {
                    if (!X.value) {
                        X.value = !0;
                        try {
                            const O = {
                                    TRANSFER: pi,
                                    continuePay: to
                                },
                                B = n.value.isTransfer ? "TRANSFER" : "continuePay";
                            await O[B]() && (o.isOpenOrderModal = !1, w("paySuccessCb", n.value))
                        } finally {
                            X.value = !1
                        }
                    }
                };
            return Wt(async () => {
                M(n.value.expireTime), m.value = await xn(), k()
            }), ba(() => {
                W = !0, R && (clearTimeout(R), R = null)
            }), (O, B) => (c(), N(e(Ra), {
                id: "modal-assets-order",
                "is-open": a.isOpen,
                onDidDismiss: P
            }, {
                default: b(() => [t("div", or, [t("div", lr, [i(e(it), {
                    class: "title"
                }, {
                    default: b(() => [H(r(O.$t("depositWithdrawal.000001")), 1)]),
                    _: 1
                }), i(e(ae), {
                    slot: "icon-only",
                    class: "close",
                    src: "./first/svg/login/close.svg",
                    onClick: P
                })]), t("div", {
                    class: Q(["status", e(A).status])
                }, [i(e(ae), {
                    class: Q(["applying", "".concat(e(A).status, "-icon")]),
                    src: e(A).iconPath
                }, null, 8, ["class", "src"])], 2), t("div", ir, [t("div", {
                    class: Q(["".concat(e(A).status, "-text")])
                }, r(e(A).text), 3), e(C) ? (c(), _("div", rr, [t("span", ur, r(O.$t("rechargeQR.000004")) + ":", 1), t("div", cr, [t("span", dr, r(e(h)[0]) + "h", 1), t("span", mr, r(e(h)[1]) + "m", 1), t("span", pr, r(e(h)[2]) + "s", 1)])])) : S("", !0)]), t("div", fr, [i(He, {
                    amount: e(n).amount,
                    "icon-size": "1.25rem",
                    "show-legal-tender": !0,
                    class: "amount"
                }, {
                    default: b(() => [t("span", null, r(e(Yt)(e(n).amount)), 1)]),
                    _: 1
                }, 8, ["amount"])]), a.isVirtualCurrency ? (c(), _("div", hr, [i(xs, {
                    ratio: e(m),
                    variant: "large"
                }, null, 8, ["ratio"])])) : S("", !0), B[9] || (B[9] = t("div", {
                    class: "line"
                }, null, -1)), t("ul", vr, [e(n).transferRealName ? (c(), _("li", br, [t("span", gr, r(O.$t("depositWithdrawal.000005")), 1), t("div", yr, [t("span", _r, r(e(n).transferRealName), 1), i(e(ae), {
                    class: "copy-icon",
                    src: e($e)("img/common/copy.svg"),
                    onClick: B[0] || (B[0] = oe => e(rt)(e(n).transferRealName))
                }, null, 8, ["src"])])])) : S("", !0), e(n).transferAccount ? (c(), _("li", wr, [t("span", Cr, r(O.$t("depositWithdrawal.000006")), 1), t("div", $r, [t("span", Ir, r(e(n).transferAccount), 1), i(e(ae), {
                    class: "copy-icon",
                    src: e($e)("img/common/copy.svg"),
                    onClick: B[1] || (B[1] = oe => e(rt)(e(n).transferAccount))
                }, null, 8, ["src"])])])) : S("", !0), e(n).transferCompany ? (c(), _("li", Tr, [t("span", Ar, r(O.$t("depositWithdrawal.000007")), 1), t("div", kr, [i(e(ae), {
                    class: "bank-icon",
                    src: e($e)("./svg/bankCard.svg")
                }, null, 8, ["src"]), t("span", Sr, r(e(n).transferCompany), 1), i(e(ae), {
                    class: "copy-icon",
                    src: e($e)("img/common/copy.svg"),
                    onClick: B[2] || (B[2] = oe => e(rt)(e(n).transferCompany))
                }, null, 8, ["src"])])])) : S("", !0), e(n).payTypeName ? (c(), _("li", xr, [t("span", Lr, r(O.$t("viewsAssets.transactionType")), 1), t("span", Nr, r(e(n).payTypeName), 1)])) : S("", !0), e(n).qrCodeUrl ? (c(), _("li", Pr, [t("span", Rr, r(O.$t("depositWithdrawal.000009")), 1), t("div", Vr, [t("div", {
                    onClick: V,
                    class: "download-qrcode"
                }, r(O.$t("viewsSystem.downloads")), 1), t("img", {
                    src: e(f),
                    class: "qr-code-img"
                }, null, 8, Mr)])])) : S("", !0), t("li", null, [t("span", Or, r(O.$t("depositWithdrawal.000010")), 1), t("span", Er, r(e(n).createTime), 1)]), e(n).payerRealName ? (c(), _("li", Dr, [t("span", Br, r(O.$t("depositWithdrawal.000033")), 1), t("span", Hr, r(e(n).payerRealName), 1)])) : S("", !0), e(n).transferVoucher ? (c(), _("li", Wr, [B[7] || (B[7] = t("span", {
                    class: "sub-text"
                }, null, -1)), t("div", {
                    class: "voucher-img-wrap",
                    onClick: B[3] || (B[3] = oe => p.value = e(n).transferVoucher)
                }, [t("img", {
                    src: e(n).transferVoucher,
                    class: "voucher-img"
                }, null, 8, Ur)])])) : S("", !0), t("li", null, [t("span", Fr, r(O.$t("depositWithdrawal.000011")), 1), t("div", jr, [t("span", Gr, r(e(n).orderNo), 1), i(e(ae), {
                    class: "copy-icon",
                    src: e($e)("img/common/copy.svg"),
                    onClick: B[4] || (B[4] = oe => e(rt)(e(n).orderNo))
                }, null, 8, ["src"])])])]), B[10] || (B[10] = t("div", {
                    class: "line"
                }, null, -1)), e($) ? (c(), _("div", zr, [t("div", qr, r(O.$t("depositWithdrawal.000031")), 1), t("div", Yr, [i(qe, {
                    modelValue: e(n).payerName,
                    "onUpdate:modelValue": B[5] || (B[5] = oe => e(n).payerName = oe),
                    modelModifiers: {
                        trim: !0
                    },
                    type: "realName",
                    noTrim: !0,
                    bgColor: "--color-bg-400",
                    placeholder: O.$t("hint.realName"),
                    "error-text": O.$t("hint.correctInformation"),
                    maxlength: e(Xt),
                    clear: !0,
                    required: ""
                }, null, 8, ["modelValue", "placeholder", "error-text", "maxlength"])])])) : S("", !0), e(x) ? (c(), _("div", Kr, [t("div", Qr, [H(r(O.$t("depositWithdrawal.000021")), 1), B[8] || (B[8] = t("span", {
                    class: "asterisk"
                }, "*", -1))]), t("div", Jr, [i(Ls, {
                    onSuccess: T,
                    onError: L,
                    maxCount: 1
                }), t("div", Xr, [t("p", null, r(O.$t("depositWithdrawal.000022")), 1), t("p", null, r(O.$t("depositWithdrawal.000023")), 1), t("p", null, r(O.$t("depositWithdrawal.000024")), 1)])])])) : S("", !0), e(C) ? (c(), _("div", Zr, [t("div", {
                    class: "cancel-btn btn",
                    onClick: P
                }, r(O.$t("label.cancelOrder")), 1), t("div", {
                    class: Q(["confirm-btn btn", {
                        "btn-loading": e(X)
                    }]),
                    onClick: U
                }, [e(X) ? (c(), N(e(Ut), {
                    key: 0,
                    name: "crescent",
                    class: "btn-spinner"
                })) : (c(), _("span", eu, r(e(E)), 1))], 2)])) : S("", !0)]), i(Ns, {
                    previewImage: e(p),
                    onClosePreviewModal: B[6] || (B[6] = oe => p.value = null)
                }, null, 8, ["previewImage"])]),
                _: 1
            }, 8, ["is-open"]))
        }
    }),
    ln = q(tu, [
        ["__scopeId", "data-v-ffde0479"]
    ]),
    ra = {
        first: {
            channel: () => oa(() => Promise.resolve().then(() => jg), void 0),
            weight: () => oa(() => Promise.resolve().then(() => Zg), void 0),
            standard: () => oa(() => Promise.resolve().then(() => vy), void 0)
        },
        default: {
            channel: () => oa(() => Promise.resolve().then(() => Iy), void 0),
            weight: () => oa(() => Promise.resolve().then(() => Ry), void 0),
            standard: () => oa(() => Promise.resolve().then(() => jy), void 0)
        }
    },
    au = {
        first: {
            channel: la(ia(ra.first.channel)),
            weight: la(ia(ra.first.weight)),
            standard: la(ia(ra.first.standard))
        },
        default: {
            channel: la(ia(ra.default.channel)),
            weight: la(ia(ra.default.weight)),
            standard: la(ia(ra.default.standard))
        }
    },
    uo = (a, l) => {
        const s = F(() => {
                const {
                    skin: u
                } = We();
                return u === "default" ? "default" : "first"
            }),
            o = F(() => a.value ? "weight" : l.value ? "channel" : "standard");
        return F(() => {
            const u = s.value,
                n = o.value;
            return au[u][n]
        })
    },
    co = Symbol("rechargeState"),
    mo = Symbol("rechargeEvents"),
    po = (a, l) => {
        ds(co, a), ds(mo, l)
    },
    nu = () => {
        const a = Gs(co);
        if (!a) throw new Error("useRechargeState must be used within a component that provides recharge state");
        return a
    },
    su = () => {
        const a = Gs(mo);
        if (!a) throw new Error("useRechargeEvents must be used within a component that provides recharge events");
        return a
    },
    ya = () => ({ ...nu(),
        ...su()
    }),
    ou = ["onClick"],
    lu = {
        class: "tag-icon-wrap"
    },
    iu = ["src"],
    ru = {
        class: "name"
    },
    uu = {
        key: 0,
        class: "bonus-area"
    },
    cu = G({
        __name: "WeightPayMethods",
        props: Se({
            tabList: {},
            isPopup: {
                type: Boolean
            }
        }, {
            tabId: {
                required: !0
            },
            tabIdModifiers: {}
        }),
        emits: Se(["tabChange", "update:tabId"], ["update:tabId"]),
        setup(a, {
            emit: l
        }) {
            const s = ct(a, "tabId"),
                o = l,
                u = n => {
                    n !== s.value && (o("tabChange", n), o("update:tabId", n))
                };
            return (n, d) => (c(), _("ul", {
                class: Q(["pay-method-wrap", {
                    "pay-method-popup": a.isPopup
                }])
            }, [(c(!0), _(ee, null, fe(a.tabList, m => (c(), _("li", {
                class: Q(["pay-method-item", {
                    active: s.value === m.id
                }]),
                key: m.id,
                onClick: () => u(m.id)
            }, [t("div", lu, [(c(!0), _(ee, null, fe(m.tags, f => (c(), N(e(ae), {
                slot: "icon-only",
                src: f,
                class: "tag-icon"
            }, null, 8, ["src"]))), 256))]), t("img", {
                src: m.icon,
                alt: "logo",
                class: "logo"
            }, null, 8, iu), t("div", ru, r(m.name), 1), m.tagValue ? (c(), _("div", uu, r(n.$t("task.000011")) + " " + r(m.tagValue), 1)) : S("", !0), s.value === m.id ? (c(), N(e(ae), {
                key: 1,
                slot: "icon-only",
                src: e($e)("./svg/ok.svg"),
                class: "ok-icon"
            }, null, 8, ["src"])) : S("", !0)], 10, ou))), 128))], 2))
        }
    }),
    du = q(cu, [
        ["__scopeId", "data-v-bf70ff99"]
    ]),
    mu = {
        class: "weight-container-mask"
    },
    pu = {
        class: "category-separation-container"
    },
    fu = {
        class: "title"
    },
    hu = {
        class: "amount"
    },
    vu = {
        class: "merchantCy"
    },
    bu = {
        key: 0,
        class: "extra"
    },
    gu = {
        class: "bonus-text"
    },
    yu = {
        class: "bonus-amount"
    },
    _u = {
        class: "merchantCy"
    },
    wu = {
        class: "pay-method-container"
    },
    Cu = G({
        __name: "Weight",
        props: Se({
            merchantCy: {},
            distance: {},
            amountInput: {},
            amountOfGift: {},
            isHasBonus: {
                type: Boolean
            },
            tabList: {}
        }, {
            tabId: {
                required: !0
            },
            tabIdModifiers: {}
        }),
        emits: Se(["dismissWeight", "tabChange", "update:tabId", "submitForm"], ["update:tabId"]),
        setup(a, {
            emit: l
        }) {
            ga(m => ({
                v7f28e6ef: m.distance
            }));
            const s = ct(a, "tabId"),
                o = l,
                u = () => {
                    o("dismissWeight", !1)
                },
                n = m => {
                    m !== s.value && (o("tabChange", m), o("update:tabId", m))
                },
                d = m => {
                    o("submitForm", m, !0)
                };
            return (m, f) => (c(), _("div", mu, [t("div", pu, [i(e(ae), {
                slot: "icon-only",
                class: "close-icon",
                src: "./first/svg/login/close.svg",
                onClick: u
            }), t("div", fu, r(m.$t("depositWithdrawal.000036")), 1), t("div", hu, [t("span", vu, r(a.merchantCy), 1), H(r(e(re)(Number(a.amountInput))), 1)]), a.isHasBonus ? (c(), _("div", bu, [t("span", gu, [H(r(m.$t("viewsAssets.Extra")) + " ", 1), i(e(ae), {
                icon: e(Gl)
            }, null, 8, ["icon"])]), t("div", yu, [t("span", _u, r(a.merchantCy), 1), H(r(e(re)(a.amountOfGift)), 1)])])) : S("", !0), t("div", wu, [i(du, {
                tabId: s.value,
                "onUpdate:tabId": f[0] || (f[0] = p => s.value = p),
                tabList: a.tabList,
                onTabChange: n
            }, null, 8, ["tabId", "tabList"])]), t("div", {
                class: "pay-btn",
                onClick: d
            }, r(m.$t("label.depositNow")), 1)])]))
        }
    }),
    zn = q(Cu, [
        ["__scopeId", "data-v-87f1ec95"]
    ]),
    fo = a => {
        const l = Ps(),
            s = 80,
            o = F(() => l.tabBarHeight || s);
        return {
            contentPaddingBottom: F(() => "calc(".concat(a.value ? o.value : 0, "px + 1rem + env(safe-area-inset-bottom))"))
        }
    },
    $u = {
        class: "recharge-notice-wrap"
    },
    Iu = {
        class: "title"
    },
    Tu = {
        class: "desc-text"
    },
    Au = {
        class: "desc-text-wrap"
    },
    ku = {
        class: "desc-text-item"
    },
    Su = {
        class: "right-area"
    },
    xu = {
        class: "item-text-1"
    },
    Lu = {
        class: "item-text-2"
    },
    Nu = {
        class: "desc-text-item mt-3"
    },
    Pu = {
        class: "right-area"
    },
    Ru = {
        class: "item-text-1"
    },
    Vu = {
        class: "item-text-2"
    },
    Mu = {
        class: "rate-text"
    },
    Ou = {
        class: "desc-text-bottom"
    },
    Eu = {
        class: "desc-text-bottom"
    },
    Du = G({
        __name: "RechargeNotice",
        props: {
            isOpen: {
                type: Boolean
            }
        },
        emits: ["didDismiss"],
        setup(a, {
            emit: l
        }) {
            const s = l,
                o = () => {
                    s("didDismiss")
                },
                u = () => {
                    s("didDismiss")
                };
            return (n, d) => (c(), N(e(Ra), {
                id: "modal-recharge-notice",
                "is-open": a.isOpen,
                onDidDismiss: u
            }, {
                default: b(() => [t("div", $u, [i(e(ae), {
                    class: "close-icon",
                    src: "./svg/close_button.svg",
                    onClick: o
                }), t("div", Iu, r(n.$t("rechargeNotice.000001")), 1), t("div", Tu, r(n.$t("rechargeNotice.000002")), 1), t("div", Au, [t("div", ku, [d[0] || (d[0] = t("div", {
                    class: "desc-text-item-index"
                }, "1", -1)), t("div", Su, [t("div", xu, r(n.$t("rechargeNotice.000003")), 1), t("div", Lu, r(n.$t("rechargeNotice.000004")), 1)])]), t("div", Nu, [d[1] || (d[1] = t("div", {
                    class: "desc-text-item-index"
                }, "2", -1)), t("div", Pu, [t("div", Ru, r(n.$t("rechargeNotice.000005")), 1), t("div", Vu, r(n.$t("rechargeNotice.000006")), 1)])])]), t("div", Mu, r(n.$t("rechargeNotice.000007")), 1), t("div", Ou, r(n.$t("rechargeNotice.000008")), 1), t("div", Eu, r(n.$t("rechargeNotice.000009")), 1), t("div", {
                    class: "btn-wrap",
                    onClick: u
                }, r(n.$t("rechargeNotice.0000010")), 1)])]),
                _: 1
            }, 8, ["is-open"]))
        }
    }),
    ho = q(Du, [
        ["__scopeId", "data-v-657333f7"]
    ]),
    vs = a => "recharge_notice_date_".concat(a),
    bs = a => "recharge_notice_session_".concat(a),
    vo = a => {
        const l = I(!1),
            s = kt(),
            o = Ye(),
            u = m => {
                sessionStorage.setItem(bs(m), "1"), localStorage.setItem(vs(m), new Date().toDateString())
            },
            n = () => {
                l.value = !1
            },
            d = async () => {
                const m = o.tenantInfo || await o.getTenantInfo();
                if ((m == null ? void 0 : m.code) !== "ID" || a.value) return;
                const f = await s.user || await s.getUser();
                if (!(f != null && f.userId)) return;
                const p = f == null ? void 0 : f.userId,
                    {
                        rechargeCount: h
                    } = await ao();
                if ((h != null ? h : 0) >= 1) return;
                (!sessionStorage.getItem(bs(p)) || localStorage.getItem(vs(p)) !== new Date().toDateString()) && (l.value = !0, u(p))
            };
        return Bn(() => {
            ja(() => {
                d()
            })
        }), {
            noticeIsOpen: l,
            noticeDidDismiss: n
        }
    },
    Bu = ["src"],
    Hu = {
        key: 1,
        class: "flex items-center justify-center h-full"
    },
    Wu = 24,
    Uu = G({
        __name: "index",
        setup(a) {
            ga(dt => ({
                v4f89bfba: e(je),
                v12982de8: e(st),
                bca39090: dt.distance2
            }));
            const l = I(null),
                {
                    isShowThirdParty: s,
                    isBDRegion: o,
                    isHasBottomTab: u,
                    showCloseBtn: n,
                    channelLoading: d,
                    isParticipate: m,
                    thirdUrl: f,
                    tabId: p,
                    tabList: h,
                    description: v,
                    subTabList: y,
                    subTabId: g,
                    amountInput: w,
                    placeholder: C,
                    maxAmount: x,
                    minAmount: $,
                    readOnly: A,
                    channelList: E,
                    channelId: P,
                    amountList: k,
                    isHasBonus: R,
                    activityIsOpen: W,
                    amountOfGift: M,
                    rateOfGift: V,
                    bannerUrl: T,
                    merchantCy: L,
                    withdrawFlowStr: X,
                    limitPlatformList: U,
                    btnLoading: O,
                    iframeLoaded: B,
                    isOpenOrderModal: oe,
                    theme: ue,
                    isQRCode: ke,
                    isSelectedChannel: Ie,
                    bankCode: Re,
                    bankList: Ke,
                    isWeightCycle: Ue,
                    isVirtualCurrency: ge,
                    QRCodeInfo: ye,
                    bankChange: Be,
                    payChannelChange: Ne,
                    subTabChange: Me,
                    iframeCloseHandle: Ze,
                    recordHandle: D,
                    mainTabChange: Y,
                    amountInputChange: _e,
                    amountHandle: ie,
                    handleRechargeActivity: le,
                    bannerHandle: Oe,
                    iframeLoadHandle: he,
                    submitForm: Te,
                    transferSuccessCb: me,
                    dismissWeight: Fe,
                    btnInfo: we,
                    isFromActivity: _t,
                    isShowWeight: at,
                    t: nt,
                    isDefaultBanner: vt,
                    hiddenActivitySwitch: Rt,
                    isOnlyPayTypeSub: j,
                    subTabListAll: te,
                    firstRechargeRewardLevelsList: ne,
                    payConfigData: Ce
                } = oo(),
                {
                    height: Qe
                } = Hn(l),
                je = F(() => "calc(".concat(Qe.value + Wu, "px)")),
                {
                    contentPaddingBottom: st
                } = fo(u),
                K = () => {
                    _t.value ? ve.back() : Ze()
                },
                J = uo(Ue, Ie),
                {
                    noticeIsOpen: xe,
                    noticeDidDismiss: wt
                } = vo(s);
            return po({
                channelLoading: d,
                isParticipate: m,
                isVirtualCurrency: ge,
                isHasBonus: R,
                readOnly: A,
                subTabList: y,
                subTabId: g,
                channelList: E,
                channelId: P,
                bankList: Ke,
                bankCode: Re,
                amountInput: w,
                amountList: k,
                placeholder: C,
                maxAmount: x,
                minAmount: $,
                amountOfGift: M,
                limitPlatformList: U,
                withdrawFlowStr: X,
                description: v,
                merchantCy: L,
                distance: st,
                isShowWeight: at,
                subTabListAll: te,
                isOnlyPayTypeSub: j,
                payConfigData: Ce
            }, {
                subTabChange: Me,
                payChannelChange: Ne,
                bankChange: Be,
                amountHandle: ie,
                amountInputChange: _e
            }), (dt, tt) => (c(), N(e(Pe), null, {
                default: b(() => [e(s) ? (c(), N(et, {
                    key: 0,
                    shadow: "",
                    title: "".concat(e(nt)("main.entrar"))
                }, {
                    start: b(() => [i(e(Jt), {
                        class: "finish",
                        onClick: K,
                        fill: "clear"
                    }, {
                        default: b(() => [H(r(dt.$t("main.finish")), 1)]),
                        _: 1
                    })]),
                    end: b(() => [t("div", {
                        class: Q(["icon-area flex-center", [e(ue)]])
                    }, [i(e(ae), {
                        slot: "icon-only",
                        class: "record",
                        onClick: e(D),
                        src: "./first/svg/assets/record.svg"
                    }, null, 8, ["onClick"])], 2)]),
                    _: 1
                }, 8, ["title"])) : (c(), N(Rs, {
                    key: 1,
                    contentText: "".concat(e(nt)("main.entrar")),
                    isShowCloseicon: e(n),
                    onRecordHandle: e(D),
                    isOnlyPayTypeSub: e(j)
                }, null, 8, ["contentText", "isShowCloseicon", "onRecordHandle", "isOnlyPayTypeSub"])), e(ke) ? (c(), N(e(ce), {
                    key: 2,
                    class: "recharge-qr-code"
                }, {
                    default: b(() => [i(on, en(tn({ ...e(ye),
                        merchantCy: e(L) || ""
                    })), null, 16)]),
                    _: 1
                })) : S("", !0), e(s) ? S("", !0) : (c(), N(e(ce), {
                    key: 3,
                    class: "first-content",
                    id: "recharge-content"
                }, {
                    default: b(() => [e(j) ? S("", !0) : (c(), N(lo, {
                        key: 0,
                        "tab-id": e(p),
                        loading: e(d),
                        tabList: e(h),
                        onTabChange: e(Y)
                    }, null, 8, ["tab-id", "loading", "tabList", "onTabChange"])), (c(), N(Va(e(J)))), Et(i(io, {
                        merchantCy: e(L),
                        bannerUrl: e(T),
                        amountOfGift: e(M),
                        rateOfGift: e(V),
                        onClickHandle: e(Oe),
                        isDefaultBanner: e(vt)
                    }, null, 8, ["merchantCy", "bannerUrl", "amountOfGift", "rateOfGift", "onClickHandle", "isDefaultBanner"]), [
                        [Dt, e(m)]
                    ]), e(W) && !e(Rt) && !e(ne).length ? (c(), N(ro, {
                        key: 1,
                        isParticipate: e(m),
                        "onUpdate:isParticipate": tt[0] || (tt[0] = Ee => Z(m) ? m.value = Ee : null),
                        onHandleSwitch: e(le)
                    }, null, 8, ["isParticipate", "onHandleSwitch"])) : S("", !0)]),
                    _: 1
                })), !e(s) && !e(at) ? (c(), N(Pa, {
                    key: 4,
                    merchantCy: e(L),
                    amount: e(w),
                    disabled: e(we).disabled,
                    ref_key: "footEl",
                    ref: l,
                    textContent: dt.$t("viewsAssets.TDR"),
                    isHasBottomTab: e(u),
                    btnText: e(we).btnText,
                    suffixLoading: e(O),
                    onSubmitForm: e(Te)
                }, null, 8, ["merchantCy", "amount", "disabled", "textContent", "isHasBottomTab", "btnText", "suffixLoading", "onSubmitForm"])) : S("", !0), i(ho, {
                    isOpen: e(xe),
                    onDidDismiss: e(wt),
                    isShowThirdParty: e(s)
                }, null, 8, ["isOpen", "onDidDismiss", "isShowThirdParty"]), e(o) ? S("", !0) : (c(), N(e(ce), {
                    key: 5,
                    id: "iframe",
                    class: Q(["third-content", {
                        hidden: !e(f)
                    }])
                }, {
                    default: b(() => [e(f) ? Et((c(), _("iframe", {
                        key: 0,
                        class: "w-full h-full",
                        id: "iframe-content",
                        src: e(f),
                        onLoad: tt[1] || (tt[1] = (...Ee) => e(he) && e(he)(...Ee)),
                        onError: tt[2] || (tt[2] = Ee => O.value = !1),
                        frameborder: "0"
                    }, null, 40, Bu)), [
                        [Dt, e(B)]
                    ]) : S("", !0), e(B) ? S("", !0) : (c(), _("div", Hu, [i(e(Ut), {
                        class: "w-20 h-20",
                        name: "dots",
                        color: "light"
                    })]))]),
                    _: 1
                }, 8, ["class"])), e(oe) && (dt.$route.path === "/main/entrar" || dt.$route.path === "/recharge/apply") ? (c(), N(ln, {
                    key: 6,
                    isOpen: e(oe),
                    merchantCy: e(L),
                    isVirtualCurrency: e(ge),
                    onPaySuccessCb: e(me)
                }, null, 8, ["isOpen", "merchantCy", "isVirtualCurrency", "onPaySuccessCb"])) : S("", !0), e(at) ? (c(), N(zn, {
                    key: 7,
                    merchantCy: e(L),
                    distance: e(st),
                    amountInput: e(w),
                    isHasBonus: e(R),
                    amountOfGift: e(M),
                    onDismissWeight: e(Fe),
                    tabList: e(y),
                    onTabChange: e(Me),
                    "tab-id": e(g),
                    "onUpdate:tabId": tt[3] || (tt[3] = Ee => Z(g) ? g.value = Ee : null),
                    onSubmitForm: e(Te)
                }, null, 8, ["merchantCy", "distance", "amountInput", "isHasBonus", "amountOfGift", "onDismissWeight", "tabList", "onTabChange", "tab-id", "onSubmitForm"])) : S("", !0)]),
                _: 1
            }))
        }
    }),
    Fu = q(Uu, [
        ["__scopeId", "data-v-2a20907b"]
    ]),
    Jy = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Fu
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    aa = () => {
        const {
            theme: a
        } = We();
        switch (a) {
            case "green-dark":
            case "yellow-dark":
                return "";
            case "blue-default":
                return "--color-bg-200";
            case "amber-purple":
                return "--color-bg-200";
            default:
                return ""
        }
    },
    ju = ["src"],
    Gu = {
        key: 1,
        class: "flex justify-center items-center h-full"
    },
    zu = G({
        __name: "index",
        setup(a) {
            const {
                t: l
            } = ht(), s = Nt(), o = kt(), u = Tn(), n = I(""), d = I(!1);
            let m = "",
                f = !1,
                p = !1,
                h = !1,
                v = 0,
                y = 0;
            const g = () => {
                    var P, k, R, W;
                    const E = history.state || {};
                    history.pushState({
                        back: (k = (P = E.current) != null ? P : E.back) != null ? k : null,
                        current: (R = E.current) != null ? R : null,
                        forward: null,
                        replaced: !1,
                        position: ((W = E.position) != null ? W : history.length - 1) + 1,
                        scroll: null
                    }, "", location.href)
                },
                w = () => {
                    if (f) return;
                    f = !0, window.removeEventListener("popstate", w);
                    const E = history.length - v;
                    console.log(E, "---stepsToExit"), history.go(-E)
                },
                C = () => {
                    window.removeEventListener("popstate", w), s.isOpenOrderInfoModal = !1, Zt()
                },
                x = E => {
                    m === E.orderNo && (p = !0, sessionStorage.removeItem("bdPayUrl"), sessionStorage.removeItem("bdOrderInfo"), sessionStorage.removeItem("bdTransferConfig"), s.thirdUrl = "", s.orderNo = "", u.APKTaskPopupTime = "Recharge", An({
                        type: kn.TIPS,
                        msg: l("popup.tips15"),
                        leftBtnText: l("main.confirm"),
                        leftBtnCallback: C
                    }))
                };
            Bn(() => {
                if (v = history.length, console.log(v, "---preHistoryLength enter"), o.isRechargeing = !0, n.value = sessionStorage.getItem("bdPayUrl") || s.thirdUrl, d.value = !1, s.orderInfo.orderNo) sessionStorage.setItem("bdOrderInfo", JSON.stringify(s.orderInfo)), sessionStorage.setItem("bdTransferConfig", JSON.stringify(s.transferConfig));
                else {
                    const E = sessionStorage.getItem("bdOrderInfo");
                    E && (s.orderInfo = JSON.parse(E));
                    const P = sessionStorage.getItem("bdTransferConfig");
                    P && (s.transferConfig = JSON.parse(P))
                }
                m = s.orderNo || s.orderInfo.orderNo, p = !1, f = !1, h = !1, pt.on("user/pay-success", x)
            }), zl(() => {
                s.isOpenOrderInfoModal = !0
            }), ql(() => {
                o.isRechargeing = !1, pt.off("user/pay-success", x), p && (s.isOpenOrderInfoModal = !1), window.removeEventListener("popstate", w), p = !1, n.value = ""
            });
            const $ = () => (history.back(), !0),
                A = () => {
                    ve.currentRoute.value.path === "/recharge/pay" && (y = history.length, d.value = !0, console.log(y - v, "---distance Len"), y - v >= 1 && !h && (h = !0, g(), window.addEventListener("popstate", w)))
                };
            return (E, P) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    title: e(l)("main.entrar"),
                    bgColor: e(aa)(),
                    customBack: $
                }, null, 8, ["title", "bgColor"]), i(e(ce), {
                    id: "bd-pay-iframe"
                }, {
                    default: b(() => [e(n) ? Et((c(), _("iframe", {
                        class: "w-full h-full",
                        key: e(n),
                        src: e(n),
                        onLoad: A,
                        frameborder: "0"
                    }, null, 40, ju)), [
                        [Dt, e(d)]
                    ]) : S("", !0), e(d) ? S("", !0) : (c(), _("div", Gu, [i(e(Ut), {
                        class: "w-20 h-20",
                        name: "dots",
                        color: "light"
                    })]))]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    qu = q(zu, [
        ["__scopeId", "data-v-f76fe6bd"]
    ]),
    Xy = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: qu
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    rn = a => a.detail.value.replace(/[^a-zA-Z0-9\s^]+/g, "");
I("");
I("");
I(!1);
const Yu = () => {
        const {
            t: a
        } = ht(), l = I(null), s = ut({}), o = I({}), u = ve.currentRoute, n = F(() => Object.values(s).every(k => k)), d = (k, R) => {
            k && (o.value[R] = k)
        };
        let m = !1;
        const f = {
                phone: {
                    name: "phone",
                    label: "phone",
                    placeholder: "tipPhone",
                    errorText: "invalidPhone",
                    type: "phone",
                    rule: {}
                },
                email: {
                    name: "email",
                    label: "email",
                    placeholder: "tipEmail",
                    errorText: "invalidEmail",
                    type: "email",
                    rule: {
                        maxlength: 64
                    }
                },
                realName: {
                    name: "realName",
                    label: "name",
                    placeholder: "tipName",
                    errorText: "invalidName",
                    type: "text",
                    rule: {
                        maxlength: Xt
                    }
                },
                cpf: {
                    name: "cpf",
                    label: "cpf",
                    placeholder: "tipPayCPF",
                    errorText: "invalidCPF",
                    type: "cpf",
                    rule: {
                        minlength: 11,
                        maxlength: 11
                    }
                }
            },
            p = k => {
                const R = Gn(k.payUrl),
                    W = Nt();
                W.thirdUrl = R.url, W.isQRCode = R.isQRCode, W.orderNo = k.orderNo, ve.replace("/recharge/apply")
            },
            h = (k = !0) => {
                ua.value.forEach(R => {
                    var W;
                    Reflect.deleteProperty(s, R), k && ((W = o.value[R]) == null || W.removeStatus())
                })
            },
            v = async k => {
                try {
                    s.realName && (s.realName = Ua(s.realName)), await Vs(s), k == null || k(), h(!1)
                } catch (R) {
                    m = !1
                }
            },
            y = () => {
                v(() => $s(p).then(() => {
                    m = !1
                }))
            },
            g = () => {
                v(() => {
                    m = !1, setTimeout(() => {
                        ve.back()
                    }, 500)
                })
            },
            w = () => {
                v(async () => {
                    m = !1, await ui("PAYBETWALLET"), ve.back()
                })
            },
            C = k => ({
                THREE_PARTY_PAYMENT: y,
                TRANSFER: () => {
                    console.log("transfer")
                },
                THREE_PARTY_WALLET: g,
                enterWallet: w
            })[k],
            x = async () => {
                var V;
                if (m) return;
                m = !0;
                let k = (V = l.value) == null ? void 0 : V.querySelectorAll(".ion-invalid");
                if (k && k.length) return m = !1, !1;
                const R = u.value.params.processMode,
                    W = C(R),
                    M = {
                        cb: W,
                        cpf: s.cpf,
                        name: s.realName
                    };
                if (s.cpf || s.realName) {
                    Ln(M, "recharge"), m = !1;
                    return
                }
                W()
            },
            $ = (k, R) => {
                R === "realName" && setTimeout(() => {
                    s.realName = rn(k)
                })
            },
            A = k => {
                k.forEach(R => {
                    s[R] = ""
                })
            },
            E = k => {
                const R = (W, M = "hint") => "".concat(a("".concat(M, ".").concat(W)));
                return k.map(W => {
                    let M = f[W];
                    const V = R(M.placeholder),
                        T = R(M.errorText),
                        L = R(M.label, "label");
                    return { ...M,
                        label: L,
                        errorText: T,
                        placeholder: V
                    }
                })
            },
            P = F(() => ua.value.length ? (A(ua.value), E(ua.value)) : (ve.back(), []));
        return zt(() => {
            ua.value.length && h()
        }), {
            inputInfoList: P,
            CPFInfo: s,
            btnDisabled: n,
            formEl: l,
            setItemRef: d,
            t: a,
            bindCPF: x,
            handleInput: $
        }
    },
    Ku = {
        class: "tip-text"
    },
    Qu = {
        class: "label"
    },
    Ju = {
        class: "input-area"
    },
    Xu = G({
        __name: "index",
        setup(a) {
            const {
                inputInfoList: l,
                CPFInfo: s,
                btnDisabled: o,
                formEl: u,
                setItemRef: n,
                t: d,
                bindCPF: m,
                handleInput: f
            } = Yu();
            return (p, h) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    title: p.$t("viewsAssets.bindCPF"),
                    bgColor: e(aa)()
                }, null, 8, ["title", "bgColor"]), i(e(ce), {
                    class: "bind-CPF-content"
                }, {
                    default: b(() => [t("div", Ku, r(p.$t("viewsAssets.bindCPFTip")), 1), t("div", {
                        ref_key: "formEl",
                        ref: u,
                        class: "form-wrap"
                    }, [(c(!0), _(ee, null, fe(e(l), (v, y) => (c(), _("div", {
                        class: Q({
                            item: y !== 0
                        })
                    }, [t("p", Qu, r(v.label), 1), t("div", Ju, [i(qe, Ft({
                        type: v.type,
                        placeholder: v.placeholder,
                        "error-text": v.errorText,
                        modelValue: e(s)[v.name],
                        "onUpdate:modelValue": g => e(s)[v.name] = g
                    }, {
                        ref_for: !0
                    }, v.rule, {
                        ref_for: !0,
                        ref: g => e(n)(g, v.name),
                        onInput: g => e(f)(g, v.name)
                    }), null, 16, ["type", "placeholder", "error-text", "modelValue", "onUpdate:modelValue", "onInput"])])], 2))), 256))], 512), i(Pa, {
                        disabled: !e(o),
                        ref: "footEl",
                        isHasBottomTab: !1,
                        btnText: e(d)("main.submit"),
                        onSubmitForm: e(m),
                        isFixedBottom: !1
                    }, null, 8, ["disabled", "btnText", "onSubmitForm"])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    Zu = q(Xu, [
        ["__scopeId", "data-v-2abd055f"]
    ]),
    Zy = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Zu
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ec = () => {
        const {
            t: a
        } = Yl(), l = an(), s = {
            cpf: "",
            realName: ""
        }, o = ut(JSON.parse(JSON.stringify(s))), u = I(null), n = I(!1), d = v => {
            const y = Object.values(o).every(g => g);
            ja(() => {
                var C;
                const g = (C = u.value) == null ? void 0 : C.querySelectorAll(".ion-invalid");
                let w = !0;
                g && g.length && (w = !1), n.value = y && w
            })
        }, m = F(() => [{
            name: "realName",
            type: "text",
            label: a("label.name"),
            errorText: a("hint.invalidName"),
            placeholder: a("hint.tipName"),
            rule: {
                maxlength: Xt
            }
        }, {
            name: "cpf",
            type: "cpf",
            label: a("label.cpf"),
            placeholder: a("hint.tipPayCPF"),
            errorText: a("hint.invalidCPF"),
            rule: {
                minlength: 11,
                maxlength: 11
            }
        }]), f = () => {
            Object.assign(o, JSON.parse(JSON.stringify(s)))
        }, p = async () => {
            try {
                o.realName = Ua(o.realName), await Vs(o), f(), l.back()
            } catch (v) {
                console.error("submitHandle error: ", v)
            }
        };
        return {
            params: o,
            formEl: u,
            bindCPF: async () => {
                var g;
                const v = (g = u.value) == null ? void 0 : g.querySelectorAll(".ion-invalid");
                if (v && v.length) return;
                const y = {
                    cb: p,
                    cpf: o.cpf,
                    name: o.realName
                };
                Ln(y, "recharge")
            },
            inputChange: d,
            btnDisabled: n,
            inputInfoList: m
        }
    },
    tc = {
        class: "label"
    },
    ac = {
        class: "input-area"
    },
    nc = G({
        __name: "index",
        setup(a) {
            const {
                params: l,
                formEl: s,
                bindCPF: o,
                btnDisabled: u,
                inputChange: n,
                inputInfoList: d
            } = ec();
            return (m, f) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    shadow: "",
                    title: m.$t("viewsAssets.bindCPF"),
                    "bg-color": e(aa)()
                }, null, 8, ["title", "bg-color"]), i(e(ce), {
                    class: "bind-CPF-content"
                }, {
                    default: b(() => [t("div", {
                        ref_key: "formEl",
                        ref: s,
                        class: "form-wrap"
                    }, [(c(!0), _(ee, null, fe(e(d), (p, h) => (c(), _("div", {
                        key: p.name,
                        class: Q({
                            item: h !== 0
                        })
                    }, [t("p", tc, r(p.label), 1), t("div", ac, [i(qe, Ft({
                        modelValue: e(l)[p.name],
                        "onUpdate:modelValue": v => e(l)[p.name] = v,
                        type: p.type,
                        placeholder: p.placeholder,
                        "error-text": p.errorText
                    }, {
                        ref_for: !0
                    }, p.rule, {
                        clear: !0,
                        "onUpdate:modelValue": e(n)
                    }), null, 16, ["modelValue", "onUpdate:modelValue", "type", "placeholder", "error-text"])])], 2))), 128))], 512), i(Pa, {
                        disabled: !e(u),
                        "is-has-bottom-tab": !1,
                        "btn-text": m.$t("main.submit"),
                        "is-fixed-bottom": !1,
                        onSubmitForm: e(o)
                    }, null, 8, ["disabled", "btn-text", "onSubmitForm"])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    sc = q(nc, [
        ["__scopeId", "data-v-496587b0"]
    ]),
    e_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: sc
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ka = I(!1),
    za = I({
        address: "",
        walletUserId: "",
        accountInfo: ""
    }),
    gs = I(!1),
    oc = (a, l) => {
        if (a !== "PAYBETWALLET") {
            gs.value = !1, ka.value = !1, za.value = {
                address: "",
                walletUserId: "",
                accountInfo: ""
            };
            return
        }
        const s = Bt(),
            {
                accountItems: o
            } = De(s);
        gs.value = !0;
        const u = new Map(o.value.filter(d => d.code === a).map(d => ["".concat(d.tenantWithdrawTypeId, "-").concat(d.code), {
                accountInfo: d.value,
                ...JSON.parse(d.value)
            }])),
            n = "".concat(l, "-").concat(a);
        ka.value = !o.value.length || !u.has(n), !ka.value && (za.value = u.get(n))
    },
    ze = ut({
        amount: 0,
        withdrawalType: "withdrawal",
        tenantWithdrawTypeId: 0,
        bankAccount: void 0,
        tenantWithdrawTypeSubId: 0,
        withdrawalAccount: "",
        realName: "",
        cpf: "",
        password: ""
    }),
    Wa = I([]),
    It = I(""),
    qa = I(null),
    qn = I(null),
    ca = I(!1),
    lc = () => {
        const a = Bt(),
            l = Ye(),
            s = F(() => l.withdrawalConfig),
            {
                accountItems: o
            } = De(a);
        F(() => !o.value.some(y => y.code === "CPF")), F(() => !o.value.some(y => y.code === "CNPJ"));
        const u = F(() => {
                var y;
                return (y = l.tenantInfo) == null ? void 0 : y.code
            }),
            n = () => {
                var g, w;
                if (!Wa.value.length) return Le("".concat(La("viewsAssets.appendTip"))), !0;
                let y = (g = qn.value) == null ? void 0 : g.getAccountValue();
                return ze.withdrawalAccount = y.account, ze.realName = Ua((w = y.realName) == null ? void 0 : w.trim()), ze.bankAccount = y.bankAccount, ze.tenantWithdrawTypeSubId = y.tenantWithdrawTypeSubId, ze.cpf = void 0, !1
            },
            d = () => {
                var w, C;
                if (!((w = qa.value) == null ? void 0 : w.validate())) return !0;
                let g = (C = qa.value) == null ? void 0 : C.getFormValue();
                return ze.withdrawalAccount = It.value === "CPF" ? g.cpf : g.withdrawalAccount, ze.realName = Ua(g.realName), ze.cpf = g.cpf, !1
            },
            m = () => {
                if (!za.value.walletUserId) return !0;
                const y = o.value.reduce((g, w) => (["REALNAME", "CPF"].includes(w.code) && g.set(w.code, w.value), g), new Map);
                return console.log(y, "cpfInfoMap"), ze.withdrawalAccount = za.value.accountInfo, ze.realName = y.get("REALNAME"), ze.cpf = y.get("CPF"), !1
            },
            p = {
                BindFirst: n,
                WithdrawFirst: y => {
                    const g = {
                        PAYBETWALLET: m,
                        PIX: d
                    };
                    return ze.tenantWithdrawTypeSubId = y, (g[It.value] || g.PIX)()
                }
            },
            h = () => {
                if (!u.value !== "PH") return [new Map, !1];
                const y = new Map([
                    ["cpf", ""],
                    ["name", ""]
                ]);
                It.value === "CNPJ" && y.set("cnpj", "");
                let g = !0;
                if (!o.value.length) return [y, g];
                const w = new Map([
                    ["CPF", "cpf"],
                    ["CNPJ", "cnpj"],
                    ["REALNAME", "name"]
                ]);
                return o.value.forEach(C => {
                    w.has(C.code) && y.delete(w.get(C.code))
                }), g = y.size > 0, [y, g]
            };
        return {
            getUserInputData: (y, g, w) => {
                if (p[s.value](g)) return !0;
                ze.amount = w, ze.tenantWithdrawTypeId = y;
                const [x, $] = h();
                if ($) {
                    const A = new Map([
                        ["cpf", ze.cpf],
                        ["cnpj", It.value === "CPF" ? "" : ze.withdrawalAccount],
                        ["name", ze.realName]
                    ]);
                    A.forEach((P, k) => {
                        P && x.has(k) && x.set(k, P)
                    }), It.value === "CNPJ" && x.set("name", A.get("name"));
                    const E = {
                        cb: () => ca.value = !0,
                        ...Object.fromEntries(x)
                    };
                    return Ln(E), !0
                }
                return !1
            }
        }
    },
    bo = a => {
        const l = a.reduce((o, u) => o + u.needFlow, 0),
            s = a.reduce((o, u) => o + u.currentFlow, 0);
        return l - s
    },
    go = () => {
        const {
            getUserInputData: a
        } = lc(), l = ve.currentRoute, s = kt(), o = Ye(), u = Bt(), n = Tn(), {
            t: d
        } = ht(), m = I([]), f = F(() => {
            var K;
            return (K = o.tenantInfo) == null ? void 0 : K.merchantCy
        }), p = I(0), h = I(0), v = I(0), y = I(0), g = I(""), w = I("fixed"), C = I(!1), x = I(""), $ = I(), A = I(1);
        let E = !0;
        const P = I(),
            k = I([]),
            R = I(0),
            W = I(""),
            M = I([]),
            V = I(0),
            T = new Map,
            L = I(!1),
            X = I(""),
            U = F(() => l.value.meta.hasBottomTab),
            {
                accountItems: O,
                tabId: B,
                isHideAuditRecords: oe
            } = De(u),
            {
                rechargeRatio: ue,
                isVirtualCurrency: ke,
                withdrawalConfig: Ie
            } = De(o),
            Re = F(() => l.value.meta.hasBottomTab === void 0 ? !1 : !l.value.meta.hasBottomTab),
            Ke = F(() => Number(g.value) - Number(p.value) > 0 ? Number(g.value) - Number(p.value) : 0);
        let Ue = "",
            ge = !1,
            ye = [];
        const {
            user: Be,
            assets: Ne
        } = De(s), Me = F(() => {
            var K;
            return ((K = Be.value) == null ? void 0 : K.type) === is.enum.demo
        }), Ze = F(() => "".concat(re(v.value), " - ").concat(re(h.value))), D = F(() => {
            var J, xe;
            let K = 0;
            return K = (xe = (J = Ne.value) == null ? void 0 : J.balance) != null ? xe : 0, K ? K / 100 : 0
        }), Y = F(() => {
            let K = "";
            const J = Be.value;
            return Me.value && ((J == null ? void 0 : J.trialPlayWithdrawHint) === "1" ? K = d("viewsAssets.demoUnWithdraw") : (J == null ? void 0 : J.trialPlayWithdrawHint) === "2" && (K = d("viewsAssets.singleDepositWithdrawal"))), K
        }), _e = F(() => ka.value ? d("viewsAssets.000004") : d("label.withdrawNow")), ie = F(() => Ie.value === "BindFirst"), le = F(() => {
            var K;
            return ((K = o.tenantInfo) == null ? void 0 : K.withdrawDisplayMode) === "Tile"
        }), Oe = K => {
            let J = Number.parseInt(g.value);
            return !J || J <= 0 ? 0 : (J >= D.value && (J = Math.floor(D.value)), J * K / 1e4)
        }, he = () => {
            if (ge || !ye.length) {
                w.value = "fixed", p.value = 0;
                return
            }
            const K = ye.filter(wt => Number(g.value) >= wt.min / 100 && Number(g.value) <= wt.max / 100);
            if (!K.length) {
                w.value = "fixed", p.value = 0;
                return
            }
            const J = K[0];
            w.value = J.type;
            const xe = {
                UP: {
                    fixed: () => Math.ceil(J.value / 100),
                    percentage: () => Math.ceil(Oe(J.value))
                },
                DOWN: {
                    fixed: () => Math.floor(J.value / 100),
                    percentage: () => Math.floor(Oe(J.value))
                }
            };
            p.value = xe[Ue][w.value === "fixed" ? "fixed" : "percentage"]()
        }, Te = K => {
            const J = K || M.value[0];
            V.value = J.id, It.value = J.name, oc(It.value, R.value)
        }, me = (K, J = !0) => {
            var St, mt;
            const xe = T.get(K),
                {
                    isInputAmount: wt,
                    id: Gt,
                    tenantPayWithdrawTypeSub: Ct,
                    ratesJson: dt,
                    withdrawalAccountMax: tt,
                    amountButton: Ee,
                    code: bt
                } = xe;
            return R.value = Gt, W.value = bt, u.tabId = Gt, Ct.length && Ct.sort(($t, na) => na.sort - $t.sort), M.value = Ct.map($t => ({
                name: $t.code,
                id: $t.id
            })), J && Te(), L.value = !wt, dt ? ye = JSON.parse(dt) : ye = [], Ee && (m.value = (St = Ee == null ? void 0 : Ee.split(",")) == null ? void 0 : St.map($t => Number($t))), h.value = xe.maxAmount / 100, v.value = xe.minAmount / 100, A.value = tt, x.value = (mt = xe.remind) == null ? void 0 : mt.replace(/\n/g, "<br/>"), {
                tenantPayWithdrawTypeSub: Ct
            }
        }, Fe = async K => {
            let {
                tenantPayWithdrawTypeSub: J
            } = me(K);
            Ie.value === "BindFirst" && (Wa.value = wn(O.value, J)), Number(g.value) > 0 && he()
        }, we = K => {
            const J = bo(K);
            y.value = J > 0 ? Xe(J) : 0
        }, _t = K => {
            ge = K.isFee, Ue = K.feeType
        }, at = async () => {
            o.getTenantInfo(), s.getUser();
            const K = await Ms(),
                {
                    userFlow: J,
                    shouldWaiveFee: xe,
                    withdrawalAccount: wt
                } = await u.setUserWithdrawInfo();
            _t(xe), K.sort((Ee, bt) => bt.sort - Ee.sort);
            const Gt = [];
            T.clear(), K.forEach(Ee => {
                const {
                    name: bt,
                    id: St,
                    icon: mt
                } = Ee;
                T.set(Ee.id, Ee), Gt.push({
                    id: St,
                    name: bt,
                    icon: mt
                })
            }), k.value = Gt;
            const Ct = B.value >= 0 && T.has(B.value) ? B.value : K[0].id,
                {
                    tenantPayWithdrawTypeSub: dt
                } = me(Ct, !1),
                tt = await u.setAccount({
                    tenantWithdrawTypeId: void 0
                });
            if (Ie.value === "BindFirst" && (Wa.value = wn(tt, dt)), we(J), wt) {
                const Ee = {
                        findTarget: () => tt.find(mt => mt.tenantWithdrawTypeId == Ct && mt.value == wt),
                        setSubTab: mt => {
                            const $t = M.value.find(na => na.name === mt);
                            Te($t)
                        },
                        setTagInfo: mt => {
                            P.value = {
                                name: mt,
                                value: "".concat(d("viewsAssets.last"))
                            }
                        }
                    },
                    bt = Ee.findTarget();
                if (!bt) {
                    Te();
                    return
                }
                const {
                    code: St
                } = bt;
                Ee.setSubTab(St), Ee.setTagInfo(St)
            } else Te()
        }, nt = () => {
            at(), n.APKTaskPopupTime = "Withdrawal"
        };
        Wt(() => {
            pt.on("user/withdraw-success", nt)
        }), ba(() => {
            pt.off("user/withdraw-success", nt)
        }), zt(() => {
            V.value = 0, It.value = ""
        }), lt(() => l.value.path, K => {
            (K == "/main/withdraw" || K === "/withdraw/apply") && (g.value = "", at()), K === "/withdraw/apply" && s.getAssets()
        }, {
            immediate: !0
        });
        const vt = K => {
                u.setTabPageIndex(K), ve.push("/withdrawSubView")
            },
            Rt = Sa(async K => {
                const J = K.detail.value;
                Number(J) >= D.value && (await Na(1), g.value = Math.floor(Number(D.value)).toString()), Number(J) <= 0 && (await Na(1), g.value = ""), he()
            }, 300),
            j = async K => {
                if (K > D.value) return Le("toast.insufficientAccountBalance");
                g.value = K.toString(), he()
            },
            te = () => {
                ca.value = !1
            },
            ne = async () => {
                if (E) {
                    E = !1;
                    try {
                        ha(), await rl(ze), ca.value = !1, E = !0, Le("toast.withdrawalOrderSuccess"), g.value = "", vt(ot.WITHDRAW_RECORD)
                    } finally {
                        ca.value = !1, E = !0
                    }
                }
            },
            Ce = async K => {
                var J;
                ze.password = K, ze.password.length == 6 && ((J = $.value) == null || J.clear(), await ne())
            },
            Qe = K => {
                V.value = K;
                let J = M.value.find(xe => xe.id === K);
                It.value = J == null ? void 0 : J.name
            },
            je = async () => {
                const K = Be.value;
                if (K && K.type === is.enum.demo) {
                    C.value = !0, X.value = K.trialPlayWithdrawHint;
                    return
                }
                if (!g.value || Number(g.value) <= 0) return Le("toast.amountCannotBeEmpty");
                let J = Cs(T.get(R.value), ["maxAmount", "minAmount"]);
                if (!await ul(g.value, J)) return;
                if (y.value > 0) {
                    An({
                        type: kn.FLOW,
                        msg: d("popup.tips07", {
                            amount: f.value + re(y.value)
                        }),
                        showRightBtn: !0,
                        showLeftBtn: !oe.value,
                        leftBtnText: d("viewsAssets.viewDetail"),
                        rightBtnText: d("activity.redPacket10"),
                        leftBtnCallback: () => vt(ot.WITHDRAW_AUDIT)
                    });
                    return
                }
                a(R.value, V.value, _n(g.value)) || (E = !0, ca.value = !0)
            };
        return {
            rateValue: p,
            amountInput: g,
            isHasBottomTab: U,
            showCloseBtn: Re,
            tabList: k,
            tabId: R,
            merchantCy: f,
            balance: D,
            isDemo: Me,
            prompt: Y,
            betAmount: y,
            readonly: L,
            placeholder: Ze,
            amountList: m,
            withdrawalConfig: Ie,
            isBindFirst: ie,
            remind: x,
            assets: Ne,
            confirmModalVisible: ca,
            demoWithdraw: C,
            rateType: w,
            passwordRef: $,
            hintIndex: X,
            subTabList: M,
            subTabId: V,
            maxAmount: h,
            minAmount: v,
            tabTagInfo: P,
            isHideAuditRecords: oe,
            accountList: Wa,
            withdrawCreateParams: ze,
            receiveAmount: Ke,
            bindAccountMax: A,
            btnText: _e,
            rechargeRatio: ue,
            isVirtualCurrency: ke,
            recordHandle: vt,
            mainTabChange: Fe,
            amountInputChange: Rt,
            amountHandle: j,
            modalDismiss: te,
            passwordHandle: Ce,
            tabCode: W,
            onWithdrawCreate: ne,
            subTabChange: Qe,
            handleBtnClick: () => {
                const K = {
                        register: () => {
                            ii(It.value)
                        },
                        withdrawNow: je
                    },
                    J = ka.value ? "register" : "withdrawNow";
                K[J]()
            },
            t: d,
            getWithdrawRate: he,
            isTileDisplayMode: le
        }
    },
    ic = {
        key: 0,
        class: "title"
    },
    rc = ["onClick"],
    uc = {
        key: 0,
        class: "tag"
    },
    cc = G({
        __name: "AssetsTab",
        props: Se({
            tabList: {},
            title: {},
            type: {},
            tagInfo: {},
            isNew: {
                type: Boolean
            }
        }, {
            tabId: {
                required: !0
            },
            tabIdModifiers: {}
        }),
        emits: Se(["tabChange", "update:tabId"], ["update:tabId"]),
        setup(a, {
            emit: l
        }) {
            const {
                skin: s
            } = We(), {
                handleMouseDown: o,
                handleMouseUp: u,
                handleMouseLeave: n,
                handleMouseMove: d
            } = cl(), m = zs(), f = l, p = a, h = I(null), v = ct(a, "tabId"), y = C => {
                C !== v.value && (f("tabChange", C), f("update:tabId", C))
            }, g = C => {
                C.preventDefault()
            };
            Wt(() => {
                var C;
                (C = h.value) == null || C.addEventListener("wheel", g, {
                    passive: !1
                })
            }), ba(() => {
                var C;
                (C = h.value) == null || C.removeEventListener("wheel", g)
            });
            const w = F(() => p.tabList.some(C => C.tagValue) || !qt(p.tagInfo));
            return (C, x) => (c(), _("div", Ft({
                class: ["channel-wrap", a.type]
            }, e(m), {
                ref_key: "tabEl",
                ref: h
            }), [a.title ? (c(), _("p", ic, r(a.title), 1)) : S("", !0), t("ul", {
                class: Q(["channel-list", "flex-start", {
                    "tag-list": e(w)
                }, {
                    "new-tab": a.isNew
                }]),
                onMousedown: x[0] || (x[0] = (...$) => e(o) && e(o)(...$)),
                onMouseup: x[1] || (x[1] = (...$) => e(u) && e(u)(...$)),
                onMouseleave: x[2] || (x[2] = (...$) => e(n) && e(n)(...$)),
                onMousemove: x[3] || (x[3] = (...$) => e(d) && e(d)(...$))
            }, [(c(!0), _(ee, null, fe(a.tabList, $ => {
                var A, E, P;
                return c(), _("li", {
                    key: $.id,
                    class: Q({
                        active: v.value === $.id
                    }),
                    onClick: () => y($.id)
                }, [$.tagValue || ((A = a.tagInfo) == null ? void 0 : A.name) == $.name ? (c(), _("div", uc, [i(e(ae), {
                    slot: "icon-only",
                    class: "rectangle",
                    src: "/".concat(e(s), "./svg/rectangle1.svg")
                }, null, 8, ["src"]), t("i", null, r((P = $.tagValue) != null ? P : (E = a.tagInfo) == null ? void 0 : E.value), 1)])) : S("", !0), H(" " + r($.name), 1)], 10, rc)
            }), 128))], 34)], 16))
        }
    }),
    Kt = q(cc, [
        ["__scopeId", "data-v-53ac9577"]
    ]),
    yo = a => {
        const l = Ye(),
            {
                theme: s
            } = We(),
            o = I(null),
            u = I(""),
            n = I(null),
            d = I(void 0),
            m = I(null),
            f = I(null);
        F(() => {
            var T;
            return (T = l.tenantInfo) == null ? void 0 : T.language
        });
        const p = Bt(),
            h = ut({
                cpfReadonly: !1,
                nameReadonly: !1,
                accountReadonly: !1
            }),
            {
                accountItems: v
            } = De(p),
            y = {
                PHONE: {
                    label: "phone",
                    placeholder: "tipPhone",
                    errorText: "invalidPhone",
                    type: "phone",
                    typeDefault: "text",
                    rule: {
                        minlength: 11,
                        maxlength: 11
                    },
                    validate: Ss
                },
                EMAIL: {
                    label: "email",
                    placeholder: "tipEmail",
                    errorText: "invalidEmail",
                    type: "email",
                    typeDefault: "text",
                    rule: {
                        maxlength: 64
                    },
                    validate: pl
                },
                CNPJ: {
                    label: "cnpj",
                    placeholder: "tipCNPJ",
                    errorText: "invalidCNPJ",
                    type: "cnpj",
                    typeDefault: "tel",
                    rule: {
                        minlength: 14,
                        maxlength: 14,
                        hideCurrency: !0
                    },
                    validate: ml
                },
                EVP: {
                    label: "evp",
                    placeholder: "tipEVP",
                    errorText: "invalidEVP",
                    type: "evp",
                    typeDefault: "tel",
                    rule: {
                        minlength: 36,
                        maxlength: 36
                    },
                    validate: dl
                }
            },
            g = ut({
                PHONE: null,
                EMAIL: null,
                CNPJ: null,
                EVP: null
            }),
            w = F(() => a.dynamicType in y ? y[a.dynamicType] : null),
            C = F(() => w.value ? v.value.some(T => T.tenantWithdrawTypeId === a.typeId && T.code === a.dynamicType) : !1),
            x = T => {
                var L, X;
                return (X = (L = v.value.find(U => U.tenantWithdrawTypeId === a.typeId && U.code === T)) == null ? void 0 : L.value) != null ? X : ""
            },
            $ = () => {
                u.value = "", h.nameReadonly = !1
            },
            A = () => {
                h.cpfReadonly = !1, d.value = void 0
            },
            E = () => {
                for (let T in g) g[T] = null;
                h.accountReadonly = !1
            },
            P = () => {
                $(), E(), A()
            };
        zt(() => {
            p.accountItems = [], P()
        });
        const k = () => {
                ja(() => {
                    var T, L;
                    typeof((T = o.value) == null ? void 0 : T.addErrTip) == "function" ? (L = o.value) == null || L.addErrTip(): o.value.$el.classList.add("ion-invalid", "ion-touched")
                })
            },
            R = () => {
                ja(() => {
                    var T, L;
                    typeof((T = o.value) == null ? void 0 : T.removeStatus) == "function" ? (L = o.value) == null || L.removeStatus(): o.value.$el.classList.remove("ion-valid", "ion-invalid", "ion-touched")
                })
            },
            W = (T, L) => {
                T ? y[L].validate(T) ? R() : k() : R()
            };
        return lt([() => a.dynamicType, () => a.typeId, () => v.value], T => {
            let [L, X, U] = T;
            if (!L) return;
            if (L && L in y && !U.length) {
                if (typeof L == "string" && L in g) {
                    let ue = g[L];
                    W(ue, L)
                }
                return
            }
            let O = x("REALNAME");
            O && (h.nameReadonly = !0, u.value !== O && (u.value = O));
            let B = x(L),
                oe = null;
            if (L in y) {
                if (B) g[L] = B, h.accountReadonly = !0;
                else {
                    let ue = g[L];
                    W(ue, L), h.accountReadonly = !1
                }
                oe = x("CPF")
            } else oe = B;
            oe && d.value !== oe && (h.cpfReadonly = !0, d.value = oe)
        }, {
            immediate: !0
        }), {
            formEl: f,
            cpfEl: m,
            realNameEl: n,
            withdrawalAccountEL: o,
            realName: u,
            current: w,
            cpf: d,
            statusInfo: h,
            accountInfo: g,
            inputInfo: y,
            theme: s,
            REAL_NAME_LEN: Xt,
            currentReadonly: C,
            getFormValue: () => ({
                withdrawalAccount: g[a.dynamicType],
                realName: u.value,
                cpf: d.value
            }),
            handleInput: T => {
                setTimeout(() => {
                    u.value = rn(T)
                }, 0)
            },
            valiDateAccount: W
        }
    },
    dc = {
        class: "flex-between"
    },
    mc = {
        class: "text-item"
    },
    pc = {
        class: "label"
    },
    fc = {
        class: "only-text real-name"
    },
    hc = {
        class: "text-item"
    },
    vc = {
        class: "label"
    },
    bc = {
        class: "only-text"
    },
    gc = {
        key: 0,
        class: "item"
    },
    yc = {
        class: "label"
    },
    _c = {
        class: "only-text"
    },
    wc = {
        class: "tip-text flex-start"
    },
    Cc = {
        class: "label"
    },
    $c = {
        class: "input-area"
    },
    Ic = {
        key: 1,
        class: "real-name leading-[2.875rem] pl-[0.75rem]"
    },
    Tc = {
        key: 0,
        class: "item"
    },
    Ac = {
        class: "label"
    },
    kc = {
        class: "input-area"
    },
    Sc = {
        class: "item"
    },
    xc = {
        class: "label"
    },
    Lc = {
        class: "input-area"
    },
    Nc = G({
        __name: "First",
        props: {
            dynamicType: {},
            typeId: {}
        },
        setup(a, {
            expose: l
        }) {
            const s = a,
                {
                    formEl: o,
                    cpfEl: u,
                    realNameEl: n,
                    withdrawalAccountEL: d,
                    realName: m,
                    current: f,
                    cpf: p,
                    inputInfo: h,
                    accountInfo: v,
                    statusInfo: y,
                    theme: g,
                    REAL_NAME_LEN: w,
                    getFormValue: C,
                    handleInput: x
                } = yo(s),
                $ = F(() => s.dynamicType in h ? Object.values(y).every(Boolean) : y.cpfReadonly && y.nameReadonly),
                A = () => {
                    var k, R, W, M;
                    if ($.value) return !0;
                    let P = (k = o.value) == null ? void 0 : k.querySelectorAll(".ion-invalid");
                    return P && P.length ? !1 : m.value ? f.value && !v[s.dynamicType] ? ((W = d.value) == null || W.addErrTip(), !1) : p.value ? !0 : ((M = u.value) == null || M.addErrTip(), !1) : ((R = n.value) == null || R.addErrTip(), !1)
                };
            zt(() => {
                var P, k;
                (P = u.value) == null || P.removeStatus(), f.value && ((k = d.value) == null || k.removeStatus())
            }), l({
                validate: A,
                getFormValue: C,
                statusInfo: y
            });
            const E = P => {
                P.preventDefault();
                const k = P.clipboardData,
                    R = k == null ? void 0 : k.getData("Text").trim();
                R && (m.value += R)
            };
            return (P, k) => (c(), _("div", {
                class: Q(["form-wrap", e(g)]),
                ref_key: "formEl",
                ref: o
            }, [e($) ? (c(), _(ee, {
                key: 0
            }, [t("div", dc, [t("div", mc, [t("p", pc, r(P.$t("label.name")), 1), t("p", fc, r(e(m)), 1)]), t("div", hc, [t("p", vc, r(P.$t("label.cpf")), 1), t("p", bc, r(e(p)), 1)])]), e(f) ? (c(), _("div", gc, [t("p", yc, r(P.$t("label.".concat(e(f).label))), 1), t("p", _c, r(e(v)[a.dynamicType]), 1)])) : S("", !0), t("div", wc, [i(e(ae), {
                class: "balance-fee",
                src: "./first/svg/assets/warning.svg"
            }), t("span", null, r(P.$t("viewsAssets.withdrawalInfo")), 1)])], 64)) : (c(), _(ee, {
                key: 1
            }, [t("div", null, [t("p", Cc, r(P.$t("label.name")), 1), t("div", $c, [e(y).nameReadonly ? (c(), _("div", Ic, r(e(m)), 1)) : (c(), N(qe, {
                key: 0,
                type: "text",
                placeholder: P.$t("hint.tipName"),
                ref_key: "realNameEl",
                ref: n,
                maxlength: e(w),
                "error-text": P.$t("hint.invalidName"),
                modelValue: e(m),
                "onUpdate:modelValue": k[0] || (k[0] = R => Z(m) ? m.value = R : null),
                mode: "md",
                onInput: e(x),
                readonly: e(y).nameReadonly,
                onPaste: E
            }, null, 8, ["placeholder", "maxlength", "error-text", "modelValue", "onInput", "readonly"]))])]), e(f) ? (c(), _("div", Tc, [t("p", Ac, r(P.$t("label.".concat(e(f).label))), 1), t("div", kc, [i(qe, Ft({
                type: e(f).type,
                placeholder: P.$t("hint.".concat(e(f).placeholder)),
                ref_key: "withdrawalAccountEL",
                ref: d,
                modelValue: e(v)[a.dynamicType],
                "onUpdate:modelValue": k[1] || (k[1] = R => e(v)[a.dynamicType] = R),
                "error-text": P.$t("hint.".concat(e(f).errorText))
            }, a.dynamicType !== "PHONE" ? e(f).rule : {}), null, 16, ["type", "placeholder", "modelValue", "error-text"])])])) : S("", !0), t("div", Sc, [t("p", xc, r(P.$t("label.cpf")), 1), t("div", Lc, [i(qe, {
                type: "cpf",
                minlength: 11,
                maxlength: 11,
                ref_key: "cpfEl",
                ref: u,
                placeholder: P.$t("hint.tipCPF"),
                "error-text": P.$t("hint.invalidCPF"),
                modelValue: e(p),
                "onUpdate:modelValue": k[2] || (k[2] = R => Z(p) ? p.value = R : null),
                readonly: e(y).cpfReadonly,
                hideCurrency: !0
            }, null, 8, ["placeholder", "error-text", "modelValue", "readonly"])])])], 64))], 2))
        }
    }),
    Pc = q(Nc, [
        ["__scopeId", "data-v-f143f6d0"]
    ]),
    Rc = {
        class: "card-wrap"
    },
    Vc = {
        class: "append-area flex-between"
    },
    Mc = {
        class: "right-text"
    },
    Oc = {
        class: "text"
    },
    Ec = G({
        __name: "AddCard",
        setup(a) {
            const {
                theme: l
            } = We(), s = an(), o = () => {
                s.push("/withdrawalBindAccount")
            }, u = F(() => l === "amber-purple" ? $e("./svg/amberPurpleAppend.svg") : $e("./svg/append.svg"));
            return (n, d) => (c(), _("div", Rc, [t("div", Vc, [i(e(pa), {
                class: "empty",
                src: e($e)("img/empty-account.png")
            }, null, 8, ["src"]), t("div", Mc, [t("p", null, r(n.$t("viewsAssets.appendTip")), 1), t("div", {
                class: "append-text flex-center",
                onClick: o
            }, [i(e(ae), {
                slot: "icon-only",
                class: Q(["append"]),
                src: e(u)
            }, null, 8, ["src"]), t("span", Oc, r(n.$t("viewsAssets.addAccount")), 1)])])])]))
        }
    }),
    Dc = q(Ec, [
        ["__scopeId", "data-v-bc85c957"]
    ]),
    Bc = {
        class: "card-info"
    },
    Hc = ["src"],
    Wc = {
        class: "bank-info"
    },
    Uc = {
        class: "bank-name"
    },
    Fc = {
        class: "bank-account"
    },
    jc = {
        key: 0,
        class: "bank-account"
    },
    Gc = G({
        __name: "BankCard",
        props: {
            cardInfo: {},
            type: {
                default: "info"
            },
            relatedCode: {}
        },
        setup(a) {
            const l = an(),
                s = () => {
                    l.push("/withdrawalBindAccount")
                };
            return (o, u) => {
                var n, d, m, f, p, h;
                return c(), _("div", {
                    class: Q(["bank-card-wrap", {
                        active: ((n = a.cardInfo) == null ? void 0 : n.relatedCode) === a.relatedCode
                    }, {
                        action: a.type === "action"
                    }])
                }, [a.type === "info" ? (c(), _(ee, {
                    key: 0
                }, [t("div", Bc, [t("img", {
                    src: (d = a.cardInfo) == null ? void 0 : d.icon,
                    alt: "bank logo",
                    class: "bank-logo"
                }, null, 8, Hc), t("div", Wc, [t("p", Uc, r((m = a.cardInfo) == null ? void 0 : m.name), 1), t("p", Fc, r(e(rs)((f = a.cardInfo) == null ? void 0 : f.BANKACCOUNT)), 1), (p = a.cardInfo) != null && p.IFSC ? (c(), _("p", jc, r(e(rs)((h = a.cardInfo) == null ? void 0 : h.IFSC)), 1)) : S("", !0)])]), qs(o.$slots, "action", {}, void 0, !0)], 64)) : (c(), _("div", {
                    key: 1,
                    class: "add",
                    onClick: s
                }, [i(e(ae), {
                    slot: "icon-only",
                    class: "append-icon",
                    src: e($e)("./svg/append.svg")
                }, null, 8, ["src"]), H(" " + r(o.$t("viewsAssets.addAccount")), 1)]))], 2)
            }
        }
    }),
    $n = q(Gc, [
        ["__scopeId", "data-v-a7333e74"]
    ]),
    zc = {
        class: "bind-title flex-between"
    },
    qc = G({
        __name: "BindAccount",
        props: {
            accountList: {
                default: () => []
            },
            bindAccountMax: {},
            tabCode: {}
        },
        emits: ["changeActiveAccount"],
        setup(a, {
            expose: l,
            emit: s
        }) {
            const o = Ye(),
                u = an(),
                n = s;
            let d = a;
            const m = I(d.accountList[0]),
                {
                    tenantInfo: f
                } = De(o),
                p = () => {
                    u.push("/withdrawalAccount")
                },
                h = I(""),
                v = g => {
                    n("changeActiveAccount", g), h.value = g, m.value = d.accountList.find(w => w.relatedCode === g)
                };
            return lt(() => d.accountList, g => {
                g.length && g[0].relatedCode && (h.value = g[0].relatedCode, m.value = g[0])
            }, {
                immediate: !0
            }), l({
                getAccountValue: () => ({
                    account: m.value.IFSC || m.value.BANKACCOUNT,
                    realName: m.value.REALNAME,
                    bankAccount: d.tabCode === "BANK" ? m.value.BANKACCOUNT : "",
                    tenantWithdrawTypeSubId: m.value.tenantWithdrawTypeSubId,
                    code: m.value.code
                })
            }), (g, w) => (c(), _(ee, null, [t("div", zc, [t("span", null, r(g.$t("viewsAssets.withdrawalAccount")), 1), t("span", {
                class: "my-account",
                onClick: p
            }, r(g.$t("viewsAssets.myAccount")), 1)]), a.accountList.length ? (c(!0), _(ee, {
                key: 1
            }, fe(a.accountList, C => (c(), N($n, {
                cardInfo: C,
                type: "info",
                relatedCode: e(h),
                onClick: x => v(C.relatedCode)
            }, {
                action: b(() => [C.relatedCode === e(h) ? (c(), N(e(ae), {
                    key: 0,
                    slot: "icon-only",
                    src: e($e)("./svg/ok.svg"),
                    class: "ok-icon"
                }, null, 8, ["src"])) : S("", !0)]),
                _: 2
            }, 1032, ["cardInfo", "relatedCode", "onClick"]))), 256)) : (c(), N(Dc, {
                key: 0
            }))], 64))
        }
    }),
    _o = q(qc, [
        ["__scopeId", "data-v-ed83ccfc"]
    ]),
    Yc = {
        class: "balance-area"
    },
    Kc = {
        class: "balance-wrap"
    },
    Qc = {
        class: "account"
    },
    Jc = {
        class: "balance-w"
    },
    Xc = {
        class: "amount"
    },
    Zc = {
        key: 0,
        class: "withdraw-tip"
    },
    ed = {
        key: 1,
        class: "withdraw-tip"
    },
    td = {
        class: "balance-w"
    },
    ad = G({
        __name: "BalanceArea",
        props: {
            merchantCy: {},
            isDemo: {
                type: Boolean
            },
            betAmount: {},
            prompt: {},
            balance: {},
            isHideAuditRecords: {
                type: Boolean
            }
        },
        emits: ["recordHandle"],
        setup(a, {
            emit: l
        }) {
            const s = l,
                o = () => {
                    s("recordHandle")
                };
            return (u, n) => (c(), _("div", Yc, [t("p", Kc, [t("span", Qc, r(u.$t("label.accountBalance")), 1), t("span", Jc, [H(r(a.merchantCy), 1), t("span", Xc, r(e(re)(a.balance, {
                showSuffix: !0
            })), 1)])]), a.isDemo ? (c(), _("p", Zc, r(a.prompt), 1)) : S("", !0), !a.isDemo && a.betAmount > 0 ? (c(), _("p", ed, [H(r(u.$t("splice.withdrawCondition1")) + " ", 1), t("span", td, r("".concat(a.merchantCy, " ") + e(re)(a.betAmount, {
                showSuffix: !0
            })), 1), H(" " + r(u.$t("splice.withdrawCondition2")) + " ", 1), a.isHideAuditRecords ? S("", !0) : (c(), _("span", {
                key: 0,
                class: "link-text",
                onClick: o
            }, r(u.$t("viewsAssets.viewDetail")), 1))])) : S("", !0)]))
        }
    }),
    wo = q(ad, [
        ["__scopeId", "data-v-cbdb7f9a"]
    ]),
    nd = {
        class: "amount-list flex-between"
    },
    sd = ["onClick"],
    od = {
        class: "amount"
    },
    ld = G({
        __name: "AmountBtnList",
        props: {
            amountList: {},
            amount: {},
            balance: {},
            isVirtualCurrency: {
                type: Boolean
            }
        },
        emits: ["amountHandle"],
        setup(a, {
            emit: l
        }) {
            const s = l,
                o = u => {
                    s("amountHandle", u)
                };
            return (u, n) => (c(), _("ul", nd, [(c(!0), _(ee, null, fe(a.amountList, d => (c(), _("li", {
                key: d,
                class: Q(["amount-item", {
                    active: Number(a.amount) === d,
                    disabled: a.balance < d
                }]),
                onClick: m => o(d)
            }, [i(Ka, null, {
                default: b(() => [t("span", od, r(e(re)(d, {
                    showSuffix: !0
                })), 1)]),
                _: 2
            }, 1024)], 10, sd))), 128)), n[0] || (n[0] = t("li", null, null, -1)), n[1] || (n[1] = t("li", null, null, -1))]))
        }
    }),
    Ya = q(ld, [
        ["__scopeId", "data-v-a747fdc3"]
    ]),
    id = {
        class: "fee"
    },
    rd = {
        class: "handling-fee"
    },
    ud = ["innerHTML"],
    cd = G({
        __name: "FeeTip",
        props: {
            amountInput: {},
            merchantCy: {},
            rateValue: {},
            remind: {}
        },
        emits: [],
        setup(a, {
            emit: l
        }) {
            const {
                theme: s
            } = We();
            return (o, u) => (c(), _(ee, null, [a.amountInput ? (c(), _("p", {
                key: 0,
                class: Q(["fee-wrap", e(s)])
            }, [i(e(ae), {
                class: "balance-fee",
                src: "./first/svg/assets/warning.svg"
            }), t("span", id, [H(r(o.$t("viewsAssets.handlingFee")) + ": ", 1), t("span", rd, r(a.merchantCy) + r(e(re)(a.rateValue)), 1)])], 2)) : S("", !0), a.remind ? (c(), _("p", {
                key: 1,
                class: Q(["remind", {
                    "null-amount": !a.amountInput
                }, e(s)]),
                innerHTML: a.remind
            }, null, 10, ud)) : S("", !0)], 64))
        }
    }),
    dd = q(cd, [
        ["__scopeId", "data-v-fde022a4"]
    ]),
    md = {
        class: "item item-1"
    },
    pd = {
        key: 0
    },
    fd = {
        class: "item item-2"
    },
    hd = {
        key: 0
    },
    vd = G({
        __name: "Step",
        props: {
            step: {}
        },
        setup(a) {
            return (l, s) => (c(), _("div", {
                class: Q(["step-wrap", "step-".concat(a.step)])
            }, [t("div", md, [a.step === 1 ? (c(), _("span", pd, "1")) : (c(), N(e(ae), {
                key: 1,
                slot: "icon-only",
                src: e($e)("./svg/ok.svg"),
                class: "ok-icon"
            }, null, 8, ["src"]))]), s[0] || (s[0] = t("div", {
                class: "line line-1"
            }, null, -1)), t("div", fd, [a.step >= 1 && a.step < 3 ? (c(), _("span", hd, "2")) : (c(), N(e(ae), {
                key: 1,
                slot: "icon-only",
                src: e($e)("./svg/ok.svg"),
                class: "ok-icon"
            }, null, 8, ["src"]))]), s[1] || (s[1] = t("div", {
                class: "line line-2"
            }, null, -1)), s[2] || (s[2] = t("div", {
                class: "item item-3"
            }, "3", -1))], 2))
        }
    }),
    Yn = q(vd, [
        ["__scopeId", "data-v-d0250064"]
    ]),
    bd = {},
    gd = {
        class: "forgot-password"
    },
    yd = {
        class: "tips"
    };

function _d(a, l) {
    return c(), _(ee, null, [t("div", gd, r(a.$t("label.forgotPassword")), 1), t("div", yd, r(a.$t("label.forgotPasswordTips")), 1)], 64)
}
const Kn = q(bd, [
        ["render", _d],
        ["__scopeId", "data-v-2fc56b65"]
    ]),
    wa = I(0),
    Ca = I(""),
    Da = I(""),
    $a = I(""),
    bn = I(""),
    Ba = I(""),
    ys = I(null),
    gn = I(null),
    _s = I(null),
    Ia = I(0),
    Ta = I(!1),
    Ha = I(!1),
    wd = I(""),
    un = a => {
        const l = Bt(),
            s = () => {
                var f;
                wa.value = 0, Ca.value = "", Da.value = "", $a.value = "", bn.value = "", Ba.value = "", Ia.value = 0, Ta.value = !1, Ha.value = !1, (f = gn.value) == null || f.clearPassword()
            },
            o = async () => {
                const f = kt(),
                    p = await f.user || await f.getUser();
                l.isAllowResetWithdrawPassword && l.isCanSms && (p != null && p.phoneNumber) ? wa.value = 1 : (ve.push("/notification"), a == null || a())
            },
            u = vn(async () => {
                var f;
                if (!Ca.value) return Le("hint.tipPhone");
                (f = ys.value) != null && f.validatePhone() && (wa.value = 2)
            }, 800),
            n = vn(async () => {
                if ($a.value.length < 6) return Le("toast.invalidPassword");
                if ($a.value !== bn.value) return Le("toast.twoPsInconsistent");
                const f = {
                    operatingType: {
                        operatingType: "editByToken",
                        token: Ba.value
                    },
                    password: $a.value
                };
                try {
                    const p = await fl(f);
                    Le("toast.modificationSuccessful"), queueMicrotask(() => {
                        var h;
                        (h = gn.value) == null || h.modalDismiss(), s()
                    })
                } finally {}
            }, 800),
            d = async () => {
                if (Ta.value) return;
                Ta.value = !0;
                const f = {
                    type: "change_asset_password",
                    identifier: Ca.value,
                    identifierMode: "specificMatch",
                    identifierType: "phone"
                };
                try {
                    await vl(f), Le("toast.sendSuccessfully"), Ia.value = 60, Ha.value = !0;
                    const p = setInterval(() => {
                        Ia.value--, Ia.value <= 0 && (clearInterval(p), Ha.value = !1)
                    }, 1e3)
                } finally {
                    Ta.value = !1
                }
            },
            m = vn(async () => {
                var p;
                if (!Da.value) return Le("toast.enterVerifyCode");
                if (!((p = _s.value) != null && p.validateCode())) return;
                const f = {
                    type: "change_asset_password",
                    identifier: Ca.value,
                    identifierMode: "specificMatch",
                    identifierType: "phone",
                    otp: Da.value
                };
                try {
                    const h = await hl(f);
                    Ba.value = h.token, Le("toast.verificationSuccess"), wa.value = 3
                } finally {}
            }, 800);
        return {
            ressetPwStep: wa,
            phoneNumber: Ca,
            code: Da,
            password: $a,
            confirmPassword: bn,
            step1Comp: ys,
            step3Comp: gn,
            codeToken: Ba,
            countdown: Ia,
            prefixLoading: Ta,
            verifySended: Ha,
            phoneNumberMask: wd,
            step2Comp: _s,
            sendCode: d,
            resetPwInfo: s,
            forgetHandle: o,
            validatePhoneNumber: u,
            handleEditAssetPassword: n,
            onOptVerify: m
        }
    },
    Cd = {},
    $d = {
        class: "submit-btn"
    };

function Id(a, l) {
    return c(), _("div", $d, r(a.$t("viewsAssets.rechargeTips03")), 1)
}
const Qn = q(Cd, [
        ["render", Id],
        ["__scopeId", "data-v-f50b3800"]
    ]),
    Td = {
        class: "step-1-wrap"
    },
    Ad = {
        class: "text"
    },
    kd = G({
        __name: "Step1",
        setup(a, {
            expose: l
        }) {
            const {
                ressetPwStep: s,
                validatePhoneNumber: o,
                phoneNumber: u,
                phoneNumberMask: n
            } = un(), d = F(() => bl.use("tenantInfo").get("registerBindGcashMaya") ? La("hint.invalidGcashMaya") : La("hint.invalidPhone")), m = I(null), f = I(!1);
            return l({
                validatePhone: () => {
                    var v;
                    const h = (v = m.value) == null ? void 0 : v.querySelectorAll(".ion-invalid");
                    return !(h && h.length)
                }
            }), Wt(async () => {
                const h = kt(),
                    v = await h.user || await h.getUser();
                v != null && v.phoneNumber && (u.value = v.phoneNumber, n.value = gl(v.phoneNumber), f.value = !0)
            }), (h, v) => (c(), _("div", Td, [i(Kn), i(Yn, {
                step: e(s)
            }, null, 8, ["step"]), v[1] || (v[1] = t("div", {
                class: "line"
            }, null, -1)), t("div", Ad, r(h.$t("components.forget1")), 1), t("div", {
                class: "phone-input",
                ref_key: "phoneRef",
                ref: m
            }, [i(qe, {
                modelValue: e(u),
                "onUpdate:modelValue": v[0] || (v[0] = y => Z(u) ? u.value = y : null),
                type: "phone",
                bgColor: "--color-bg-400",
                "error-text": e(d),
                placeholder: h.$t("label.phonePlaceholder"),
                clearInput: "",
                required: "",
                name: "username",
                autocomplete: "username",
                scene: "login",
                readonly: e(f)
            }, null, 8, ["modelValue", "error-text", "placeholder", "readonly"])], 512), i(Qn, {
                onClick: e(o)
            }, null, 8, ["onClick"])]))
        }
    }),
    Sd = q(kd, [
        ["__scopeId", "data-v-87284b6f"]
    ]),
    xd = {
        class: "step-2-wrap"
    },
    Ld = {
        class: "code-text"
    },
    Nd = G({
        __name: "Step2",
        setup(a, {
            expose: l
        }) {
            const {
                ressetPwStep: s,
                code: o,
                countdown: u,
                prefixLoading: n,
                verifySended: d,
                sendCode: m,
                onOptVerify: f,
                phoneNumberMask: p
            } = un(), h = I(null);
            return l({
                validateCode: () => {
                    var g;
                    const y = (g = h.value) == null ? void 0 : g.querySelectorAll(".ion-invalid");
                    return !(y && y.length)
                }
            }), (y, g) => (c(), _("div", xd, [i(Kn), i(Yn, {
                step: e(s)
            }, null, 8, ["step"]), t("div", Ld, r(y.$t("components.sendVerifyCode", {
                phone: e(p)
            })), 1), t("div", {
                class: "code-input",
                ref_key: "codeRef",
                ref: h
            }, [i(qe, {
                modelValue: e(o),
                "onUpdate:modelValue": g[0] || (g[0] = w => Z(o) ? o.value = w : null),
                loading: e(n),
                type: "captcha",
                bgColor: "--color-bg-400",
                verifySended: e(d),
                countdown: e(u),
                verifyHandle: e(m),
                "error-text": y.$t("hint.invalidVerifyCode"),
                placeholder: y.$t("label.verifyCode"),
                required: ""
            }, null, 8, ["modelValue", "loading", "verifySended", "countdown", "verifyHandle", "error-text", "placeholder"])], 512), i(Qn, {
                onClick: e(f)
            }, null, 8, ["onClick"])]))
        }
    }),
    Pd = q(Nd, [
        ["__scopeId", "data-v-0f986043"]
    ]),
    Rd = {
        class: "step-3-wrap"
    },
    Vd = {
        class: "set-password pw-text"
    },
    Md = {
        class: "confirm-password pw-text"
    },
    Od = G({
        __name: "Step3",
        emits: ["modalDismiss"],
        setup(a, {
            expose: l,
            emit: s
        }) {
            const o = s,
                {
                    ressetPwStep: u,
                    handleEditAssetPassword: n,
                    password: d,
                    confirmPassword: m
                } = un(),
                f = w => {
                    d.value = w
                },
                p = w => {
                    m.value = w
                },
                h = I(null),
                v = I(null);
            return l({
                clearPassword: () => {
                    var w, C;
                    (w = h.value) == null || w.clear(), (C = v.value) == null || C.clear()
                },
                modalDismiss: () => {
                    console.log("modalDismiss"), o("modalDismiss")
                }
            }), (w, C) => (c(), _("div", Rd, [i(Kn), i(Yn, {
                step: e(u)
            }, null, 8, ["step"]), t("div", Vd, r(w.$t("components.forget3")), 1), i(Mt, {
                class: "password-input",
                focus: "",
                onInput: f,
                ref_key: "passwordRef",
                ref: h
            }, null, 512), t("div", Md, r(w.$t("label.confirmPassword")), 1), i(Mt, {
                class: "password-input",
                onInput: p,
                ref_key: "confirmPasswordRef",
                ref: v
            }, null, 512), i(Qn, {
                onClick: e(n)
            }, null, 8, ["onClick"])]))
        }
    }),
    Ed = q(Od, [
        ["__scopeId", "data-v-3e832a73"]
    ]),
    Dd = {
        class: "title"
    },
    Bd = {
        class: "withdraw"
    },
    Hd = {
        key: 0,
        class: "amuont"
    },
    Wd = {
        class: "sum"
    },
    Ud = {
        key: 1,
        class: "amuont"
    },
    Fd = {
        class: "sum"
    },
    jd = {
        class: "rate-type-text"
    },
    Gd = {
        key: 3,
        class: "submit submit-btn"
    },
    zd = G({
        __name: "ConfirmModal",
        props: Se({
            amountInput: {},
            rateValue: {},
            merchantCy: {},
            rateType: {},
            receiveAmount: {},
            passwordSwitch: {}
        }, {
            visible: {
                type: Boolean,
                required: !0
            },
            visibleModifiers: {}
        }),
        emits: Se(["passwordHandle", "onWithdrawCreate", "update:visible"], ["update:visible"]),
        setup(a, {
            emit: l
        }) {
            const {
                theme: s
            } = We(), o = I(), u = l, n = ct(a, "visible"), d = a, m = () => {
                var x;
                w.value !== 0 && h(), console.log("props?.passwordSwitch", d == null ? void 0 : d.passwordSwitch), (d == null ? void 0 : d.passwordSwitch) === "ON" && ((x = o.value) == null || x.clear()), u("update:visible", !1)
            }, f = () => {
                u("onWithdrawCreate")
            }, p = x => {
                u("passwordHandle", x)
            }, {
                resetPwInfo: h,
                step1Comp: v,
                step3Comp: y,
                step2Comp: g,
                ressetPwStep: w,
                forgetHandle: C
            } = un(m);
            return (x, $) => (c(), N(e(Ra), {
                id: "confirmModalWithdraw",
                "is-open": n.value,
                onDidDismiss: m
            }, {
                default: b(() => [t("div", {
                    class: Q([e(s), "pop-wrap"])
                }, [i(e(ae), {
                    class: "absolute close",
                    icon: e(Kl),
                    onClick: m
                }, null, 8, ["icon"]), e(w) === 0 ? (c(), _(ee, {
                    key: 0
                }, [t("p", Dd, r(x.$t("viewsAssets.enterWithdrawalPassword")), 1), t("p", Bd, r(x.$t("viewsAssets.withdraw")), 1), a.rateType == "fixed" ? (c(), _("p", Hd, [H(r(a.merchantCy) + " ", 1), t("span", Wd, r(e(re)(Number(a.amountInput) > 0 ? Math.max(Number(a.amountInput) - a.rateValue, 0) : 0)), 1)])) : (c(), _("p", Ud, [H(r(a.merchantCy) + " ", 1), t("span", Fd, r(e(re)(a.receiveAmount > 0 ? Math.max(Number(a.amountInput) - a.rateValue, 0) : 0)), 1)])), $[1] || ($[1] = t("p", {
                    class: "line h-[1px] w-full mb-4"
                }, null, -1)), t("div", jd, [t("p", null, r(x.$t("viewsAssets.serviceFee")), 1), t("p", null, r(a.merchantCy) + r(e(re)(a.rateValue)), 1)]), a.passwordSwitch === "ON" ? (c(), N(Mt, {
                    key: 2,
                    class: "password-input",
                    ref_key: "passwordRef",
                    ref: o,
                    onInput: p,
                    focus: ""
                }, null, 512)) : (c(), _("div", Gd, [i(Ot, {
                    onClick: f
                }, {
                    default: b(() => [H(r(x.$t("activity.redPacket10")), 1)]),
                    _: 1
                })])), a.passwordSwitch === "ON" ? (c(), _("div", {
                    key: 4,
                    class: "forgot-password",
                    onClick: $[0] || ($[0] = (...A) => e(C) && e(C)(...A))
                }, r(x.$t("label.forgotPassword")) + "? ", 1)) : S("", !0)], 64)) : e(w) === 1 ? (c(), N(Sd, {
                    key: 1,
                    ref_key: "step1Comp",
                    ref: v
                }, null, 512)) : e(w) === 2 ? (c(), N(Pd, {
                    key: 2,
                    ref_key: "step2Comp",
                    ref: g
                }, null, 512)) : e(w) === 3 ? (c(), N(Ed, {
                    key: 3,
                    ref_key: "step3Comp",
                    ref: y,
                    onModalDismiss: m
                }, null, 512)) : S("", !0)], 2)]),
                _: 1
            }, 8, ["is-open"]))
        }
    }),
    Co = q(zd, [
        ["__scopeId", "data-v-95efb1ef"]
    ]),
    qd = {
        class: "text-center mt-3"
    },
    Yd = {
        class: "text-base"
    },
    Kd = {
        class: "text-[0.8125rem] text-center"
    },
    Qd = {
        key: 0,
        class: "text-center"
    },
    Jd = {
        key: 1,
        class: "text-center"
    },
    Xd = {
        class: "btn-c"
    },
    Zd = G({
        __name: "WithdrawHint",
        props: Se({
            hintIndex: {}
        }, {
            visible: {
                type: Boolean,
                required: !0
            },
            visibleModifiers: {}
        }),
        emits: Se(["update:visible"], ["update:visible"]),
        setup(a, {
            emit: l
        }) {
            const {
                theme: s
            } = We(), o = l, u = ct(a, "visible"), n = () => {
                o("update:visible", !1)
            };
            return (d, m) => (c(), N(e(Ra), {
                class: Q([e(s), "withdrawHint"]),
                "is-open": u.value,
                onDidDismiss: n
            }, {
                default: b(() => [t("div", qd, [t("p", Yd, r(d.$t("main.tips")), 1)]), t("div", Kd, [a.hintIndex === "1" ? (c(), _("p", Qd, r(d.$t("viewsAssets.demoUnWithdraw")), 1)) : S("", !0), a.hintIndex === "2" ? (c(), _("p", Jd, r(d.$t("viewsAssets.singleDepositWithdrawal")), 1)) : S("", !0)]), t("div", Xd, [i(Ot, {
                    onClick: n
                }, {
                    default: b(() => [H(r(d.$t("activity.redPacket10")), 1)]),
                    _: 1
                })])]),
                _: 1
            }, 8, ["class", "is-open"]))
        }
    }),
    $o = q(Zd, [
        ["__scopeId", "data-v-6be7af4a"]
    ]),
    em = {
        class: "balance-area"
    },
    tm = {
        class: "balance-wrap"
    },
    am = {
        class: "balance-content"
    },
    nm = {
        class: "balance-amount"
    },
    sm = {
        class: "balance-wrap"
    },
    om = {
        class: "balance-content"
    },
    lm = {
        class: "balance-amount"
    },
    im = {
        class: "detail-icon"
    },
    rm = G({
        __name: "BindBalanceArea",
        props: {
            isHideAuditRecords: {
                type: Boolean
            },
            betAmount: {},
            balance: {}
        },
        emits: ["recordHandle"],
        setup(a, {
            emit: l
        }) {
            const s = ut({
                    balance: 0,
                    betAmount: 0
                }),
                o = ut({
                    balance: !1,
                    betAmount: !1
                }),
                u = async (w, C) => {
                    s[C] = 0;
                    const x = w / 2e4;
                    for (; s[C] < w / 100;) await Na(1), s[C] += x;
                    s[C] = w / 100, o[C] = !1
                },
                n = async () => {
                    let w = 0;
                    o.balance = !0;
                    const C = await kt().setAssets();
                    if (w = (C == null ? void 0 : C.balance) || 0, !w) return o.balance = !1;
                    u(w, "balance")
                },
                d = async () => {
                    o.betAmount = !0;
                    const w = await yl(),
                        C = bo(w);
                    if (!C) return o.betAmount = !1;
                    u(C, "betAmount")
                };
            o.balance = !0, o.betAmount = !0;
            const m = l,
                f = a,
                p = () => {
                    m("recordHandle")
                },
                h = async () => {
                    console.log(f.balance, "balance"), u(f.balance * 100, "balance")
                },
                v = async () => {
                    u(f.betAmount * 100, "betAmount")
                },
                y = Cn(() => {
                    if (!f.balance) {
                        setTimeout(() => {
                            o.balance = !1
                        }, 1e3);
                        return
                    }
                    h(), y()
                }, {
                    flush: "post"
                }),
                g = Cn(() => {
                    if (!f.betAmount) {
                        setTimeout(() => {
                            o.betAmount = !1
                        }, 1e3);
                        return
                    }
                    v(), g()
                }, {
                    flush: "post"
                });
            return (w, C) => {
                var x, $;
                return c(), _("div", em, [t("div", tm, [i(e(ae), {
                    class: Q(["icon-color refresh-icon rotate-[30deg]", {
                        "animate-refresh": e(o).balance
                    }]),
                    onClick: n,
                    src: "./first/svg/perfil/refresh.svg"
                }, null, 8, ["class"]), t("p", am, r(w.$t("depositWithdrawal.000035")), 1), t("p", nm, r(e(re)((x = e(s).balance) != null ? x : 0, {
                    showSuffix: !0
                })), 1)]), t("div", sm, [i(e(ae), {
                    class: Q(["icon-color refresh-icon rotate-[30deg]", {
                        "animate-refresh": e(o).betAmount
                    }]),
                    src: "./first/svg/perfil/refresh.svg",
                    onClick: d
                }, null, 8, ["class"]), t("div", null, [t("p", om, r(w.$t("depositWithdrawal.000016")), 1), t("p", lm, r(e(re)(($ = e(s).betAmount) != null ? $ : 0, {
                    showSuffix: !0
                })), 1), a.isHideAuditRecords ? S("", !0) : (c(), _("p", {
                    key: 0,
                    class: "detail",
                    onClick: C[0] || (C[0] = A => p())
                }, [t("span", null, r(w.$t("viewsAssets.viewDetail")), 1), t("span", im, [i(e(ae), {
                    src: "./first/svg/agent/agent-detail-icon.svg"
                })])]))])])])
            }
        }
    }),
    Io = q(rm, [
        ["__scopeId", "data-v-538ad36f"]
    ]),
    um = {
        class: "title"
    },
    cm = {
        class: "tile-tab-list-wrap"
    },
    dm = ["onClick"],
    mm = ["src"],
    pm = {
        class: "tab-name"
    },
    fm = {
        class: "tab-item"
    },
    hm = G({
        __name: "TileTab",
        props: Se({
            tabList: {},
            title: {}
        }, {
            tabId: {
                required: !0
            },
            tabIdModifiers: {}
        }),
        emits: Se(["tabChange", "update:tabId"], ["update:tabId"]),
        setup(a, {
            emit: l
        }) {
            const s = zs(),
                o = l,
                u = I(null),
                n = ct(a, "tabId"),
                d = m => {
                    m !== n.value && (o("tabChange", m), o("update:tabId", m))
                };
            return (m, f) => (c(), _("div", Ft({
                class: "tile-tab-area"
            }, e(s), {
                ref_key: "tabEl",
                ref: u
            }), [t("div", um, r(a.title), 1), t("ul", cm, [(c(!0), _(ee, null, fe(a.tabList, p => (c(), _("li", {
                class: Q(["tab-item", {
                    active: n.value === p.id
                }]),
                key: p.id,
                onClick: h => d(p.id)
            }, [t("img", {
                src: p.icon,
                alt: "icon",
                class: "tab-icon"
            }, null, 8, mm), t("div", pm, r(p.name), 1), n.value === p.id ? (c(), N(e(ae), {
                key: 0,
                slot: "icon-only",
                src: e($e)("./svg/ok.svg"),
                class: "ok-icon"
            }, null, 8, ["src"])) : S("", !0)], 10, dm))), 128)), Et(t("li", fm, null, 512), [
                [Dt, !1]
            ])])], 16))
        }
    }),
    To = q(hm, [
        ["__scopeId", "data-v-b0c6500f"]
    ]),
    vm = {
        key: 0,
        class: "header-bottom-area"
    },
    bm = {
        class: "input-wrap"
    },
    gm = {
        key: 1,
        class: "mt-[0.75rem]"
    },
    ym = {
        class: "mt-[0.75rem] mb-[1.5rem] wrapper-tab"
    },
    _m = {
        class: "m-b"
    },
    wm = G({
        __name: "index",
        setup(a) {
            ga(Te => ({
                v363a6747: e(Oe)
            }));
            const {
                theme: l
            } = We(), {
                t: s
            } = ht(), o = I(null), {
                amountInput: u,
                rateValue: n,
                isHasBottomTab: d,
                showCloseBtn: m,
                tabList: f,
                tabId: p,
                merchantCy: h,
                balance: v,
                isDemo: y,
                prompt: g,
                betAmount: w,
                readonly: C,
                placeholder: x,
                amountList: $,
                isBindFirst: A,
                remind: E,
                assets: P,
                rateType: k,
                hintIndex: R,
                demoWithdraw: W,
                confirmModalVisible: M,
                subTabList: V,
                subTabId: T,
                maxAmount: L,
                minAmount: X,
                tabTagInfo: U,
                accountList: O,
                receiveAmount: B,
                bindAccountMax: oe,
                tabCode: ue,
                btnText: ke,
                rechargeRatio: Ie,
                isVirtualCurrency: Re,
                isHideAuditRecords: Ke,
                recordHandle: Ue,
                mainTabChange: ge,
                amountInputChange: ye,
                amountHandle: Be,
                subTabChange: Ne,
                passwordHandle: Me,
                onWithdrawCreate: Ze,
                handleBtnClick: D,
                getWithdrawRate: Y,
                isTileDisplayMode: _e
            } = go(), ie = () => {
                const Te = me => Math.floor(Number(me)).toString();
                u.value = L.value > v.value ? "".concat(Te(v.value)) : "".concat(Te(L.value)), Y()
            }, {
                height: le
            } = Hn(o), Oe = F(() => "".concat(le.value * (d.value ? 1.1 : 3) / 16, "rem")), he = F(() => y.value || Number(u.value) <= 0 || Object.values({
                demo: () => y.value,
                amount: () => Number(u.value) <= 0
            }).some(Fe => Fe()) ? !1 : A.value && !O.value.length ? !0 : Number(u.value) < Number(X.value));
            return (Te, me) => (c(), N(e(Pe), null, {
                default: b(() => {
                    var Fe;
                    return [i(Rs, {
                        contentText: "".concat(e(s)("main.withdraw")),
                        isShowCloseicon: e(m),
                        onRecordHandle: me[0] || (me[0] = () => e(Ue)(e(ot).WITHDRAW_RECORD)),
                        isAlone: e(A)
                    }, null, 8, ["contentText", "isShowCloseicon", "isAlone"]), i(e(ce), {
                        class: Q(["first-content", e(l)])
                    }, {
                        default: b(() => [e(A) ? S("", !0) : (c(), _("div", vm, [me[11] || (me[11] = t("div", {
                            class: "line"
                        }, null, -1)), i(Kt, {
                            tabList: e(f),
                            "tab-id": e(p),
                            "onUpdate:tabId": me[1] || (me[1] = we => Z(p) ? p.value = we : null),
                            type: "main-tab",
                            title: Te.$t("viewsAssets.WithdrawalChannels"),
                            activeBgColor: "--color-bg-100",
                            onTabChange: e(ge)
                        }, null, 8, ["tabList", "tab-id", "title", "onTabChange"]), i(wo, {
                            merchantCy: e(h),
                            isHideAuditRecords: e(Ke),
                            betAmount: e(w),
                            balance: e(v),
                            isDemo: e(y),
                            prompt: e(g),
                            onRecordHandle: me[2] || (me[2] = we => e(Ue)(e(ot).WITHDRAW_AUDIT))
                        }, null, 8, ["merchantCy", "isHideAuditRecords", "betAmount", "balance", "isDemo", "prompt"]), t("div", bm, [i(qe, {
                            type: "withdraw",
                            modelValue: e(u),
                            "onUpdate:modelValue": me[3] || (me[3] = we => Z(u) ? u.value = we : null),
                            readonly: e(C),
                            placeholder: e(x),
                            onSetMaxValue: ie,
                            onInput: e(ye),
                            "error-text": Te.$t("toast.0003")
                        }, null, 8, ["modelValue", "readonly", "placeholder", "onInput", "error-text"])]), i(Ya, {
                            amountList: e($),
                            isVirtualCurrency: e(Re),
                            amount: e(u),
                            onAmountHandle: e(Be),
                            balance: e(v)
                        }, null, 8, ["amountList", "isVirtualCurrency", "amount", "onAmountHandle", "balance"]), i(dd, {
                            amountInput: e(u),
                            merchantCy: e(h),
                            rateValue: e(n),
                            remind: e(E)
                        }, null, 8, ["amountInput", "merchantCy", "rateValue", "remind"])])), e(A) ? (c(), _("div", gm, [i(Io, {
                            betAmount: e(w),
                            balance: e(v),
                            isHideAuditRecords: e(Ke),
                            onRecordHandle: me[4] || (me[4] = we => e(Ue)(e(ot).WITHDRAW_AUDIT))
                        }, null, 8, ["betAmount", "balance", "isHideAuditRecords"]), t("div", ym, [e(_e) ? (c(), N(To, {
                            key: 1,
                            title: Te.$t("viewsAssets.WithdrawalChannels"),
                            tabList: e(f),
                            "tab-id": e(p),
                            "onUpdate:tabId": me[6] || (me[6] = we => Z(p) ? p.value = we : null),
                            onTabChange: e(ge),
                            isNew: !0
                        }, null, 8, ["title", "tabList", "tab-id", "onTabChange"])) : (c(), N(Kt, {
                            key: 0,
                            tabList: e(f),
                            "tab-id": e(p),
                            "onUpdate:tabId": me[5] || (me[5] = we => Z(p) ? p.value = we : null),
                            onTabChange: e(ge),
                            type: "sub-tab",
                            isNew: !0
                        }, null, 8, ["tabList", "tab-id", "onTabChange"]))]), i(Qa, {
                            rechargeRatio: e(Ie),
                            isVirtualCurrency: e(Re),
                            amountInput: e(u),
                            merchantCy: e(h),
                            rateValue: e(n),
                            type: "withdraw"
                        }, {
                            amountBtn: b(() => [i(Ya, {
                                amountList: e($),
                                isVirtualCurrency: e(Re),
                                amount: e(u),
                                onAmountHandle: e(Be),
                                balance: e(v)
                            }, null, 8, ["amountList", "isVirtualCurrency", "amount", "onAmountHandle", "balance"])]),
                            amountInput: b(() => [i(qe, {
                                type: "withdraw",
                                modelValue: e(u),
                                "onUpdate:modelValue": me[7] || (me[7] = we => Z(u) ? u.value = we : null),
                                readonly: e(C),
                                placeholder: e(x),
                                onSetMaxValue: ie,
                                onInput: e(ye),
                                "error-text": Te.$t("toast.0003")
                            }, null, 8, ["modelValue", "readonly", "placeholder", "onInput", "error-text"])]),
                            _: 1
                        }, 8, ["rechargeRatio", "isVirtualCurrency", "amountInput", "merchantCy", "rateValue"]), i(_o, {
                            accountList: e(O),
                            bindAccountMax: e(oe),
                            tabCode: e(ue),
                            ref_key: "accountEl",
                            ref: qn
                        }, null, 8, ["accountList", "bindAccountMax", "tabCode"])])) : (c(), _(ee, {
                            key: 2
                        }, [t("div", _m, [i(Kt, {
                            title: Te.$t("label.withdrawSubType"),
                            tabList: e(V),
                            "tab-id": e(T),
                            "onUpdate:tabId": me[8] || (me[8] = we => Z(T) ? T.value = we : null),
                            tagInfo: e(U),
                            onTabChange: e(Ne),
                            type: "sub-tab"
                        }, null, 8, ["title", "tabList", "tab-id", "tagInfo", "onTabChange"])]), i(Pc, {
                            dynamicType: e(It),
                            ref_key: "formEl",
                            ref: qa,
                            typeId: e(p)
                        }, null, 8, ["dynamicType", "typeId"])], 64))]),
                        _: 1
                    }, 8, ["class"]), i(Pa, {
                        merchantCy: e(h),
                        disabled: e(he),
                        ref_key: "footEl",
                        ref: o,
                        textContent: Te.$t("viewsAssets.receive"),
                        isHasBottomTab: e(d),
                        btnText: e(ke),
                        onSubmitForm: e(D)
                    }, null, 8, ["merchantCy", "disabled", "textContent", "isHasBottomTab", "btnText", "onSubmitForm"]), i(Co, {
                        visible: e(M),
                        "onUpdate:visible": me[9] || (me[9] = we => Z(M) ? M.value = we : null),
                        merchantCy: e(h),
                        amountInput: e(u),
                        rateValue: e(n),
                        rateType: e(k),
                        receiveAmount: e(B),
                        passwordSwitch: (Fe = e(P)) == null ? void 0 : Fe.passwordSwitch,
                        onPasswordHandle: e(Me),
                        onOnWithdrawCreate: e(Ze)
                    }, null, 8, ["visible", "merchantCy", "amountInput", "rateValue", "rateType", "receiveAmount", "passwordSwitch", "onPasswordHandle", "onOnWithdrawCreate"]), i($o, {
                        visible: e(W),
                        "onUpdate:visible": me[10] || (me[10] = we => Z(W) ? W.value = we : null),
                        hintIndex: e(R)
                    }, null, 8, ["visible", "hintIndex"])]
                }),
                _: 1
            }))
        }
    }),
    Cm = q(wm, [
        ["__scopeId", "data-v-5efc10a1"]
    ]),
    t_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Cm
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Jn = () => {
        const a = Bt(),
            l = I(a.tabPageIndex || ot.WITHDRAW_RECORD),
            {
                isHideAuditRecords: s,
                userWithdrawInfo: o
            } = Ql(a),
            u = [{
                value: ot.WITHDRAW_RECORD,
                text: "viewsAssets.withdrawalRecord"
            }, {
                value: ot.WITHDRAW_AUDIT,
                text: "viewsAssets.auditRecord"
            }];
        return Wt(() => {
            qt(o.value) && a.setUserWithdrawInfo()
        }), {
            tabValue: l,
            tabList: u,
            isHideAuditRecords: s
        }
    },
    Ao = () => {
        const a = Ye(),
            l = I([]);
        let s = [];
        const o = I(!1),
            u = ["success"],
            n = ["refuse", "confiscate", "autoError"],
            d = I(""),
            m = I(!1),
            f = I("today"),
            p = ut({
                page: 1,
                pageSize: 100,
                startTime: "",
                endTime: ""
            }),
            h = ut({
                orderNo: "",
                amount: 0,
                tax: 0,
                status: "success",
                withdrawalTime: new Date,
                withdrawalType: "commission",
                actualWithdrawals: 0,
                withdrawalAccount: "",
                tenantWithdrawTypeId: 0,
                payWithdrawTypeName: null
            }),
            {
                t: v
            } = ht(),
            y = F(() => {
                var P;
                return [{
                    name: "".concat(v("viewsAssets.createTime")),
                    value: "".concat(Lt(h.withdrawalTime, "YYYY-MM-DD HH:mm:ss"))
                }, {
                    name: "".concat(v("viewsAssets.transactionType")),
                    value: h.payWithdrawTypeName
                }, {
                    name: "".concat(v("viewsAssets.actualAmountReceived")),
                    amount: h.actualWithdrawals
                }, {
                    name: "".concat(v("viewsAssets.serviceFee")),
                    amount: h.tax
                }, {
                    name: "".concat(v("viewsAssets.transactionAccount")),
                    value: h.bankAccount
                }, {
                    name: "".concat(v("label.IFSC")),
                    value: h.withdrawalAccount,
                    isShow: h.payWithdrawTypeName === "BANK" && ((P = a.tenantInfo) == null ? void 0 : P.code) === "IN"
                }, {
                    name: "".concat(v("viewsAssets.orderNumber")),
                    value: h.orderNo,
                    copy: !0
                }, h.status == "refuse" || h.status == "confiscate" && h.appRemark ? {
                    name: "".concat(v("viewsAssets.Remark")),
                    value: h.appRemark
                } : ""]
            }),
            g = P => {
                const k = Os(P);
                p.startTime = k == null ? void 0 : k.startTime, p.endTime = k == null ? void 0 : k.endTime, p.page = 1, E()
            },
            w = P => {
                P.detail.complete(), E()
            },
            C = P => {
                const k = s.find(R => R.orderNo == P);
                Object.assign(h, k), o.value = !0
            };
        Wn(async () => {
            g(f.value), a.getTenantInfo()
        });
        const x = Sn(u, n),
            $ = P => u.includes(P) || n.includes(P) ? "".concat(v("status.".concat(P))) : "".concat(v("viewsAssets.inWithdrawal")),
            A = async P => {
                const k = [];
                for (const R of P) {
                    const {
                        withdrawalTime: W,
                        amount: M,
                        status: V,
                        orderNo: T
                    } = R, L = await Es(M);
                    k.push({
                        name: "".concat(v("viewsAssets.withdraw")),
                        time: W,
                        amount: M,
                        orderNo: T,
                        statusColor: x(V),
                        status: $(V),
                        realCurrency: L
                    })
                }
                return k
            };
        async function E() {
            await ha(), m.value = !0;
            const P = await _l(p);
            m.value = !1, P && "withdrawalOrderPage" in P && (d.value = "".concat(Xe(P.sumValues ? P.sumValues : 0)), l.value = await A(P.withdrawalOrderPage), s = P.withdrawalOrderPage)
        }
        return {
            sumValues: d,
            loading: m,
            recordList: l,
            modalVisible: o,
            withdrawDetail: h,
            changeTime: f,
            orderList: y,
            handleRefresh: w,
            detailHandle: C,
            timeChange: g,
            t: v
        }
    },
    $m = {
        class: "time"
    },
    Im = {
        class: "total-area"
    },
    Tm = G({
        __name: "TopArea",
        props: Se({
            totalAmount: {
                default: "0"
            },
            totalText: {},
            size: {
                default: "3"
            },
            iconPath: {}
        }, {
            changeTime: {
                required: !0
            },
            changeTimeModifiers: {}
        }),
        emits: Se(["timeChange", "update:changeTime"], ["update:changeTime"]),
        setup(a, {
            emit: l
        }) {
            const {
                skin: s
            } = We(), o = {
                default: "flex-end"
            }, u = l, n = ct(a, "changeTime"), d = Ye(), {
                t: m
            } = ht(), f = F(() => {
                var g;
                return wl((g = d.tenantInfo) == null ? void 0 : g.reportTimeRange)
            }), p = F(() => f.value.length ? "flex-between" : s in o ? o[s] : "flex-start"), h = I(!1), v = () => {
                h.value = !1
            }, y = g => {
                h.value = !1, u("update:changeTime", g.name), u("timeChange", g.name)
            };
            return (g, w) => (c(), _("div", {
                class: Q(["top-area", e(p)])
            }, [e(f).length ? (c(), _(ee, {
                key: 0
            }, [t("div", {
                class: Q(["time-filter-wrap flex-between", {
                    active: e(h)
                }]),
                onClick: w[0] || (w[0] = C => h.value = !0),
                id: "time-popover-button"
            }, [t("div", $m, r(g.$t("date.".concat(n.value))), 1), a.iconPath ? (c(), N(e(ae), {
                key: 0,
                src: a.iconPath,
                class: "report-select-icon"
            }, null, 8, ["src"])) : (c(), N(e(ae), {
                key: 1,
                icon: e(Jl),
                class: "report-select-icon"
            }, null, 8, ["icon"]))], 2), i(e(Xl), {
                mode: "md",
                class: "time-popover",
                trigger: "time-popover-button",
                isOpen: e(h),
                onDidDismiss: v,
                showBackdrop: !1
            }, {
                default: b(() => [i(e(nn), {
                    class: "report-select-row"
                }, {
                    default: b(() => [(c(!0), _(ee, null, fe(e(f), C => (c(), N(e(sn), {
                        size: a.size,
                        class: "select-col",
                        key: C.value,
                        onClick: x => y(C)
                    }, {
                        default: b(() => [t("div", {
                            class: Q(["item", {
                                active: n.value == C.name
                            }])
                        }, r(g.$t("date.".concat(C.name))), 3)]),
                        _: 2
                    }, 1032, ["size", "onClick"]))), 128))]),
                    _: 1
                })]),
                _: 1
            }, 8, ["isOpen"])], 64)) : S("", !0), t("div", Im, [H(r(a.totalText) + ": ", 1), i(He, {
                class: "currency"
            }, {
                default: b(() => [H(r(e(re)(a.totalAmount)), 1)]),
                _: 1
            })])], 2))
        }
    }),
    cn = q(Tm, [
        ["__scopeId", "data-v-90f59315"]
    ]),
    Am = ["onClick"],
    km = {
        class: "flex-between top"
    },
    Sm = {
        class: "amount-wrap"
    },
    xm = {
        class: "flex-between middle"
    },
    Lm = {
        key: 0,
        class: "virtual-currency-amount"
    },
    Nm = {
        class: "flex-between bottom"
    },
    Pm = {
        class: "flex-between"
    },
    Rm = G({
        __name: "RecordList",
        props: {
            recordList: {},
            copyIconPath: {
                default: "./svg/copy.svg"
            }
        },
        emits: ["detailHandle"],
        setup(a, {
            emit: l
        }) {
            const s = Ye(),
                o = l,
                u = m => {
                    o("detailHandle", m)
                };
            F(() => {
                var m;
                return (m = s.tenantInfo) == null ? void 0 : m.currencyConfig
            }), F(() => {
                var m;
                return (m = s.tenantInfo) == null ? void 0 : m.merchantCy
            });
            const n = F(() => {
                    var m;
                    return (m = s.tenantInfo) == null ? void 0 : m.legalTender
                }),
                {
                    isVirtualCurrency: d
                } = De(s);
            return (m, f) => (c(!0), _(ee, null, fe(a.recordList, p => (c(), _("div", {
                class: "record-wrap",
                key: p.orderNo,
                onClick: h => u(p.orderNo)
            }, [t("div", km, [t("p", null, r(p.name), 1), t("div", Sm, [i(He, {
                amount: p.amount,
                "icon-size": "1.25rem",
                "icon-class": "virtual-currency-icon",
                "show-currency-symbol": !0
            }, {
                default: b(() => [t("p", null, r(e(Yt)(p.amount)), 1)]),
                _: 2
            }, 1032, ["amount"])])]), t("div", xm, [t("p", null, r(e(Lt)(p.time, "YYYY-MM-DD HH:mm:ss")), 1), e(d) ? (c(), _("p", Lm, [i(e(ae), {
                slot: "icon-only",
                src: e($e)("./svg/approximatelyEqual.svg"),
                class: "amount-icon"
            }, null, 8, ["src"]), H(" " + r(e(Yt)(p.realCurrency)) + " " + r(e(n)), 1)])) : S("", !0)]), t("div", Nm, [t("p", Pm, [H(r(p.orderNo), 1), i(e(ae), {
                class: "copy",
                src: a.copyIconPath,
                onClick: Zl(h => e(rt)(p.orderNo), ["stop"])
            }, null, 8, ["src", "onClick"])]), t("span", {
                style: yt({
                    color: p.statusColor
                })
            }, r(p.status), 5)])], 8, Am))), 128))
        }
    }),
    dn = q(Rm, [
        ["__scopeId", "data-v-c86bbc33"]
    ]),
    Vm = {
        key: 0,
        class: "flex flex-col items-center justify-center"
    },
    Mm = {
        class: "w-[7.5rem] h-[7.5rem] mt-36"
    },
    ko = G({
        __name: "Record",
        setup(a) {
            const {
                sumValues: l,
                loading: s,
                recordList: o,
                modalVisible: u,
                withdrawDetail: n,
                changeTime: d,
                orderList: m,
                handleRefresh: f,
                detailHandle: p,
                timeChange: h,
                t: v
            } = Ao();
            return (y, g) => (c(), _(ee, null, [i(cn, {
                totalAmount: e(l),
                changeTime: e(d),
                "onUpdate:changeTime": g[0] || (g[0] = w => Z(d) ? d.value = w : null),
                onTimeChange: e(h),
                size: "4",
                iconPath: "./first/svg/select-icon.svg",
                totalText: "".concat(e(v)("label.accumulatedWithdraw"))
            }, null, 8, ["totalAmount", "changeTime", "onTimeChange", "totalText"]), i(e(ta), {
                slot: "fixed",
                "pull-factor": .5,
                "pull-min": 100,
                "pull-max": 200,
                onIonRefresh: g[1] || (g[1] = w => e(f)(w))
            }, {
                default: b(() => [i(e(ea))]),
                _: 1
            }), !e(s) && !e(o).length ? (c(), _("div", Vm, [t("div", Mm, [i(va)])])) : S("", !0), i(dn, {
                recordList: e(o),
                onDetailHandle: e(p),
                copyIconPath: "./first/svg/assets/copy.svg"
            }, null, 8, ["recordList", "onDetailHandle"]), i(Ds, {
                modelValue: e(u),
                "onUpdate:modelValue": g[2] || (g[2] = w => Z(u) ? u.value = w : null),
                amount: e(n).amount,
                status: e(n).status,
                data: e(m)
            }, null, 8, ["modelValue", "amount", "status", "data"])], 64))
        }
    }),
    Xn = () => {
        const a = ve.currentRoute,
            l = Ye(),
            s = I(0),
            o = I([]),
            u = I(0),
            n = I(!1),
            d = ut({
                page: 1,
                pageSize: 100,
                flowType: void 0
            }),
            {
                t: m
            } = ht(),
            f = async () => {
                await ha(), n.value = !0;
                const w = await Cl(d);
                await Bs(), n.value = !1, w && "queryWhiteList" in w && (u.value = Xe(w.sumFlow.sumNeedFlow - w.sumFlow.sumCurrentFlow), o.value = w.queryWhiteList.map(C => (C.unfinished = Xe(C.needFlow - C.currentFlow), C.amount = Xe(C.amount), C.needFlow = Xe(C.needFlow), C.currentFlow = Xe(C.currentFlow), C.createTime = Fa(C.createTime), C.updateTime = Fa(C.updateTime), C)))
            },
            p = {
                0: void 0,
                1: hn.enum.RECHARGE,
                2: hn.enum.ACTIVITY,
                3: hn.enum.SYSTEM
            },
            h = w => {
                w ? d.flowType = p[w] : d.flowType = void 0, f()
            },
            v = w => {
                w.detail.complete(), f()
            },
            y = w => {
                Ja(Qt.AUDIT_DETAIL, w.flowListId), ve.push({
                    path: "/withdrawAuditDetails"
                })
            };
        lt(() => a.value.path, async w => {
            w == "/withdrawSubView" && (f(), await l.getTenantInfo())
        }, {
            immediate: !0
        });
        const g = ["".concat(m("main.all")), "".concat(m("option.recharge")), "".concat(m("option.activity")), "".concat(m("viewsAssets.systemAudit"))].map((w, C) => ({
            id: C,
            name: w
        }));
        return {
            sumValues: u,
            flowTypeIndex: s,
            loading: n,
            recordList: o,
            selectList: g,
            handleChange: h,
            getWithdrawRecord: f,
            handleRefresh: v,
            detailHandle: y
        }
    },
    Om = {
        class: "audit-header"
    },
    Em = {
        class: "text"
    },
    Dm = {
        key: 0,
        class: "flex flex-col items-center justify-center"
    },
    Bm = {
        class: "w-[7.5rem] h-[7.5rem] mt-[8.5rem]"
    },
    Hm = ["onClick"],
    Wm = {
        class: "flex-between top"
    },
    Um = {
        class: "flex-between bottom"
    },
    Fm = {
        class: "flex-1"
    },
    jm = G({
        __name: "Audit",
        setup(a) {
            const {
                flowTypeIndex: l,
                sumValues: s,
                loading: o,
                recordList: u,
                selectList: n,
                detailHandle: d,
                handleRefresh: m,
                handleChange: f
            } = Xn();
            return (p, h) => (c(), _(ee, null, [t("div", Om, [i(Nn, {
                selectList: e(n),
                modelValue: e(l),
                "onUpdate:modelValue": h[0] || (h[0] = v => Z(l) ? l.value = v : null),
                onHandleChange: e(f)
            }, null, 8, ["selectList", "modelValue", "onHandleChange"]), t("p", Em, [H(r(p.$t("viewsAssets.pendingAuditAmount")) + ": ", 1), i(He, {
                class: "currency"
            }, {
                default: b(() => [H(r(e(re)(e(s))), 1)]),
                _: 1
            })])]), i(e(ta), {
                slot: "fixed",
                "pull-factor": .5,
                "pull-min": 100,
                "pull-max": 200,
                onIonRefresh: h[1] || (h[1] = v => e(m)(v))
            }, {
                default: b(() => [i(e(ea))]),
                _: 1
            }), !e(o) && !e(u).length ? (c(), _("div", Dm, [t("div", Bm, [i(va)])])) : S("", !0), (c(!0), _(ee, null, fe(e(u), v => (c(), _("div", {
                class: "record-wrap",
                onClick: y => e(d)(v),
                key: v.orderNo
            }, [t("div", Wm, [t("p", null, r(e(Xa)(v.flowType)), 1), i(He, null, {
                default: b(() => [H(r(e(re)(v.unfinished)), 1)]),
                _: 2
            }, 1024)]), t("div", Um, [t("p", Fm, r(v.createTime), 1), t("span", {
                style: yt({
                    color: "var(".concat(e(Pn)(v.status), ")")
                }),
                class: Q(v.status)
            }, r(e(Za)(v.status)), 7)])], 8, Hm))), 128))], 64))
        }
    }),
    Gm = q(jm, [
        ["__scopeId", "data-v-10037177"]
    ]),
    zm = G({
        __name: "index",
        setup(a) {
            const {
                tabValue: l,
                tabList: s,
                isHideAuditRecords: o
            } = Jn();
            return (u, n) => (c(), N(e(Pe), null, {
                default: b(() => [e(o) ? (c(), N(et, {
                    key: 0,
                    title: u.$t("viewsAssets.withdrawalRecord")
                }, null, 8, ["title"])) : (c(), N(e(Pt), {
                    key: 1,
                    class: Q(["ion-no-border", e(ma)()])
                }, {
                    default: b(() => [i(e(ft), {
                        mode: "ios"
                    }, {
                        default: b(() => [i(Ht), i(e(jt), null, {
                            default: b(() => [H(r(u.$t("viewsAssets.withdrawalRecord")), 1)]),
                            _: 1
                        })]),
                        _: 1
                    })]),
                    _: 1
                }, 8, ["class"])), i(e(At), {
                    mode: "md",
                    modelValue: e(l),
                    "onUpdate:modelValue": n[0] || (n[0] = d => Z(l) ? l.value = d : null)
                }, {
                    default: b(() => [(c(!0), _(ee, null, fe(e(s), d => (c(), N(e(Tt), {
                        class: "btn-center",
                        value: d.value
                    }, {
                        default: b(() => [i(e(it), {
                            class: Q(e(l) == d.value ? "active" : "inactive")
                        }, {
                            default: b(() => [H(r(u.$t(d.text)), 1)]),
                            _: 2
                        }, 1032, ["class"])]),
                        _: 2
                    }, 1032, ["value"]))), 256))]),
                    _: 1
                }, 8, ["modelValue"]), i(e(ce), {
                    class: "first-content"
                }, {
                    default: b(() => [(c(), N(Va(e(l) == e(ot).WITHDRAW_AUDIT ? Gm : ko)))]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    qm = q(zm, [
        ["__scopeId", "data-v-ca44e56f"]
    ]),
    a_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: qm
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Zn = () => {
        const a = I(us.COMPLETED),
            l = F(() => Hs(a.value)),
            s = F(() => Pn(a.value)),
            o = I(!1);
        let u = null;
        const n = ve.currentRoute,
            d = ut({
                tradeType: "",
                activityName: "",
                auditStatus: "",
                tradeAmount: 0,
                auditMultiple: 0,
                auditAmount: 0,
                unAuditAmount: 0,
                auditedAmount: 0,
                gameRestriction: "",
                createTime: "",
                finishTime: ""
            });
        lt(() => n.value.path, async p => {
            p == "/withdrawAuditDetails" && m()
        }, {
            immediate: !0
        });
        async function m() {
            var v;
            await ha();
            const p = await Rn(Qt.AUDIT_DETAIL),
                h = await $l({
                    id: p
                });
            if (await Bs(), d.tradeType = Xa(h.flowType), d.activityName = h.activityName === "" ? "-" : h.activityName, h.activityNameType === Il.enum.DEFAULT && Tl(h.activityNameParams)) {
                const y = await Vn().getLocale(),
                    g = JSON.parse(h.activityNameParams);
                d.activityName = Al(y, h.activityType, g.variablesValue)
            }
            d.auditStatus = Za(h.status), d.tradeAmount = Xe(h.amount), d.auditMultiple = h.flowMultiple, d.auditAmount = Xe(h.needFlow), d.unAuditAmount = Xe(h.needFlow - h.currentFlow), d.auditedAmount = Xe(h.currentFlow), d.createTime = Fa(h.createTime), d.finishTime = h.status !== us.COMPLETED ? "-" : Fa(h.updateTime), a.value = h.status, kl(h.gameLimit) && (u = JSON.parse(h.gameLimit), o.value = !!((v = u.limitData) != null && v.length))
        }

        function f() {
            Ja(Qt.LIMIT_GAME, u), ve.push({
                path: "withdrawLimitGame"
            })
        }
        return {
            auditState: a,
            auditStateColor: l,
            showLimitGame: o,
            limitGameInfo: u,
            auditDetails: d,
            auditStateColorFirst: s,
            goGame: f
        }
    },
    Ym = {
        class: "record-wrap"
    },
    Km = {
        class: "record-item flex-between"
    },
    Qm = {
        class: "record-item flex-between"
    },
    Jm = {
        class: "record-item flex-between"
    },
    Xm = {
        class: "record-item flex-between"
    },
    Zm = {
        class: "record-item flex-between"
    },
    ep = {
        class: "record-item flex-between"
    },
    tp = {
        class: "record-item flex-between"
    },
    ap = {
        class: "record-item flex-between"
    },
    np = {
        key: 0,
        class: "record-item flex-between"
    },
    sp = {
        class: "record-item flex-between"
    },
    op = {
        class: "record-item flex-between"
    },
    lp = G({
        __name: "index",
        setup(a) {
            const {
                auditStateColorFirst: l,
                showLimitGame: s,
                auditDetails: o,
                goGame: u,
                auditState: n
            } = Zn();
            return (d, m) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    shadow: "",
                    title: d.$t("viewsAssets.auditDetails")
                }, null, 8, ["title"]), i(e(ce), {
                    class: "first-content",
                    scrollY: !0
                }, {
                    default: b(() => [t("div", Ym, [t("div", Km, [t("span", null, r(d.$t("viewsAssets.transactionType")), 1), t("span", null, r(e(o).tradeType), 1)]), t("div", Qm, [t("span", null, r(d.$t("activity.activityName")), 1), t("span", null, r(e(o).activityName), 1)]), t("div", Jm, [t("span", null, r(d.$t("viewsAssets.auditStatus")), 1), t("span", {
                        style: yt({
                            color: "var(".concat(e(l), ")")
                        }),
                        class: Q(e(n))
                    }, r(e(o).auditStatus), 7)]), t("div", Xm, [t("span", null, r(d.$t("viewsAssets.transactionAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).tradeAmount)), 1)]),
                        _: 1
                    })]), t("div", Zm, [t("span", null, r(d.$t("viewsAssets.auditMultiplier")), 1), t("span", null, r(e(o).auditMultiple), 1)]), t("div", ep, [t("span", null, r(d.$t("viewsAssets.auditAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).auditAmount)), 1)]),
                        _: 1
                    })]), t("div", tp, [t("span", null, r(d.$t("viewsAssets.unauditedAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).unAuditAmount)), 1)]),
                        _: 1
                    })]), t("div", ap, [t("span", null, r(d.$t("viewsAssets.auditedAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).auditedAmount)), 1)]),
                        _: 1
                    })]), e(s) ? (c(), _("div", np, [t("span", null, r(d.$t("viewsAssets.gameRestrictions")), 1), t("button", {
                        class: "link",
                        onClick: m[0] || (m[0] = (...f) => e(u) && e(u)(...f))
                    }, r(d.$t("viewsAssets.goNow")), 1)])) : S("", !0), t("div", sp, [t("span", null, r(d.$t("viewsAssets.createTime")), 1), t("span", null, r(e(o).createTime), 1)]), t("div", op, [t("span", null, r(d.$t("viewsAssets.completionTime")), 1), t("span", null, r(e(o).finishTime), 1)])])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    ip = q(lp, [
        ["__scopeId", "data-v-b56e27a5"]
    ]),
    n_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: ip
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    es = () => {
        const a = Ts(),
            l = kt(),
            s = I(0),
            o = I(!1),
            u = I(),
            n = I(""),
            d = I("more"),
            m = I([]),
            f = I([]),
            p = I(!1),
            h = ut({
                page: 1,
                pageSize: Sl.PAGE_SIZE,
                gameIdList: []
            });
        let v = 1,
            y = [];
        const g = F(() => a.homeGames),
            w = F(() => f.value.map(M => M.gameType)),
            C = F(() => {
                var L, X;
                const M = (L = f.value.find(U => U.gameType == n.value)) == null ? void 0 : L.platformData,
                    V = (X = g.value.find(U => U.gameType == n.value)) == null ? void 0 : X.platformList,
                    T = [];
                if (M != null && M.length && (V != null && V.length)) {
                    let U = new Map;
                    V.forEach(O => U.set(O.id, O)), M.forEach(O => {
                        U.has(O.platformId) && T.push(U.get(O.platformId))
                    })
                }
                return T
            });
        lt(w, M => {
            M.length && (n.value = M[0])
        }), lt(C, M => {
            M.length && (s.value = M[0].id, p.value = !1, x())
        });

        function x() {
            var T, L;
            if (v = 0, m.value = [], h.gameIdList = [], y = ((L = ((T = f.value.find(X => X.gameType === n.value)) == null ? void 0 : T.platformData).find(X => X.platformId === s.value)) == null ? void 0 : L.gameData).map(X => X.gameId), y.length <= (h == null ? void 0 : h.pageSize)) h.gameIdList = y;
            else {
                let X = h.pageSize;
                h.gameIdList = y.slice(v * X, (v + 1) * X)
            }
            p.value = !1, W()
        }

        function $(M) {
            s.value = C.value[0].id, p.value = !1, x()
        }

        function A(M) {
            s.value = M.detail.value, x()
        }

        function E(M) {
            if (M.gameName || M.name) {
                const V = M.logo || M.gameLogo;
                return "background:linear-gradient(".concat("360deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.6) 16.23%, rgba(0, 0, 0, 0) 29.9%, rgba(0, 0, 0, 0) 100%", '),url("').concat(V, '"); background-size: cover; background-position: center')
            }
            return "background: url(".concat(M.background || M.plateformBackground, "); background-size: cover; background-position: center")
        }
        async function P(M) {
            if (d.value == "noMore" || m.value.length == 0) return;
            const V = h.pageSize,
                T = Math.ceil(y.length / V);
            if (v >= T) {
                d.value = "noMore";
                return
            }
            W()
        }

        function k(M) {
            a.enterGame(M)
        }
        Wn(async () => {
            var V;
            await a.getHomeGames();
            const M = await Rn(Qt.LIMIT_GAME);
            f.value = (V = M == null ? void 0 : M.limitData) != null ? V : []
        });
        async function R(M, V, T) {
            T ? M.isFavorite = !1 : M.isFavorite = !M.isFavorite, M.isFavorite ? await l.addFavorite(M, V) : await l.cancelFavorite(M, V)
        }
        async function W() {
            var T, L, X;
            if (o.value) return;
            o.value = !0;
            const M = (T = g.value.find(U => U.gameType == n.value)) == null ? void 0 : T.platformList;
            if (qt(M)) {
                d.value = "noMore", o.value = !1;
                return
            }
            if (((L = M.find(U => U.id == s.value)) == null ? void 0 : L.target) === "hall") {
                const U = new Map;
                if (M.filter(O => O.target === "hall").forEach(O => U.set(O.id, O)), U.has(s.value)) {
                    m.value.push({ ...U.get(s.value)
                    }), m.value = xl(m.value), p.value = !0, d.value = "noMore", o.value = !1;
                    return
                }
            }
            if (!((X = h == null ? void 0 : h.gameIdList) != null && X.length)) {
                d.value = "noMore", o.value = !1;
                return
            }
            await ha();
            try {
                const U = await Ll(h);
                if (U && "gameList" in U) {
                    let O = h.pageSize;
                    const B = Math.ceil(y.length / O);
                    v >= B ? d.value = "noMore" : (d.value = "more", v += 1, h.gameIdList = y.slice(v * O, (v + 1) * O)), m.value.push(...U.gameList), Nl(m.value)
                }
            } catch (U) {
                console.error(U)
            } finally {
                o.value = !1, u.value.$el.complete()
            }
        }
        return {
            tabValue: n,
            tabs: w,
            sideValue: s,
            segmentList: C,
            loadMore: d,
            gameList: m,
            loading: o,
            infiniteRef: u,
            isHall: p,
            gameHandle: k,
            gameCardStyle: E,
            favoriteHandle: R,
            ionInfinite: P,
            tabChange: $,
            sideChange: A
        }
    },
    rp = {
        class: "flex h-full"
    },
    up = {
        class: "w-full px-1"
    },
    cp = {
        key: 0,
        class: "flex flex-col items-center justify-center"
    },
    dp = G({
        __name: "index",
        setup(a) {
            const {
                tabValue: l,
                tabs: s,
                sideValue: o,
                segmentList: u,
                loadMore: n,
                gameList: d,
                loading: m,
                infiniteRef: f,
                isHall: p,
                gameHandle: h,
                favoriteHandle: v,
                ionInfinite: y,
                tabChange: g,
                sideChange: w
            } = es();
            return (C, x) => (c(), N(e(Pe), null, {
                default: b(() => [i(e(Pt), {
                    class: Q(["ion-no-border", e(ma)()])
                }, {
                    default: b(() => [i(e(ft), {
                        mode: "ios",
                        class: "top-header"
                    }, {
                        default: b(() => [i(Ht), i(e(jt), null, {
                            default: b(() => [H(r(C.$t("viewsAssets.designatedGame")), 1)]),
                            _: 1
                        })]),
                        _: 1
                    }), i(e(ft), {
                        class: "toolbar-search"
                    }, {
                        default: b(() => [i(e(At), {
                            mode: "ios",
                            scrollable: "",
                            modelValue: e(l),
                            "onUpdate:modelValue": x[0] || (x[0] = $ => Z(l) ? l.value = $ : null),
                            onIonChange: e(g)
                        }, {
                            default: b(() => [(c(!0), _(ee, null, fe(e(s), $ => (c(), N(e(Tt), {
                                value: $,
                                key: $
                            }, {
                                default: b(() => [i(e(pa), {
                                    class: "w-9",
                                    src: "./icons/sort/".concat($, "_on.png")
                                }, null, 8, ["src"]), i(e(it), {
                                    class: Q(["text-xs"])
                                }, {
                                    default: b(() => [H(r(C.$t("sort.".concat($))), 1)]),
                                    _: 2
                                }, 1024)]),
                                _: 2
                            }, 1032, ["value"]))), 128))]),
                            _: 1
                        }, 8, ["modelValue", "onIonChange"])]),
                        _: 1
                    })]),
                    _: 1
                }, 8, ["class"]), i(e(ce), {
                    id: "content",
                    class: Q(e(ma)())
                }, {
                    default: b(() => [x[2] || (x[2] = t("div", {
                        class: "mx-[.625rem] my-4 line"
                    }, null, -1)), t("div", rp, [e(u).length ? (c(), N(e(ce), {
                        key: 0,
                        class: "side"
                    }, {
                        default: b(() => [i(e(At), {
                            class: "flex flex-col",
                            ref: "segment",
                            mode: "ios",
                            modelValue: e(o),
                            "onUpdate:modelValue": x[1] || (x[1] = $ => Z(o) ? o.value = $ : null),
                            disabled: e(m),
                            onIonChange: e(w)
                        }, {
                            default: b(() => [(c(!0), _(ee, null, fe(e(u), $ => (c(), N(e(Tt), {
                                value: $.id
                            }, {
                                default: b(() => [i(e(ae), {
                                    class: Q(["text-[2.375rem]", [e(o) == $.id ? "active" : ""]]),
                                    src: $.logo
                                }, null, 8, ["class", "src"]), t("div", up, [i(e(it), {
                                    class: "text-sm text-wrap"
                                }, {
                                    default: b(() => [H(r($.name), 1)]),
                                    _: 2
                                }, 1024)])]),
                                _: 2
                            }, 1032, ["value"]))), 256))]),
                            _: 1
                        }, 8, ["modelValue", "disabled", "onIonChange"])]),
                        _: 1
                    })) : S("", !0), i(e(ce), {
                        id: "main",
                        scrollY: !1
                    }, {
                        default: b(() => [i(e(ce), null, {
                            default: b(() => [i(e(Un), null, {
                                default: b(() => [i(e(Fn), null, {
                                    default: b(() => [!e(m) && !e(d).length ? (c(), _("div", cp, [i(va)])) : S("", !0), i(e(nn), null, {
                                        default: b(() => [e(p) ? (c(!0), _(ee, {
                                            key: 0
                                        }, fe(e(d), $ => (c(), N(Mn, {
                                            class: "aspect-ratio-card",
                                            key: $.id,
                                            game: $,
                                            platform: {
                                                gameType: $.gameType
                                            },
                                            onClick: () => e(On)({ ...$,
                                                gameType: $.gameType,
                                                platformId: $.id
                                            }, !0)
                                        }, null, 8, ["game", "platform", "onClick"]))), 128)) : (c(!0), _(ee, {
                                            key: 1
                                        }, fe(e(d), $ => (c(), N(e(sn), {
                                            size: "4"
                                        }, {
                                            default: b(() => [(c(), N(En, {
                                                key: $.id,
                                                class: "game-item",
                                                "is-own-game": !!$.externalGameId,
                                                test: $ == null ? void 0 : $.test,
                                                status: $.status,
                                                "is-logo": !1,
                                                gameInfo: {
                                                    logoFlag: $.logoFlag
                                                },
                                                "is-favorite": ($ == null ? void 0 : $.isFavorite) || !1,
                                                onClick: A => e(h)($),
                                                onFavoriteHandle: () => e(v)($)
                                            }, jn({
                                                _: 2
                                            }, [!$.logo && $.externalGameId ? {
                                                name: "gameName",
                                                fn: b(() => [t("span", null, r($.name), 1)]),
                                                key: "0"
                                            } : void 0]), 1032, ["is-own-game", "test", "status", "gameInfo", "is-favorite", "onClick", "onFavoriteHandle"]))]),
                                            _: 2
                                        }, 1024))), 256))]),
                                        _: 1
                                    })]),
                                    _: 1
                                })]),
                                _: 1
                            }), i(e(Ma), {
                                ref_key: "infiniteRef",
                                ref: f,
                                onIonInfinite: e(y),
                                threshold: "5px"
                            }, {
                                default: b(() => [i(e(Oa), {
                                    "loading-text": e(n) == "noMore" ? C.$t("label.noMore") : "",
                                    "loading-spinner": e(n) == "more" ? "bubbles" : null
                                }, null, 8, ["loading-text", "loading-spinner"])]),
                                _: 1
                            }, 8, ["onIonInfinite"])]),
                            _: 1
                        })]),
                        _: 1
                    })])]),
                    _: 1
                }, 8, ["class"])]),
                _: 1
            }))
        }
    }),
    mp = q(dp, [
        ["__scopeId", "data-v-0a2a82de"]
    ]),
    s_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: mp
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    So = () => {
        const a = Ye(),
            l = Nt(),
            {
                waitPayOrderNo: s,
                clearWaitPayOrderNo: o,
                isShowDoubleReward: u
            } = As(),
            {
                isRechargeClaim: n,
                clearWaitPayOrderNoAfterRecharge: d,
                waitPayOrderNoAfterRecharge: m
            } = ks(),
            f = I(),
            p = I(!1),
            h = I("0"),
            v = I("more"),
            y = I(!1),
            g = I(!1),
            w = I([]);
        let C = [];
        const x = I("today"),
            $ = ["SUCCESS", "PAID", "HAVE_ARRIVED"],
            A = ["MANUALLY-END", "TIMEOUT", "CANCEL", "LIMIT_EXCEEED"],
            {
                isVirtualCurrency: E
            } = De(a),
            P = F(() => {
                var D;
                return (D = a.tenantInfo) == null ? void 0 : D.merchantCy
            }),
            {
                t: k
            } = ht(),
            R = {
                page: 1,
                pageSize: 10
            },
            W = () => {
                s.value && ye(s.value)
            },
            M = () => {
                m.value && ye(m.value)
            },
            {
                QRCodeInfo: V,
                isQRCode: T,
                thirdUrl: L,
                isOpenOrderModal: X,
                isOpenOrderInfoModal: U
            } = De(l),
            O = F(() => {
                var D;
                return ((D = a.tenantInfo) == null ? void 0 : D.code) === "BD"
            }),
            B = D => {
                const Y = Os(D);
                R.startTime = Y == null ? void 0 : Y.startTime, R.endTime = Y == null ? void 0 : Y.endTime, R.page = 1, v.value = "more", w.value = [], C = [], ha(), Me()
            },
            oe = () => {
                R.page = 1, v.value = "more", Me()
            },
            ue = () => oe();
        pt.on("record/refresh", ue), ba(() => pt.off("record/refresh", ue));
        const ke = () => {
                const D = sessionStorage.getItem("transferConfig");
                D && (l.transferConfig = { ...l.transferConfig,
                    ...JSON.parse(D)
                })
            },
            Ie = F(() => X.value && !T.value && !L.value),
            Re = Pl();
        Bn(() => {
            Re.previousRoute !== "/recharge/pay" && B(x.value), a.getTenantInfo(), ke()
        }), lt(L, async D => {
            var Y;
            !D || !O.value || ve.currentRoute.value.path === "/rechargeRecord" && (sessionStorage.setItem("bdPayUrl", D), (Y = history.state) != null && Y.current || await new Promise(_e => {
                const ie = () => {
                    window.removeEventListener("popstate", ie), _e()
                };
                window.addEventListener("popstate", ie), history.back()
            }), await ve.push("/recharge/pay"))
        }), zt(() => {
            if (l.isOpenOrderInfoModal && !l.orderInfoNavigating) {
                l.orderInfoNavigating = !0, setTimeout(() => {
                    l.isOpenOrderInfoModal = !1, l.orderInfoNavigating = !1
                }, 300);
                return
            }
            y.value = !1, l.thirdUrl = "", l.isQRCode = !1, l.isOpenOrderModal = !1, o(), d()
        });

        function Ke() {
            y.value = !0
        }
        async function Ue(D) {
            R.page = 1, await Me(), D.detail.complete()
        }
        async function ge() {
            v.value != "noMore" && (await Na(1e3), R.page++, Me())
        }

        function ye(D) {
            const Y = C.find(Rt => Rt.orderNo === D),
                {
                    transferRealName: _e,
                    transferCompany: ie,
                    transferAccount: le,
                    qrCodeUrl: Oe,
                    type: he,
                    status: Te,
                    transferVoucher: me,
                    payerRealName: Fe,
                    payTypeName: we,
                    amount: _t,
                    payAmount: at
                } = Y;
            l.orderNo = D;
            const nt = Lt(Y.createTime, "YYYY-MM-DD HH:mm:ss"),
                vt = Lt(Y.expireTime).unix() - Aa().unix();
            l.orderInfo = { ...l.orderInfo,
                transferRealName: _e,
                transferCompany: ie,
                transferAccount: le,
                qrCodeUrl: Oe,
                amount: $.includes(Te) ? "".concat(at) : "".concat(_t),
                createTime: nt,
                payTypeName: we,
                orderNo: D,
                expireTime: vt,
                transferVoucher: me,
                voucher: "",
                payerRealName: Fe,
                payerName: "",
                isTransfer: he == "TRANSFER",
                status: Te
            }, l.isOpenOrderModal = !0
        }
        const Be = Sn($, A),
            Ne = async D => {
                const Y = [];
                for (const _e of D) {
                    const {
                        createTime: ie,
                        payTypeName: le,
                        status: Oe,
                        amount: he,
                        payAmount: Te,
                        orderNo: me
                    } = _e, Fe = $.includes(Oe) ? Te : he, we = await Es(Fe);
                    Y.push({
                        time: ie,
                        name: le,
                        orderNo: me,
                        amount: Fe,
                        statusColor: Be(Oe),
                        status: k("status.".concat(Oe)),
                        realCurrency: we
                    })
                }
                return Y
            };
        async function Me() {
            p.value = !0;
            const D = await Rl(R);
            if (p.value = !1, !D || !("recordList" in D)) return;
            D != null && D.totalAmount && (h.value = "".concat(Xe(Number(D == null ? void 0 : D.totalAmount)))), D.recordList.length < R.pageSize ? v.value = "noMore" : v.value = "more";
            const Y = await Ne(D.recordList);
            R.page == 1 ? (w.value = Y, C = D.recordList, W(), M()) : (w.value.push(...Y), C.push(...D.recordList)), f.value.$el.complete()
        }
        const Ze = () => u.value || n.value ? (ve.push("/recharge/apply"), !0) : !1;
        return zt(() => {
            l.thirdUrl = "", l.isQRCode = !1
        }), {
            totalAmount: h,
            loading: p,
            recordList: w,
            loadMore: v,
            iframeLoaded: y,
            modalVisible: g,
            isVirtualCurrency: E,
            infiniteRef: f,
            changeTime: x,
            thirdUrl: L,
            isOpenOrderModal: X,
            isOpenOrderInfoModal: U,
            isQRCode: T,
            merchantCy: P,
            QRCodeInfo: V,
            timeChange: B,
            handleRefresh: Ue,
            detailHandle: ye,
            ionInfinite: ge,
            iframeLoadHandle: Ke,
            getPayRecordList: Me,
            t: k,
            customBack: Ze,
            showOrderModal: Ie,
            isBDRegion: O
        }
    },
    pp = {
        key: 0,
        class: "flex flex-col items-center justify-center"
    },
    fp = {
        class: "w-[7.5rem] h-[7.5rem] mt-36"
    },
    hp = ["src"],
    vp = {
        key: 1,
        class: "flex h-full items-center justify-center"
    },
    bp = G({
        __name: "index",
        setup(a) {
            const {
                thirdUrl: l,
                isBDRegion: s,
                totalAmount: o,
                loading: u,
                recordList: n,
                loadMore: d,
                iframeLoaded: m,
                infiniteRef: f,
                isVirtualCurrency: p,
                changeTime: h,
                isOpenOrderModal: v,
                isQRCode: y,
                merchantCy: g,
                QRCodeInfo: w,
                timeChange: C,
                handleRefresh: x,
                detailHandle: $,
                ionInfinite: A,
                iframeLoadHandle: E,
                getPayRecordList: P,
                t: k,
                customBack: R,
                showOrderModal: W
            } = So();
            return (M, V) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    shadow: "",
                    title: M.$t("label.rechargeRecord"),
                    bgColor: e(aa)(),
                    customBack: e(R)
                }, null, 8, ["title", "bgColor", "customBack"]), !e(y) && (e(s) || !e(l)) ? (c(), N(e(ce), {
                    key: 0,
                    class: "ion-padding"
                }, {
                    default: b(() => [i(e(ta), {
                        slot: "fixed",
                        "pull-factor": .5,
                        "pull-min": 100,
                        "pull-max": 200,
                        onIonRefresh: V[0] || (V[0] = T => e(x)(T))
                    }, {
                        default: b(() => [i(e(ea))]),
                        _: 1
                    }), i(cn, {
                        totalAmount: e(o),
                        changeTime: e(h),
                        "onUpdate:changeTime": V[1] || (V[1] = T => Z(h) ? h.value = T : null),
                        onTimeChange: e(C),
                        size: "4",
                        iconPath: "./first/svg/select-icon.svg",
                        totalText: "".concat(e(k)("label.accumulatedRecharge"))
                    }, null, 8, ["totalAmount", "changeTime", "onTimeChange", "totalText"]), !e(u) && !e(n).length ? (c(), _("div", pp, [t("div", fp, [i(va)])])) : S("", !0), i(dn, {
                        recordList: e(n),
                        onDetailHandle: e($),
                        copyIconPath: "./first/svg/assets/copy.svg"
                    }, null, 8, ["recordList", "onDetailHandle"]), i(e(Ma), {
                        ref_key: "infiniteRef",
                        ref: f,
                        threshold: "5px",
                        onIonInfinite: e(A)
                    }, {
                        default: b(() => [i(e(Oa), {
                            "loading-text": (e(d) == "noMore", ""),
                            "loading-spinner": e(d) == "more" ? "bubbles" : null
                        }, null, 8, ["loading-text", "loading-spinner"])]),
                        _: 1
                    }, 8, ["onIonInfinite"])]),
                    _: 1
                })) : S("", !0), e(y) ? (c(), N(e(ce), {
                    key: 1
                }, {
                    default: b(() => [i(on, en(tn({ ...e(w),
                        merchantCy: e(g) || ""
                    })), null, 16)]),
                    _: 1
                })) : S("", !0), e(s) ? S("", !0) : (c(), N(e(ce), {
                    key: 2,
                    id: "iframe",
                    class: Q(e(l) && !e(y) ? "" : "hidden")
                }, {
                    default: b(() => [e(l) ? Et((c(), _("iframe", {
                        key: 0,
                        class: "w-full h-full",
                        src: e(l),
                        onLoad: V[2] || (V[2] = (...T) => e(E) && e(E)(...T)),
                        frameborder: "0"
                    }, null, 40, hp)), [
                        [Dt, e(m)]
                    ]) : S("", !0), e(m) ? S("", !0) : (c(), _("div", vp, [i(e(Ut), {
                        class: "w-20 h-20",
                        name: "dots",
                        color: "light"
                    })]))]),
                    _: 1
                }, 8, ["class"])), e(W) && M.$route.path === "/rechargeRecord" ? (c(), N(ln, {
                    key: 3,
                    isOpen: e(v),
                    merchantCy: e(g),
                    isVirtualCurrency: e(p),
                    onPaySuccessCb: e(P)
                }, null, 8, ["isOpen", "merchantCy", "isVirtualCurrency", "onPaySuccessCb"])) : S("", !0)]),
                _: 1
            }))
        }
    }),
    gp = q(bp, [
        ["__scopeId", "data-v-e7d9ed33"]
    ]),
    o_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: gp
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ts = () => {
        const {
            t: a
        } = Vl.global;
        Vn();
        const l = kt(),
            s = I(""),
            o = I(""),
            u = I(!1),
            n = I(!1),
            d = ut({
                password: "",
                operatingType: {
                    operatingType: "add"
                }
            }),
            m = y => {
                s.value = y
            },
            f = y => {
                o.value = y
            },
            p = () => {
                if (s.value.length < 6) return Le("toast.invalidPassword");
                if (s.value !== o.value) return Le("toast.twoPsInconsistent");
                d.password = s.value, v()
            };
        Wn(() => {
            h()
        });
        const h = async () => {
                const y = await l.setAssets();
                y ? (u.value = !0, y.isAssetPassword && (Ja(Qt.WITHDRAW_MAIN, ot.WITHDRAW), ve.replace({
                    path: "/main/withdraw"
                }))) : setTimeout(() => {
                    h()
                }, 3e3)
            },
            v = async () => {
                if (!n.value) {
                    n.value = !0;
                    try {
                        await Ml(d), Le(a("main.set") + " " + a("main.success")), ve.replace({
                            path: "/withdrawPWCompletion"
                        })
                    } catch (y) {
                        Le("toast.settingFailed")
                    } finally {
                        setTimeout(() => {
                            n.value = !1
                        }, 1e3)
                    }
                }
            };
        return {
            password: s,
            confirmPassword: o,
            loaded: u,
            btnLoading: n,
            confirmHandle: p,
            passwordHandle: m,
            confirmPasswordHandle: f,
            onGetUserAssets: h
        }
    },
    yp = {
        class: "text-[.875rem] title"
    },
    _p = {
        class: "text-xs label"
    },
    wp = {
        class: "text-xs label"
    },
    Cp = {
        class: "text-[.625rem] mb-7 label label-tip"
    },
    $p = G({
        __name: "index",
        setup(a) {
            const {
                btnLoading: l,
                passwordHandle: s,
                confirmPasswordHandle: o,
                confirmHandle: u
            } = ts();
            return (n, d) => (c(), N(e(Pe), {
                class: "ion-no-border"
            }, {
                default: b(() => [i(et, {
                    shadow: "",
                    title: n.$t("main.withdraw") + " " + n.$t("label.password")
                }, null, 8, ["title"]), i(e(ce), {
                    class: Q(["ion-padding", "w-password-wrap"])
                }, {
                    default: b(() => [t("p", yp, r(n.$t("main.set") + " " + n.$t("main.withdraw") + " " + n.$t("label.password")), 1), t("h6", _p, r(n.$t("main.new") + " " + n.$t("main.withdraw") + " " + n.$t("label.password")), 1), i(Mt, {
                        onInput: e(s),
                        focus: ""
                    }, null, 8, ["onInput"]), t("h6", wp, r(n.$t("main.confirm") + " " + n.$t("main.new") + " " + n.$t("label.password")), 1), i(Mt, {
                        onInput: e(o)
                    }, null, 8, ["onInput"]), t("h6", Cp, r(n.$t("tip.firstWithdrawal")), 1), i(Ot, {
                        onClick: e(u),
                        suffixLoading: e(l)
                    }, {
                        default: b(() => [H(r(n.$t("label.withdrawNow")), 1)]),
                        _: 1
                    }, 8, ["onClick", "suffixLoading"])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    Ip = q($p, [
        ["__scopeId", "data-v-e5291370"]
    ]),
    l_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Ip
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    as = () => ({
        goToWithdrawPage: () => {
            const l = Rn(Qt.IS_TAB_WITHDRAW);
            if (Ja(Qt.WITHDRAW_MAIN, ot.WITHDRAW), l) return Zt("/main/withdraw");
            ve.replace("/withdraw/apply")
        }
    }),
    Tp = {
        class: "mt-[3.9375rem] flex items-center flex-col"
    },
    Ap = {
        class: "success-wrap"
    },
    kp = {
        class: "text-[1rem] leading-[1.375rem] py-[0.9375rem] title"
    },
    Sp = {
        class: "text-[0.875rem] leading-[1.375rem] label"
    },
    xp = {
        class: "flex items-center justify-center space-x-[1.125rem] mt-10"
    },
    Lp = G({
        __name: "index",
        setup(a) {
            const l = Dn(),
                {
                    newSkin: s
                } = We(),
                o = F(() => s ? "raised" : "style-2"),
                {
                    goToWithdrawPage: u
                } = as();
            return (n, d) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    title: n.$t("viewsAssets.setPasswordDone1")
                }, null, 8, ["title"]), i(e(ce), {
                    class: Q(["ion-padding", "password-c"])
                }, {
                    default: b(() => [t("div", Tp, [t("div", Ap, [i(e(ae), {
                        class: "text-[2rem] mt-3",
                        src: "./first/svg/assets/success.svg"
                    })]), t("p", kp, r(n.$t("viewsAssets.setPasswordDone2")), 1), t("p", Sp, r(n.$t("viewsAssets.setPasswordDone3")), 1)]), t("div", xp, [i(Ot, {
                        onClick: d[0] || (d[0] = m => e(Zt)()),
                        class: "btnBase go-home",
                        background: "var(--color-button-bg-gray)",
                        style: yt(e(l)),
                        classType: e(o)
                    }, {
                        default: b(() => [H(r(n.$t("viewsAssets.setPasswordDone4")), 1)]),
                        _: 1
                    }, 8, ["style", "classType"]), i(Ot, {
                        onClick: e(u),
                        class: "btnBase"
                    }, {
                        default: b(() => [H(r(n.$t("viewsAssets.setPasswordDone5")), 1)]),
                        _: 1
                    }, 8, ["onClick"])])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    Np = q(Lp, [
        ["__scopeId", "data-v-f18ced38"]
    ]),
    i_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Np
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    xo = async a => {
        const l = Bt(),
            {
                tabId: s
            } = De(l);
        let o = s.value,
            u = [];
        const n = [];
        let d = await Ms();
        return d.sort((m, f) => f.sort - m.sort), s.value >= 0 ? o = s.value : o = d[0].id, d.forEach(m => {
            m.tenantPayWithdrawTypeSub.sort((f, p) => p.sort - f.sort), m.id === o && n.push(...m.tenantPayWithdrawTypeSub), u.push({
                id: m.id,
                name: m.name
            }), a && a(m)
        }), {
            activeTabId: o,
            subTabList: n,
            mainTabList: u
        }
    },
    Pp = () => {
        const a = ve.currentRoute,
            l = Bt(),
            {
                tabId: s
            } = De(l),
            o = I(!1),
            u = I(!1),
            n = I([]),
            d = I(""),
            m = I([]),
            f = I(s.value),
            p = new Map,
            h = new Map,
            v = I(1);
        let y = "",
            g = I(""),
            w = [],
            C = [];
        const x = I(!1),
            $ = () => {
                x.value = !1
            },
            A = I(!1),
            E = async (V, T = [], L = "update") => {
                let X = C.filter(O => O.relatedCode === V).map(O => {
                    let {
                        valueType: B,
                        code: oe,
                        id: ue,
                        value: ke
                    } = O;
                    return {
                        isDefault: !0,
                        valueType: B,
                        code: oe,
                        id: ue,
                        value: ke,
                        relatedCode: V
                    }
                });
                T.length && X.push(...T);
                let U = [{
                    tenantWithdrawTypeId: f.value,
                    withdrawInfo: X
                }];
                try {
                    await Ws({
                        accounts: U,
                        operationType: L
                    })
                } catch (O) {}
            },
            P = async () => {
                let V = n.value.findIndex(L => L.relatedCode === y);
                if (V === -1) return;
                let T = n.value[V];
                try {
                    if (await Ol(T.ids), n.value.splice(V, 1), x.value = !1, T.isDefault && n.value.length >= 1) {
                        let L = n.value[0].relatedCode;
                        E(L), n.value[0].isDefault = !0, d.value = L
                    }
                    Le("".concat(La("toast.deleteSuccess")))
                } catch (L) {
                    Le("".concat(La("toast.deleteFail")))
                }
            },
            k = async V => {
                var T;
                y = V, g.value = (T = n.value.find(L => L.relatedCode === y)) == null ? void 0 : T.IFSC, x.value = !0
            },
            R = async V => {
                if (u.value) return;
                u.value = !0;
                let T = V.detail.value,
                    L = "",
                    X = C.filter(U => U.isDefault).map(U => {
                        let {
                            valueType: O,
                            code: B,
                            id: oe,
                            value: ue,
                            relatedCode: ke
                        } = U;
                        return L = ke, {
                            isDefault: !1,
                            valueType: O,
                            code: B,
                            id: oe,
                            value: ue,
                            relatedCode: ke
                        }
                    });
                try {
                    await E(T, X, "editDefault");
                    const U = O => {
                        O.relatedCode === T ? O.isDefault = !0 : O.relatedCode === L && (O.isDefault = !1)
                    };
                    n.value.forEach(U), C.forEach(U), u.value = !1
                } catch (U) {
                    u.value = !1
                }
            },
            W = async V => {
                var L;
                if (o.value) return;
                o.value = !0, C = [...(await El({
                    tenantWithdrawTypeId: V
                })).queryData], n.value = wn(C, w), n.value.length && (d.value = (L = n.value[0]) == null ? void 0 : L.relatedCode), o.value = !1
            },
            M = async V => {
                l.tabId = V, w = p.get(V), await W(V), v.value = h.get(V), A.value = v.value > n.value.length
            };
        return lt(() => a.value.path, async V => {
            if (V == "/withdrawalAccount") {
                let {
                    activeTabId: T,
                    subTabList: L,
                    mainTabList: X
                } = await xo(U => {
                    h.set(U.id, U.withdrawalAccountMax), p.set(U.id, U.tenantPayWithdrawTypeSub)
                });
                m.value = X, f.value = T, w = L, await W(f.value), v.value = h.get(T), A.value = v.value > n.value.length
            }
        }, {
            immediate: !0
        }), {
            relatedCode: d,
            loading: o,
            modelValue: x,
            accountList: n,
            deleteIFSC: g,
            tabList: m,
            tabId: f,
            isDisabled: u,
            isShowAddCard: A,
            closeHandle: $,
            modifyDefault: R,
            handleDelete: k,
            deleteAccount: P,
            tabChange: M
        }
    },
    Rp = {
        class: Q(["tab-list"])
    },
    Vp = {
        class: "textColorBg"
    },
    Mp = G({
        __name: "Tab",
        props: Se({
            tabList: {},
            disabled: {
                type: Boolean,
                default: !1
            },
            activeBg: {}
        }, {
            tabId: {
                required: !0
            },
            tabIdModifiers: {}
        }),
        emits: Se(["tabChange", "update:tabId"], ["update:tabId"]),
        setup(a, {
            emit: l
        }) {
            const {
                skin: s
            } = We(), o = l, u = ct(a, "tabId"), n = d => {
                const m = d.detail.value;
                o("tabChange", m), o("update:tabId", m)
            };
            return F(() => s === "first"), F(() => s === "default"), (d, m) => (c(), _("div", Rp, [i(e(At), {
                value: u.value,
                scrollable: "",
                swipeGesture: "",
                mode: "ios",
                onIonChange: n,
                disabled: a.disabled
            }, {
                default: b(() => [(c(!0), _(ee, null, fe(a.tabList, f => (c(), N(e(Tt), {
                    value: f.id
                }, {
                    default: b(() => [t("div", Vp, r(f.name), 1)]),
                    _: 2
                }, 1032, ["value"]))), 256))]),
                _: 1
            }, 8, ["value", "disabled"])]))
        }
    }),
    Lo = q(Mp, [
        ["__scopeId", "data-v-607c6dae"]
    ]),
    No = (a, l) => {
        const s = I(!1),
            o = Cn(() => {
                a.value && l.value.length > 0 && (s.value = !0, o())
            });
        return {
            showTab: s
        }
    },
    Op = {
        class: "flex-between radio-wrap"
    },
    Ep = {
        class: "ml-0.5"
    },
    Dp = G({
        __name: "index",
        setup(a) {
            Dn();
            const {
                theme: l
            } = We(), {
                relatedCode: s,
                accountList: o,
                tabList: u,
                tabId: n,
                loading: d,
                isDisabled: m,
                modifyDefault: f,
                tabChange: p
            } = Pp(), {
                showTab: h
            } = No(n, u);
            return (v, y) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    shadow: "",
                    title: v.$t("viewsAssets.myAccount"),
                    bgColor: e(aa)()
                }, null, 8, ["title", "bgColor"]), i(e(ce), {
                    class: Q(["w-account", e(l)])
                }, {
                    default: b(() => [e(h) ? (c(), N(Lo, {
                        key: 0,
                        tabList: e(u),
                        "tab-id": e(n),
                        "onUpdate:tabId": y[0] || (y[0] = g => Z(n) ? n.value = g : null),
                        disabled: e(d),
                        onTabChange: e(p)
                    }, null, 8, ["tabList", "tab-id", "disabled", "onTabChange"])) : S("", !0), i(e(Ys), {
                        value: e(s),
                        onIonChange: e(f)
                    }, {
                        default: b(() => [(c(!0), _(ee, null, fe(e(o), g => (c(), N($n, {
                            cardInfo: g,
                            type: "info"
                        }, {
                            action: b(() => [t("div", Op, [i(e(Ks), {
                                class: "",
                                disabled: e(m),
                                value: g.relatedCode,
                                mode: "ios"
                            }, null, 8, ["disabled", "value"]), y[1] || (y[1] = H()), t("span", Ep, r(v.$t("viewsAssets.default")), 1)])]),
                            _: 2
                        }, 1032, ["cardInfo"]))), 256))]),
                        _: 1
                    }, 8, ["value", "onIonChange"]), i($n, {
                        type: "action"
                    })]),
                    _: 1
                }, 8, ["class"])]),
                _: 1
            }))
        }
    }),
    Bp = q(Dp, [
        ["__scopeId", "data-v-f77d2d43"]
    ]),
    r_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Bp
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Hp = () => {
        const a = Bt(),
            l = kt(),
            s = Vn(),
            o = Ye(),
            {
                t: u
            } = ht(),
            n = I(null),
            {
                height: d
            } = Hn(n),
            m = F(() => "".concat(d.value * 3 / 16, "rem")),
            {
                phoneCode: f,
                tenantInfo: p
            } = De(o),
            {
                tabId: h,
                accountItems: v
            } = De(a),
            {
                withdrawType: y
            } = De(l),
            g = I(!1),
            w = I(h.value),
            C = I([]),
            x = I([]),
            $ = ["realName", "BANKACCOUNT", "code"],
            A = ut({}),
            E = I(null),
            P = I(""),
            k = I(""),
            R = new Map,
            W = new Map,
            M = new Map,
            V = new Map;
        let T = new Map;
        const L = new Map,
            X = I(!1),
            U = I(!1),
            O = I(!1),
            B = ["BANK", "UPI"],
            oe = j => j.startsWith("0") && j.length > 1 ? j.substring(1) : j,
            ue = {};
        $.forEach(j => {
            A[j] = "", ue["".concat(j, "El")] = I(null)
        });
        const ke = j => {
                if (!j.length) return;
                const ne = new Map(j.map(Ce => [Ce.valueType, Ce])).get("REALNAME");
                ne && (A.realName = ne.value, X.value = !0)
            },
            Ie = async () => {
                var j;
                if (((j = p.value) == null ? void 0 : j.code) === "PK") try {
                    const te = await Is(),
                        ne = te == null ? void 0 : te.idCard;
                    ne && (A.idCard = ne, O.value = !0)
                } catch (te) {
                    console.warn("[bindAccount] 拉取 user.idCard 失败:", te)
                }
            };
        a.setAccount().then(j => {
            ke(j), Ie(), T = new Map(j.map(te => ["".concat(te.code, "-").concat(te.valueType), te]))
        });
        const Re = (j, te) => ({
                BANKACCOUNT: j,
                isReadonly: te
            }),
            Ke = async (j, te) => {
                if (!j.length || B.includes(te)) return;
                const ne = "".concat(A.code, "-BANKACCOUNT"),
                    Ce = "".concat(A.code, "-REALNAME"),
                    Qe = T.get(ne);
                if (await Ue(ne, Ce) && Qe) {
                    const st = oe(Qe.value),
                        K = ge(),
                        J = Re(st, K);
                    A.BANKACCOUNT = J.BANKACCOUNT, U.value = J.isReadonly
                } else A.BANKACCOUNT = "", U.value = !1
            },
            Ue = async (j, te) => {
                var st;
                const ne = await s.getLoginType() || "",
                    Ce = ((st = p.value) == null ? void 0 : st.registerBindGcashMaya) && ne === Dl.Phone,
                    Qe = T.has(j) && !T.has(te),
                    je = L.get(w.value) === 1;
                return Ce || Qe || je
            },
            ge = () => {
                var j;
                return !!((j = p.value) != null && j.registerBindGcashMaya) || L.get(w.value) === 1 || T.has("".concat(A.code, "-BANKACCOUNT")) && !T.has("".concat(A.code, "-REALNAME"))
            },
            ye = F(() => {
                var j;
                return (j = p.value) == null ? void 0 : j.code
            }),
            Be = F(() => {
                var te;
                const j = $.every(ne => {
                    var Ce;
                    return ((Ce = A[ne]) == null ? void 0 : Ce.trim().length) > 0
                });
                return ye.value === "PK" ? j && !!((te = A.idCard) != null && te.trim()) : j
            }),
            Ne = j => {
                x.value = R.get(j), P.value = W.get(j), k.value = M.get(j), A.code = x.value.length === 1 ? x.value[0].code : "", k.value === "BANK" && ye.value === "IN" ? (A.IFSC = "", ue.IFSCEl = I(null)) : (delete A.IFSC, delete ue.IFSCEl), ye.value === "PK" ? (A.idCard == null && (A.idCard = ""), ue.idCardEl = ue.idCardEl || I(null)) : (delete A.idCard, delete ue.idCardEl), B.includes(k.value) ? A.BANKACCOUNT = "" : Ke(v.value, k.value)
            };
        Wt(async () => {
            R.clear(), W.clear(), M.clear(), V.clear();
            let {
                activeTabId: j,
                mainTabList: te
            } = await xo(ne => {
                R.set(ne.id, ne.tenantPayWithdrawTypeSub), W.set(ne.id, ne.name), M.set(ne.id, ne.code), V.set(ne.code, ne.id), L.set(ne.id, ne.withdrawalAccountMax)
            });
            w.value = j, C.value = te, console.log(te, " mainTabList"), await Na(300), Ne(w.value)
        });
        const Me = j => {
                a.tabId = j, Ne(j)
            },
            Ze = (j, te, ne, Ce) => ({
                code: j,
                valueType: te.toUpperCase(),
                value: ne,
                isDefault: !0,
                relatedCode: Ce
            }),
            D = () => {
                const j = ms(),
                    te = Object.entries(A).filter(([ne, Ce]) => ne !== "code" && ne !== "idCard" && Ce).map(([ne, Ce]) => Ze(A.code, ne, Ce, j));
                return [{
                    tenantWithdrawTypeId: w.value,
                    withdrawInfo: te
                }]
            },
            Y = j => T.has("".concat(j, "-BANKACCOUNT")) && !T.has("".concat(j, "-REALNAME")),
            _e = j => {
                const te = R.get(j);
                return (te == null ? void 0 : te.length) === 1 ? te[0].code : null
            },
            ie = (j, te) => {
                const ne = T.get("".concat(te, "-BANKACCOUNT")),
                    Ce = (ne == null ? void 0 : ne.relatedCode) || ms(),
                    Qe = te === A.code ? A.BANKACCOUNT : oe(ne.value),
                    je = ["BANKACCOUNT", "realName"].map(st => {
                        const K = st === "BANKACCOUNT" ? Qe : A.realName;
                        return Ze(te, st, K, Ce)
                    });
                return {
                    tenantWithdrawTypeId: j,
                    withdrawInfo: je
                }
            },
            le = () => C.value.reduce((j, te) => {
                if (B.includes(te.name)) return j;
                const ne = _e(te.id);
                return !ne || !Y(ne) || j.push(ie(te.id, ne)), j
            }, []),
            Oe = () => {
                const j = B.includes(k.value),
                    te = !v.value.length || !T.has("".concat(A.code, "-BANKACCOUNT")),
                    ne = T.has("".concat(A.code, "-BANKACCOUNT")) && T.has("".concat(A.code, "-REALNAME"));
                return console.log("noNeedRelatedAccount===".concat(j), "isFirstBinding===".concat(te), "hasCompleteAccount===".concat(ne)), j || te || ne
            },
            he = async () => {
                var Qe;
                const j = (Qe = E.value) == null ? void 0 : Qe.querySelectorAll(".ion-invalid");
                if (j != null && j.length) return;
                A.realName.length > 128 && (A.realName = A.realName.slice(0, 128));
                let te, ne = "add";
                if (Oe()) te = D();
                else {
                    const je = le();
                    je.length ? (te = je, ne = "update") : te = D()
                }
                try {
                    const je = {
                        accounts: te,
                        operationType: ne
                    };
                    ye.value === "PK" && A.idCard && (je.idCard = A.idCard.trim()), await Ws(je), Le(u("toast.bindSuccess")), ve.back()
                } catch (je) {
                    console.error("Failed to add account:", je)
                }
            },
            Te = j => {
                A.code = j.detail.value
            },
            me = j => {
                setTimeout(() => {
                    A.realName = rn(j)
                })
            },
            Fe = j => {
                if (ye.value === "VN") {
                    A.BANKACCOUNT = j.detail.value;
                    return
                }
                setTimeout(() => {
                    A.BANKACCOUNT = j.detail.value.replace(/[^\d]/g, "")
                }, 0)
            },
            _t = (j => te => "".concat(u("hint.".concat(te).concat(j))))(f.value),
            at = {
                GCASH: {
                    minLen: 10,
                    maxLen: 10
                },
                MAYA_WALLET: {
                    minLen: 10,
                    maxLen: 10
                },
                IFSC: {
                    type: "ifsc",
                    placeholder: u("hint.tipIFSC"),
                    errorText: u("hint.invalidIFSC"),
                    label: u("label.IFSC"),
                    minLen: 10,
                    maxLen: 18,
                    isShow: !0,
                    key: "IFSC",
                    readonly: !1
                },
                UPI: {
                    type: "upi",
                    placeholder: u("hint.tipUPI"),
                    errorText: u("hint.invalidUPI", {
                        symbol: "@"
                    }),
                    minLen: 3,
                    maxLen: 50
                }
            },
            nt = (j = {}) => ({
                type: "phone",
                placeholder: u("hint.placeholderWallet"),
                errorText: _t("invalidPhone"),
                readonly: U.value,
                label: "".concat(P.value, " ").concat(u("label.account")),
                isShow: k.value !== "BANK",
                key: "BANKACCOUNT",
                ...j
            }),
            vt = F(() => k.value ? k.value === "BANK" && ye.value === "IN" ? at.IFSC : ["GCASH", "MAYA_WALLET"].includes(k.value) ? nt({
                placeholder: u("label.".concat(k.value)),
                ...at[k.value]
            }) : k.value === "UPI" ? nt({
                label: P.value,
                readonly: !1,
                ...at.UPI
            }) : nt() : null);
        return {
            loading: g,
            tabId: w,
            typeList: x,
            withdrawType: y,
            accountInfo: A,
            btnDisabled: Be,
            tabList: C,
            elObj: ue,
            formEl: E,
            tabName: P,
            distance: m,
            footEl: n,
            phoneCode: f,
            currentRegionCode: ye,
            tabCode: k,
            isReadonlyRealName: X,
            isReadonlyBANKACCOUNT: U,
            isReadonlyCNIC: O,
            t: u,
            addAccount: he,
            selectChange: Te,
            tabChange: Me,
            handleInput: me,
            handleInputBankCard: Fe,
            bindAccountInputInfo: vt,
            setElementRef: (j, te) => {
                if (!te) return;
                const ne = "".concat(te, "El");
                ue[ne] || (ue[ne] = I(null)), ue[ne].value = j
            }
        }
    },
    Wp = {
        key: 0,
        class: "placeholder"
    },
    Up = {
        key: 1,
        class: "flex-start"
    },
    Fp = {
        class: "img-wrap"
    },
    jp = ["src"],
    Gp = {
        class: "name-wrap"
    },
    zp = {
        class: "name-inner"
    },
    qp = ["onClick"],
    Yp = {
        class: "select-item-inner"
    },
    Kp = {
        class: "img-wrap"
    },
    Qp = ["src"],
    Jp = {
        class: "name-wrap"
    },
    Xp = {
        class: "name-inner"
    },
    Zp = {
        class: "radio-wrap"
    },
    yn = .5,
    ef = G({
        __name: "BankCardSelect",
        props: Se({
            selectList: {},
            placeholder: {}
        }, {
            modelValue: {
                required: !0
            },
            modelModifiers: {}
        }),
        emits: Se(["update:modelValue"], ["update:modelValue"]),
        setup(a, {
            emit: l
        }) {
            const {
                theme: s
            } = We(), o = I(), u = I(!1), n = l, d = ct(a, "modelValue"), m = a, f = I([...m.selectList]), p = E => {
                var P;
                (P = o.value) == null || P.$el.dismiss(), E.code !== d.value && n("update:modelValue", E.code)
            }, h = F(() => m.selectList.find(E => E.code === d.value)), v = () => {
                f.value = [...m.selectList]
            }, y = () => {
                u.value = !1
            }, g = () => {
                u.value = !0
            }, w = [0, .25, .5, .75], C = I(yn * 100 + (w.indexOf(yn) + 1)), x = E => {
                A(E.target.value)
            }, $ = E => {
                console.log(E.detail.breakpoint, "ev");
                const P = E.detail.breakpoint;
                C.value = P * 100 + w.indexOf(P) + 1
            }, A = E => {
                if (!E) {
                    f.value = [...m.selectList];
                    return
                }
                const P = E.toLowerCase();
                f.value = m.selectList.filter(k => k.name.toLowerCase().includes(P))
            };
            return (E, P) => {
                var k, R;
                return c(), _(ee, null, [t("div", {
                    class: "select-border",
                    id: "select-blank-card",
                    onClick: v
                }, [d.value ? (c(), _("div", Up, [t("div", Fp, [t("img", {
                    alt: "",
                    src: (k = e(h)) == null ? void 0 : k.icon
                }, null, 8, jp)]), t("div", Gp, [t("div", zp, r((R = e(h)) == null ? void 0 : R.name), 1)])])) : (c(), _("div", Wp, r(a.placeholder), 1)), i(e(ae), {
                    class: Q(["arrow", {
                        "rotate-90": !e(u)
                    }]),
                    src: "./first/svg/assets/arrow.svg"
                }, null, 8, ["class"])]), i(e(Ra), {
                    onDidDismiss: y,
                    onDidPresent: g,
                    onIonBreakpointDidChange: $,
                    trigger: "select-blank-card",
                    ref_key: "modal",
                    ref: o,
                    "initial-breakpoint": yn,
                    breakpoints: w,
                    "expand-to-scroll": !1
                }, {
                    default: b(() => [i(e(ce), {
                        class: "select-content"
                    }, {
                        default: b(() => [t("div", {
                            class: "select-list",
                            style: yt({
                                maxHeight: "".concat(e(C), "%")
                            })
                        }, [i(e(ei), {
                            placeholder: "Search",
                            debounce: 500,
                            onIonInput: P[0] || (P[0] = W => x(W))
                        }), i(e(Ys), {
                            value: d.value
                        }, {
                            default: b(() => [(c(!0), _(ee, null, fe(e(f), W => (c(), _("div", {
                                class: Q(["select-item", {
                                    active: W.code === d.value
                                }, e(s)]),
                                key: W.code,
                                onClick: M => p(W)
                            }, [t("div", Yp, [t("div", Kp, [t("img", {
                                alt: "",
                                src: W.icon
                            }, null, 8, Qp)]), t("div", Jp, [t("div", Xp, r(W.name), 1)])]), t("div", Zp, [i(e(Ks), {
                                value: W.code,
                                mode: "ios",
                                class: "select"
                            }, null, 8, ["value"])])], 10, qp))), 128))]),
                            _: 1
                        }, 8, ["value"])], 4)]),
                        _: 1
                    })]),
                    _: 1
                }, 512)], 64)
            }
        }
    }),
    tf = q(ef, [
        ["__scopeId", "data-v-dd0d4487"]
    ]),
    af = {
        class: "tip tip-1"
    },
    nf = {
        class: "tip tip-2"
    },
    sf = {
        class: "label"
    },
    of = {
        class: "input-area"
    },
    lf = {
        key: 0,
        class: "item"
    },
    rf = {
        class: "label"
    },
    uf = {
        class: "input-area"
    },
    cf = {
        key: 1,
        class: "item"
    },
    df = {
        class: "label"
    },
    mf = {
        class: "input-area"
    },
    pf = {
        key: 2,
        class: "item"
    },
    ff = {
        class: "label"
    },
    hf = {
        class: "input-area"
    },
    vf = {
        key: 3,
        class: "item"
    },
    bf = {
        class: "label"
    },
    gf = {
        class: "input-area"
    },
    yf = G({
        __name: "index",
        setup(a) {
            ga(T => ({
                v47d87647: e(v)
            }));
            const {
                theme: l
            } = We(), {
                tabList: s,
                typeList: o,
                accountInfo: u,
                btnDisabled: n,
                formEl: d,
                tabId: m,
                tabName: f,
                tabCode: p,
                footEl: h,
                distance: v,
                phoneCode: y,
                isReadonlyRealName: g,
                isReadonlyCNIC: w,
                currentRegionCode: C,
                t: x,
                addAccount: $,
                tabChange: A,
                handleInput: E,
                handleInputBankCard: P,
                bindAccountInputInfo: k,
                setElementRef: R
            } = Hp(), {
                showTab: W
            } = No(m, s), M = F(() => {
                const T = {
                    type: "bankCard",
                    minLen: 1,
                    maxLen: 64
                };
                return C.value === "VN" && (T.type = "bankCardVN", T.minLen = 4, T.maxLen = 19), C.value === "PK" && (T.maxLen = 24), T
            });
            return (T => L => "".concat(x("hint.".concat(L).concat(T))))(y.value), (T, L) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    shadow: "",
                    title: T.$t("viewsAssets.addAccount")
                }, null, 8, ["title"]), i(e(ce), {
                    class: "b-account"
                }, {
                    default: b(() => {
                        var X;
                        return [e(W) ? (c(), N(Lo, {
                            key: 0,
                            "tab-id": e(m),
                            "onUpdate:tabId": L[0] || (L[0] = U => Z(m) ? m.value = U : null),
                            tabList: e(s),
                            onTabChange: e(A)
                        }, null, 8, ["tab-id", "tabList", "onTabChange"])) : S("", !0), t("div", af, [L[6] || (L[6] = t("p", null, "1.", -1)), H(" " + r(T.$t("depositWithdrawal.000017")), 1)]), t("div", nf, [L[7] || (L[7] = t("p", null, "2.", -1)), H(" " + r(T.$t("depositWithdrawal.000018")), 1)]), t("div", {
                            ref_key: "formEl",
                            ref: d,
                            class: Q(e(l))
                        }, [t("div", null, [t("p", sf, [H(r(T.$t("label.name")), 1), L[8] || (L[8] = t("span", {
                            class: "sign"
                        }, "*", -1))]), t("div", of , [i(qe, {
                            type: "text",
                            placeholder: T.$t("hint.tipName"),
                            ref: "elObj.realNameEl",
                            maxlength: e(Xt),
                            modelValue: e(u).realName,
                            "onUpdate:modelValue": L[1] || (L[1] = U => e(u).realName = U),
                            "error-text": T.$t("hint.invalidName"),
                            class: "font-weight",
                            onInput: e(E),
                            readonly: e(g)
                        }, null, 8, ["placeholder", "maxlength", "modelValue", "error-text", "onInput", "readonly"])])]), e(o).length > 1 ? (c(), _("div", lf, [t("p", rf, [H(r(e(f)) + " ", 1), L[9] || (L[9] = t("span", {
                            class: "sign"
                        }, "*", -1))]), t("div", uf, [i(tf, {
                            "select-list": e(o),
                            placeholder: T.$t("hint.tipBank"),
                            modelValue: e(u).code,
                            "onUpdate:modelValue": L[2] || (L[2] = U => e(u).code = U)
                        }, null, 8, ["select-list", "placeholder", "modelValue"])])])) : S("", !0), e(p) === "BANK" ? (c(), _("div", cf, [t("p", df, [H(r(e(f)) + " " + r(T.$t("label.account")), 1), L[10] || (L[10] = t("span", {
                            class: "sign"
                        }, "*", -1))]), t("div", mf, [i(qe, {
                            type: e(M).type,
                            placeholder: T.$t("hint.placeholderBank"),
                            "error-text": T.$t("hint.invalidBank"),
                            modelValue: e(u).BANKACCOUNT,
                            "onUpdate:modelValue": L[3] || (L[3] = U => e(u).BANKACCOUNT = U),
                            ref: "elObj.BANKACCOUNTEl",
                            class: "font-weight",
                            minlength: e(M).minLen,
                            maxlength: e(M).maxLen,
                            hideCurrency: !0,
                            onInput: e(P)
                        }, null, 8, ["type", "placeholder", "error-text", "modelValue", "minlength", "maxlength", "onInput"])])])) : S("", !0), (X = e(k)) != null && X.isShow ? (c(), _("div", pf, [t("p", ff, [H(r(e(k).label), 1), L[11] || (L[11] = t("span", {
                            class: "sign"
                        }, "*", -1))]), t("div", hf, [i(qe, Ft({
                            modelValue: e(u)[e(k).key],
                            "onUpdate:modelValue": L[4] || (L[4] = U => e(u)[e(k).key] = U),
                            ref: U => e(R)(U, e(k).key),
                            class: "font-weight"
                        }, {
                            type: e(k).type,
                            placeholder: e(k).placeholder,
                            "error-text": e(k).errorText,
                            readonly: e(k).readonly,
                            ...e(k).maxLen != null ? {
                                maxlength: e(k).maxLen
                            } : {},
                            ...e(k).minLen != null ? {
                                minlength: e(k).minLen
                            } : {}
                        }), null, 16, ["modelValue"])])])) : S("", !0), e(C) === "PK" ? (c(), _("div", vf, [t("p", bf, [H(r(T.$t("label.cnic")), 1), L[12] || (L[12] = t("span", {
                            class: "sign"
                        }, "*", -1))]), t("div", gf, [i(qe, {
                            type: "cnic",
                            minlength: 13,
                            maxlength: 13,
                            placeholder: T.$t("hint.tipCNIC"),
                            "error-text": T.$t("hint.invalidCNIC"),
                            modelValue: e(u).idCard,
                            "onUpdate:modelValue": L[5] || (L[5] = U => e(u).idCard = U),
                            ref: U => e(R)(U, "idCard"),
                            readonly: e(w),
                            hideIcon: !0,
                            hideCurrency: !0,
                            class: "font-weight"
                        }, null, 8, ["placeholder", "error-text", "modelValue", "readonly"])])])) : S("", !0)], 2)]
                    }),
                    _: 1
                }), i(Pa, {
                    disabled: !e(n),
                    ref_key: "footEl",
                    ref: h,
                    isHasBottomTab: !1,
                    btnText: e(x)("viewsAssets.addAccount"),
                    onSubmitForm: e($)
                }, null, 8, ["disabled", "btnText", "onSubmitForm"])]),
                _: 1
            }))
        }
    }),
    _f = q(yf, [
        ["__scopeId", "data-v-a3b06b6f"]
    ]),
    u_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: _f
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    wf = {
        class: "flex-between audit-header"
    },
    Cf = {
        class: "border-[0.0625rem] border-[--report-select-item-border-color] rounded-[0.375rem] overflow-hidden flex items-center h-[2rem]"
    },
    $f = {
        class: "text"
    },
    If = {
        key: 0,
        class: "flex flex-col items-center justify-center"
    },
    Tf = {
        class: "w-[7.5rem] h-[7.5rem] mt-[8.5rem]"
    },
    Af = ["onClick"],
    kf = {
        class: "flex-between top"
    },
    Sf = {
        class: "flex-between bottom"
    },
    xf = {
        class: "flex-1"
    },
    Lf = G({
        __name: "Audit",
        setup(a) {
            const {
                flowTypeIndex: l,
                sumValues: s,
                loading: o,
                recordList: u,
                detailHandle: n,
                handleRefresh: d
            } = Xn(), {
                t: m
            } = ht(), f = ["".concat(m("main.all")), "".concat(m("option.recharge")), "".concat(m("option.activity")), "".concat(m("viewsAssets.systemAudit"))].map((p, h) => ({
                id: h,
                name: p
            }));
            return (p, h) => (c(), _(ee, null, [t("div", wf, [t("div", Cf, [i(Nn, {
                selectList: e(f),
                modelValue: e(l),
                "onUpdate:modelValue": h[0] || (h[0] = v => Z(l) ? l.value = v : null)
            }, null, 8, ["selectList", "modelValue"])]), t("p", $f, [H(r(p.$t("viewsAssets.pendingAuditAmount")) + ": ", 1), i(He, {
                class: "currency"
            }, {
                default: b(() => [H(r(e(re)(e(s))), 1)]),
                _: 1
            })])]), i(e(ta), {
                slot: "fixed",
                "pull-factor": .5,
                "pull-min": 100,
                "pull-max": 200,
                onIonRefresh: h[1] || (h[1] = v => e(d)(v))
            }, {
                default: b(() => [i(e(ea))]),
                _: 1
            }), !e(o) && !e(u).length ? (c(), _("div", If, [t("div", Tf, [i(va)])])) : S("", !0), (c(!0), _(ee, null, fe(e(u), v => (c(), _("div", {
                class: "record-wrap",
                onClick: y => e(n)(v),
                key: v.orderNo
            }, [t("div", kf, [t("p", null, r(e(Xa)(v.flowType)), 1), i(He, null, {
                default: b(() => [H(r(e(re)(v.unfinished)), 1)]),
                _: 2
            }, 1024)]), t("div", Sf, [t("p", xf, r(v.createTime), 1), t("span", {
                style: yt({
                    color: "var(".concat(e(Pn)(v.status), ")")
                })
            }, r(e(Za)(v.status)), 5)])], 8, Af))), 128))], 64))
        }
    }),
    Nf = q(Lf, [
        ["__scopeId", "data-v-6b98a2ef"]
    ]),
    Pf = G({
        __name: "index",
        setup(a) {
            const {
                tabValue: l,
                tabList: s,
                isHideAuditRecords: o
            } = Jn();
            return (u, n) => (c(), N(e(Pe), null, {
                default: b(() => [e(o) ? (c(), N(et, {
                    key: 0,
                    title: u.$t("viewsAssets.withdrawalRecord")
                }, null, 8, ["title"])) : (c(), N(e(Pt), {
                    key: 1,
                    class: Q(["ion-no-border", e(ma)()])
                }, {
                    default: b(() => [i(e(ft), {
                        mode: "ios"
                    }, {
                        default: b(() => [i(Ht), i(e(At), {
                            mode: "md",
                            modelValue: e(l),
                            "onUpdate:modelValue": n[0] || (n[0] = d => Z(l) ? l.value = d : null)
                        }, {
                            default: b(() => [(c(!0), _(ee, null, fe(e(s), d => (c(), N(e(Tt), {
                                class: "btn-center",
                                value: d.value
                            }, {
                                default: b(() => [i(e(it), {
                                    class: Q(e(l) == d.value ? "active" : "inactive")
                                }, {
                                    default: b(() => [H(r(u.$t(d.text)), 1)]),
                                    _: 2
                                }, 1032, ["class"])]),
                                _: 2
                            }, 1032, ["value"]))), 256))]),
                            _: 1
                        }, 8, ["modelValue"])]),
                        _: 1
                    })]),
                    _: 1
                }, 8, ["class"])), i(e(ce), {
                    class: "first-content"
                }, {
                    default: b(() => [(c(), N(Va(e(l) == e(ot).WITHDRAW_AUDIT ? Nf : ko)))]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    Rf = q(Pf, [
        ["__scopeId", "data-v-ffe23478"]
    ]),
    c_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Rf
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Vf = {
        class: "record-wrap"
    },
    Mf = {
        class: "record-item flex-between"
    },
    Of = {
        class: "record-item flex-between"
    },
    Ef = {
        class: "record-item flex-between"
    },
    Df = {
        class: "record-item flex-between"
    },
    Bf = {
        class: "record-item flex-between"
    },
    Hf = {
        class: "record-item flex-between"
    },
    Wf = {
        class: "record-item flex-between"
    },
    Uf = {
        class: "record-item flex-between"
    },
    Ff = {
        key: 0,
        class: "record-item flex-between"
    },
    jf = {
        class: "record-item flex-between"
    },
    Gf = {
        class: "record-item flex-between"
    },
    zf = G({
        __name: "index",
        setup(a) {
            const {
                auditStateColorFirst: l,
                showLimitGame: s,
                auditDetails: o,
                goGame: u
            } = Zn();
            return (n, d) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    title: n.$t("viewsAssets.auditDetails")
                }, null, 8, ["title"]), i(e(ce), {
                    class: "first-content",
                    scrollY: !0
                }, {
                    default: b(() => [t("div", Vf, [t("div", Mf, [t("span", null, r(n.$t("viewsAssets.transactionType")), 1), t("span", null, r(e(o).tradeType), 1)]), t("div", Of, [t("span", null, r(n.$t("activity.activityName")), 1), t("span", null, r(e(o).activityName), 1)]), t("div", Ef, [t("span", null, r(n.$t("viewsAssets.auditStatus")), 1), t("span", {
                        style: yt({
                            color: "var(".concat(e(l), ")")
                        })
                    }, r(e(o).auditStatus), 5)]), t("div", Df, [t("span", null, r(n.$t("viewsAssets.transactionAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).tradeAmount)), 1)]),
                        _: 1
                    })]), t("div", Bf, [t("span", null, r(n.$t("viewsAssets.auditMultiplier")), 1), t("span", null, r(e(o).auditMultiple), 1)]), t("div", Hf, [t("span", null, r(n.$t("viewsAssets.auditAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).auditAmount)), 1)]),
                        _: 1
                    })]), t("div", Wf, [t("span", null, r(n.$t("viewsAssets.unauditedAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).unAuditAmount)), 1)]),
                        _: 1
                    })]), t("div", Uf, [t("span", null, r(n.$t("viewsAssets.auditedAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).auditedAmount)), 1)]),
                        _: 1
                    })]), e(s) ? (c(), _("div", Ff, [t("span", null, r(n.$t("viewsAssets.gameRestrictions")), 1), t("button", {
                        class: "link",
                        onClick: d[0] || (d[0] = (...m) => e(u) && e(u)(...m))
                    }, r(n.$t("viewsAssets.goNow")), 1)])) : S("", !0), t("div", jf, [t("span", null, r(n.$t("viewsAssets.createTime")), 1), t("span", null, r(e(o).createTime), 1)]), t("div", Gf, [t("span", null, r(n.$t("viewsAssets.completionTime")), 1), t("span", null, r(e(o).finishTime), 1)])])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    qf = q(zf, [
        ["__scopeId", "data-v-3665b2f3"]
    ]),
    d_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: qf
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Yf = {
        class: "flex h-full"
    },
    Kf = {
        class: "w-full px-1"
    },
    Qf = {
        key: 0,
        class: "flex flex-col items-center justify-center"
    },
    Jf = G({
        __name: "index",
        setup(a) {
            const {
                tabValue: l,
                tabs: s,
                sideValue: o,
                segmentList: u,
                loadMore: n,
                gameList: d,
                loading: m,
                infiniteRef: f,
                isHall: p,
                gameHandle: h,
                favoriteHandle: v,
                ionInfinite: y,
                tabChange: g,
                sideChange: w
            } = es();
            return (C, x) => {
                const $ = Qs("ion-icon");
                return c(), N(e(Pe), null, {
                    default: b(() => [i(e(Pt), {
                        class: Q(["ion-no-border", e(ma)()])
                    }, {
                        default: b(() => [i(e(ft), {
                            mode: "ios",
                            class: "top-header"
                        }, {
                            default: b(() => [i(Ht), i(e(jt), null, {
                                default: b(() => [H(r(C.$t("viewsAssets.designatedGame")), 1)]),
                                _: 1
                            })]),
                            _: 1
                        }), i(e(ft), {
                            class: "toolbar-search"
                        }, {
                            default: b(() => [i(e(At), {
                                mode: "ios",
                                scrollable: "",
                                modelValue: e(l),
                                "onUpdate:modelValue": x[0] || (x[0] = A => Z(l) ? l.value = A : null),
                                onIonChange: e(g)
                            }, {
                                default: b(() => [(c(!0), _(ee, null, fe(e(s), A => (c(), N(e(Tt), {
                                    value: A,
                                    key: A
                                }, {
                                    default: b(() => [i(e(pa), {
                                        class: "w-9",
                                        src: "./icons/sort/".concat(A, "_on.png")
                                    }, null, 8, ["src"]), i(e(it), {
                                        class: Q(["text-xs"])
                                    }, {
                                        default: b(() => [H(r(C.$t("sort.".concat(A))), 1)]),
                                        _: 2
                                    }, 1024)]),
                                    _: 2
                                }, 1032, ["value"]))), 128))]),
                                _: 1
                            }, 8, ["modelValue", "onIonChange"])]),
                            _: 1
                        })]),
                        _: 1
                    }, 8, ["class"]), i(e(ce), {
                        id: "content",
                        class: Q(e(ma)())
                    }, {
                        default: b(() => [x[2] || (x[2] = t("div", {
                            class: "mx-[.625rem] my-4 line"
                        }, null, -1)), t("div", Yf, [e(u).length ? (c(), N(e(ce), {
                            key: 0,
                            class: "side"
                        }, {
                            default: b(() => [i(e(At), {
                                class: "flex flex-col",
                                ref: "segment",
                                mode: "ios",
                                modelValue: e(o),
                                "onUpdate:modelValue": x[1] || (x[1] = A => Z(o) ? o.value = A : null),
                                disabled: e(m),
                                onIonChange: e(w)
                            }, {
                                default: b(() => [(c(!0), _(ee, null, fe(e(u), A => (c(), N(e(Tt), {
                                    value: A.id
                                }, {
                                    default: b(() => [i($, {
                                        style: {
                                            "font-size": "2.375rem"
                                        },
                                        src: A.logo
                                    }, null, 8, ["src"]), t("div", Kf, [i(e(it), {
                                        class: "text-sm text-wrap",
                                        style: yt("color:".concat(e(o) == A.id ? "" : "#9BA7BE"))
                                    }, {
                                        default: b(() => [H(r(A.name), 1)]),
                                        _: 2
                                    }, 1032, ["style"])])]),
                                    _: 2
                                }, 1032, ["value"]))), 256))]),
                                _: 1
                            }, 8, ["modelValue", "disabled", "onIonChange"])]),
                            _: 1
                        })) : S("", !0), i(e(ce), {
                            id: "main",
                            scrollY: !1
                        }, {
                            default: b(() => [i(e(ce), null, {
                                default: b(() => [i(e(Un), null, {
                                    default: b(() => [i(e(Fn), null, {
                                        default: b(() => [!e(m) && !e(d).length ? (c(), _("div", Qf, [i(va)])) : S("", !0), i(e(nn), null, {
                                            default: b(() => [e(p) ? (c(!0), _(ee, {
                                                key: 0
                                            }, fe(e(d), A => (c(), N(Mn, {
                                                class: "aspect-ratio-card",
                                                key: A.id,
                                                game: A,
                                                platform: {
                                                    gameType: A.gameType
                                                },
                                                onClick: () => e(On)({ ...A,
                                                    gameType: A.gameType,
                                                    platformId: A.id
                                                }, !0)
                                            }, null, 8, ["game", "platform", "onClick"]))), 128)) : (c(!0), _(ee, {
                                                key: 1
                                            }, fe(e(d), A => (c(), N(e(sn), {
                                                size: "4"
                                            }, {
                                                default: b(() => [(c(), N(En, {
                                                    key: A.id,
                                                    class: "game-item",
                                                    "is-own-game": !!A.externalGameId,
                                                    test: A == null ? void 0 : A.test,
                                                    status: A.status,
                                                    "is-logo": !1,
                                                    gameInfo: {
                                                        logoFlag: A.logoFlag
                                                    },
                                                    "is-favorite": (A == null ? void 0 : A.isFavorite) || !1,
                                                    onClick: E => e(h)(A),
                                                    onFavoriteHandle: () => e(v)(A)
                                                }, jn({
                                                    _: 2
                                                }, [!A.logo && A.externalGameId ? {
                                                    name: "gameName",
                                                    fn: b(() => [t("span", null, r(A.name), 1)]),
                                                    key: "0"
                                                } : void 0]), 1032, ["is-own-game", "test", "status", "gameInfo", "is-favorite", "onClick", "onFavoriteHandle"]))]),
                                                _: 2
                                            }, 1024))), 256))]),
                                            _: 1
                                        })]),
                                        _: 1
                                    })]),
                                    _: 1
                                }), i(e(Ma), {
                                    ref_key: "infiniteRef",
                                    ref: f,
                                    onIonInfinite: e(y),
                                    threshold: "5px"
                                }, {
                                    default: b(() => [i(e(Oa), {
                                        "loading-text": e(n) == "noMore" ? C.$t("label.noMore") : "",
                                        "loading-spinner": e(n) == "more" ? "bubbles" : null
                                    }, null, 8, ["loading-text", "loading-spinner"])]),
                                    _: 1
                                }, 8, ["onIonInfinite"])]),
                                _: 1
                            })]),
                            _: 1
                        })])]),
                        _: 1
                    }, 8, ["class"])]),
                    _: 1
                })
            }
        }
    }),
    Xf = q(Jf, [
        ["__scopeId", "data-v-edcd5c66"]
    ]),
    m_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Xf
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Zf = {
        class: "text-[.875rem] title"
    },
    eh = {
        class: "text-xs label"
    },
    th = {
        class: "text-xs label"
    },
    ah = {
        class: "text-[.625rem] mb-7 label"
    },
    nh = G({
        __name: "index",
        setup(a) {
            const {
                loaded: l,
                btnLoading: s,
                passwordHandle: o,
                confirmPasswordHandle: u,
                confirmHandle: n
            } = ts();
            return (d, m) => e(l) ? (c(), N(e(Pe), {
                key: 0,
                class: "ion-no-border"
            }, {
                default: b(() => [i(et, {
                    title: d.$t("main.withdraw") + " " + d.$t("label.password")
                }, null, 8, ["title"]), i(e(ce), {
                    class: Q(["ion-padding", "w-password-wrap"])
                }, {
                    default: b(() => [t("p", Zf, r(d.$t("main.set") + " " + d.$t("main.withdraw") + " " + d.$t("label.password")), 1), t("h6", eh, r(d.$t("main.new") + " " + d.$t("main.withdraw") + " " + d.$t("label.password")), 1), i(Mt, {
                        onInput: e(o),
                        focus: ""
                    }, null, 8, ["onInput"]), t("h6", th, r(d.$t("main.confirm") + " " + d.$t("main.new") + " " + d.$t("label.password")), 1), i(Mt, {
                        onInput: e(u)
                    }, null, 8, ["onInput"]), t("h6", ah, r(d.$t("tip.firstWithdrawal")), 1), i(Ot, {
                        onClick: e(n),
                        suffixLoading: e(s)
                    }, {
                        default: b(() => [H(r(d.$t("label.withdrawNow")), 1)]),
                        _: 1
                    }, 8, ["onClick", "suffixLoading"])]),
                    _: 1
                })]),
                _: 1
            })) : S("", !0)
        }
    }),
    sh = q(nh, [
        ["__scopeId", "data-v-7c0c2f48"]
    ]),
    p_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: sh
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    oh = {
        class: "mt-[3.9375rem] flex items-center flex-col"
    },
    lh = {
        class: "success-wrap"
    },
    ih = {
        class: "text-[1rem] leading-[1.375rem] py-[0.9375rem] title"
    },
    rh = {
        class: "text-[0.875rem] leading-[1.375rem] label"
    },
    uh = {
        class: "flex items-center justify-center space-x-[1.125rem] mt-10"
    },
    ch = G({
        __name: "index",
        setup(a) {
            const l = Dn(),
                {
                    goToWithdrawPage: s
                } = as();
            return (o, u) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    title: o.$t("viewsAssets.setPasswordDone1")
                }, null, 8, ["title"]), i(e(ce), {
                    class: Q(["ion-padding", "password-c"])
                }, {
                    default: b(() => [t("div", oh, [t("div", lh, [i(e(ae), {
                        class: "text-[2rem] mt-3",
                        src: "./first/svg/assets/success.svg"
                    })]), t("p", ih, r(o.$t("viewsAssets.setPasswordDone2")), 1), t("p", rh, r(o.$t("viewsAssets.setPasswordDone3")), 1)]), t("div", uh, [i(Ot, {
                        onClick: u[0] || (u[0] = n => e(Zt)()),
                        class: "btnBase go-home",
                        background: "var(--color-button-bg-gray)",
                        style: yt(e(l)),
                        classType: "style-2"
                    }, {
                        default: b(() => [H(r(o.$t("viewsAssets.setPasswordDone4")), 1)]),
                        _: 1
                    }, 8, ["style"]), i(Ot, {
                        onClick: e(s),
                        class: "btnBase"
                    }, {
                        default: b(() => [H(r(o.$t("viewsAssets.setPasswordDone5")), 1)]),
                        _: 1
                    }, 8, ["onClick"])])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    dh = q(ch, [
        ["__scopeId", "data-v-80b60011"]
    ]),
    f_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: dh
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    mh = {
        key: 0,
        class: "tag"
    },
    ph = G({
        __name: "TabDefault",
        props: Se({
            tabList: {},
            loading: {
                type: Boolean
            },
            activeBgColor: {}
        }, {
            tabId: {
                required: !0
            },
            tabIdModifiers: {}
        }),
        emits: Se(["tabChange", "update:tabId"], ["update:tabId"]),
        setup(a, {
            emit: l
        }) {
            We();
            const s = l,
                o = ct(a, "tabId"),
                u = n => {
                    const d = n.detail.value;
                    d !== o.value && (s("tabChange", d), s("update:tabId", d))
                };
            return (n, d) => (c(), N(e(At), {
                ref: "segment",
                class: "tab-list",
                mode: "md",
                modelValue: o.value,
                "onUpdate:modelValue": d[0] || (d[0] = m => o.value = m),
                disabled: a.loading,
                onIonChange: u
            }, {
                default: b(() => [(c(!0), _(ee, null, fe(a.tabList, m => (c(), N(e(Tt), {
                    value: m.id,
                    key: m.id
                }, {
                    default: b(() => [H(r(m.name) + " ", 1), m.tagValue ? (c(), _("p", mh, r(m.tagValue), 1)) : S("", !0)]),
                    _: 2
                }, 1032, ["value"]))), 128))]),
                _: 1
            }, 8, ["modelValue", "disabled"]))
        }
    }),
    Po = q(ph, [
        ["__scopeId", "data-v-66607be1"]
    ]),
    h_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Po
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    fh = ["src"],
    hh = {
        key: 1,
        class: "flex justify-center items-center h-full"
    },
    vh = G({
        __name: "index",
        setup(a) {
            ga(K => ({
                c26e6816: e(te)
            }));
            const {
                isShowThirdParty: l,
                isBDRegion: s,
                isHasBottomTab: o,
                showCloseBtn: u,
                channelLoading: n,
                isParticipate: d,
                thirdUrl: m,
                tabId: f,
                tabList: p,
                description: h,
                subTabList: v,
                subTabId: y,
                amountInput: g,
                placeholder: w,
                maxAmount: C,
                minAmount: x,
                readOnly: $,
                channelList: A,
                channelId: E,
                amountList: P,
                isHasBonus: k,
                activityIsOpen: R,
                amountOfGift: W,
                rateOfGift: M,
                bannerUrl: V,
                merchantCy: T,
                withdrawFlowStr: L,
                limitPlatformList: X,
                btnLoading: U,
                iframeLoaded: O,
                isOpenOrderModal: B,
                isQRCode: oe,
                QRCodeInfo: ue,
                isSelectedChannel: ke,
                isWeightCycle: Ie,
                isVirtualCurrency: Re,
                bankList: Ke,
                bankCode: Ue,
                subTabChange: ge,
                iframeCloseHandle: ye,
                recordHandle: Be,
                mainTabChange: Ne,
                amountInputChange: Me,
                amountHandle: Ze,
                handleRechargeActivity: D,
                bannerHandle: Y,
                iframeLoadHandle: _e,
                submitForm: ie,
                payChannelChange: le,
                bankChange: Oe,
                transferSuccessCb: he,
                isDefaultBanner: Te,
                btnInfo: me,
                hiddenActivitySwitch: Fe,
                customBack: we,
                isShowWeight: _t,
                dismissWeight: at,
                isOnlyPayTypeSub: nt,
                subTabListAll: vt,
                firstRechargeRewardLevelsList: Rt,
                payConfigData: j
            } = oo(), {
                contentPaddingBottom: te
            } = fo(o);
            po({
                channelLoading: n,
                isParticipate: d,
                isVirtualCurrency: Re,
                isHasBonus: k,
                readOnly: $,
                subTabList: v,
                subTabId: y,
                channelList: A,
                channelId: E,
                bankList: Ke,
                bankCode: Ue,
                amountInput: g,
                amountList: P,
                placeholder: w,
                maxAmount: C,
                minAmount: x,
                amountOfGift: W,
                limitPlatformList: X,
                withdrawFlowStr: L,
                description: h,
                merchantCy: T,
                distance: te,
                isShowWeight: _t,
                isOnlyPayTypeSub: nt,
                subTabListAll: vt,
                payConfigData: j
            }, {
                subTabChange: ge,
                payChannelChange: le,
                bankChange: Oe,
                amountHandle: Ze,
                amountInputChange: Me
            });
            const Qe = uo(Ie, ke),
                {
                    noticeIsOpen: je,
                    noticeDidDismiss: st
                } = vo(l);
            return (K, J) => (c(), N(e(Pe), null, {
                default: b(() => [i(e(Pt), {
                    class: "ion-no-border"
                }, {
                    default: b(() => [i(e(ft), {
                        mode: "ios"
                    }, {
                        default: b(() => [e(l) && e(o) ? (c(), N(e(Jt), {
                            key: 0,
                            class: "finish",
                            onClick: e(ye),
                            fill: "clear"
                        }, {
                            default: b(() => [H(r(K.$t("main.finish")), 1)]),
                            _: 1
                        }, 8, ["onClick"])) : S("", !0), e(u) ? (c(), N(e(ae), {
                            key: 1,
                            class: "recharge-back-icon",
                            slot: "start",
                            onClick: e(we),
                            src: "./svg/arrow_left.svg"
                        }, null, 8, ["onClick"])) : S("", !0), i(e(jt), {
                            class: "text-lg"
                        }, {
                            default: b(() => [H(r(K.$t("main.entrar")), 1)]),
                            _: 1
                        }), i(e(Js), {
                            slot: "primary"
                        }, {
                            default: b(() => [i(e(Jt), {
                                onClick: e(Be)
                            }, {
                                default: b(() => [i(e(ae), {
                                    slot: "icon-only",
                                    class: "h-5 record",
                                    src: "./svg/record.svg"
                                })]),
                                _: 1
                            }, 8, ["onClick"])]),
                            _: 1
                        })]),
                        _: 1
                    })]),
                    _: 1
                }), e(l) ? S("", !0) : (c(), N(e(ce), {
                    key: 0,
                    class: "recharge-content",
                    id: "recharge-content"
                }, {
                    default: b(() => [e(nt) ? S("", !0) : (c(), N(Po, {
                        key: 0,
                        "tab-id": e(f),
                        "onUpdate:tabId": J[0] || (J[0] = xe => Z(f) ? f.value = xe : null),
                        loading: e(n),
                        tabList: e(p),
                        onTabChange: e(Ne)
                    }, null, 8, ["tab-id", "loading", "tabList", "onTabChange"])), (c(), N(Va(e(Qe)))), Et(i(io, {
                        merchantCy: e(T),
                        bannerUrl: e(V),
                        amountOfGift: e(W),
                        rateOfGift: e(M),
                        isDefaultBanner: e(Te),
                        onClickHandle: e(Y)
                    }, null, 8, ["merchantCy", "bannerUrl", "amountOfGift", "rateOfGift", "isDefaultBanner", "onClickHandle"]), [
                        [Dt, e(d)]
                    ]), e(R) && !e(Fe) && !e(Rt).length ? (c(), N(ro, {
                        key: 1,
                        isParticipate: e(d),
                        "onUpdate:isParticipate": J[1] || (J[1] = xe => Z(d) ? d.value = xe : null),
                        onHandleSwitch: e(D)
                    }, null, 8, ["isParticipate", "onHandleSwitch"])) : S("", !0), i(Us, {
                        btnText: e(me).btnText,
                        loading: e(U),
                        disabled: e(me).disabled,
                        onSubmit: e(ie)
                    }, null, 8, ["btnText", "loading", "disabled", "onSubmit"])]),
                    _: 1
                })), e(oe) ? (c(), N(e(ce), {
                    key: 1,
                    class: "recharge-qr-code"
                }, {
                    default: b(() => [i(on, en(tn({ ...e(ue),
                        merchantCy: e(T) || ""
                    })), null, 16)]),
                    _: 1
                })) : S("", !0), e(s) ? S("", !0) : (c(), N(e(ce), {
                    key: 2,
                    id: "iframe",
                    class: Q([{
                        hidden: !e(m) || e(oe)
                    }])
                }, {
                    default: b(() => [e(m) ? Et((c(), _("iframe", {
                        key: 0,
                        class: "w-full h-full",
                        src: e(m),
                        onLoad: J[2] || (J[2] = (...xe) => e(_e) && e(_e)(...xe)),
                        onError: J[3] || (J[3] = xe => U.value = !1),
                        frameborder: "0"
                    }, null, 40, fh)), [
                        [Dt, e(O)]
                    ]) : S("", !0), e(O) ? S("", !0) : (c(), _("div", hh, [i(e(Ut), {
                        class: "w-20 h-20",
                        name: "dots",
                        color: "light"
                    })]))]),
                    _: 1
                }, 8, ["class"])), e(B) && (K.$route.path === "/main/entrar" || K.$route.path === "/recharge/apply") ? (c(), N(ln, {
                    key: 3,
                    isOpen: e(B),
                    merchantCy: e(T),
                    isVirtualCurrency: e(Re),
                    onPaySuccessCb: e(he)
                }, null, 8, ["isOpen", "merchantCy", "isVirtualCurrency", "onPaySuccessCb"])) : S("", !0), e(_t) ? (c(), N(zn, {
                    key: 4,
                    merchantCy: e(T),
                    distance: e(te),
                    amountInput: e(g),
                    isHasBonus: e(k),
                    amountOfGift: e(W),
                    onDismissWeight: e(at),
                    tabList: e(v),
                    onTabChange: e(ge),
                    "tab-id": e(y),
                    "onUpdate:tabId": J[4] || (J[4] = xe => Z(y) ? y.value = xe : null),
                    onSubmitForm: e(ie)
                }, null, 8, ["merchantCy", "distance", "amountInput", "isHasBonus", "amountOfGift", "onDismissWeight", "tabList", "onTabChange", "tab-id", "onSubmitForm"])) : S("", !0), i(ho, {
                    isOpen: e(je),
                    onDidDismiss: e(st),
                    isShowThirdParty: e(l)
                }, null, 8, ["isOpen", "onDidDismiss", "isShowThirdParty"])]),
                _: 1
            }))
        }
    }),
    bh = q(vh, [
        ["__scopeId", "data-v-2dfa783a"]
    ]),
    v_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: bh
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    gh = {
        class: "item"
    },
    yh = {
        class: "label"
    },
    _h = {
        key: 1,
        class: "real-name leading-[2.875rem]"
    },
    wh = {
        key: 0,
        class: "item"
    },
    Ch = {
        class: "label"
    },
    $h = {
        class: "item"
    },
    Ih = {
        class: "label"
    },
    Th = G({
        __name: "Default",
        props: {
            dynamicType: {},
            typeId: {}
        },
        setup(a, {
            expose: l
        }) {
            const s = a,
                {
                    formEl: o,
                    cpfEl: u,
                    realNameEl: n,
                    withdrawalAccountEL: d,
                    realName: m,
                    current: f,
                    cpf: p,
                    inputInfo: h,
                    accountInfo: v,
                    statusInfo: y,
                    theme: g,
                    REAL_NAME_LEN: w,
                    currentReadonly: C,
                    getFormValue: x,
                    handleInput: $,
                    valiDateAccount: A
                } = yo(s),
                E = F(() => s.dynamicType in h ? Object.values(y).every(Boolean) : y.cpfReadonly && y.nameReadonly),
                P = Sa(() => {
                    v[s.dynamicType] ? A(v[s.dynamicType], s.dynamicType) : k(d.value)
                }, 500),
                k = V => {
                    V && V.$el.classList.remove("ion-valid", "ion-invalid", "ion-touched")
                },
                R = V => {
                    V && V.$el.classList.add("ion-invalid", "ion-touched")
                },
                W = Sa(() => {
                    if (!p.value) {
                        k(u.value);
                        return
                    }
                    Bl("".concat(p.value)) ? k(u.value) : R(u.value)
                }, 500),
                M = () => {
                    var T;
                    if (E.value) return !0;
                    let V = (T = o.value) == null ? void 0 : T.querySelectorAll(".ion-invalid");
                    return V && V.length ? !1 : m.value ? f.value && !v[s.dynamicType] ? (Le("hint.".concat(f.value.errorText)), !1) : p.value ? !0 : (Le("hint.invalidCPF"), !1) : (Le("hint.invalidName"), !1)
                };
            return zt(() => {
                k(u.value), f.value && k(d.value)
            }), l({
                validate: M,
                getFormValue: x,
                statusInfo: y
            }), (V, T) => (c(), _("div", {
                class: Q(["form-wrap", e(g)]),
                ref_key: "formEl",
                ref: o
            }, [t("div", gh, [t("p", yh, r(V.$t("label.name")), 1), e(y).nameReadonly ? (c(), _("div", _h, r(e(m)), 1)) : (c(), N(e(da), {
                key: 0,
                type: "text",
                placeholder: V.$t("hint.tipName"),
                ref_key: "realNameEl",
                ref: n,
                maxlength: e(w),
                "error-text": V.$t("hint.invalidName"),
                modelValue: e(m),
                "onUpdate:modelValue": T[0] || (T[0] = L => Z(m) ? m.value = L : null),
                mode: "md",
                onIonInput: e($),
                readonly: e(y).nameReadonly,
                "clear-input": ""
            }, null, 8, ["placeholder", "maxlength", "error-text", "modelValue", "onIonInput", "readonly"]))]), e(f) ? (c(), _("div", wh, [t("p", Ch, r(V.$t("label.".concat(e(f).label))), 1), i(e(da), Ft({
                type: e(f).typeDefault,
                placeholder: V.$t("hint.".concat(e(f).placeholder)),
                ref_key: "withdrawalAccountEL",
                ref: d,
                modelValue: e(v)[a.dynamicType],
                "onUpdate:modelValue": T[1] || (T[1] = L => e(v)[a.dynamicType] = L),
                "error-text": V.$t("hint.".concat(e(f).errorText))
            }, e(f).rule, {
                onIonInput: e(P),
                "clear-input": "",
                readonly: e(C)
            }), null, 16, ["type", "placeholder", "modelValue", "error-text", "onIonInput", "readonly"])])) : S("", !0), t("div", $h, [t("p", Ih, r(V.$t("label.cpf")), 1), i(e(da), {
                type: "tel",
                minlength: 11,
                maxlength: 11,
                ref_key: "cpfEl",
                ref: u,
                placeholder: V.$t("hint.tipCPF"),
                "error-text": V.$t("hint.invalidCPF"),
                modelValue: e(p),
                "onUpdate:modelValue": T[2] || (T[2] = L => Z(p) ? p.value = L : null),
                readonly: e(y).cpfReadonly,
                hideCurrency: !0,
                onIonInput: e(W),
                "clear-input": ""
            }, null, 8, ["placeholder", "error-text", "modelValue", "readonly", "onIonInput"])])], 2))
        }
    }),
    Ah = q(Th, [
        ["__scopeId", "data-v-dd961242"]
    ]),
    kh = {
        class: "mt-[0.75rem] mb-[1.5rem]"
    },
    Sh = {
        class: "label text-base mx-[10px] inline-flex items-center",
        slot: "label"
    },
    xh = {
        key: 0,
        class: "flex items-center",
        slot: "end"
    },
    Lh = {
        class: "suffix"
    },
    Nh = {
        key: 0,
        class: "line h-[1px] mt-2.5"
    },
    Ph = {
        key: 1,
        class: "text-sm mt-1.5"
    },
    Rh = {
        key: 2,
        class: "flex items-center mt-0 text-xs tips"
    },
    Vh = {
        class: "item-row"
    },
    Mh = {
        key: 0,
        class: "flex items-center pr-[.625rem]",
        slot: "end"
    },
    Oh = {
        class: "suffix"
    },
    Eh = ["innerHTML"],
    Dh = G({
        __name: "index",
        setup(a) {
            ga(ie => ({
                v68e855a4: e(_e)
            }));
            const {
                amountInput: l,
                rateValue: s,
                showCloseBtn: o,
                tabList: u,
                tabId: n,
                tabCode: d,
                merchantCy: m,
                balance: f,
                isDemo: p,
                prompt: h,
                betAmount: v,
                readonly: y,
                placeholder: g,
                amountList: w,
                isBindFirst: C,
                rechargeRatio: x,
                isVirtualCurrency: $,
                remind: A,
                assets: E,
                rateType: P,
                hintIndex: k,
                demoWithdraw: R,
                confirmModalVisible: W,
                subTabList: M,
                subTabId: V,
                receiveAmount: T,
                accountList: L,
                bindAccountMax: X,
                btnText: U,
                isHideAuditRecords: O,
                recordHandle: B,
                mainTabChange: oe,
                amountInputChange: ue,
                amountHandle: ke,
                subTabChange: Ie,
                passwordHandle: Re,
                onWithdrawCreate: Ke,
                handleBtnClick: Ue,
                isTileDisplayMode: ge
            } = go(), ye = Ye(), Be = F(() => {
                var ie, le;
                return (le = (ie = ye.tenantInfo) == null ? void 0 : ie.currencyConfig) == null ? void 0 : le.suffixSymbol
            }), Ne = I(), Me = () => {
                Ne.value.$el.classList.add("ion-invalid", "ion-touched")
            }, Ze = () => {
                Ne.value.$el.classList.remove("ion-valid", "ion-invalid", "ion-touched")
            }, D = ie => {
                const le = ie.detail.value,
                    Oe = Number.isInteger(Number(le));
                if (console.log(Oe, "isInteger"), Oe) Ze();
                else {
                    Me();
                    return
                }
                ue(ie)
            }, Y = Ps(), _e = F(() => "calc(".concat(Y.tabBarHeight, "px + 1rem + env(safe-area-inset-bottom))"));
            return (ie, le) => (c(), N(e(Pe), null, {
                default: b(() => {
                    var Oe;
                    return [i(e(Pt), {
                        class: "ion-no-border"
                    }, {
                        default: b(() => [i(e(ft), {
                            mode: "ios"
                        }, {
                            default: b(() => [e(o) ? (c(), N(Ht, {
                                key: 0
                            })) : S("", !0), i(e(jt), {
                                class: "text-lg"
                            }, {
                                default: b(() => [H(r(ie.$t("main.withdraw")), 1)]),
                                _: 1
                            }), i(e(Js), {
                                slot: "primary"
                            }, {
                                default: b(() => [i(e(Jt), {
                                    onClick: le[0] || (le[0] = he => e(B)(e(ot).WITHDRAW_RECORD))
                                }, {
                                    default: b(() => [i(e(ae), {
                                        slot: "icon-only",
                                        class: "h-5",
                                        src: "./svg/record.svg"
                                    })]),
                                    _: 1
                                })]),
                                _: 1
                            })]),
                            _: 1
                        })]),
                        _: 1
                    }), i(e(ce), {
                        class: "ion-padding"
                    }, {
                        default: b(() => [e(C) ? (c(), _(ee, {
                            key: 0
                        }, [i(Io, {
                            betAmount: e(v),
                            balance: e(f),
                            isHideAuditRecords: e(O),
                            onRecordHandle: le[1] || (le[1] = he => e(B)(e(ot).WITHDRAW_AUDIT))
                        }, null, 8, ["betAmount", "balance", "isHideAuditRecords"]), t("div", kh, [e(ge) ? (c(), N(To, {
                            key: 1,
                            title: ie.$t("viewsAssets.WithdrawalChannels"),
                            tabList: e(u),
                            "tab-id": e(n),
                            "onUpdate:tabId": le[3] || (le[3] = he => Z(n) ? n.value = he : null),
                            onTabChange: e(oe)
                        }, null, 8, ["title", "tabList", "tab-id", "onTabChange"])) : (c(), N(Kt, {
                            key: 0,
                            tabList: e(u),
                            "tab-id": e(n),
                            "onUpdate:tabId": le[2] || (le[2] = he => Z(n) ? n.value = he : null),
                            onTabChange: e(oe),
                            type: "sub-tab",
                            isNew: !0
                        }, null, 8, ["tabList", "tab-id", "onTabChange"]))]), i(Qa, {
                            rechargeRatio: e(x),
                            isVirtualCurrency: e($),
                            amountInput: e(l),
                            merchantCy: e(m),
                            rateValue: e(s),
                            type: "withdraw"
                        }, {
                            amountBtn: b(() => [i(Ya, {
                                amountList: e(w),
                                isVirtualCurrency: e($),
                                amount: e(l),
                                onAmountHandle: e(ke),
                                balance: e(f)
                            }, null, 8, ["amountList", "isVirtualCurrency", "amount", "onAmountHandle", "balance"])]),
                            amountInput: b(() => [i(e(da), {
                                modelValue: e(l),
                                "onUpdate:modelValue": le[4] || (le[4] = he => Z(l) ? l.value = he : null),
                                readonly: e(y),
                                type: "number",
                                mode: "ios",
                                placeholder: e(g),
                                required: "",
                                clearInput: "",
                                onIonInput: D,
                                onKeydown: e(cs),
                                "error-text": ie.$t("toast.0003"),
                                ref_key: "amountInputRef",
                                ref: Ne
                            }, {
                                default: b(() => [t("label", Sh, [i(Ka, null, {
                                    default: b(() => [H(r(e(m)), 1)]),
                                    _: 1
                                })]), e(Be) ? (c(), _("div", xh, [t("p", Lh, r(e(Be)), 1)])) : S("", !0)]),
                                _: 1
                            }, 8, ["modelValue", "readonly", "placeholder", "onKeydown", "error-text"])]),
                            _: 1
                        }, 8, ["rechargeRatio", "isVirtualCurrency", "amountInput", "merchantCy", "rateValue"]), i(_o, {
                            accountList: e(L),
                            bindAccountMax: e(X),
                            tabCode: e(d),
                            ref_key: "accountEl",
                            ref: qn
                        }, null, 8, ["accountList", "bindAccountMax", "tabCode"])], 64)) : (c(), _(ee, {
                            key: 1
                        }, [i(wo, {
                            merchantCy: e(m),
                            isHideAuditRecords: e(O),
                            betAmount: e(v),
                            balance: e(f),
                            isDemo: e(p),
                            prompt: e(h),
                            onRecordHandle: le[5] || (le[5] = he => e(B)(e(ot).WITHDRAW_AUDIT))
                        }, null, 8, ["merchantCy", "isHideAuditRecords", "betAmount", "balance", "isDemo", "prompt"]), i(Kt, {
                            tabList: e(u),
                            "tab-id": e(n),
                            "onUpdate:tabId": le[6] || (le[6] = he => Z(n) ? n.value = he : null),
                            onTabChange: e(oe),
                            type: "main-tab"
                        }, null, 8, ["tabList", "tab-id", "onTabChange"]), e(w).length > 0 ? (c(), _("div", Nh)) : S("", !0), e(w).length > 0 ? (c(), _("h6", Ph, r(ie.$t("label.withdrawAmount")), 1)) : S("", !0), i(Ya, {
                            amountList: e(w),
                            isVirtualCurrency: e($),
                            amount: e(l),
                            onAmountHandle: e(ke),
                            balance: e(f)
                        }, null, 8, ["amountList", "isVirtualCurrency", "amount", "onAmountHandle", "balance"]), e(l) ? (c(), _("h6", Rh, [i(e(ae), {
                            class: "help text-base mr-0.5",
                            icon: e(ti)
                        }, null, 8, ["icon"]), t("span", null, r(ie.$t("viewsAssets.withdrawalFee")) + " " + r(e(re)(e(s), {
                            showSuffix: !0
                        })) + " " + r(ie.$t("viewsAssets.handlingFee")), 1)])) : S("", !0), t("div", Vh, [i(e(da), {
                            modelValue: e(l),
                            "onUpdate:modelValue": le[7] || (le[7] = he => Z(l) ? l.value = he : null),
                            readonly: e(y),
                            type: "number",
                            mode: "ios",
                            placeholder: e(g),
                            required: "",
                            clearInput: "",
                            onIonInput: D,
                            onKeydown: e(cs),
                            "error-text": ie.$t("toast.0003"),
                            ref_key: "amountInputRef",
                            ref: Ne
                        }, {
                            default: b(() => [le[11] || (le[11] = t("label", {
                                class: "label text-base mx-[10px] inline-flex items-center",
                                slot: "label"
                            }, null, -1)), e(Be) ? (c(), _("div", Mh, [t("p", Oh, r(e(Be)), 1)])) : S("", !0)]),
                            _: 1
                        }, 8, ["modelValue", "readonly", "placeholder", "onKeydown", "error-text"])]), t("h6", {
                            class: "text-[.625rem]",
                            innerHTML: e(A)
                        }, null, 8, Eh), le[12] || (le[12] = t("div", {
                            class: "line h-[1px] mt-2.5"
                        }, null, -1)), i(Kt, {
                            title: ie.$t("label.withdrawSubType"),
                            tabList: e(M),
                            "tab-id": e(V),
                            "onUpdate:tabId": le[8] || (le[8] = he => Z(V) ? V.value = he : null),
                            onTabChange: e(Ie),
                            type: "sub-tab"
                        }, null, 8, ["title", "tabList", "tab-id", "onTabChange"]), i(Ah, {
                            dynamicType: e(It),
                            ref_key: "formEl",
                            ref: qa,
                            typeId: e(n)
                        }, null, 8, ["dynamicType", "typeId"])], 64)), i(Us, {
                            btnText: e(U),
                            onSubmit: e(Ue)
                        }, null, 8, ["btnText", "onSubmit"])]),
                        _: 1
                    }), i(Co, {
                        visible: e(W),
                        "onUpdate:visible": le[9] || (le[9] = he => Z(W) ? W.value = he : null),
                        merchantCy: e(m),
                        amountInput: e(l),
                        rateValue: e(s),
                        rateType: e(P),
                        receiveAmount: e(T),
                        passwordSwitch: (Oe = e(E)) == null ? void 0 : Oe.passwordSwitch,
                        onPasswordHandle: e(Re),
                        onOnWithdrawCreate: e(Ke)
                    }, null, 8, ["visible", "merchantCy", "amountInput", "rateValue", "rateType", "receiveAmount", "passwordSwitch", "onPasswordHandle", "onOnWithdrawCreate"]), i($o, {
                        visible: e(R),
                        "onUpdate:visible": le[10] || (le[10] = he => Z(R) ? R.value = he : null),
                        hintIndex: e(k)
                    }, null, 8, ["visible", "hintIndex"])]
                }),
                _: 1
            }))
        }
    }),
    Bh = q(Dh, [
        ["__scopeId", "data-v-22eb4670"]
    ]),
    b_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Bh
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Hh = {
        class: "bottom"
    },
    Wh = {
        class: "text"
    },
    Uh = {
        key: 0,
        class: "game"
    },
    Fh = G({
        __name: "index",
        setup(a) {
            const {
                tabValue: l,
                tabs: s,
                sideValue: o,
                segmentList: u,
                loadMore: n,
                gameList: d,
                loading: m,
                infiniteRef: f,
                isHall: p,
                gameHandle: h,
                favoriteHandle: v,
                ionInfinite: y,
                tabChange: g,
                sideChange: w
            } = es();
            return (C, x) => (c(), N(e(Pe), null, {
                default: b(() => [i(e(Pt), null, {
                    default: b(() => [i(e(ft), {
                        mode: "ios"
                    }, {
                        default: b(() => [i(Ht), i(e(jt), null, {
                            default: b(() => [H(r(C.$t("viewsAssets.designatedGame")), 1)]),
                            _: 1
                        })]),
                        _: 1
                    }), i(e(ft), {
                        class: "toolbar-search"
                    }, {
                        default: b(() => [i(e(At), {
                            mode: "ios",
                            scrollable: "",
                            modelValue: e(l),
                            "onUpdate:modelValue": x[0] || (x[0] = $ => Z(l) ? l.value = $ : null),
                            onIonChange: e(g),
                            class: "w-full"
                        }, {
                            default: b(() => [(c(!0), _(ee, null, fe(e(s), $ => (c(), N(e(Tt), {
                                value: $,
                                key: $
                            }, {
                                default: b(() => [i(e(pa), {
                                    src: "./icons/sort/".concat($, "_on.png")
                                }, null, 8, ["src"]), i(e(it), {
                                    class: Q(e(l) == $ ? "selected" : "unselected")
                                }, {
                                    default: b(() => [H(r(C.$t("sort.".concat($))), 1)]),
                                    _: 2
                                }, 1032, ["class"])]),
                                _: 2
                            }, 1032, ["value"]))), 128))]),
                            _: 1
                        }, 8, ["modelValue", "onIonChange"])]),
                        _: 1
                    })]),
                    _: 1
                }), i(e(ce), {
                    id: "content"
                }, {
                    default: b(() => [x[2] || (x[2] = t("div", {
                        class: "line"
                    }, null, -1)), t("div", Hh, [e(u).length ? (c(), N(e(ce), {
                        key: 0,
                        class: "side"
                    }, {
                        default: b(() => [i(e(At), {
                            ref: "segment",
                            mode: "ios",
                            modelValue: e(o),
                            "onUpdate:modelValue": x[1] || (x[1] = $ => Z(o) ? o.value = $ : null),
                            disabled: e(m),
                            onIonChange: e(w)
                        }, {
                            default: b(() => [(c(!0), _(ee, null, fe(e(u), $ => (c(), N(e(Tt), {
                                value: $.id
                            }, {
                                default: b(() => [i(e(ae), {
                                    class: Q([e(o) == $.id ? "active" : ""]),
                                    src: $.logo
                                }, null, 8, ["class", "src"]), t("div", Wh, [i(e(it), {
                                    class: Q(e(o) == $.id ? "" : "unselected")
                                }, {
                                    default: b(() => [H(r($.name), 1)]),
                                    _: 2
                                }, 1032, ["class"])])]),
                                _: 2
                            }, 1032, ["value"]))), 256))]),
                            _: 1
                        }, 8, ["modelValue", "disabled", "onIonChange"])]),
                        _: 1
                    })) : S("", !0), i(e(ce), {
                        id: "main",
                        scrollY: !1
                    }, {
                        default: b(() => [i(e(ce), null, {
                            default: b(() => [i(e(Un), null, {
                                default: b(() => [i(e(Fn), null, {
                                    default: b(() => [!e(m) && !e(d).length ? (c(), _("div", Uh, [i(e(pa), {
                                        src: "./icons/No_record.png"
                                    }), i(e(it), {
                                        color: "medium"
                                    }, {
                                        default: b(() => [H(r(C.$t("label.noRecord")), 1)]),
                                        _: 1
                                    })])) : S("", !0), i(e(nn), null, {
                                        default: b(() => [e(p) ? (c(!0), _(ee, {
                                            key: 0
                                        }, fe(e(d), $ => (c(), N(Mn, {
                                            class: "aspect-ratio-card",
                                            key: $.id,
                                            game: $,
                                            platform: {
                                                gameType: $.gameType
                                            },
                                            onClick: () => e(On)({ ...$,
                                                gameType: $.gameType,
                                                platformId: $.id
                                            }, !0)
                                        }, null, 8, ["game", "platform", "onClick"]))), 128)) : (c(!0), _(ee, {
                                            key: 1
                                        }, fe(e(d), $ => (c(), N(e(sn), {
                                            class: "gameItem",
                                            size: "4"
                                        }, {
                                            default: b(() => [(c(), N(En, {
                                                key: $.id,
                                                class: "game-item",
                                                "is-own-game": !!$.externalGameId,
                                                test: $ == null ? void 0 : $.test,
                                                status: $.status,
                                                "is-logo": !1,
                                                gameInfo: {
                                                    logoFlag: $.logoFlag
                                                },
                                                "is-favorite": ($ == null ? void 0 : $.isFavorite) || !1,
                                                onClick: A => e(h)($),
                                                onFavoriteHandle: () => e(v)($)
                                            }, jn({
                                                _: 2
                                            }, [!$.logo && $.externalGameId ? {
                                                name: "gameName",
                                                fn: b(() => [t("span", null, r($.name), 1)]),
                                                key: "0"
                                            } : void 0]), 1032, ["is-own-game", "test", "status", "gameInfo", "is-favorite", "onClick", "onFavoriteHandle"]))]),
                                            _: 2
                                        }, 1024))), 256))]),
                                        _: 1
                                    })]),
                                    _: 1
                                })]),
                                _: 1
                            }), i(e(Ma), {
                                ref_key: "infiniteRef",
                                ref: f,
                                onIonInfinite: e(y),
                                threshold: "5px"
                            }, {
                                default: b(() => [i(e(Oa), {
                                    "loading-text": e(n) == "noMore" ? C.$t("label.noMore") : "",
                                    "loading-spinner": e(n) == "more" ? "bubbles" : null
                                }, null, 8, ["loading-text", "loading-spinner"])]),
                                _: 1
                            }, 8, ["onIonInfinite"])]),
                            _: 1
                        })]),
                        _: 1
                    })])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    jh = q(Fh, [
        ["__scopeId", "data-v-a20f2ee4"]
    ]),
    g_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: jh
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Gh = {
        key: 0,
        class: "empty"
    },
    zh = G({
        __name: "Record",
        setup(a) {
            const {
                sumValues: l,
                loading: s,
                recordList: o,
                modalVisible: u,
                withdrawDetail: n,
                changeTime: d,
                orderList: m,
                handleRefresh: f,
                detailHandle: p,
                timeChange: h,
                t: v
            } = Ao();
            return (y, g) => (c(), N(e(ce), {
                class: "ion-padding"
            }, {
                default: b(() => [i(cn, {
                    totalAmount: e(l),
                    changeTime: e(d),
                    "onUpdate:changeTime": g[0] || (g[0] = w => Z(d) ? d.value = w : null),
                    onTimeChange: e(h),
                    totalText: "".concat(e(v)("label.accumulatedWithdraw"))
                }, null, 8, ["totalAmount", "changeTime", "onTimeChange", "totalText"]), i(e(ta), {
                    slot: "fixed",
                    "pull-factor": .5,
                    "pull-min": 100,
                    "pull-max": 200,
                    onIonRefresh: g[1] || (g[1] = w => e(f)(w))
                }, {
                    default: b(() => [i(e(ea))]),
                    _: 1
                }), !e(s) && !e(o).length ? (c(), _("div", Gh, [g[3] || (g[3] = t("div", {
                    class: "empty-bg-img"
                }, null, -1)), i(e(it), {
                    color: "medium"
                }, {
                    default: b(() => [H(r(y.$t("label.noRecord")), 1)]),
                    _: 1
                })])) : S("", !0), i(dn, {
                    recordList: e(o),
                    onDetailHandle: e(p)
                }, null, 8, ["recordList", "onDetailHandle"]), i(Ds, {
                    modelValue: e(u),
                    "onUpdate:modelValue": g[2] || (g[2] = w => Z(u) ? u.value = w : null),
                    amount: e(n).amount,
                    status: e(n).status,
                    data: e(m)
                }, null, 8, ["modelValue", "amount", "status", "data"])]),
                _: 1
            }))
        }
    }),
    qh = q(zh, [
        ["__scopeId", "data-v-d1bf1195"]
    ]),
    Yh = {
        class: "header"
    },
    Kh = {
        class: "detail-text"
    },
    Qh = {
        key: 0,
        class: "empty"
    },
    Jh = ["onClick"],
    Xh = {
        class: "top"
    },
    Zh = {
        class: "label"
    },
    ev = G({
        __name: "Audit",
        setup(a) {
            const {
                flowTypeIndex: l,
                sumValues: s,
                loading: o,
                recordList: u,
                selectList: n,
                detailHandle: d,
                handleRefresh: m,
                handleChange: f
            } = Xn();
            return (p, h) => (c(), N(e(ce), null, {
                default: b(() => [t("div", Yh, [t("div", Kh, [H(r(p.$t("viewsAssets.pendingAuditAmount")) + ": ", 1), i(He, {
                    class: "currency"
                }, {
                    default: b(() => [H(r(e(re)(e(s))), 1)]),
                    _: 1
                })]), i(Nn, {
                    selectList: e(n),
                    modelValue: e(l),
                    "onUpdate:modelValue": h[0] || (h[0] = v => Z(l) ? l.value = v : null),
                    onHandleChange: e(f)
                }, null, 8, ["selectList", "modelValue", "onHandleChange"])]), i(e(ta), {
                    slot: "fixed",
                    "pull-factor": .5,
                    "pull-min": 100,
                    "pull-max": 200,
                    onIonRefresh: h[1] || (h[1] = v => e(m)(v))
                }, {
                    default: b(() => [i(e(ea))]),
                    _: 1
                }), !e(o) && !e(u).length ? (c(), _("div", Qh, [h[2] || (h[2] = t("div", {
                    class: "empty-bg-img"
                }, null, -1)), i(e(it), {
                    color: "medium"
                }, {
                    default: b(() => [H(r(p.$t("label.noRecord")), 1)]),
                    _: 1
                })])) : S("", !0), (c(!0), _(ee, null, fe(e(u), v => (c(), _("div", {
                    class: "item",
                    onClick: y => e(d)(v),
                    key: v.flowListId
                }, [t("div", Xh, [i(e(it), null, {
                    default: b(() => [H(r(e(Xa)(v.flowType)), 1)]),
                    _: 2
                }, 1024), i(He, null, {
                    default: b(() => [H(r(e(re)(v.unfinished)), 1)]),
                    _: 2
                }, 1024)]), t("div", Zh, [i(e(it), null, {
                    default: b(() => [H(r(v.createTime), 1)]),
                    _: 2
                }, 1024), t("span", {
                    style: yt({
                        color: e(Hs)(v.status)
                    })
                }, r(e(Za)(v.status)), 5)])], 8, Jh))), 128))]),
                _: 1
            }))
        }
    }),
    tv = q(ev, [
        ["__scopeId", "data-v-814b9886"]
    ]),
    av = {
        class: "bottom"
    },
    nv = G({
        __name: "index",
        setup(a) {
            const {
                tabValue: l,
                tabList: s,
                isHideAuditRecords: o
            } = Jn();
            return (u, n) => (c(), N(e(Pe), null, {
                default: b(() => [e(o) ? (c(), N(et, {
                    key: 0,
                    title: u.$t("viewsAssets.withdrawalRecord")
                }, null, 8, ["title"])) : (c(), N(e(Pt), {
                    key: 1
                }, {
                    default: b(() => [i(e(ft), {
                        mode: "ios",
                        class: "top"
                    }, {
                        default: b(() => [i(Ht), i(e(At), {
                            mode: "md",
                            modelValue: e(l),
                            "onUpdate:modelValue": n[0] || (n[0] = d => Z(l) ? l.value = d : null)
                        }, {
                            default: b(() => [(c(!0), _(ee, null, fe(e(s), d => (c(), N(e(Tt), {
                                class: "btn-center",
                                value: d.value
                            }, {
                                default: b(() => [i(e(it), {
                                    class: Q(e(l) == d.value ? "selected" : "unselected")
                                }, {
                                    default: b(() => [H(r(u.$t(d.text)), 1)]),
                                    _: 2
                                }, 1032, ["class"])]),
                                _: 2
                            }, 1032, ["value"]))), 256))]),
                            _: 1
                        }, 8, ["modelValue"])]),
                        _: 1
                    })]),
                    _: 1
                })), t("div", av, [(c(), N(Va(e(l) == e(ot).WITHDRAW_AUDIT ? tv : qh)))])]),
                _: 1
            }))
        }
    }),
    sv = q(nv, [
        ["__scopeId", "data-v-b7d1d15e"]
    ]),
    y_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: sv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ov = {
        class: "panel text-[0.8125rem]"
    },
    lv = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    iv = {
        class: "property"
    },
    rv = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    uv = {
        class: "property"
    },
    cv = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    dv = {
        class: "property"
    },
    mv = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    pv = {
        class: "property"
    },
    fv = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    hv = {
        class: "property"
    },
    vv = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    bv = {
        class: "property"
    },
    gv = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    yv = {
        class: "property"
    },
    _v = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    wv = {
        class: "property"
    },
    Cv = {
        key: 0,
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    $v = {
        class: "property"
    },
    Iv = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    Tv = {
        class: "property"
    },
    Av = {
        class: "h-[45px] flex justify-between items-center mx-4"
    },
    kv = {
        class: "property"
    },
    Sv = G({
        __name: "index",
        setup(a) {
            const {
                auditStateColor: l,
                showLimitGame: s,
                auditDetails: o,
                goGame: u
            } = Zn();
            return (n, d) => (c(), N(e(Pe), null, {
                default: b(() => [i(e(Pt), {
                    class: "ion-no-border"
                }, {
                    default: b(() => [i(e(ft), {
                        mode: "ios"
                    }, {
                        default: b(() => [i(Ht), i(e(jt), null, {
                            default: b(() => [H(r(n.$t("viewsAssets.auditDetails")), 1)]),
                            _: 1
                        })]),
                        _: 1
                    })]),
                    _: 1
                }), i(e(ce), {
                    class: "ion-padding",
                    scrollY: !0
                }, {
                    default: b(() => [t("div", ov, [t("div", lv, [t("span", iv, r(n.$t("viewsAssets.transactionType")), 1), t("span", null, r(e(o).tradeType), 1)]), t("div", rv, [t("span", uv, r(n.$t("activity.activityName")), 1), t("span", null, r(e(o).activityName), 1)]), t("div", cv, [t("span", dv, r(n.$t("viewsAssets.auditStatus")), 1), t("span", {
                        style: yt({
                            color: e(l)
                        })
                    }, r(e(o).auditStatus), 5)]), t("div", mv, [t("span", pv, r(n.$t("viewsAssets.transactionAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).tradeAmount)), 1)]),
                        _: 1
                    })]), t("div", fv, [t("span", hv, r(n.$t("viewsAssets.auditMultiplier")), 1), t("span", null, r(e(o).auditMultiple), 1)]), t("div", vv, [t("span", bv, r(n.$t("viewsAssets.auditAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).auditAmount)), 1)]),
                        _: 1
                    })]), t("div", gv, [t("span", yv, r(n.$t("viewsAssets.unauditedAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).unAuditAmount)), 1)]),
                        _: 1
                    })]), t("div", _v, [t("span", wv, r(n.$t("viewsAssets.auditedAmount")), 1), i(He, null, {
                        default: b(() => [H(r(e(re)(e(o).auditedAmount)), 1)]),
                        _: 1
                    })]), e(s) ? (c(), _("div", Cv, [t("span", $v, r(n.$t("viewsAssets.gameRestrictions")), 1), t("button", {
                        class: "text-blue-500",
                        onClick: d[0] || (d[0] = (...m) => e(u) && e(u)(...m))
                    }, r(n.$t("viewsAssets.goNow")), 1)])) : S("", !0), t("div", Iv, [t("span", Tv, r(n.$t("viewsAssets.createTime")), 1), t("span", null, r(e(o).createTime), 1)]), t("div", Av, [t("span", kv, r(n.$t("viewsAssets.completionTime")), 1), t("span", null, r(e(o).finishTime), 1)])])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    xv = q(Sv, [
        ["__scopeId", "data-v-9d0cb582"]
    ]),
    __ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: xv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Lv = {
        key: 0,
        class: "flex flex-col justify-center items-center"
    },
    Nv = ["src"],
    Pv = {
        key: 1,
        class: "flex justify-center items-center h-full"
    },
    Rv = G({
        __name: "index",
        setup(a) {
            const {
                thirdUrl: l,
                isBDRegion: s,
                totalAmount: o,
                loading: u,
                recordList: n,
                loadMore: d,
                iframeLoaded: m,
                infiniteRef: f,
                isVirtualCurrency: p,
                changeTime: h,
                isOpenOrderModal: v,
                isQRCode: y,
                merchantCy: g,
                QRCodeInfo: w,
                timeChange: C,
                handleRefresh: x,
                detailHandle: $,
                ionInfinite: A,
                iframeLoadHandle: E,
                getPayRecordList: P,
                t: k,
                customBack: R,
                showOrderModal: W
            } = So();
            return (M, V) => (c(), N(e(Pe), null, {
                default: b(() => [i(et, {
                    title: M.$t("label.rechargeRecord"),
                    bgColor: e(aa)(),
                    customBack: e(R)
                }, null, 8, ["title", "bgColor", "customBack"]), !e(y) && (e(s) || !e(l)) ? (c(), N(e(ce), {
                    key: 0,
                    class: "ion-padding"
                }, {
                    default: b(() => [i(e(ta), {
                        slot: "fixed",
                        "pull-factor": .5,
                        "pull-min": 100,
                        "pull-max": 200,
                        onIonRefresh: V[0] || (V[0] = T => e(x)(T))
                    }, {
                        default: b(() => [i(e(ea))]),
                        _: 1
                    }), i(cn, {
                        totalAmount: e(o),
                        changeTime: e(h),
                        "onUpdate:changeTime": V[1] || (V[1] = T => Z(h) ? h.value = T : null),
                        onTimeChange: e(C),
                        totalText: "".concat(e(k)("label.accumulatedRecharge"))
                    }, null, 8, ["totalAmount", "changeTime", "onTimeChange", "totalText"]), !e(u) && !e(n).length ? (c(), _("div", Lv, [V[3] || (V[3] = t("div", {
                        class: "w-[7.5rem] h-[7.5rem] mt-36 empty-bg-img"
                    }, null, -1)), i(e(it), {
                        color: "medium"
                    }, {
                        default: b(() => [H(r(M.$t("label.noRecord")), 1)]),
                        _: 1
                    })])) : S("", !0), i(dn, {
                        recordList: e(n),
                        onDetailHandle: e($)
                    }, null, 8, ["recordList", "onDetailHandle"]), i(e(Ma), {
                        ref_key: "infiniteRef",
                        ref: f,
                        threshold: "5px",
                        onIonInfinite: e(A)
                    }, {
                        default: b(() => [i(e(Oa), {
                            "loading-text": (e(d) == "noMore", ""),
                            "loading-spinner": e(d) == "more" ? "bubbles" : null
                        }, null, 8, ["loading-text", "loading-spinner"])]),
                        _: 1
                    }, 8, ["onIonInfinite"])]),
                    _: 1
                })) : S("", !0), e(y) ? (c(), N(e(ce), {
                    key: 1
                }, {
                    default: b(() => [i(on, en(tn({ ...e(w),
                        merchantCy: e(g) || ""
                    })), null, 16)]),
                    _: 1
                })) : S("", !0), e(s) ? S("", !0) : (c(), N(e(ce), {
                    key: 2,
                    id: "iframe",
                    class: Q(e(l) && !e(y) ? "" : "hidden")
                }, {
                    default: b(() => [e(l) ? Et((c(), _("iframe", {
                        key: 0,
                        class: "w-full h-full",
                        src: e(l),
                        onLoad: V[2] || (V[2] = (...T) => e(E) && e(E)(...T)),
                        frameborder: "0"
                    }, null, 40, Nv)), [
                        [Dt, e(m)]
                    ]) : S("", !0), e(m) ? S("", !0) : (c(), _("div", Pv, [i(e(Ut), {
                        class: "w-20 h-20",
                        name: "dots",
                        color: "light"
                    })]))]),
                    _: 1
                }, 8, ["class"])), e(W) && M.$route.path === "/rechargeRecord" ? (c(), N(ln, {
                    key: 3,
                    isOpen: e(v),
                    merchantCy: e(g),
                    isVirtualCurrency: e(p),
                    onPaySuccessCb: e(P)
                }, null, 8, ["isOpen", "merchantCy", "isVirtualCurrency", "onPaySuccessCb"])) : S("", !0)]),
                _: 1
            }))
        }
    }),
    Vv = q(Rv, [
        ["__scopeId", "data-v-fc7acbd4"]
    ]),
    w_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Vv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Mv = {
        class: "header"
    },
    Ov = {
        class: "top label"
    },
    Ev = {
        class: "middle label"
    },
    Dv = {
        class: "bottom label"
    },
    Bv = G({
        __name: "index",
        setup(a) {
            const {
                btnLoading: l,
                passwordHandle: s,
                confirmPasswordHandle: o,
                confirmHandle: u
            } = ts();
            return (n, d) => (c(), N(e(Pe), null, {
                default: b(() => [i(e(Pt), null, {
                    default: b(() => [i(e(ft), {
                        mode: "ios"
                    }, {
                        default: b(() => [i(Ht), i(e(jt), null, {
                            default: b(() => [H(r(n.$t("main.withdraw") + " " + n.$t("label.password")), 1)]),
                            _: 1
                        })]),
                        _: 1
                    })]),
                    _: 1
                }), i(e(ce), null, {
                    default: b(() => [t("p", Mv, r(n.$t("main.set") + " " + n.$t("main.withdraw") + " " + n.$t("label.password")), 1), t("h6", Ov, r(n.$t("main.new") + " " + n.$t("main.withdraw") + " " + n.$t("label.password")), 1), i(Mt, {
                        onInput: e(s),
                        focus: ""
                    }, null, 8, ["onInput"]), t("h6", Ev, r(n.$t("main.confirm") + " " + n.$t("main.new") + " " + n.$t("label.password")), 1), i(Mt, {
                        onInput: e(o)
                    }, null, 8, ["onInput"]), t("h6", Dv, r(n.$t("tip.firstWithdrawal")), 1), i(e(Jt), {
                        class: "confirm",
                        expand: "block",
                        onClick: e(u)
                    }, {
                        default: b(() => [e(l) ? (c(), N(e(Ut), {
                            key: 0,
                            slot: "start",
                            name: "bubbles"
                        })) : S("", !0), H(" " + r(n.$t("label.withdrawNow")), 1)]),
                        _: 1
                    }, 8, ["onClick"])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    Hv = q(Bv, [
        ["__scopeId", "data-v-7052bf40"]
    ]),
    C_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Hv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Wv = {
        class: "top"
    },
    Uv = {
        class: "status"
    },
    Fv = {
        class: "tip"
    },
    jv = {
        class: "btn"
    },
    Gv = G({
        __name: "index",
        setup(a) {
            const {
                goToWithdrawPage: l
            } = as();
            return (s, o) => (c(), N(e(Pe), null, {
                default: b(() => [i(e(Pt), null, {
                    default: b(() => [i(e(ft), {
                        mode: "ios"
                    }, {
                        default: b(() => [i(e(jt), null, {
                            default: b(() => [H(r(s.$t("viewsAssets.setPasswordDone1")), 1)]),
                            _: 1
                        })]),
                        _: 1
                    })]),
                    _: 1
                }), i(e(ce), null, {
                    default: b(() => [t("div", Wv, [i(e(ae), {
                        src: "./svg/recharge/recharge_succsess.svg"
                    }), t("p", Uv, r(s.$t("viewsAssets.setPasswordDone2")), 1), t("p", Fv, r(s.$t("viewsAssets.setPasswordDone3")), 1)]), t("div", jv, [i(e(Jt), {
                        class: "btnBase btnGoHomePage",
                        onClick: o[0] || (o[0] = u => e(Zt)())
                    }, {
                        default: b(() => [H(r(s.$t("viewsAssets.setPasswordDone4")), 1)]),
                        _: 1
                    }), i(e(Jt), {
                        class: "btnBase btnContinueWithdraw",
                        onClick: e(l)
                    }, {
                        default: b(() => [H(r(s.$t("viewsAssets.setPasswordDone5")), 1)]),
                        _: 1
                    }, 8, ["onClick"])])]),
                    _: 1
                })]),
                _: 1
            }))
        }
    }),
    zv = q(Gv, [
        ["__scopeId", "data-v-3d18a877"]
    ]),
    $_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: zv
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    qv = {
        key: 0,
        id: "bd-order-info-modal",
        class: "bd-order-info-overlay"
    },
    Yv = {
        class: "transfer-wrap"
    },
    Kv = {
        class: "stats-text-area"
    },
    Qv = {
        key: 0,
        class: "waiting-text-desc"
    },
    Jv = {
        class: "count-down-text"
    },
    Xv = {
        class: "count-down-time"
    },
    Zv = {
        class: "hour"
    },
    eb = {
        class: "minute"
    },
    tb = {
        class: "second"
    },
    ab = {
        class: "amount-area"
    },
    nb = {
        key: 0,
        class: "amount-desc"
    },
    sb = {
        class: "order-info"
    },
    ob = {
        key: 0
    },
    lb = {
        class: "sub-text"
    },
    ib = {
        class: "right-area"
    },
    rb = {
        class: "text"
    },
    ub = {
        key: 1
    },
    cb = {
        class: "sub-text"
    },
    db = {
        class: "right-area"
    },
    mb = {
        class: "text"
    },
    pb = {
        key: 2
    },
    fb = {
        class: "sub-text"
    },
    hb = {
        class: "right-area"
    },
    vb = {
        class: "text"
    },
    bb = {
        key: 3
    },
    gb = {
        class: "sub-text"
    },
    yb = {
        class: "text"
    },
    _b = {
        key: 4
    },
    wb = {
        class: "sub-text"
    },
    Cb = {
        class: "right-area qr-code-area"
    },
    $b = ["src"],
    Ib = {
        key: 5
    },
    Tb = {
        class: "sub-text"
    },
    Ab = {
        class: "text"
    },
    kb = {
        key: 6
    },
    Sb = ["src"],
    xb = {
        class: "sub-text"
    },
    Lb = {
        class: "right-area"
    },
    Nb = {
        class: "text"
    },
    Pb = {
        class: "sub-text"
    },
    Rb = {
        class: "right-area"
    },
    Vb = {
        class: "text"
    },
    Mb = {
        class: "sub-text"
    },
    Ob = {
        class: "right-area"
    },
    Eb = {
        class: "text"
    },
    Db = {
        class: "sub-text"
    },
    Bb = {
        class: "text"
    },
    Hb = {
        key: 1,
        class: "real-name-area"
    },
    Wb = {
        class: "desc-text"
    },
    Ub = {
        class: "input-area"
    },
    Fb = {
        key: 2,
        class: "upload-wrap"
    },
    jb = {
        class: "title"
    },
    Gb = {
        class: "upload-area"
    },
    zb = {
        class: "rules"
    },
    qb = {
        class: "notice-title"
    },
    Yb = {
        class: "contact-text"
    },
    Kb = {
        class: "bottom-area"
    },
    Qb = {
        class: "btn-row"
    },
    Jb = {
        key: 1
    },
    Xb = {
        class: "complete-btn-wrap"
    },
    Zb = 350,
    eg = G({
        __name: "orderInfoModal",
        setup(a) {
            const {
                t: l
            } = ht(), s = kt(), o = Nt(), u = Ye(), {
                orderInfo: n,
                transferConfig: d,
                isOpenOrderInfoModal: m
            } = De(o), {
                isVirtualCurrency: f
            } = De(u), {
                skin: p
            } = We(), h = I(0), v = I(""), y = I(null), g = I([]), w = ["NOT_ARRIVED", "BE_PAID"], C = ["SUCCESS", "PAID", "HAVE_ARRIVED"], x = ["MANUALLY-END", "TIMEOUT", "CANCEL", "LIMIT_EXCEEED"], $ = F(() => w.includes(n.value.status)), A = F(() => n.value.isTransfer && $.value), E = F(() => n.value.isTransfer && $.value && (d.value.transferNameRequired === "ON" || d.value.showTransferName === "ON")), P = F(() => s.user), k = F(() => m.value && ve.currentRoute.value.path !== "/recharge/pay"), R = F(() => {
                const D = {
                    success: {
                        status: "success",
                        text: l("depositWithdrawal.000020"),
                        iconPath: "./first/svg/assets/success.svg"
                    },
                    fail: {
                        status: "fail",
                        text: l("status.".concat(n.value.status)),
                        iconPath: "./first/svg/assets/fail.svg"
                    },
                    waiting: {
                        status: "waiting",
                        text: l("depositWithdrawal.000002"),
                        iconPath: "".concat($e("./svg/waiting.svg"))
                    },
                    pending: {
                        status: "waiting",
                        text: l("status.".concat(n.value.status)),
                        iconPath: "".concat($e("./svg/waiting.svg"))
                    }
                };
                return C.includes(n.value.status) ? D.success : x.includes(n.value.status) ? D.fail : $.value ? D.waiting : D.pending
            }), W = async () => {
                n.value.qrCodeUrl && (v.value = await js.toDataURL(n.value.qrCodeUrl, {
                    width: 100,
                    margin: 2,
                    color: {
                        dark: "#000",
                        light: "#fff"
                    }
                }))
            };
            let M = null,
                V = !1;
            const T = D => {
                    if (!V)
                        if (V = !0, D > 0) {
                            const Y = Math.floor(D / 3600),
                                _e = Math.floor(D % 3600 / 60),
                                ie = D % 60;
                            g.value = [...[Y, _e, ie].map(le => le.toString().padStart(2, "0"))], M = setTimeout(() => {
                                V = !1, T(D - 1)
                            }, 1e3)
                        } else g.value = [], $.value && (o.orderInfo.status = "TIMEOUT"), clearTimeout(M), V = !0
                },
                L = () => {
                    V = !0, M && (clearTimeout(M), M = null)
                },
                X = () => {
                    const D = "".concat(n.value.transferCompany, "-qrcode.png"),
                        Y = document.createElement("a");
                    Y.href = v.value, Y.download = D, document.body.appendChild(Y), Y.click(), document.body.removeChild(Y)
                },
                U = D => {
                    var Y, _e;
                    o.orderInfo.voucher = (_e = (Y = D[0]) == null ? void 0 : Y.response) == null ? void 0 : _e.urls[0]
                },
                O = D => {
                    console.error("上传失败:", D)
                },
                B = () => {
                    o.isOpenOrderInfoModal = !1
                },
                oe = D => {
                    o.orderInfoNavigating = !0, D(), setTimeout(() => {
                        B(), o.orderInfoNavigating = !1
                    }, Zb)
                },
                ue = () => {
                    const D = ve.currentRoute.value.path;
                    return D === "/recharge/apply" || D === "/main/entrar"
                },
                ke = () => {
                    ue() ? B() : history.back()
                },
                Ie = () => (ke(), !0),
                Re = I(!1),
                Ke = async () => {
                    if (C.includes(n.value.status)) {
                        ye();
                        return
                    }
                    if (!Re.value) {
                        Re.value = !0;
                        try {
                            await to()
                        } finally {
                            Re.value = !1
                        }
                    }
                },
                Ue = () => {
                    ve.currentRoute.value.path !== "/rechargeRecord" ? oe(() => ve.push("/rechargeRecord")) : (B(), pt.emit("record/refresh"))
                },
                ge = Ue,
                ye = () => {
                    oe(Zt)
                },
                Be = () => {
                    oe(() => ve.push("/notification"))
                },
                Ne = D => {
                    n.value.orderNo === D.orderNo && (o.orderInfo.status = "SUCCESS")
                },
                Me = async () => {
                    pt.on("user/pay-success", Ne), L(), V = !1, T(n.value.expireTime), h.value = await xn(), W()
                },
                Ze = () => {
                    L(), pt.off("user/pay-success", Ne)
                };
            return lt(m, D => {
                D ? Me() : Ze()
            }), ba(() => {
                L()
            }), (D, Y) => e(k) ? (c(), _("div", qv, [i(et, {
                title: e(l)("main.entrar"),
                bgColor: e(aa)(),
                customBack: Ie
            }, {
                end: b(() => [t("div", {
                    class: "record-icon-wrap",
                    onClick: Ue
                }, [i(e(ae), {
                    class: "record",
                    src: e(p) === "default" ? "./svg/record.svg" : "./first/svg/assets/record.svg"
                }, null, 8, ["src"])])]),
                _: 1
            }, 8, ["title", "bgColor"]), i(e(ce), null, {
                default: b(() => {
                    var _e;
                    return [t("div", Yv, [t("div", {
                        class: Q(["status", e(R).status])
                    }, [i(e(ae), {
                        class: Q(["applying", "".concat(e(R).status, "-icon")]),
                        src: e(R).iconPath
                    }, null, 8, ["class", "src"])], 2), t("div", Kv, [t("div", {
                        class: Q(["".concat(e(R).status, "-text")])
                    }, r(e(R).text), 3), e($) ? (c(), _("div", Qv, [t("span", Jv, r(D.$t("rechargeQR.000004")) + ":", 1), t("div", Xv, [t("span", Zv, r(e(g)[0]) + "h", 1), t("span", eb, r(e(g)[1]) + "m", 1), t("span", tb, r(e(g)[2]) + "s", 1)])])) : S("", !0)]), t("div", ab, [i(He, {
                        amount: e(n).amount,
                        "icon-size": "1.25rem",
                        "show-legal-tender": !0,
                        class: "amount"
                    }, {
                        default: b(() => [t("span", null, r(e(Yt)(e(n).amount)), 1)]),
                        _: 1
                    }, 8, ["amount"])]), e(f) ? (c(), _("div", nb, [i(xs, {
                        ratio: e(h),
                        variant: "large"
                    }, null, 8, ["ratio"])])) : S("", !0), Y[12] || (Y[12] = t("div", {
                        class: "line"
                    }, null, -1)), t("ul", sb, [e(n).transferRealName ? (c(), _("li", ob, [t("span", lb, r(D.$t("depositWithdrawal.000005")), 1), t("div", ib, [t("span", rb, r(e(n).transferRealName), 1), i(e(ae), {
                        class: "copy-icon",
                        src: e($e)("img/common/copy.svg"),
                        onClick: Y[0] || (Y[0] = ie => e(rt)(e(n).transferRealName))
                    }, null, 8, ["src"])])])) : S("", !0), e(n).transferAccount ? (c(), _("li", ub, [t("span", cb, r(D.$t("depositWithdrawal.000006")), 1), t("div", db, [t("span", mb, r(e(n).transferAccount), 1), i(e(ae), {
                        class: "copy-icon",
                        src: e($e)("img/common/copy.svg"),
                        onClick: Y[1] || (Y[1] = ie => e(rt)(e(n).transferAccount))
                    }, null, 8, ["src"])])])) : S("", !0), e(n).transferCompany ? (c(), _("li", pb, [t("span", fb, r(D.$t("depositWithdrawal.000007")), 1), t("div", hb, [i(e(ae), {
                        class: "bank-icon",
                        src: e($e)("./svg/bankCard.svg")
                    }, null, 8, ["src"]), t("span", vb, r(e(n).transferCompany), 1), i(e(ae), {
                        class: "copy-icon",
                        src: e($e)("img/common/copy.svg"),
                        onClick: Y[2] || (Y[2] = ie => e(rt)(e(n).transferCompany))
                    }, null, 8, ["src"])])])) : S("", !0), e(n).payTypeName ? (c(), _("li", bb, [t("span", gb, r(D.$t("viewsAssets.transactionType")), 1), t("span", yb, r(e(n).payTypeName), 1)])) : S("", !0), e(n).qrCodeUrl ? (c(), _("li", _b, [t("span", wb, r(D.$t("depositWithdrawal.000009")), 1), t("div", Cb, [t("div", {
                        onClick: X,
                        class: "download-qrcode"
                    }, r(D.$t("viewsSystem.downloads")), 1), t("img", {
                        src: e(v),
                        class: "qr-code-img"
                    }, null, 8, $b)])])) : S("", !0), e(n).payerRealName ? (c(), _("li", Ib, [t("span", Tb, r(D.$t("depositWithdrawal.000033")), 1), t("span", Ab, r(e(n).payerRealName), 1)])) : S("", !0), e(n).transferVoucher ? (c(), _("li", kb, [Y[10] || (Y[10] = t("span", {
                        class: "sub-text"
                    }, null, -1)), t("div", {
                        class: "voucher-img-wrap",
                        onClick: Y[3] || (Y[3] = ie => y.value = e(n).transferVoucher)
                    }, [t("img", {
                        src: e(n).transferVoucher,
                        class: "voucher-img"
                    }, null, 8, Sb)])])) : S("", !0), t("li", null, [t("span", xb, r(D.$t("label.account")), 1), t("div", Lb, [t("span", Nb, r((_e = e(P)) == null ? void 0 : _e.userName), 1), i(e(ae), {
                        class: "copy-icon",
                        src: e($e)("img/common/copy.svg"),
                        onClick: Y[4] || (Y[4] = ie => {
                            var le;
                            return e(rt)((le = e(P)) == null ? void 0 : le.userName)
                        })
                    }, null, 8, ["src"])])]), t("li", null, [t("span", Pb, r(D.$t("depositWithdrawal.000011")), 1), t("div", Rb, [t("span", Vb, r(e(n).orderNo), 1), i(e(ae), {
                        class: "copy-icon",
                        src: e($e)("img/common/copy.svg"),
                        onClick: Y[5] || (Y[5] = ie => e(rt)(e(n).orderNo))
                    }, null, 8, ["src"])])]), t("li", null, [t("span", Mb, r(D.$t("activity.recharge8")), 1), t("div", Ob, [t("span", Eb, r(e(Yt)(e(n).amount)), 1), i(e(ae), {
                        class: "copy-icon",
                        src: e($e)("img/common/copy.svg"),
                        onClick: Y[6] || (Y[6] = ie => e(rt)(e(Yt)(e(n).amount)))
                    }, null, 8, ["src"])])]), t("li", null, [t("span", Db, r(D.$t("depositWithdrawal.000010")), 1), t("span", Bb, r(e(n).createTime), 1)])]), Y[13] || (Y[13] = t("div", {
                        class: "line"
                    }, null, -1)), e(E) ? (c(), _("div", Hb, [t("div", Wb, r(D.$t("depositWithdrawal.000031")), 1), t("div", Ub, [i(qe, {
                        modelValue: e(n).payerName,
                        "onUpdate:modelValue": Y[7] || (Y[7] = ie => e(n).payerName = ie),
                        modelModifiers: {
                            trim: !0
                        },
                        type: "realName",
                        noTrim: !0,
                        bgColor: "--color-bg-400",
                        placeholder: D.$t("hint.realName"),
                        "error-text": D.$t("hint.correctInformation"),
                        maxlength: e(Xt),
                        clear: !0,
                        required: ""
                    }, null, 8, ["modelValue", "placeholder", "error-text", "maxlength"])])])) : S("", !0), e(A) ? (c(), _("div", Fb, [t("div", jb, [H(r(D.$t("depositWithdrawal.000021")), 1), Y[11] || (Y[11] = t("span", {
                        class: "asterisk"
                    }, "*", -1))]), t("div", Gb, [i(Ls, {
                        onSuccess: U,
                        onError: O,
                        maxCount: 1
                    }), t("div", zb, [t("p", null, r(D.$t("depositWithdrawal.000022")), 1), t("p", null, r(D.$t("depositWithdrawal.000023")), 1), t("p", null, r(D.$t("depositWithdrawal.000024")), 1)])])])) : S("", !0), t("p", qb, [i(e(ae), {
                        class: "notice-icon",
                        src: "./first/svg/assets/warning.svg"
                    }), t("span", null, r(D.$t("recharge.NoticeMsg")), 1)]), t("p", Yb, [H(r(D.$t("viewsAssets.contactUs")) + " ", 1), t("span", {
                        class: "client",
                        onClick: Be
                    }, [i(e(ae), {
                        src: "./first/svg/perfil/customer.svg"
                    }), H(" " + r(D.$t("viewsAssets.suporteOnline")), 1)])])]), i(Ns, {
                        previewImage: e(y),
                        onClosePreviewModal: Y[8] || (Y[8] = ie => y.value = null)
                    }, null, 8, ["previewImage"])]
                }),
                _: 1
            }), t("div", Kb, [t("div", Qb, [t("div", {
                class: "cancel-btn btn",
                onClick: Y[9] || (Y[9] = (..._e) => e(ge) && e(ge)(..._e))
            }, r(D.$t("recharge.transactionRecord")), 1), t("div", {
                class: Q(["cancel-btn btn", {
                    "btn-loading": e(Re)
                }]),
                onClick: Ke
            }, [e(Re) ? (c(), N(e(Ut), {
                key: 0,
                name: "crescent",
                class: "btn-spinner"
            })) : (c(), _("span", Jb, r(D.$t("label.continuePay")), 1))], 2)]), t("div", Xb, [i(Ot, {
                height: "2.875rem",
                onClick: ye
            }, {
                default: b(() => [H(r(D.$t("recharge.completeDeposit")), 1)]),
                _: 1
            })])])])) : S("", !0)
        }
    }),
    tg = q(eg, [
        ["__scopeId", "data-v-f495cf35"]
    ]),
    I_ = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: tg
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ag = {
        class: "title"
    },
    ng = {
        class: "sub-tab-list"
    },
    sg = ["onClick"],
    og = {
        key: 0,
        class: "tag"
    },
    lg = {
        key: 1,
        class: "icon"
    },
    ig = ["src"],
    rg = {
        class: "name"
    },
    ug = {
        class: "inner"
    },
    cg = G({
        __name: "NoCycleSubTab",
        props: Se({
            tabList: {},
            title: {},
            type: {
                default: "sub-tab"
            }
        }, {
            tabId: {
                required: !0
            },
            tabIdModifiers: {}
        }),
        emits: Se(["tabChange", "update:tabId"], ["update:tabId"]),
        setup(a, {
            emit: l
        }) {
            const s = l,
                o = I(null),
                u = ct(a, "tabId"),
                n = d => {
                    d !== u.value && (s("tabChange", d), s("update:tabId", d))
                };
            return (d, m) => (c(), _("div", {
                class: "sub-tab-wrap",
                ref_key: "tabEl",
                ref: o
            }, [t("p", ag, r(a.title), 1), t("ul", ng, [(c(!0), _(ee, null, fe(a.tabList, f => (c(), _("li", {
                key: f.id,
                class: Q([{
                    active: u.value === f.id
                }, a.type]),
                onClick: () => n(f.id)
            }, [f.tagValue ? (c(), _("div", og, r(f.tagValue), 1)) : S("", !0), a.type === "sub-tab" ? (c(), _("div", lg, [f.icon ? (c(), _("img", {
                key: 0,
                src: f.icon,
                alt: ""
            }, null, 8, ig)) : S("", !0)])) : S("", !0), t("div", rg, [t("div", ug, r(f.name), 1)])], 10, sg))), 128))])], 512))
        }
    }),
    fa = q(cg, [
        ["__scopeId", "data-v-0f574d2a"]
    ]),
    dg = {
        class: "bn-text"
    },
    mg = {
        class: "amount"
    },
    pg = {
        class: "amount-text"
    },
    fg = {
        key: 0,
        class: "rate"
    },
    hg = {
        key: 1,
        class: "rate"
    },
    vg = G({
        __name: "AmountBtn",
        props: {
            amount: {},
            rate: {},
            isActive: {
                type: Boolean
            },
            isVirtualCurrency: {
                type: Boolean
            },
            bonus: {}
        },
        setup(a) {
            return (l, s) => (c(), _("div", {
                class: Q(["btn-wrap", {
                    active: a.isActive
                }])
            }, [t("div", dg, [t("div", mg, [i(Ka, null, {
                default: b(() => [t("div", pg, r(e(re)(a.amount, {
                    showSuffix: !0
                })), 1)]),
                _: 1
            })]), a.rate ? (c(), _("p", fg, r("+".concat(e(xa)(a.rate), "%")) + r(l.$t("viewsAssets.bonus")), 1)) : S("", !0), a.bonus ? (c(), _("p", hg, r("+".concat(e(re)(a.bonus))) + r(l.$t("viewsAssets.bonus")), 1)) : S("", !0)])], 2))
        }
    }),
    bg = q(vg, [
        ["__scopeId", "data-v-8dc94960"]
    ]),
    gg = ["data-badge"],
    yg = {
        class: "bn-text"
    },
    _g = {
        class: "amount"
    },
    wg = G({
        __name: "AmountBtnDefault",
        props: {
            amount: {},
            rate: {},
            isActive: {
                type: Boolean
            },
            isVirtualCurrency: {
                type: Boolean
            },
            bonus: {}
        },
        setup(a) {
            return (l, s) => (c(), _("div", {
                class: Q(["btn-wrap", {
                    active: a.isActive,
                    badge: !!a.rate || !!a.bonus
                }]),
                "data-badge": a.rate ? "".concat(a.rate, "%") : "+".concat(a.bonus)
            }, [t("div", yg, [i(Ka, null, {
                default: b(() => [t("p", _g, r(e(re)(a.amount, {
                    showSuffix: !0
                })), 1)]),
                _: 1
            })])], 10, gg))
        }
    }),
    Cg = q(wg, [
        ["__scopeId", "data-v-5d0ac4ce"]
    ]),
    $g = G({
        __name: "AmountBtnList",
        props: {
            amountBtnList: {},
            amountInput: {},
            isVirtualCurrency: {
                type: Boolean
            }
        },
        emits: ["amountHandle"],
        setup(a, {
            emit: l
        }) {
            const {
                theme: s,
                skin: o
            } = We(), u = l;
            let n = a;
            const d = F(() => o === "default" ? Cg : bg),
                m = F(() => "".concat(o === "default" ? "default" : "first", "-btn-list-wrap")),
                f = p => {
                    p.amount !== n.amountInput && u("amountHandle", p)
                };
            return (p, h) => (c(), _("div", {
                class: Q(["flex-between", [e(s), e(m)]])
            }, [(c(!0), _(ee, null, fe(a.amountBtnList, v => (c(), N(e(d), Ft({
                ref_for: !0
            }, { ...v,
                isActive: v.amount == a.amountInput,
                isVirtualCurrency: a.isVirtualCurrency
            }, {
                onClick: () => f(v)
            }), null, 16, ["onClick"]))), 256)), h[0] || (h[0] = t("div", {
                class: "placeholder-btn"
            }, null, -1))], 2))
        }
    }),
    _a = q($g, [
        ["__scopeId", "data-v-8b45558a"]
    ]),
    Ig = {
        class: "flex-start tip-wrap"
    },
    Tg = {
        key: 0
    },
    Ag = {
        key: 1
    },
    kg = {
        key: 2,
        class: "platform"
    },
    Sg = G({
        __name: "TextTip",
        props: {
            isParticipate: {
                type: Boolean
            },
            description: {},
            limitPlatformList: {},
            withdrawFlowStr: {}
        },
        setup(a) {
            return (l, s) => {
                var o, u, n;
                return c(), _("div", Ig, [(a.isParticipate ? (o = a.limitPlatformList) != null && o.length : a.description || a.withdrawFlowStr) ? (c(), N(e(ae), {
                    key: 0,
                    class: "mr-0.5 mt-0.5",
                    src: "./first/svg/assets/warning.svg"
                })) : S("", !0), t("div", null, [a.withdrawFlowStr ? (c(), _("p", Tg, r(a.withdrawFlowStr), 1)) : S("", !0), a.isParticipate ? S("", !0) : (c(), _("p", Ag, r(a.description), 1)), a.isParticipate && ((u = a.limitPlatformList) != null && u.length) ? (c(), _("div", kg, [i(Fs, {
                    textContent: "".concat(l.$t("viewsTabbar.restrictedPlatform"), ":  ").concat((n = a.limitPlatformList) == null ? void 0 : n.toString())
                }, null, 8, ["textContent"])])) : S("", !0)])])
            }
        }
    }),
    Ro = q(Sg, [
        ["__scopeId", "data-v-e1a1602a"]
    ]),
    xg = {
        key: 0,
        class: "bank-area"
    },
    Lg = {
        class: "title"
    },
    Ng = {
        class: "bank-list-wrap"
    },
    Pg = ["onClick"],
    Rg = ["src"],
    Vg = {
        class: "bank-name"
    },
    Mg = {
        class: "bank-item"
    },
    Og = G({
        __name: "BankList",
        props: Se({
            bankList: {}
        }, {
            bankCode: {
                required: !0
            },
            bankCodeModifiers: {}
        }),
        emits: Se(["bankChange"], ["update:bankCode"]),
        setup(a, {
            emit: l
        }) {
            const s = l,
                o = ct(a, "bankCode"),
                u = n => {
                    s("bankChange", n)
                };
            return (n, d) => a.bankList.length ? (c(), _("div", xg, [t("div", Lg, r(n.$t("depositWithdrawal.000029")), 1), t("ul", Ng, [(c(!0), _(ee, null, fe(a.bankList, m => (c(), _("li", {
                class: Q(["bank-item", {
                    active: o.value === m.code
                }]),
                key: m.id,
                onClick: f => u(m.code)
            }, [t("img", {
                src: m.logo,
                alt: "bank logo",
                class: "bank-logo"
            }, null, 8, Rg), t("div", Vg, r(m.name), 1), o.value === m.code ? (c(), N(e(ae), {
                key: 0,
                slot: "icon-only",
                src: e($e)("./svg/ok.svg"),
                class: "ok-icon"
            }, null, 8, ["src"])) : S("", !0)], 10, Pg))), 128)), Et(t("li", Mg, null, 512), [
                [Dt, !1]
            ])])])) : S("", !0)
        }
    }),
    Vo = q(Og, [
        ["__scopeId", "data-v-dc68ab55"]
    ]),
    Eg = {
        class: "label"
    },
    Dg = {
        class: "input-area"
    },
    Bg = G({
        __name: "PayInfoInputs",
        props: {
            payConfigData: {},
            modelValue: {}
        },
        emits: ["update:modelValue"],
        setup(a, {
            expose: l,
            emit: s
        }) {
            const o = a,
                u = s,
                n = ut({}),
                d = I(null);
            lt(n, () => u("update:modelValue", { ...n
            }), {
                deep: !0
            }), lt([() => o.payConfigData, () => o.modelValue], ([v, y]) => {
                v.forEach(({
                    name: g
                }) => {
                    const w = y == null ? void 0 : y[g];
                    n[g] == null ? n[g] = w != null ? w : "" : w != null && w !== n[g] && (n[g] = w)
                })
            }, {
                immediate: !0
            });
            const f = (v, y) => {
                    y === "realName" && setTimeout(() => {
                        n.realName = rn(v)
                    })
                },
                p = F(() => o.payConfigData.every(v => {
                    var y;
                    return (y = n[v.name]) == null ? void 0 : y.trim()
                }));
            return l({
                form: n,
                isComplete: p,
                validate: () => {
                    var v;
                    return !((v = d.value) != null && v.querySelectorAll(".ion-invalid").length)
                }
            }), (v, y) => (c(), _("div", {
                ref_key: "formEl",
                ref: d,
                class: "pay-info-inputs"
            }, [(c(!0), _(ee, null, fe(a.payConfigData, (g, w) => (c(), _("div", {
                key: g.name,
                class: Q({
                    item: w !== 0
                })
            }, [t("p", Eg, [H(r(v.$t("label.".concat(g.label))), 1), y[0] || (y[0] = t("span", {
                class: "sign"
            }, "*", -1))]), t("div", Dg, [i(qe, Ft({
                type: g.type,
                placeholder: v.$t("hint.".concat(g.placeholder)),
                "error-text": v.$t("hint.".concat(g.errorText)),
                modelValue: e(n)[g.name],
                "onUpdate:modelValue": C => e(n)[g.name] = C
            }, {
                ref_for: !0
            }, g.rule, {
                onInput: C => f(C, g.name)
            }), null, 16, ["type", "placeholder", "error-text", "modelValue", "onUpdate:modelValue", "onInput"])])], 2))), 128))], 512))
        }
    }),
    Mo = q(Bg, [
        ["__scopeId", "data-v-e15713bf"]
    ]);

function Oo(a) {
    const l = I({
        phone: "",
        email: "",
        realName: ""
    });
    lt([l, a], ([u, n]) => {
        if (n.length && u.phone) {
            const d = u.phone.startsWith("0") ? u.phone : "0".concat(u.phone);
            Vt.userPayInfoList = [{
                code: "PHONE",
                value: d
            }]
        } else delete Vt.userPayInfoList
    }, {
        immediate: !0,
        deep: !0
    });
    const s = async () => {
            var u, n, d;
            try {
                const m = await Hl({
                        codes: ["PHONE"]
                    }),
                    f = (n = (u = m == null ? void 0 : m.list) == null ? void 0 : u.find(p => p.code === "PHONE")) == null ? void 0 : n.value;
                if (f) return f.startsWith("0") ? f.slice(1) : f
            } catch (m) {
                console.warn("[recharge] getUserPayInfo prefill failed", m)
            }
            try {
                return ((d = await kt().getUser()) == null ? void 0 : d.phoneNumber) || ""
            } catch (m) {
                return console.warn("[recharge] user phoneNumber prefill failed", m), ""
            }
        },
        o = () => a.value.some(u => u.name === "phone");
    return Wt(async () => {
        if (await ai(o).toBe(!0, {
                timeout: 1e4
            }), !o() || l.value.phone) return;
        const u = await s();
        u && (l.value = { ...l.value,
            phone: u
        })
    }), {
        payInfo: l
    }
}
const Hg = {
        class: "sub-tab-wrap"
    },
    Wg = {
        class: "text-center"
    },
    Ug = G({
        __name: "Channel",
        setup(a) {
            const {
                channelLoading: l,
                isParticipate: s,
                subTabList: o,
                subTabId: u,
                channelList: n,
                channelId: d,
                bankList: m,
                bankCode: f,
                isVirtualCurrency: p,
                amountInput: h,
                merchantCy: v,
                limitPlatformList: y,
                withdrawFlowStr: g,
                description: w,
                amountList: C,
                isHasBonus: x,
                placeholder: $,
                readOnly: A,
                maxAmount: E,
                minAmount: P,
                amountOfGift: k,
                subTabChange: R,
                payChannelChange: W,
                bankChange: M,
                amountHandle: V,
                amountInputChange: T,
                payConfigData: L
            } = ya(), {
                payInfo: X
            } = Oo(L);
            return (U, O) => (c(), _(ee, null, [t("div", Hg, [i(fa, {
                title: U.$t("viewsAssets.payment"),
                onTabChange: e(R),
                tabList: e(o),
                "tab-id": e(u),
                "onUpdate:tabId": O[0] || (O[0] = B => Z(u) ? u.value = B : null)
            }, null, 8, ["title", "onTabChange", "tabList", "tab-id"]), t("div", Wg, [e(l) ? (c(), N(e(Ut), {
                key: 0,
                class: "ml-[14px] mt-[15px]",
                name: "bubbles"
            })) : S("", !0)]), e(n).length && !e(l) ? (c(), _(ee, {
                key: 0
            }, [i(fa, {
                title: U.$t("viewsAssets.depositChannels"),
                type: "channel",
                tabList: e(n),
                "tab-id": e(d),
                "onUpdate:tabId": O[1] || (O[1] = B => Z(d) ? d.value = B : null),
                onTabChange: e(W)
            }, null, 8, ["title", "tabList", "tab-id", "onTabChange"]), i(Vo, {
                bankList: e(m),
                onBankChange: e(M),
                bankCode: e(f),
                "onUpdate:bankCode": O[2] || (O[2] = B => Z(f) ? f.value = B : null)
            }, null, 8, ["bankList", "onBankChange", "bankCode"])], 64)) : S("", !0)]), !e(l) && e(n).length ? (c(), N(Qa, {
                key: 0,
                isVirtualCurrency: e(p),
                amountInput: e(h),
                merchantCy: e(v)
            }, {
                textTip: b(() => [i(Ro, {
                    isParticipate: e(s),
                    limitPlatformList: e(y),
                    withdrawFlowStr: e(g),
                    description: e(w)
                }, null, 8, ["isParticipate", "limitPlatformList", "withdrawFlowStr", "description"])]),
                amountBtn: b(() => [i(_a, {
                    amountBtnList: e(C),
                    amountInput: e(h),
                    onAmountHandle: e(V),
                    isVirtualCurrency: e(p)
                }, null, 8, ["amountBtnList", "amountInput", "onAmountHandle", "isVirtualCurrency"])]),
                amountInput: b(() => [i(qe, {
                    modelValue: e(h),
                    "onUpdate:modelValue": O[3] || (O[3] = B => Z(h) ? h.value = B : null),
                    type: "recharge",
                    placeholder: e($),
                    mode: "ios",
                    noBonus: !e(x),
                    isInteger: !0,
                    readOnly: e(A),
                    onInput: e(T),
                    maxAmount: e(E),
                    minAmount: e(P),
                    extra: "".concat(e(re)(e(k)))
                }, null, 8, ["modelValue", "placeholder", "noBonus", "readOnly", "onInput", "maxAmount", "minAmount", "extra"])]),
                _: 1
            }, 8, ["isVirtualCurrency", "amountInput", "merchantCy"])) : S("", !0), i(Mo, {
                payConfigData: e(L),
                modelValue: e(X),
                "onUpdate:modelValue": O[4] || (O[4] = B => Z(X) ? X.value = B : null)
            }, null, 8, ["payConfigData", "modelValue"])], 64))
        }
    }),
    Fg = q(Ug, [
        ["__scopeId", "data-v-1b626171"]
    ]),
    jg = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Fg
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Gg = {
        class: "text-area input-area"
    },
    zg = {
        class: "flex-between label-area"
    },
    qg = {
        class: "title"
    },
    Yg = {
        class: "input-comp"
    },
    Kg = G({
        __name: "AmountInput",
        setup(a) {
            const {
                theme: l
            } = We();
            return (s, o) => (c(), _("div", {
                class: Q(["amount-input-wrap flex-between", e(l)])
            }, [t("div", Gg, [t("div", zg, [t("p", qg, r(s.$t("viewsAssets.amount")), 1)]), t("div", Yg, [qs(s.$slots, "amount", {}, void 0, !0)])])], 2))
        }
    }),
    Eo = q(Kg, [
        ["__scopeId", "data-v-2b36645b"]
    ]),
    Qg = {
        class: "AmountBtnList-wrap"
    },
    Jg = G({
        __name: "Weight",
        setup(a) {
            const {
                amountInput: l,
                amountList: s,
                isVirtualCurrency: o,
                isHasBonus: u,
                placeholder: n,
                readOnly: d,
                maxAmount: m,
                minAmount: f,
                amountOfGift: p,
                amountHandle: h,
                amountInputChange: v
            } = ya();
            return (y, g) => (c(), _(ee, null, [i(Eo, null, {
                amount: b(() => [i(qe, {
                    modelValue: e(l),
                    "onUpdate:modelValue": g[0] || (g[0] = w => Z(l) ? l.value = w : null),
                    type: "recharge",
                    placeholder: e(n),
                    mode: "ios",
                    noBonus: !e(u),
                    isInteger: !0,
                    readOnly: e(d),
                    onInput: e(v),
                    maxAmount: e(m),
                    minAmount: e(f),
                    extra: "".concat(e(re)(e(p)))
                }, null, 8, ["modelValue", "placeholder", "noBonus", "readOnly", "onInput", "maxAmount", "minAmount", "extra"])]),
                _: 1
            }), t("div", Qg, [i(_a, {
                amountBtnList: e(s),
                amountInput: e(l),
                onAmountHandle: e(h),
                isVirtualCurrency: e(o)
            }, null, 8, ["amountBtnList", "amountInput", "onAmountHandle", "isVirtualCurrency"])])], 64))
        }
    }),
    Xg = q(Jg, [
        ["__scopeId", "data-v-af7dcca7"]
    ]),
    Zg = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Xg
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ey = {
        key: 0,
        class: "exchange-ratio"
    },
    ty = {
        class: "title"
    },
    ay = {
        class: "virtual-currency"
    },
    ny = ["src"],
    sy = {
        class: "ml-1"
    },
    oy = {
        key: 1,
        class: "exchange-convert"
    },
    ly = {
        class: "convert-title"
    },
    iy = {
        class: "convert-value"
    },
    ry = {
        class: "amount"
    },
    uy = {
        class: "ml-1"
    },
    cy = G({
        __name: "CurrencyExchangeInfo",
        props: {
            isVirtualCurrency: {
                type: Boolean
            },
            amountInput: {},
            mode: {
                default: "both"
            }
        },
        setup(a) {
            const l = a,
                s = I(0),
                o = F(() => s.value * Number(l.amountInput)),
                u = F(() => {
                    var m;
                    return (m = Ye().tenantInfo) == null ? void 0 : m.legalTender
                }),
                n = F(() => l.mode === "ratio" || l.mode === "both"),
                d = F(() => l.mode === "convert" || l.mode === "both");
            return Wt(async () => {
                l.isVirtualCurrency && (s.value = await xn())
            }), (m, f) => (c(), _(ee, null, [a.isVirtualCurrency && e(n) ? (c(), _("div", ey, [t("div", ty, r(m.$t("depositWithdrawal.000015")), 1), t("div", ay, [t("img", {
                src: e($e)("img/virtualCurrency.png")
            }, null, 8, ny), f[0] || (f[0] = t("span", {
                class: "virtual-count"
            }, "1", -1)), t("div", null, [H("= " + r(e(re)(e(s))), 1), t("span", sy, r(e(u)), 1)])])])) : S("", !0), Number(a.amountInput) && a.isVirtualCurrency && e(d) ? (c(), _("div", oy, [t("div", ly, r(m.$t("depositWithdrawal.000014")), 1), t("div", iy, [i(e(ae), {
                src: e($e)("./svg/approximatelyEqual.svg"),
                class: "amount-icon"
            }, null, 8, ["src"]), t("div", ry, [H(r(e(re)(e(o))) + " ", 1), t("span", uy, r(e(u)), 1)])])])) : S("", !0)], 64))
        }
    }),
    dy = q(cy, [
        ["__scopeId", "data-v-450fb3a1"]
    ]),
    my = {
        key: 1,
        class: "pay-sub-tab-wrap"
    },
    py = {
        class: "AmountBtnList-wrap"
    },
    fy = G({
        __name: "standard",
        setup(a) {
            const {
                subTabList: l,
                subTabId: s,
                subTabChange: o,
                subTabListAll: u,
                isOnlyPayTypeSub: n,
                amountInput: d,
                placeholder: m,
                isHasBonus: f,
                readOnly: p,
                maxAmount: h,
                minAmount: v,
                amountOfGift: y,
                amountInputChange: g,
                isParticipate: w,
                limitPlatformList: C,
                withdrawFlowStr: x,
                description: $,
                amountList: A,
                isVirtualCurrency: E,
                amountHandle: P
            } = ya();
            return (k, R) => (c(), _(ee, null, [e(n) ? (c(), _("div", my, [i(fa, {
                title: k.$t("viewsAssets.payment"),
                onTabChange: e(o),
                tabList: e(u),
                "tab-id": e(s),
                "onUpdate:tabId": R[1] || (R[1] = W => Z(s) ? s.value = W : null)
            }, null, 8, ["title", "onTabChange", "tabList", "tab-id"])])) : (c(), N(Kt, {
                key: 0,
                title: k.$t("viewsAssets.payment"),
                tabList: e(l),
                "tab-id": e(s),
                "onUpdate:tabId": R[0] || (R[0] = W => Z(s) ? s.value = W : null),
                onTabChange: e(o),
                class: "px-12 pay-channe",
                type: "sub-tab"
            }, null, 8, ["title", "tabList", "tab-id", "onTabChange"])), i(Eo, null, {
                amount: b(() => [i(qe, {
                    modelValue: e(d),
                    "onUpdate:modelValue": R[2] || (R[2] = W => Z(d) ? d.value = W : null),
                    type: "recharge",
                    placeholder: e(m),
                    mode: "ios",
                    noBonus: !e(f),
                    isInteger: !0,
                    readOnly: e(p),
                    onInput: e(g),
                    maxAmount: e(h),
                    minAmount: e(v),
                    extra: "".concat(e(re)(e(y)))
                }, null, 8, ["modelValue", "placeholder", "noBonus", "readOnly", "onInput", "maxAmount", "minAmount", "extra"])]),
                _: 1
            }), i(dy, {
                isVirtualCurrency: e(E),
                amountInput: e(d),
                mode: "convert",
                class: "exchange-convert-wrap"
            }, null, 8, ["isVirtualCurrency", "amountInput"]), i(Ro, {
                isParticipate: e(w),
                limitPlatformList: e(C),
                withdrawFlowStr: e(x),
                description: e($),
                style: {
                    padding: "0 0.75rem"
                }
            }, null, 8, ["isParticipate", "limitPlatformList", "withdrawFlowStr", "description"]), t("div", py, [i(_a, {
                amountBtnList: e(A),
                amountInput: e(d),
                onAmountHandle: e(P),
                isVirtualCurrency: e(E)
            }, null, 8, ["amountBtnList", "amountInput", "onAmountHandle", "isVirtualCurrency"])])], 64))
        }
    }),
    hy = q(fy, [
        ["__scopeId", "data-v-5a1984e9"]
    ]),
    vy = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: hy
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    by = {
        key: 0,
        class: "tips"
    },
    gy = {
        class: "ml-1"
    },
    yy = {
        key: 1,
        class: "label"
    },
    _y = G({
        __name: "TextTipDefault",
        props: {
            isParticipate: {
                type: Boolean
            },
            limitPlatformList: {},
            withdrawFlowStr: {}
        },
        setup(a) {
            return We(), (l, s) => {
                var o, u;
                return c(), _(ee, null, [a.withdrawFlowStr ? (c(), _("div", by, [i(e(ae), {
                    class: "alert",
                    src: e(ni)
                }, null, 8, ["src"]), t("span", gy, r(a.withdrawFlowStr), 1)])) : S("", !0), a.isParticipate && ((o = a.limitPlatformList) != null && o.length) ? (c(), _("div", yy, [i(Fs, {
                    textContent: "".concat(l.$t("viewsTabbar.restrictedPlatform"), ":  ").concat((u = a.limitPlatformList) == null ? void 0 : u.toString())
                }, null, 8, ["textContent"])])) : S("", !0)], 64)
            }
        }
    }),
    ns = q(_y, [
        ["__scopeId", "data-v-8426128c"]
    ]),
    wy = {
        class: "recharge-channel"
    },
    Cy = {
        key: 0,
        class: "text-center"
    },
    $y = G({
        __name: "Channel",
        setup(a) {
            const {
                channelLoading: l,
                isParticipate: s,
                isVirtualCurrency: o,
                isHasBonus: u,
                readOnly: n,
                subTabList: d,
                subTabId: m,
                channelList: f,
                channelId: p,
                bankList: h,
                bankCode: v,
                amountInput: y,
                amountList: g,
                placeholder: w,
                maxAmount: C,
                minAmount: x,
                amountOfGift: $,
                limitPlatformList: A,
                withdrawFlowStr: E,
                merchantCy: P,
                subTabChange: k,
                payChannelChange: R,
                bankChange: W,
                amountHandle: M,
                amountInputChange: V,
                payConfigData: T
            } = ya(), {
                payInfo: L
            } = Oo(T);
            return (X, U) => {
                const O = Qs("ion-spinner");
                return c(), _("div", wy, [i(fa, {
                    title: X.$t("viewsAssets.payment"),
                    onTabChange: e(k),
                    tabList: e(d),
                    "tab-id": e(m),
                    "onUpdate:tabId": U[0] || (U[0] = B => Z(m) ? m.value = B : null)
                }, null, 8, ["title", "onTabChange", "tabList", "tab-id"]), e(l) ? (c(), _("div", Cy, [i(O, {
                    class: "ml-[14px] mt-[15px]",
                    name: "bubbles"
                })])) : S("", !0), e(f).length && !e(l) ? (c(), _(ee, {
                    key: 1
                }, [i(fa, {
                    title: X.$t("viewsAssets.depositChannels"),
                    type: "channel",
                    tabList: e(f),
                    "tab-id": e(p),
                    "onUpdate:tabId": U[1] || (U[1] = B => Z(p) ? p.value = B : null),
                    onTabChange: e(R)
                }, null, 8, ["title", "tabList", "tab-id", "onTabChange"]), i(Vo, {
                    bankList: e(h),
                    onBankChange: e(W),
                    bankCode: e(v),
                    "onUpdate:bankCode": U[2] || (U[2] = B => Z(v) ? v.value = B : null)
                }, null, 8, ["bankList", "onBankChange", "bankCode"])], 64)) : S("", !0), e(f).length && !e(l) ? (c(), N(Qa, {
                    key: 2,
                    isVirtualCurrency: e(o),
                    amountInput: e(y),
                    merchantCy: e(P)
                }, {
                    textTip: b(() => [i(ns, {
                        isParticipate: e(s),
                        limitPlatformList: e(A),
                        withdrawFlowStr: e(E)
                    }, null, 8, ["isParticipate", "limitPlatformList", "withdrawFlowStr"])]),
                    amountBtn: b(() => [i(_a, {
                        amountBtnList: e(g),
                        amountInput: e(y),
                        onAmountHandle: e(M),
                        isVirtualCurrency: e(o)
                    }, null, 8, ["amountBtnList", "amountInput", "onAmountHandle", "isVirtualCurrency"])]),
                    amountInput: b(() => [i(qe, {
                        modelValue: e(y),
                        "onUpdate:modelValue": U[3] || (U[3] = B => Z(y) ? y.value = B : null),
                        type: "recharge",
                        placeholder: e(w),
                        mode: "ios",
                        noBonus: !e(u),
                        isInteger: !0,
                        readOnly: e(n),
                        onInput: e(V),
                        maxAmount: e(C),
                        minAmount: e(x),
                        extra: "".concat(e(re)(e($)))
                    }, null, 8, ["modelValue", "placeholder", "noBonus", "readOnly", "onInput", "maxAmount", "minAmount", "extra"])]),
                    _: 1
                }, 8, ["isVirtualCurrency", "amountInput", "merchantCy"])) : S("", !0), i(Mo, {
                    payConfigData: e(T),
                    modelValue: e(L),
                    "onUpdate:modelValue": U[4] || (U[4] = B => Z(L) ? L.value = B : null)
                }, null, 8, ["payConfigData", "modelValue"])])
            }
        }
    }),
    Iy = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: $y
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Ty = {
        slot: "start",
        class: "left-label"
    },
    Ay = {
        slot: "end",
        class: "end-wrapper"
    },
    ky = {
        key: 0,
        class: "suffix"
    },
    Sy = {
        key: 1,
        class: "gift"
    },
    xy = {
        class: "bonus"
    },
    Ly = G({
        __name: "InputMoney",
        props: {
            readOnly: {
                type: Boolean
            },
            placeholder: {},
            amountInput: {},
            amountOfGift: {},
            merchantCy: {},
            isHasBonus: {
                type: Boolean
            }
        },
        emits: ["amountInputChange", "handleKeydown", "update:amountInput"],
        setup(a, {
            emit: l
        }) {
            const s = a,
                o = l,
                u = Ye(),
                n = F(() => {
                    var p, h;
                    return (h = (p = u.tenantInfo) == null ? void 0 : p.currencyConfig) == null ? void 0 : h.suffixSymbol
                }),
                d = si(s, "amountInput", o),
                m = p => {
                    o("amountInputChange", p)
                },
                f = p => {
                    o("handleKeydown", p)
                };
            return (p, h) => (c(), N(e(da), {
                class: "money-input",
                modelValue: e(d),
                "onUpdate:modelValue": h[0] || (h[0] = v => Z(d) ? d.value = v : null),
                type: "number",
                mode: "ios",
                readOnly: a.readOnly,
                placeholder: a.placeholder,
                required: "",
                clearInput: "",
                onIonInput: m,
                onKeydown: f
            }, {
                default: b(() => [t("label", Ty, r(a.merchantCy), 1), t("span", Ay, [e(n) ? (c(), _("span", ky, r(e(n)), 1)) : S("", !0), a.isHasBonus ? (c(), _("span", Sy, [H(r(p.$t("tags.GIVE_AWAY")) + " ", 1), t("span", xy, r("+".concat(e(re)(a.amountOfGift))), 1)])) : S("", !0)])]),
                _: 1
            }, 8, ["modelValue", "readOnly", "placeholder"]))
        }
    }),
    Do = q(Ly, [
        ["__scopeId", "data-v-780a7534"]
    ]),
    Ny = {
        class: "recharge-weight"
    },
    Py = G({
        __name: "Weight",
        setup(a) {
            const {
                isParticipate: l,
                isVirtualCurrency: s,
                isHasBonus: o,
                readOnly: u,
                isShowWeight: n,
                subTabList: d,
                subTabId: m,
                amountInput: f,
                amountList: p,
                placeholder: h,
                amountOfGift: v,
                limitPlatformList: y,
                withdrawFlowStr: g,
                merchantCy: w,
                distance: C,
                subTabChange: x,
                amountHandle: $,
                amountInputChange: A,
                dismissWeight: E,
                submitForm: P
            } = ya();
            return (k, R) => (c(), _("div", Ny, [i(Do, {
                amountInput: e(f),
                placeholder: e(h),
                isHasBonus: e(o),
                readOnly: e(u),
                onAmountInputChange: e(A),
                amountOfGift: e(v),
                merchantCy: e(w)
            }, null, 8, ["amountInput", "placeholder", "isHasBonus", "readOnly", "onAmountInputChange", "amountOfGift", "merchantCy"]), i(ns, {
                isParticipate: e(l),
                limitPlatformList: e(y),
                withdrawFlowStr: e(g)
            }, null, 8, ["isParticipate", "limitPlatformList", "withdrawFlowStr"]), i(_a, {
                amountBtnList: e(p),
                amountInput: e(f),
                onAmountHandle: e($),
                isVirtualCurrency: e(s)
            }, null, 8, ["amountBtnList", "amountInput", "onAmountHandle", "isVirtualCurrency"]), e(n) ? (c(), N(zn, {
                key: 0,
                merchantCy: e(w),
                distance: e(C),
                amountInput: e(f),
                isHasBonus: e(o),
                amountOfGift: e(v),
                onDismissWeight: e(E),
                tabList: e(d),
                onTabChange: e(x),
                "tab-id": e(m),
                "onUpdate:tabId": R[0] || (R[0] = W => Z(m) ? m.value = W : null),
                onSubmitForm: e(P)
            }, null, 8, ["merchantCy", "distance", "amountInput", "isHasBonus", "amountOfGift", "onDismissWeight", "tabList", "onTabChange", "tab-id", "onSubmitForm"])) : S("", !0)]))
        }
    }),
    Ry = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Py
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Vy = ["onClick"],
    My = {
        key: 0,
        class: "tag"
    },
    Oy = G({
        __name: "SubTabDefault",
        props: Se({
            tabList: {},
            className: {}
        }, {
            tabId: {
                required: !0
            },
            tabIdModifiers: {}
        }),
        emits: Se(["tabChange", "update:tabId"], ["update:tabId"]),
        setup(a, {
            emit: l
        }) {
            const s = l,
                o = ct(a, "tabId"),
                u = n => {
                    n !== o.value && (s("tabChange", n), s("update:tabId", n))
                };
            return (n, d) => (c(), _("ul", {
                class: Q(["tab-list flex-between", a.className])
            }, [(c(!0), _(ee, null, fe(a.tabList, m => (c(), _("li", {
                class: Q(["item", {
                    active: o.value === m.id
                }]),
                key: m.id,
                onClick: () => u(m.id)
            }, [m.tagValue ? (c(), _("div", My, [t("i", null, r(m.tagValue), 1)])) : S("", !0), H(" " + r(m.name), 1)], 10, Vy))), 128)), d[0] || (d[0] = t("li", null, null, -1))], 2))
        }
    }),
    Ey = q(Oy, [
        ["__scopeId", "data-v-1de5d927"]
    ]),
    Dy = {
        class: "text-description"
    },
    By = {
        key: 0
    },
    Hy = G({
        __name: "TextDesc",
        props: {
            isParticipate: {
                type: Boolean
            },
            description: {}
        },
        setup(a) {
            return (l, s) => (c(), _(ee, null, [s[0] || (s[0] = t("div", {
                class: "line"
            }, null, -1)), t("h6", Dy, [a.isParticipate ? S("", !0) : (c(), _("span", By, r(a.description), 1))])], 64))
        }
    }),
    Wy = q(Hy, [
        ["__scopeId", "data-v-bf982a68"]
    ]),
    Uy = {
        class: "recharge-standard"
    },
    Fy = G({
        __name: "standard",
        setup(a) {
            const {
                isParticipate: l,
                isVirtualCurrency: s,
                isHasBonus: o,
                readOnly: u,
                subTabList: n,
                subTabId: d,
                subTabListAll: m,
                isOnlyPayTypeSub: f,
                amountInput: p,
                amountList: h,
                placeholder: v,
                amountOfGift: y,
                limitPlatformList: g,
                withdrawFlowStr: w,
                description: C,
                merchantCy: x,
                subTabChange: $,
                amountHandle: A,
                amountInputChange: E
            } = ya();
            return (P, k) => (c(), _("div", Uy, [e(f) ? (c(), N(fa, {
                key: 1,
                title: P.$t("viewsAssets.payment"),
                onTabChange: e($),
                tabList: e(m),
                "tab-id": e(d),
                "onUpdate:tabId": k[1] || (k[1] = R => Z(d) ? d.value = R : null)
            }, null, 8, ["title", "onTabChange", "tabList", "tab-id"])) : (c(), N(Ey, {
                key: 0,
                tabList: e(n),
                "tab-id": e(d),
                "onUpdate:tabId": k[0] || (k[0] = R => Z(d) ? d.value = R : null),
                onTabChange: e($)
            }, null, 8, ["tabList", "tab-id", "onTabChange"])), i(Wy, {
                isParticipate: e(l),
                description: e(C)
            }, null, 8, ["isParticipate", "description"]), i(Do, {
                amountInput: e(p),
                placeholder: e(v),
                isHasBonus: e(o),
                readOnly: e(u),
                onAmountInputChange: e(E),
                amountOfGift: e(y),
                merchantCy: e(x)
            }, null, 8, ["amountInput", "placeholder", "isHasBonus", "readOnly", "onAmountInputChange", "amountOfGift", "merchantCy"]), i(ns, {
                isParticipate: e(l),
                limitPlatformList: e(g),
                withdrawFlowStr: e(w)
            }, null, 8, ["isParticipate", "limitPlatformList", "withdrawFlowStr"]), i(_a, {
                amountBtnList: e(h),
                amountInput: e(p),
                onAmountHandle: e(A),
                isVirtualCurrency: e(s)
            }, null, 8, ["amountBtnList", "amountInput", "onAmountHandle", "isVirtualCurrency"])]))
        }
    }),
    jy = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Fy
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    h_ as A, v_ as B, b_ as C, g_ as D, y_ as E, __ as F, w_ as G, C_ as H, $_ as I, I_ as J, fa as N, ln as O, Qy as T, du as W, Ii as a, Li as b, so as c, mi as d, ci as e, Xy as f, no as g, Zy as h, Jy as i, e_ as j, t_ as k, a_ as l, n_ as m, s_ as n, o_ as o, eo as p, l_ as q, i_ as r, r_ as s, u_ as t, aa as u, c_ as v, d_ as w, m_ as x, p_ as y, f_ as z
};