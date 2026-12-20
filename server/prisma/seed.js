import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import pg from "pg";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

for (const envPath of [
  path.resolve(__dirname, "../.env"),
  path.resolve(__dirname, "../../.env"),
]) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

const pool = new pg.Pool(
  process.env.DATABASE_URL
    ? { connectionString: process.env.DATABASE_URL }
    : {
        host: process.env.PGHOST || "localhost",
        port: Number(process.env.PGPORT) || 5432,
        database: process.env.PGDATABASE || "math3d",
        user: process.env.PGUSER || "postgres",
        password: process.env.PGPASSWORD ?? "",
      }
);

const TOPICS = [
  {
    slug: "multivariable-calculus",
    name: "Multivariable Calculus",
    description: "Explore 3D surfaces z = f(x, y), waves, gradients, and critical points.",
  },
  {
    slug: "analytic-geometry",
    name: "3D Analytic Geometry",
    description: "Visualize paraboloids, saddles, Gaussian bells, and symmetry.",
  },
  {
    slug: "linear-algebra",
    name: "Linear Algebra",
    description: "Inspect 3D basis vectors, linear transformations, shear, and determinants.",
  },
  {
    slug: "conic-sections",
    name: "Conic Sections (3D)",
    description: "Explore 3D cones, paraboloids, circular bowls, ellipsoids, hyperboloids, and shifted conics.",
  },
];

const PRESETS = [
  {
    topicSlug: "multivariable-calculus",
    title: "Standing Ripple Wave",
    mode: "surface",
    formula: "z = a · sin(b · x) · cos(b · y)",
    expr: "a * Math.sin(b * x) * Math.cos(b * y)",
    params: { a: 1.5, b: 1.2, c: 0 },
    steps: [
      "Step 1: x and y are horizontal grid coordinates across the domain [-4, 4].",
      "Step 2: a controls vertical amplitude — doubling a doubles peak height.",
      "Step 3: b controls spatial frequency — larger b packs ripples more tightly.",
      "Step 4: Nodal lines appear wherever sin(b·x) = 0 or cos(b·y) = 0.",
    ],
    problems: [
      {
        prompt: "When a = 2 and b = 1, what is the max height z?",
        hint: "sin and cos each have a max of 1.",
        answer: "2",
      },
      {
        prompt: "At (x, y) = (0, 0), what is the value of z for any a and b?",
        hint: "Evaluate sin(0) first.",
        answer: "0",
      },
    ],
  },
  {
    topicSlug: "multivariable-calculus",
    title: "Circular Sinc Wave",
    mode: "surface",
    formula: "z = a · sin(b · √(x² + y²)) / (0.6 + √(x² + y²)) + c",
    expr: "a * Math.sin(b * Math.hypot(x, y)) / (0.6 + Math.hypot(x, y)) + c",
    params: { a: 2.4, b: 2.0, c: 0 },
    steps: [
      "Step 1: Compute radial distance r = √(x² + y²) from the origin.",
      "Step 2: sin(b · r) creates concentric circular ripples radiating outward.",
      "Step 3: Dividing by (0.6 + r) dampens amplitude as distance grows.",
      "Step 4: c shifts the entire surface vertically without changing its shape.",
    ],
    problems: [
      {
        prompt: "At the origin (0, 0) with c = 1, what is z?",
        hint: "sin(0) = 0, so the fraction disappears leaving only c.",
        answer: "1",
      },
    ],
  },
  {
    topicSlug: "analytic-geometry",
    title: "Hyperbolic Saddle",
    mode: "surface",
    formula: "z = a · (x² − y²) / 6 + c",
    expr: "a * (x * x - y * y) / 6 + c",
    params: { a: 1.5, b: 1.0, c: 0 },
    steps: [
      "Step 1: Along the x-axis (y = 0), z = (a/6)x² curves upward like a parabola.",
      "Step 2: Along the y-axis (x = 0), z = -(a/6)y² curves downward.",
      "Step 3: At (0, 0), both partial derivatives ∂z/∂x and ∂z/∂y vanish.",
      "Step 4: Because curvatures have opposite signs, (0, 0) is a saddle point.",
    ],
    problems: [
      {
        prompt: "With a = 1.5 and c = 0, what is z when x = 2 and y = 2?",
        hint: "Notice that x² - y² = 0 whenever |x| = |y|.",
        answer: "0",
      },
      {
        prompt: "With a = 3 and c = 0, what is z at (x, y) = (2, 0)?",
        hint: "Plug in z = 3 · (4 - 0) / 6.",
        answer: "2",
      },
    ],
  },
  {
    topicSlug: "analytic-geometry",
    title: "Gaussian Bell Surface",
    mode: "surface",
    formula: "z = a · exp(−b · (x² + y²) / 8) + c",
    expr: "a * Math.exp(-Math.max(0.05, b) * (x * x + y * y) / 8) + c",
    params: { a: 2.5, b: 1.4, c: -0.5 },
    steps: [
      "Step 1: x² + y² = r² makes the surface radially symmetric around the z-axis.",
      "Step 2: The negative exponent forces rapid decay toward z = c far from the origin.",
      "Step 3: a sets the peak height relative to the horizontal asymptote c.",
      "Step 4: b controls sharpness — larger b narrows the bell into a tighter spike.",
    ],
    problems: [
      {
        prompt: "At (0, 0) with a = 2.5 and c = -0.5, what is the peak height z?",
        hint: "exp(0) = 1, so z = a + c.",
        answer: "2",
      },
    ],
  },
  {
    topicSlug: "linear-algebra",
    title: "Scale & Stretch Basis",
    mode: "vector",
    formula: "M = diag(a, b, 1 + 0.5·c)  ·  [î, ĵ, k̂]",
    expr: "scale",
    params: { a: 1.6, b: 1.2, c: 0.4 },
    steps: [
      "Step 1: The three unit basis vectors î (coral), ĵ (violet), k̂ (cyan) form a unit cube.",
      "Step 2: Parameter a scales î along the X axis; negative a flips orientation.",
      "Step 3: Parameter b scales ĵ along the Y axis, stretching height.",
      "Step 4: Determinant det(M) equals the signed volume of the transformed cube.",
    ],
    problems: [
      {
        prompt: "If a = 2, b = 3, and c = 0 (so k̂ scale is 1), what is det(M)?",
        hint: "For a diagonal matrix, multiply the three diagonal entries.",
        answer: "6",
      },
      {
        prompt: "What is the volume of a transformed cube when any diagonal entry is 0?",
        hint: "The cube collapses into a flat plane or line.",
        answer: "0",
      },
    ],
  },
  {
    topicSlug: "linear-algebra",
    title: "Shear & Rotation Space",
    mode: "vector",
    formula: "M = Rᵧ(c) · Shear(a, b)",
    expr: "shear",
    params: { a: 0.8, b: 0.5, c: 0.4 },
    steps: [
      "Step 1: Shear parameter a tilts vertical ĵ vectors sideways along X.",
      "Step 2: Parameter b shears k̂ along the X/Y diagonal plane.",
      "Step 3: Parameter c rotates the entire transformed frame around the vertical Y axis.",
      "Step 4: Notice that pure shear and rotation preserve volume: det(M) stays 1.",
    ],
    problems: [
      {
        prompt: "What is the determinant det(M) of a pure 3D rotation or shear matrix?",
        hint: "Pure shears and rotations preserve volume and orientation.",
        answer: "1",
      },
    ],
  },
  {
    topicSlug: "conic-sections",
    title: "3D Cone (Conic Sections)",
    mode: "surface",
    formula: "z = a · √(x² + (b·y)²) + c",
    expr: "a * Math.hypot(x, b * y) + c",
    params: { a: 0.9, b: 1.0, c: -1.5 },
    steps: [
      "Step 1: A cone z = a·√(x² + y²) generates all conic sections when sliced by a plane.",
      "Step 2: Horizontal slices (z = const) produce Circles (b = 1) or Ellipses (b ≠ 1).",
      "Step 3: Tilted slices parallel to the cone slope produce Parabolas.",
      "Step 4: Vertical slices miss the apex and produce Hyperbolas.",
    ],
    problems: [
      {
        prompt: "With a = 1, b = 1, c = 0, what is z at (x, y) = (3, 4)?",
        hint: "Use the 3-4-5 right triangle: √(3² + 4²).",
        answer: "5",
      },
    ],
  },
  {
    topicSlug: "conic-sections",
    title: "3D Paraboloid (Parabola)",
    mode: "surface",
    formula: "z = a · (x² + (b·y)²) / 5 + c",
    expr: "a * (x * x + (b * y) * (b * y)) / 5 + c",
    params: { a: 1.2, b: 1.0, c: -1.5 },
    steps: [
      "Step 1: Every vertical cross-section (y = const or x = const) is a Parabola.",
      "Step 2: Rotating a parabola around its symmetry axis forms a circular paraboloid.",
      "Step 3: Parameter b stretches the y-direction into an elliptic paraboloid.",
      "Step 4: Parabolic dishes focus parallel incoming rays to one focal point.",
    ],
    problems: [
      {
        prompt: "With a = 1.2, b = 1, c = -1.5, what is the minimum height z at (0, 0)?",
        hint: "Plug x = 0, y = 0 into the formula.",
        answer: "-1.5",
      },
    ],
  },
  {
    topicSlug: "conic-sections",
    title: "3D Hemisphere (Circle)",
    mode: "surface",
    formula: "z = c + a · √(max(0, 9 − x² − y²))",
    expr: "c + a * Math.sqrt(Math.max(0, 9 - x * x - y * y))",
    params: { a: 0.9, b: 1.0, c: -1.0 },
    steps: [
      "Step 1: The base x² + y² = 9 forms a Circle of radius r = 3.",
      "Step 2: Horizontal level curves at any height z > c are concentric Circles.",
      "Step 3: Outside x² + y² > 9, max(0, ...) clamps height smoothly to z = c.",
      "Step 4: Parameter a scales the dome height; negative a inverts it into a bowl.",
    ],
    problems: [
      {
        prompt: "What is the radius r of the circular base x² + y² = 9?",
        hint: "r² = 9, take the positive square root.",
        answer: "3",
      },
    ],
  },
  {
    topicSlug: "conic-sections",
    title: "3D Ellipsoid Dome (Ellipse)",
    mode: "surface",
    formula: "z = c + √(max(0, 6 − (x/a)² − (y/b)²))",
    expr: "c + Math.sqrt(Math.max(0, 6 - (x / Math.max(0.4, a)) ** 2 - (y / Math.max(0.4, b)) ** 2))",
    params: { a: 1.6, b: 1.0, c: -0.8 },
    steps: [
      "Step 1: Horizontal slices satisfy (x/a)² + (y/b)² = const, forming Ellipses.",
      "Step 2: Parameter a controls semi-axis along X; b controls semi-axis along Y.",
      "Step 3: When a = b, the elliptical cross-sections become circular.",
      "Step 4: Peak height at (0, 0) equals c + √6 ≈ c + 2.45.",
    ],
    problems: [],
  },
  {
    topicSlug: "conic-sections",
    title: "3D Hyperboloid Sheet (Hyperbola)",
    mode: "surface",
    formula: "z = c + a · (√(1 + x²/3 − (b·y)²/5) − 1)",
    expr: "c + a * (Math.hypot(1, x / 1.8) - Math.hypot(0.6, b * y / 2.2))",
    params: { a: 1.6, b: 1.1, c: 0.0 },
    steps: [
      "Step 1: Combines opposing curvatures in x and y to trace hyperbolic cross-sections.",
      "Step 2: Level contours z = const form Hyperbolas opening along X or Y.",
      "Step 3: Parameter a amplifies vertical relief; b controls the y-branch steepness.",
      "Step 4: Notice the saddle-like transition near the origin.",
    ],
    problems: [],
  },
  {
    topicSlug: "conic-sections",
    title: "3D Shifted Conic Paraboloid",
    mode: "surface",
    formula: "z = a · ((x − c)² + (y − 1)²) / 5 + b − 2",
    expr: "a * ((x - c) * (x - c) + (y - 1) * (y - 1)) / 5 + b - 2",
    params: { a: 1.1, b: 0.8, c: 1.4 },
    steps: [
      "Step 1: Replacing x with (x − c) and y with (y − 1) translates the vertex to (c, 1).",
      "Step 2: Every horizontal level curve is a Shifted Circle centered at (c, 1).",
      "Step 3: Drag slider c to watch the entire 3D conic paraboloid glide along X.",
      "Step 4: Completing the square in 3D reveals the shifted center directly.",
    ],
    problems: [
      {
        prompt: "With c = 1.4, at what (x, y) coordinates does the shifted vertex sit?",
        hint: "Set (x - c) = 0 and (y - 1) = 0.",
        answer: "(1.4, 1)",
      },
    ],
  },
];

async function main() {
  const initSql = fs.readFileSync(path.resolve(__dirname, "../db/init.sql"), "utf8");
  await pool.query(initSql);

  const topicIds = new Map();
  for (const topic of TOPICS) {
    const { rows } = await pool.query(
      `INSERT INTO topics (slug, name, description)
       VALUES ($1, $2, $3)
       ON CONFLICT (slug) DO UPDATE
         SET name = EXCLUDED.name,
             description = EXCLUDED.description
       RETURNING id`,
      [topic.slug, topic.name, topic.description]
    );
    topicIds.set(topic.slug, rows[0].id);
  }

  let addedPresets = 0;
  let addedProblems = 0;

  for (const preset of PRESETS) {
    const topicId = topicIds.get(preset.topicSlug);
    const existing = await pool.query(
      `SELECT id FROM math_presets WHERE title = $1 AND is_custom = FALSE LIMIT 1`,
      [preset.title]
    );

    let presetId;
    if (existing.rows.length) {
      presetId = existing.rows[0].id;
    } else {
      const inserted = await pool.query(
        `INSERT INTO math_presets (title, mode, formula, expr, params, steps, is_custom, topic_id)
         VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb, FALSE, $7)
         RETURNING id`,
        [
          preset.title,
          preset.mode,
          preset.formula,
          preset.expr,
          JSON.stringify(preset.params),
          JSON.stringify(preset.steps),
          topicId,
        ]
      );
      presetId = inserted.rows[0].id;
      addedPresets += 1;
    }

    for (const prob of preset.problems) {
      const existingProb = await pool.query(
        `SELECT id FROM practice_problems WHERE preset_id = $1 AND prompt = $2 LIMIT 1`,
        [presetId, prob.prompt]
      );
      if (!existingProb.rows.length) {
        await pool.query(
          `INSERT INTO practice_problems (prompt, hint, answer, solved, preset_id)
           VALUES ($1, $2, $3, FALSE, $4)`,
          [prob.prompt, prob.hint, prob.answer, presetId]
        );
        addedProblems += 1;
      }
    }
  }

  console.log(
    `Seed complete: ${TOPICS.length} topics ensured, ${addedPresets} new presets, ${addedProblems} new problems.`
  );
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await pool.end();
  });
