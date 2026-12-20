import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pg from "pg";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load local env files in non-Vercel environments regardless of working directory
if (!process.env.VERCEL) {
    for (const envPath of [
        path.resolve(__dirname, "../.env.local"),
        path.resolve(__dirname, "../.env"),
        path.resolve(__dirname, "../../.env.local"),
        path.resolve(__dirname, "../../.env"),
    ]) {
        if (fs.existsSync(envPath)) {
            dotenv.config({ path: envPath });
        }
    }
}

const { Pool } = pg;
const app = express();
const PORT = Number(process.env.PORT) || 4000;

function shouldUseSsl(connectionString) {
    if (!connectionString) return false;
    if (process.env.PGSSLMODE === "disable") return false;
    if (/sslmode=require/i.test(connectionString)) return true;
    return !/localhost|127\.0\.0\.1/i.test(connectionString);
}

const pool = new Pool(
    process.env.DATABASE_URL
        ? {
            connectionString: process.env.DATABASE_URL,
            ssl: shouldUseSsl(process.env.DATABASE_URL)
                ? { rejectUnauthorized: false }
                : undefined,
            max: process.env.VERCEL ? 3 : 10,
            idleTimeoutMillis: 10000,
            connectionTimeoutMillis: 10000,
        }
        : {
            host: process.env.PGHOST || "localhost",
            port: Number(process.env.PGPORT) || 5432,
            database: process.env.PGDATABASE || "math3d",
            user: process.env.PGUSER || "postgres",
            password: process.env.PGPASSWORD ?? "",
            max: process.env.VERCEL ? 3 : 10,
        }
);

pool.on("error", (err) => {
    console.error("Unexpected PostgreSQL pool error:", err);
});

function parseJsonField(value, fallback) {
    if (value == null) return fallback;
    if (typeof value !== "string") return value;
    try {
        return JSON.parse(value);
    } catch {
        return fallback;
    }
}

function parsePositiveId(raw) {
    const num = Number(raw);
    return Number.isInteger(num) && num > 0 ? num : null;
}

function normalizeParams(raw) {
    const source = raw && typeof raw === "object" ? raw : {};
    const a = Number(source.a);
    const b = Number(source.b);
    const c = Number(source.c);
    return {
        a: Number.isFinite(a) ? a : 1.5,
        b: Number.isFinite(b) ? b : 1.2,
        c: Number.isFinite(c) ? c : 0,
    };
}

function formatPreset(row, problems = []) {
    return {
        ...row,
        params: parseJsonField(row.params, { a: 1.5, b: 1.2, c: 0 }),
        steps: parseJsonField(row.steps, []),
        problems,
    };
}

function handlePgError(res, err, label) {
    console.error(`${label} failed:`, err);
    if (err.code === "23503") {
        return res.status(400).json({ error: "Referenced record does not exist", code: err.code });
    }
    if (err.code === "22P02") {
        return res.status(400).json({ error: "Invalid input syntax", code: err.code });
    }
    if (err.code === "23505") {
        return res.status(409).json({ error: "A record with that unique value already exists", code: err.code });
    }
    return res.status(500).json({ error: err.message, code: err.code, detail: err.detail });
}

const allowedOrigins = (process.env.CORS_ORIGIN || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

if (process.env.VERCEL_URL) {
    allowedOrigins.push(`https://${process.env.VERCEL_URL}`);
}
if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    allowedOrigins.push(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
}

function isOriginAllowed(origin) {
    if (!origin) return true;
    if (
        origin === "http://localhost:5173" ||
        origin === "http://127.0.0.1:5173" ||
        allowedOrigins.includes(origin) ||
        allowedOrigins.includes("*")
    ) {
        return true;
    }
    // Allow Vercel preview/production domains when no explicit CORS_ORIGIN restriction is set
    if (!process.env.CORS_ORIGIN && /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) {
        return true;
    }
    return false;
}

app.use(
    cors({
        origin(origin, callback) {
            if (isOriginAllowed(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        },
    })
);
app.use(express.json());
app.use("/api", (_req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
});

app.get("/api/health", async (_req, res) => {
    try {
        await pool.query("SELECT 1");
        res.json({ ok: true });
    } catch (err) {
        console.error("Health check failed:", err);
        res.status(500).json({ ok: false, error: err.message, code: err.code });
    }
});

// Topics with preset counts
app.get("/api/topics", async (_req, res) => {
    try {
        const { rows } = await pool.query(`
      SELECT t.*, COUNT(p.id)::int AS preset_count
      FROM topics t
      LEFT JOIN math_presets p ON p.topic_id = t.id
      GROUP BY t.id
      ORDER BY t.id ASC
    `);
        res.json(rows);
    } catch (err) {
        handlePgError(res, err, "GET /api/topics");
    }
});

// Presets CRUD
app.get("/api/presets", async (req, res) => {
    try {
        const topicIdFilter = req.query.topicId ? parsePositiveId(req.query.topicId) : null;
        if (req.query.topicId && !topicIdFilter) {
            return res.status(400).json({ error: "Invalid topicId query parameter" });
        }

        const { rows: presets } = await pool.query(
            topicIdFilter
                ? `
          SELECT p.*, t.name AS topic_title, t.slug AS topic_slug
          FROM math_presets p
          LEFT JOIN topics t ON t.id = p.topic_id
          WHERE p.topic_id = $1
          ORDER BY p.is_custom ASC, p.id ASC
        `
                : `
          SELECT p.*, t.name AS topic_title, t.slug AS topic_slug
          FROM math_presets p
          LEFT JOIN topics t ON t.id = p.topic_id
          ORDER BY p.is_custom ASC, p.id ASC
        `,
            topicIdFilter ? [topicIdFilter] : []
        );

        const { rows: problems } = await pool.query(
            "SELECT * FROM practice_problems ORDER BY id ASC"
        );

        const problemsByPreset = new Map();
        for (const prob of problems) {
            const key = prob.preset_id;
            if (!problemsByPreset.has(key)) {
                problemsByPreset.set(key, []);
            }
            problemsByPreset.get(key).push(prob);
        }

        res.json(presets.map((preset) => formatPreset(preset, problemsByPreset.get(preset.id) ?? [])));
    } catch (err) {
        handlePgError(res, err, "GET /api/presets");
    }
});

app.get("/api/presets/:id", async (req, res) => {
    try {
        const id = parsePositiveId(req.params.id);
        if (!id) return res.status(400).json({ error: "Invalid preset id" });

        const { rows } = await pool.query(
            `
      SELECT p.*, t.name AS topic_title, t.slug AS topic_slug
      FROM math_presets p
      LEFT JOIN topics t ON t.id = p.topic_id
      WHERE p.id = $1
      `,
            [id]
        );
        if (!rows.length) return res.status(404).json({ error: "Preset not found" });

        const { rows: problems } = await pool.query(
            "SELECT * FROM practice_problems WHERE preset_id = $1 ORDER BY id ASC",
            [id]
        );

        res.json(formatPreset(rows[0], problems));
    } catch (err) {
        handlePgError(res, err, "GET /api/presets/:id");
    }
});

app.post("/api/presets", async (req, res) => {
    try {
        const {
            title,
            mode = "surface",
            formula,
            expr,
            params,
            steps,
            topic_id,
        } = req.body ?? {};

        const cleanTitle = typeof title === "string" ? title.trim() : "";
        const cleanMode = mode === "vector" ? "vector" : "surface";
        const cleanFormula = typeof formula === "string" ? formula.trim() : "";
        const cleanExpr = typeof expr === "string" ? expr.trim() : "";
        const topicId = parsePositiveId(topic_id);

        if (!cleanTitle || !cleanFormula || !cleanExpr || !topicId) {
            return res.status(400).json({
                error: "title, formula, expr, and a valid positive integer topic_id are required",
            });
        }

        const cleanSteps = Array.isArray(steps)
            ? steps.map((s) => String(s).trim()).filter(Boolean)
            : [];

        const { rows } = await pool.query(
            `INSERT INTO math_presets (title, mode, formula, expr, params, steps, is_custom, topic_id)
       VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb, TRUE, $7)
       RETURNING *`,
            [
                cleanTitle,
                cleanMode,
                cleanFormula,
                cleanExpr,
                JSON.stringify(normalizeParams(params)),
                JSON.stringify(cleanSteps),
                topicId,
            ]
        );

        const { rows: topicRows } = await pool.query(
            "SELECT name AS topic_title, slug AS topic_slug FROM topics WHERE id = $1",
            [topicId]
        );

        res.status(201).json(
            formatPreset({ ...rows[0], ...(topicRows[0] ?? {}) }, [])
        );
    } catch (err) {
        handlePgError(res, err, "POST /api/presets");
    }
});

app.patch("/api/presets/:id", async (req, res) => {
    try {
        const id = parsePositiveId(req.params.id);
        if (!id) return res.status(400).json({ error: "Invalid preset id" });

        const existing = await pool.query("SELECT * FROM math_presets WHERE id = $1", [id]);
        if (!existing.rows.length) return res.status(404).json({ error: "Preset not found" });
        if (!existing.rows[0].is_custom) {
            return res.status(403).json({ error: "Built-in presets cannot be modified" });
        }

        const current = existing.rows[0];
        const body = req.body ?? {};
        const title = typeof body.title === "string" && body.title.trim() ? body.title.trim() : current.title;
        const mode = body.mode === "vector" || body.mode === "surface" ? body.mode : current.mode;
        const formula = typeof body.formula === "string" && body.formula.trim() ? body.formula.trim() : current.formula;
        const expr = typeof body.expr === "string" && body.expr.trim() ? body.expr.trim() : current.expr;
        const params = body.params ? normalizeParams(body.params) : parseJsonField(current.params, { a: 1.5, b: 1.2, c: 0 });
        const steps = Array.isArray(body.steps)
            ? body.steps.map((s) => String(s).trim()).filter(Boolean)
            : parseJsonField(current.steps, []);

        const { rows } = await pool.query(
            `UPDATE math_presets
       SET title = $1, mode = $2, formula = $3, expr = $4, params = $5::jsonb, steps = $6::jsonb
       WHERE id = $7
       RETURNING *`,
            [title, mode, formula, expr, JSON.stringify(params), JSON.stringify(steps), id]
        );

        const { rows: topicRows } = await pool.query(
            "SELECT name AS topic_title, slug AS topic_slug FROM topics WHERE id = $1",
            [rows[0].topic_id]
        );

        res.json(formatPreset({ ...rows[0], ...(topicRows[0] ?? {}) }, []));
    } catch (err) {
        handlePgError(res, err, "PATCH /api/presets/:id");
    }
});

app.delete("/api/presets/:id", async (req, res) => {
    try {
        const id = parsePositiveId(req.params.id);
        if (!id) return res.status(400).json({ error: "Invalid preset id" });

        const existing = await pool.query("SELECT id, is_custom FROM math_presets WHERE id = $1", [id]);
        if (!existing.rows.length) return res.status(404).json({ error: "Preset not found" });
        if (!existing.rows[0].is_custom) {
            return res.status(403).json({ error: "Built-in presets cannot be deleted" });
        }

        await pool.query("DELETE FROM math_presets WHERE id = $1", [id]);
        res.json({ deleted: true, id });
    } catch (err) {
        handlePgError(res, err, "DELETE /api/presets/:id");
    }
});

// Problems APIs
app.get("/api/problems", async (req, res) => {
    try {
        const presetIdFilter = req.query.presetId ? parsePositiveId(req.query.presetId) : null;
        const topicIdFilter = req.query.topicId ? parsePositiveId(req.query.topicId) : null;

        if (req.query.presetId && !presetIdFilter) {
            return res.status(400).json({ error: "Invalid presetId query parameter" });
        }
        if (req.query.topicId && !topicIdFilter) {
            return res.status(400).json({ error: "Invalid topicId query parameter" });
        }

        const conditions = [];
        const values = [];
        if (presetIdFilter) {
            values.push(presetIdFilter);
            conditions.push(`pr.preset_id = $${values.length}`);
        }
        if (topicIdFilter) {
            values.push(topicIdFilter);
            conditions.push(`p.topic_id = $${values.length}`);
        }

        const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
        const { rows } = await pool.query(
            `
      SELECT pr.*, p.title AS preset_title, p.mode AS preset_mode, p.formula AS preset_formula,
             t.id AS topic_id, t.name AS topic_title
      FROM practice_problems pr
      JOIN math_presets p ON p.id = pr.preset_id
      LEFT JOIN topics t ON t.id = p.topic_id
      ${whereClause}
      ORDER BY pr.id ASC
      `,
            values
        );

        res.json(rows);
    } catch (err) {
        handlePgError(res, err, "GET /api/problems");
    }
});

app.post("/api/problems/:id/check", async (req, res) => {
    try {
        const problemId = parsePositiveId(req.params.id);
        if (!problemId) return res.status(400).json({ error: "Invalid problem id" });

        const userAnswerRaw = req.body?.answer;
        if (userAnswerRaw == null || String(userAnswerRaw).trim() === "") {
            return res.status(400).json({ error: "Please enter an answer to check" });
        }

        const { rows } = await pool.query("SELECT * FROM practice_problems WHERE id = $1", [problemId]);
        if (!rows.length) return res.status(404).json({ error: "Problem not found" });

        const prob = rows[0];
        const submitted = String(userAnswerRaw).trim().toLowerCase();
        const expected = String(prob.answer).trim().toLowerCase();

        const subNum = Number(submitted);
        const expNum = Number(expected);
        const correct =
            submitted === expected ||
            (Number.isFinite(subNum) && Number.isFinite(expNum) && Math.abs(subNum - expNum) <= 0.01);

        let updated = prob;
        if (correct && !prob.solved) {
            const updateRes = await pool.query(
                "UPDATE practice_problems SET solved = TRUE WHERE id = $1 RETURNING *",
                [problemId]
            );
            updated = updateRes.rows[0];
        }

        res.json({
            correct,
            solved: updated.solved,
            problem: updated,
            ...(correct ? { answer: prob.answer } : {}),
        });
    } catch (err) {
        handlePgError(res, err, "POST /api/problems/:id/check");
    }
});

app.patch("/api/problems/:id/toggle", async (req, res) => {
    try {
        const problemId = parsePositiveId(req.params.id);
        if (!problemId) return res.status(400).json({ error: "Invalid problem id" });

        const { rows } = await pool.query(
            `UPDATE practice_problems
       SET solved = NOT COALESCE(solved, FALSE)
       WHERE id = $1
       RETURNING *`,
            [problemId]
        );

        if (!rows.length) return res.status(404).json({ error: "Problem not found" });
        res.json(rows[0]);
    } catch (err) {
        handlePgError(res, err, "PATCH /api/problems/:id/toggle");
    }
});

// Saved Workspaces & Notes CRUD
app.get("/api/workspaces", async (_req, res) => {
    try {
        const { rows } = await pool.query(`
      SELECT w.*, p.title AS preset_title, p.mode AS preset_mode, p.topic_id, t.name AS topic_title
      FROM saved_workspaces w
      JOIN math_presets p ON p.id = w.preset_id
      LEFT JOIN topics t ON t.id = p.topic_id
      ORDER BY w.updated_at DESC, w.id DESC
    `);

        res.json(
            rows.map((row) => ({
                ...row,
                params: parseJsonField(row.params, { a: 1.5, b: 1.2, c: 0 }),
            }))
        );
    } catch (err) {
        handlePgError(res, err, "GET /api/workspaces");
    }
});

app.post("/api/workspaces", async (req, res) => {
    try {
        const { name, notes = "", preset_id, params } = req.body ?? {};
        const cleanName = typeof name === "string" ? name.trim() : "";
        const presetId = parsePositiveId(preset_id);

        if (!cleanName || !presetId) {
            return res.status(400).json({ error: "name and a valid positive integer preset_id are required" });
        }

        const { rows } = await pool.query(
            `INSERT INTO saved_workspaces (name, notes, preset_id, params)
       VALUES ($1, $2, $3, $4::jsonb)
       RETURNING *`,
            [cleanName, typeof notes === "string" ? notes.trim() : "", presetId, JSON.stringify(normalizeParams(params))]
        );

        const { rows: metaRows } = await pool.query(
            `SELECT p.title AS preset_title, p.mode AS preset_mode, p.topic_id, t.name AS topic_title
       FROM math_presets p
       LEFT JOIN topics t ON t.id = p.topic_id
       WHERE p.id = $1`,
            [presetId]
        );

        res.status(201).json({
            ...rows[0],
            ...(metaRows[0] ?? {}),
            params: parseJsonField(rows[0].params, { a: 1.5, b: 1.2, c: 0 }),
        });
    } catch (err) {
        handlePgError(res, err, "POST /api/workspaces");
    }
});

app.patch("/api/workspaces/:id", async (req, res) => {
    try {
        const id = parsePositiveId(req.params.id);
        if (!id) return res.status(400).json({ error: "Invalid workspace id" });

        const existing = await pool.query("SELECT * FROM saved_workspaces WHERE id = $1", [id]);
        if (!existing.rows.length) return res.status(404).json({ error: "Workspace not found" });

        const current = existing.rows[0];
        const body = req.body ?? {};
        const name = typeof body.name === "string" && body.name.trim() ? body.name.trim() : current.name;
        const notes = typeof body.notes === "string" ? body.notes.trim() : current.notes;
        const params = body.params ? normalizeParams(body.params) : parseJsonField(current.params, { a: 1.5, b: 1.2, c: 0 });

        const { rows } = await pool.query(
            `UPDATE saved_workspaces
       SET name = $1, notes = $2, params = $3::jsonb, updated_at = NOW()
       WHERE id = $4
       RETURNING *`,
            [name, notes, JSON.stringify(params), id]
        );

        res.json({
            ...rows[0],
            params: parseJsonField(rows[0].params, { a: 1.5, b: 1.2, c: 0 }),
        });
    } catch (err) {
        handlePgError(res, err, "PATCH /api/workspaces/:id");
    }
});

app.delete("/api/workspaces/:id", async (req, res) => {
    try {
        const id = parsePositiveId(req.params.id);
        if (!id) return res.status(400).json({ error: "Invalid workspace id" });

        const { rowCount } = await pool.query("DELETE FROM saved_workspaces WHERE id = $1", [id]);
        if (!rowCount) return res.status(404).json({ error: "Workspace not found" });

        res.json({ deleted: true, id });
    } catch (err) {
        handlePgError(res, err, "DELETE /api/workspaces/:id");
    }
});

app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API route not found" });
});

app.use((err, _req, res, _next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ error: "Invalid JSON request body" });
    }
    if (err?.message === "Not allowed by CORS") {
        return res.status(403).json({ error: "Origin not allowed by CORS" });
    }
    console.error("Unhandled server error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
});

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

export default app;