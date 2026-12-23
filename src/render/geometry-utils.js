/**
 * render/geometry-utils
 * mergeGeometries / mergeAttributes (BufferGeometryUtils copy).
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
export function mergeGeometries(o, e = !1) {
  let t = o[0].index !== null,
    i = new Set(Object.keys(o[0].attributes)),
    n = new Set(Object.keys(o[0].morphAttributes)),
    s = {},
    r = {},
    a = o[0].morphTargetsRelative,
    m = new THREE.BufferGeometry(),
    u = 0;
  for (let c = 0; c < o.length; ++c) {
    let l = o[c],
      f = 0;
    if (t !== (l.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            c +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      );
    for (let h in l.attributes) {
      if (!i.has(h))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              c +
              '. All geometries must have compatible attributes; make sure "' +
              h +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (s[h] === void 0 && (s[h] = []), s[h].push(l.attributes[h]), f++);
    }
    if (f !== i.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            c +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      );
    if (a !== l.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            c +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      );
    for (let h in l.morphAttributes) {
      if (!n.has(h))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              c +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        );
      (r[h] === void 0 && (r[h] = []), r[h].push(l.morphAttributes[h]));
    }
    if (e) {
      let h;
      if (t) h = l.index.count;
      else if (l.attributes.position !== void 0) h = l.attributes.position.count;
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              c +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        );
      (m.addGroup(u, h, c), (u += h));
    }
  }
  if (t) {
    let c = 0,
      l = [];
    for (let f = 0; f < o.length; ++f) {
      let h = o[f].index;
      for (let x = 0; x < h.count; ++x) l.push(h.getX(x) + c);
      c += o[f].attributes.position.count;
    }
    m.setIndex(l);
  }
  for (let c in s) {
    let l = mergeAttributes(s[c]);
    if (!l)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
            c +
            " attribute.",
        ),
        null
      );
    m.setAttribute(c, l);
  }
  for (let c in r) {
    let l = r[c][0].length;
    if (l === 0) break;
    ((m.morphAttributes = m.morphAttributes || {}), (m.morphAttributes[c] = []));
    for (let f = 0; f < l; ++f) {
      let h = [];
      for (let M = 0; M < r[c].length; ++M) h.push(r[c][M][f]);
      let x = mergeAttributes(h);
      if (!x)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
              c +
              " morphAttribute.",
          ),
          null
        );
      m.morphAttributes[c].push(x);
    }
  }
  return m;
}
function mergeAttributes(o) {
  let e,
    t,
    i,
    n = -1,
    s = 0;
  for (let u = 0; u < o.length; ++u) {
    let c = o[u];
    if ((e === void 0 && (e = c.array.constructor), e !== c.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      );
    if ((t === void 0 && (t = c.itemSize), t !== c.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      );
    if ((i === void 0 && (i = c.normalized), i !== c.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      );
    if ((n === -1 && (n = c.gpuType), n !== c.gpuType))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
        ),
        null
      );
    s += c.count * t;
  }
  let r = new e(s),
    a = new THREE.BufferAttribute(r, t, i),
    m = 0;
  for (let u = 0; u < o.length; ++u) {
    let c = o[u];
    if (c.isInterleavedBufferAttribute) {
      let l = m / t;
      for (let f = 0, h = c.count; f < h; f++)
        for (let x = 0; x < t; x++) {
          let M = c.getComponent(f, x);
          a.setComponent(f + l, x, M);
        }
    } else r.set(c.array, m);
    m += c.count * t;
  }
  return (n !== void 0 && (a.gpuType = n), a);
}
