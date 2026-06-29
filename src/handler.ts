import express from "express";
import bodyParser from "body-parser";
import fs from "fs";
import path from "path";

type InvokeRequest = {
  action: string;
  payload?: any;
};

const app = express();
app.use(bodyParser.json({ limit: "1mb" }));

// Utility: load templates synchronously (simple demo)
function loadTemplate(p: string) {
  const fp = path.join(__dirname, "templates", p);
  return fs.readFileSync(fp, "utf8");
}

// Core generators (minimal, extendable)
function generateNextSSRPage(route: string, dataSchema: any, personalization = false) {
  const tpl = loadTemplate("next/ssr.page.tsx.tpl");
  const content = tpl.replace(/__ROUTE__/g, route)
                     .replace(/__PERSONALIZATION_IMPORT__/g, personalization ? "import { getUserFromCookie } from '../../lib/auth';" : "")
                     .replace(/__PERSONALIZATION_HOOK__/g, personalization ? "  const user = await getUserFromCookie();\n  // use `user` to personalize\n" : "");
  const outPath = `app${route === "/" ? "/page" : route + "/page"}.tsx`.replace(/\/\//g, "/");
  return { path: outPath, content };
}

function generateNextEdgeRoute(route: string) {
  const tpl = loadTemplate("next/edge.route.ts.tpl");
  const content = tpl.replace(/__ROUTE__/g, route);
  const outPath = `pages/api${route}.ts`;
  return { path: outPath, content };
}

app.post("/invoke", async (req, res) => {
  const body: InvokeRequest = req.body;
  try {
    if (!body || !body.action) return res.status(400).json({ error: "action required" });

    if (body.action === "generatePage") {
      const { framework, pageType, route, dataSchema, personalization } = body.payload || {};
      if (framework !== "next") return res.status(400).json({ error: "only `next` framework implemented in this demo" });

      let file;
      if (pageType === "ssr") file = generateNextSSRPage(route || "/", dataSchema || {}, Boolean(personalization));
      else if (pageType === "edge") file = generateNextEdgeRoute(route || "/data");
      else return res.status(400).json({ error: "unsupported pageType in demo" });

      return res.json({
        files: [file],
        metadata: {
          framework,
          pageType,
          route,
          recommendedDeploy: "vercel",
          caching: pageType === "edge" ? "Cache-Control: no-cache, s-maxage=60, stale-while-revalidate=30" : "SSR: cache at CDN if static segments"
        }
      });
    }

    if (body.action === "generateDeployConfig") {
      const platform = (body.payload && body.payload.platform) || "vercel";
      if (platform === "vercel") {
        return res.json({ files: [{ path: "vercel.json", content: '{ "version": 2 }' }], note: "Use Vercel for edge and serverless adapters." });
      }
    }

    return res.status(400).json({ error: "unknown action" });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(PORT, () => console.log(`Skill handler listening on http://localhost:${PORT}/invoke`));
