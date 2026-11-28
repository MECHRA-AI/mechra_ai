"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
const s = {
  YD: () => document.documentElement.dataset.theme,
  g4: () =>
    [
      "dark",
      "abyss",
      "ichor",
      "phosphor",
      "pcb",
      "verdigris",
      "velvet",
      "mission",
      "switchboard",
      "hologram",
      "flir",
      "quench",
    ].includes(document.documentElement.dataset.theme),
  yY: () => ({ tier: { Gold: "#b47818" } }),
};
let d = function (e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
      a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
    return Math.max(t, Math.min(a, e));
  },
  c = (e) => e * e * (3 - 2 * e);
function h(e) {
  let t = e;
  return () => {
    let e = Math.imul((t = (t + 0x6d2b79f5) | 0) ^ (t >>> 15), 1 | t);
    return (
      (((e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e) ^ (e >>> 14)) >>> 0) /
      0x100000000
    );
  };
}
let p = new THREE.Color("#3BE08F"),
  m = "#ff5a1f",
  u = [
    [6, 1.7, 2.2, 1.9],
    [10, 1.15, 1.55, 2.8],
    [16, 0.7, 1, 3.3],
    [18, 0.4, 0.6, 3.6],
  ];
export default function MoltenScene() {
  const t = useRef(null);
  const a = true;
  return (
    useEffect(() => {
      if (!a) return;
      let e = t.current;
      if (!e) return;
      let r = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        o = (() => {
          try {
            return new THREE.WebGLRenderer({
              canvas: e,
              antialias: !0,
              alpha: !0,
              preserveDrawingBuffer: !0,
            });
          } catch (e) {
            return (
              console.warn(
                "[MECHRA] WebGL unavailable, skipping 3D background",
                e,
              ),
              null
            );
          }
        })();
      if (!o) return;
      (o.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)),
        (o.toneMapping = THREE.ACESFilmicToneMapping),
        (o.shadowMap.enabled = !0),
        (o.shadowMap.type = THREE.PCFSoftShadowMap));
      let n = new THREE.Scene(),
        g = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      (g.position.set(0, 0.8, 13), g.lookAt(0, 0, 0));
      let x = new THREE.HemisphereLight(0xfffaf2, 0xcfc7ba, 1.9);
      n.add(x);
      let f = new THREE.DirectionalLight(0xfff6ea, 3.8);
      (f.position.set(-7, 12, 8),
        (f.castShadow = !0),
        f.shadow.mapSize.set(2048, 2048),
        Object.assign(f.shadow.camera, {
          left: -12,
          right: 12,
          top: 12,
          bottom: -12,
          near: 1,
          far: 40,
        }),
        (f.shadow.bias = -6e-4),
        (f.shadow.normalBias = 0.03),
        n.add(f));
      let b = new THREE.DirectionalLight(0xe8eef5, 0.9);
      (b.position.set(8, 3, 6), n.add(b));
      let w = new THREE.Group();
      n.add(w);
      let E = new THREE.ShadowMaterial({ opacity: 0.2 }),
        C = new THREE.PlaneGeometry(80, 80),
        F = new THREE.Mesh(C, E);
      ((F.rotation.x = -Math.PI / 2),
        (F.position.y = -3.4),
        (F.receiveShadow = !0),
        w.add(F));
      let y = new Float32Array(2100),
        v = [],
        D = h(42);
      for (let e = 0; e < 700; e++)
        ((y[3 * e] = (D() - 0.5) * 14),
          (y[3 * e + 1] = (D() - 0.5) * 12),
          (y[3 * e + 2] = (D() - 0.5) * 10),
          v.push(0.005 + 0.012 * D()));
      let A = new THREE.BufferGeometry();
      A.setAttribute("position", new THREE.BufferAttribute(y, 3));
      let S = new THREE.PointsMaterial({
          color: new THREE.Color(m),
          size: 0.045,
          transparent: !0,
          opacity: 0.75,
          blending: THREE.AdditiveBlending,
          depthWrite: !1,
        }),
        M = new THREE.Points(A, S);
      n.add(M);
      let B = [],
        k = [101, 202, 303].map((e) => {
          let t = ((e) => {
            let t = h(e),
              a = document.createElement("canvas");
            a.width = a.height = 512;
            let r = a.getContext("2d");
            if (r) {
              ((r.fillStyle = "#9b9992"), r.fillRect(0, 0, 512, 512));
              let e = r.getImageData(0, 0, 512, 512);
              for (let a = 0; a < e.data.length; a += 4) {
                let r = (t() - 0.5) * 40;
                ((e.data[a] += r), (e.data[a + 1] += r), (e.data[a + 2] += r));
              }
              r.putImageData(e, 0, 0);
              for (let e = 0; e < 70; e++) {
                let e = 512 * t(),
                  a = 512 * t(),
                  o = 20 + 90 * t(),
                  n = r.createRadialGradient(e, a, 0, e, a, o);
                (n.addColorStop(
                  0,
                  t() > 0.5 ? "rgba(220,218,210,.10)" : "rgba(60,58,54,.10)",
                ),
                  n.addColorStop(1, "rgba(0,0,0,0)"),
                  (r.fillStyle = n),
                  r.fillRect(e - o, a - o, 2 * o, 2 * o));
              }
              for (let e = 0; e < 160; e++)
                ((r.fillStyle = "rgba(35,33,30,".concat(0.25 + 0.4 * t(), ")")),
                  r.beginPath(),
                  r.arc(512 * t(), 512 * t(), 0.6 + 1.8 * t(), 0, 2 * Math.PI),
                  r.fill());
              ((r.strokeStyle = "rgba(50,48,44,.55)"),
                (r.lineWidth = 3),
                r.beginPath(),
                r.moveTo(256, 0),
                r.lineTo(256, 512),
                r.moveTo(0, 256),
                r.lineTo(512, 256),
                r.stroke(),
                (r.strokeStyle = "rgba(40,38,34,.5)"),
                (r.lineWidth = 6),
                r.strokeRect(0, 0, 512, 512));
            }
            let n = new THREE.CanvasTexture(a);
            return (
              (n.anisotropy = Math.min(8, o.capabilities.getMaxAnisotropy())),
              n
            );
          })(e);
          t.colorSpace = THREE.SRGBColorSpace;
          let a = t.clone();
          return (
            (a.colorSpace = THREE.NoColorSpace),
            (a.needsUpdate = !0),
            B.push(t, a),
            new THREE.MeshStandardMaterial({
              map: t,
              bumpMap: a,
              bumpScale: 6,
              roughness: 0.96,
              metalness: 0,
            })
          );
        }),
        P = new THREE.BoxGeometry(1, 1, 1),
        N = [],
        R = (e, t) => {
          let a = k[t].clone();
          N.push(a);
          let r = new THREE.Mesh(P, a);
          return (
            (r.castShadow = !0),
            (r.receiveShadow = !0),
            r.scale.setScalar(e),
            w.add(r),
            r
          );
        },
        j = h(11),
        I = (e, t) => e + (t - e) * j(),
        L = () => Math.floor(j() * k.length),
        T = [];
      u.forEach((e) => {
        let [t, a, r, o] = e;
        for (let e = 0; e < t; e++) {
          let e = 0,
            t = 0,
            n = 0,
            i = 0;
          do ((e = I(-1, 1)), (t = I(-1, 1)), (n = I(-1, 1)), i++);
          while (e * e + t * t + n * n > 1 && i < 30);
          let s = e * o * 1.05,
            d = t * o * 0.92,
            c = n * o * 0.92;
          s > 1.5 && (s += I(0, 1.3));
          let h = I(a, r);
          T.push({ p: new THREE.Vector3(s, d, c), s: h, mat: L() });
        }
      });
      let z = [];
      for (let e = 0; e < 16; e++) {
        let t = I(0.2, 0.42),
          a = I(4.2, 8.2),
          r = I(-3, 3),
          o = I(-3, 3),
          n = R(0.8 * t, L());
        n.rotation.set(I(-0.5, 0.5), I(-0.5, 0.5), I(-0.5, 0.5));
        let i = 6.28 * j(),
          s = I(0.4, 0.9);
        z.push({
          mesh: n,
          home: new THREE.Vector3(a, r, o).multiplyScalar(0.6400000000000001),
          phase: i,
          speed: s,
          index: e,
        });
      }
      let H = 0,
        G = -1 / 0;
      T.forEach((e, t) => {
        if (e.s < 0.7 || e.s > 1.55) return;
        let a = 0.35 * e.p.x + 0.2 * e.p.y + 0.9 * e.p.z;
        a > G && ((G = a), (H = t));
      });
      let O = T[H],
        U = R(0.8 * O.s, O.mat),
        Y = O.p.clone().multiplyScalar(0.8),
        W = 0.8 * O.s,
        X = [
          [0, Y.x, Y.y, Y.z, W],
          [1, 0, 0, 2.4, 0.6],
          [1.5, 0, 0, 2.4, 0.6],
          [2.5, 0, 0, -2.6, 0.5],
          [3, 0, -0.62, 0, 0.4],
          [4, 0, -0.62, 0, 0.4],
        ],
        _ = h(7),
        q = T.filter((e, t) => t !== H);
      for (let e = q.length - 1; e > 0; e--) {
        let t = Math.floor(_() * (e + 1));
        [q[e], q[t]] = [q[t], q[e]];
      }
      let Z = (e, t, a) => {
          let r = Math.hypot(e.x, e.y) || 0.001,
            o = t + 0.55 * r;
          return new THREE.Vector3((e.x / r) * o, (e.y / r) * o, e.z - a);
        },
        V = [
          [-1, -1],
          [0, -1],
          [1, -1],
          [1, 0],
          [1, 1],
          [0, 1],
          [-1, 1],
          [-1, 0],
        ],
        K = q.map((e, t) => {
          let a,
            r,
            o,
            n,
            i = R(0.8 * e.s, e.mat),
            s = e.p.clone().multiplyScalar(0.8),
            d = 0.8 * e.s;
          if (t < 12) {
            let e = (t / 12) * Math.PI * 2;
            ((a = new THREE.Vector3(1.5 * Math.cos(e), 1.5 * Math.sin(e), 0)),
              (r = 0.55));
          } else ((a = Z(s, 2.7, 0.8)), (r = 0.8 * d));
          if (t < 32) {
            let [e, a] = V[7 & t];
            ((o = new THREE.Vector3(0.75 * e, 0.75 * a, 1.4 - (t >> 3) * 1.1)),
              (n = 0.55));
          } else ((o = Z(s, 2.4, 1.2)), (n = 0.7 * d));
          let c = t % 7,
            h = Math.floor(t / 7);
          return {
            mesh: i,
            pos: [
              s,
              a,
              o,
              new THREE.Vector3((c - 3) * 0.75, -1.2, (h - 3) * 0.75),
            ],
            size: [d, r, n, 0.72],
            ring: t < 32 ? t >> 3 : -1,
            gate: t < 12,
            rim: 0 === c || 6 === c || 0 === h || 6 === h,
          };
        }),
        Q = new THREE.Color(m),
        $ = new THREE.Color("#ffc266"),
        J = 1,
        ee = null,
        et = new THREE.Color(),
        ea = (e, t, a, r, o) => (
          e.emissive
            .copy(Q)
            .lerp($, o)
            .multiplyScalar(t + r),
          a > 0 && e.emissive.add(et.copy(p).multiplyScalar(a)),
          Math.min(1, (t + r) * 2 + 1.2 * a)
        ),
        er = () => {
          (o.setSize(window.innerWidth, window.innerHeight, !1),
            (g.aspect = window.innerWidth / window.innerHeight),
            g.updateProjectionMatrix());
        };
      (er(), window.addEventListener("resize", er));
      let eo = 0,
        en = 0,
        el = (e) => {
          ((eo = e.clientX / window.innerWidth - 0.5),
            (en = e.clientY / window.innerHeight - 0.5));
        };
      window.addEventListener("pointermove", el);
      let ei = 0,
        es = 0,
        ed = 0,
        ec = !1,
        eh = new THREE.Vector3();
      w.scale.setScalar(0.85);
      let ep = () => {
        ei = requestAnimationFrame(ep);
        const section = document.querySelector("#forge");
        const start = section
          ? section.getBoundingClientRect().top + window.scrollY
          : window.innerHeight * 3;
        const duration = section
          ? section.offsetHeight - window.innerHeight
          : window.innerHeight * 3;
        const end = start + duration;
        let t = {
          f: Math.max(
            0,
            Math.min(1, (window.scrollY - start) / Math.max(1, duration)),
          ),
          after: Math.max(
            0,
            Math.min(1, (window.scrollY - end) / window.innerHeight),
          ),
          on: !document.hidden,
        };
        if (!1 === t.on) return;
        let a = t.after || 0;
        if (a >= 0.96) {
          ec || ((o.shadowMap.autoUpdate = !1), o.render(n, g), (ec = !0));
          let t =
            !e.classList.contains("swarm-bg-target") ||
            e.classList.contains("swarm-revealed");
          e.style.opacity = t ? "".concat(1 - 0.85 * a) : "0";
          return;
        }
        (ec && ((o.shadowMap.autoUpdate = !0), (ec = !1)), r || (es += 0.016));
        let l = (0, s.YD)();
        l !== ee &&
          ((e) => {
            ee = e;
            let t = (0, s.g4)(e),
              a = (0, s.yY)(e),
              r = getComputedStyle(document.documentElement)
                .getPropertyValue("--hot")
                .trim();
            (Q.set(/^#[0-9a-f]{6}$/i.test(r) ? r : m),
              S.color.copy(Q),
              $.set(a.tier.Gold),
              (J = t ? 0.72 : 1),
              (E.opacity = t ? 0.38 : 0.2),
              (x.intensity = (t ? 0.7 : 0.95) * 2),
              (o.toneMappingExposure = t ? 1 : 1.1));
          })(l);
        let i = t.f || 0,
          h = window.innerWidth < 860,
          p = d(5 * i - 0.5, 0, 4),
          u = Math.min(Math.floor(p), 3),
          f = Math.min(u + 1, 3),
          b = c(p - u),
          C = 3 === u ? 1 : 3 === f ? b : 0,
          F = 1 - c(d(1.8 * p));
        if (!r) {
          ed += 0.0035 * F;
          for (let e = 0; e < 700; e++)
            ((y[3 * e + 1] += v[e]), y[3 * e + 1] > 6 && (y[3 * e + 1] = -6));
          A.attributes.position.needsUpdate = !0;
        }
        (w.scale.setScalar(w.scale.x + ((h ? 0.6 : 0.85) - w.scale.x) * 0.08),
          (w.position.x += (2.2 * !h - w.position.x) * 0.08));
        let D = 0.09 * Math.sin(0.9 * es) * F;
        w.position.y += (1.9 * !!h + D - w.position.y) * 0.08;
        let M = -0.66 + 0.2 * d(p);
        ((w.rotation.y = M + (ed + 0.1 * Math.sin(0.25 * es)) * F + 0.2 * eo),
          (w.rotation.x =
            0.1 +
            0.04 * Math.sin(0.4 * es) * F +
            0.12 * en +
            0.4 * c(d(p - 2))));
        let B = 0;
        for (; B < X.length - 2 && p > X[B + 1][0];) B++;
        let k = X[B],
          P = X[B + 1],
          N = c(d((p - k[0]) / (P[0] - k[0]))),
          R = (e) => k[e] + (P[e] - k[e]) * N,
          j = R(3);
        (U.position.set(R(1), R(2), j), U.scale.setScalar(R(4)));
        let I = d(p - 2.6),
          L = Math.sin(2.8 * es) * (0.12 + 0.08 * F),
          T = ea(U.material, 0.45 + L, 0, 0, I);
        U.material.color
          .setRGB(1, 1, 1)
          .lerp($, 0.35 * I)
          .multiplyScalar(J * (1 - 0.8 * T));
        let H = Math.max(0, 1 - Math.abs(p - 1)),
          G = d(p - 2.2),
          O = 1 - c(d((p - 2.5) / 0.5)),
          Y = c(d((p - 1.3) / 0.3));
        for (let e of K) {
          eh.lerpVectors(e.pos[u], e.pos[f], b);
          let t = e.size[u] + (e.size[f] - e.size[u]) * b,
            a = e.rim ? 1 + 0.9 * C : 1;
          (e.mesh.position.set(eh.x, eh.y + ((a - 1) * t) / 2, eh.z),
            e.mesh.scale.set(t, t * a, t));
          let r =
              e.ring >= 0 ? d((1.4 - 1.1 * e.ring + 0.3 - j) * 2.2) * O * Y : 0,
            o = ea(
              e.mesh.material,
              e.gate ? 0.14 * H : 0,
              0.6 * r,
              e.rim ? 0.1 * G : 0,
              0,
            );
          e.mesh.material.color.setScalar(J * (1 - 0.7 * o));
        }
        let W = c(d(p - 3));
        for (let e of z) {
          let t = (0.25 * es + e.index / 16) % 1,
            a = e.home.y + 0.12 * Math.sin(es * e.speed + e.phase),
            o = 1.6 + 5 * t,
            n = -0.5 + 0.4 * Math.sin(1.7 * e.index) + 0.3 * t,
            l = ((e.index % 4) - 1.5) * 0.5;
          (e.mesh.position.set(
            e.home.x + (o - e.home.x) * W,
            a + (n - a) * W,
            e.home.z + (l - e.home.z) * W,
          ),
            r || (e.mesh.rotation.y += 0.0015));
          let i = ea(e.mesh.material, 0, 0, 0.3 * W, 1);
          e.mesh.material.color
            .setRGB(1, 1, 1)
            .lerp($, 0.35 * W)
            .multiplyScalar(J * (1 - 0.5 * i));
        }
        let _ =
          !e.classList.contains("swarm-bg-target") ||
          e.classList.contains("swarm-revealed");
        ((e.style.opacity = _ ? "".concat(1 - 0.85 * a) : "0"), o.render(n, g));
      };
      return (
        ep(),
        () => {
          (cancelAnimationFrame(ei),
            window.removeEventListener("resize", er),
            window.removeEventListener("pointermove", el),
            N.forEach((e) => e.dispose()),
            k.forEach((e) => e.dispose()),
            B.forEach((e) => e.dispose()),
            E.dispose(),
            P.dispose(),
            C.dispose(),
            A.dispose(),
            S.dispose(),
            o.dispose());
        }
      );
    }, [a]),
    (
      <canvas
        id="gl"
        ref={t}
        className="swarm-bg-target swarm-revealed"
        aria-hidden="true"
      />
    )
  );
}
