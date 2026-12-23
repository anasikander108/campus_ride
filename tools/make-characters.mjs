// Turns the raw Quaternius characters into game-ready GLBs:
//  - keeps only Idle / Walk / Run
//  - bakes material colours into vertex colours and tags every vertex with a clothing region (_REGION)
//  - merges everything into ONE primitive with ONE material (1 draw call per character)
// Usage: node tools/make-characters.mjs <in.glb> <out.glb>
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { prune, dedup, resample, meshopt } from "@gltf-transform/functions";
import { MeshoptEncoder } from "meshoptimizer";

// region ids: 0 skin, 1 fixed colour, 2 hair, 3 main garment, 4 pants, 5 shoes, 6 garment shade, 7 hair shade,
// 8 socks, 9 hair base, 10 inner shirt (under a jacket), 11 light jacket
const REGION = { Skin: 0, Eyes: 1, Eyebrows: 1, Hair: 2, HairBase: 9, Hair2: 7, Shirt: 3, Shirt2: 6, Pants: 4, Shoes: 5, Socks: 8, Dress: 3, Jacket: 3, LightJacket: 11, TieTexture: 1, Details: 1 };
const KEEP = { _Idle: "Idle", _Walk: "Walk", _Run: "Run" };

// usage: node make-characters.mjs in.glb out.glb [Material=region ...]
const [, , inFile, outFile, ...overrides] = process.argv;
let noAnim = false;
for (const o of overrides) {
  if (o === "noanim") { noAnim = true; continue; }
  const [k, v] = o.split("=");
  REGION[k] = Number(v);
}
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const doc = await io.read(inFile);
const root = doc.getRoot();
const buffer = root.listBuffers()[0];

for (const a of root.listAnimations()) {
  const key = Object.keys(KEEP).find((k) => a.getName().endsWith(k));
  if (key && !noAnim) a.setName(KEEP[key]);
  else a.dispose();
}

const shared = doc.createMaterial("Character").setBaseColorFactor([1, 1, 1, 1]).setRoughnessFactor(0.85).setMetallicFactor(0);
for (const mesh of root.listMeshes()) {
  for (const prim of mesh.listPrimitives()) {
    const name = prim.getMaterial().getName();
    if (!(name in REGION)) throw new Error("unknown material " + name);
    const c = prim.getMaterial().getBaseColorFactor();
    const n = prim.getAttribute("POSITION").getCount();
    const col = new Float32Array(n * 3), reg = new Float32Array(n);
    for (let i = 0; i < n; i++) { col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2]; reg[i] = REGION[name]; }
    prim.setAttribute("COLOR_0", doc.createAccessor().setType("VEC3").setArray(col).setBuffer(buffer));
    prim.setAttribute("_REGION", doc.createAccessor().setType("SCALAR").setArray(reg).setBuffer(buffer));
    prim.setAttribute("TEXCOORD_0", null);
    prim.setMaterial(shared);
  }
}
// merge every primitive of the mesh into one (manual: gltf-transform's join skips skinned meshes)
const mesh0 = root.listMeshes()[0];
const prims = mesh0.listPrimitives();
const sems = prims[0].listSemantics();
const total = prims.reduce((s, p) => s + p.getAttribute("POSITION").getCount(), 0);
const merged = doc.createPrimitive().setMaterial(shared);
for (const sem of sems) {
  const first = prims[0].getAttribute(sem);
  const Arr = first.getArray().constructor, size = first.getElementSize();
  const out = new Arr(total * size);
  let off = 0;
  for (const p of prims) { const a = p.getAttribute(sem).getArray(); out.set(a, off); off += a.length; }
  merged.setAttribute(sem, doc.createAccessor().setType(first.getType()).setArray(out).setBuffer(buffer).setNormalized(first.getNormalized()));
}
const idxCount = prims.reduce((s, p) => s + p.getIndices().getCount(), 0);
const idx = new Uint32Array(idxCount);
let io2 = 0, vo = 0;
for (const p of prims) { const a = p.getIndices().getArray(); for (let i = 0; i < a.length; i++) idx[io2 + i] = a[i] + vo; io2 += a.length; vo += p.getAttribute("POSITION").getCount(); }
merged.setIndices(doc.createAccessor().setType("SCALAR").setArray(idx).setBuffer(buffer));
for (const p of prims) { mesh0.removePrimitive(p); p.dispose(); }
mesh0.addPrimitive(merged);
await MeshoptEncoder.ready;
await doc.transform(resample(), dedup(), prune(), meshopt({ encoder: MeshoptEncoder, level: "high" }));
await io.write(outFile, doc);
const m = doc.getRoot().listMeshes()[0];
console.log(outFile, "primitives:", m.listPrimitives().length, "tris:", m.listPrimitives().reduce((s, p) => s + p.getIndices().getCount() / 3, 0), "anims:", doc.getRoot().listAnimations().map((a) => a.getName()).join(","));
