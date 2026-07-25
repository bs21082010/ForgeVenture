import { WebsiteRequest, WebsiteResult } from "./types";
import { findIndustry, INDUSTRIES } from "./website-industries";
import { callOpenCodeAI } from "@/lib/opencode-bridge";

async function generateWebsiteWithAI(request: WebsiteRequest): Promise<WebsiteResult | null> {
  const systemPrompt = `You are an expert web developer. Generate a unique, polished HTML landing page based on the user's description.

Requirements:
- Single self-contained HTML file with embedded CSS and JavaScript
- Dark theme with gradient backgrounds, glassmorphism cards, floating animations
- Modern layout: nav bar, hero section, features/services grid, CTA, footer
- Responsive design with media queries
- Smooth animations and hover effects
- No placeholders, no external dependencies beyond CDN fonts/ icons
- Real content relevant to the business description — not generic lorem ipsum
- Color scheme should match the industry: dark bg (#0a0a1a range), accent colors, white/gray text

Return ONLY valid JSON: {"code":"complete HTML document","preview":"<div>inline preview HTML</div>","title":"Business Name","techStack":["HTML5","CSS3","JavaScript"],"deploymentSteps":["Save as index.html","Deploy to any static host"]}`;

  const userPrompt = `Create a landing page for: "${request.prompt}". Framework: ${request.framework || "HTML"}. Make it unique, visually stunning, and ready for production. Return ONLY valid JSON.`;

  try {
    const text = await callOpenCodeAI(systemPrompt, userPrompt, 4096);
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const result = JSON.parse(jsonMatch[0]) as WebsiteResult;
    if (!result.code || !result.title) return null;
    return result;
  } catch (err) {
    console.error("AI website generation failed:", err);
    return null;
  }
}

function generateLandingPage(request: WebsiteRequest): WebsiteResult {
  const p = request.prompt.toLowerCase();
  const orig = request.prompt;
  const ind = findIndustry(p);

  const nameCaptured = orig.match(/(?:called|named)\s+["']?([A-Z][a-zA-Z0-9]+(?:\s+[A-Z][a-zA-Z0-9]+)?)["']?/);
  const brandAfterKeywords = orig.match(/(?:startup|company|business|brand|agency|platform|studio|service)\s+(?:called\s+|named\s+)?["']?([A-Z][a-zA-Z0-9]+(?:\s+[A-Z][a-zA-Z0-9]+)?)["']?/);
  const brandAfterFor = orig.match(/(?:for\s+["']?|as\s+["']?)([A-Z][a-zA-Z0-9]+(?:\s+[A-Z][a-zA-Z0-9]+)?)/);
  const title = nameCaptured?.[1] || brandAfterKeywords?.[1] || (brandAfterFor?.[1] && !["My","A","An","The","Your","Our","This"].includes(brandAfterFor[1]) ? brandAfterFor[1] : null) || ind.name;

  function accentColor(a: string): string {
    const colors: Record<string, string> = {
      orange: '#ff8c42', purple: '#8b5cf6', indigo: '#6366f1', rose: '#f43f5e',
      cyan: '#06b6d4', emerald: '#10b981', teal: '#14b8a6', blue: '#3b82f6',
      pink: '#ec4899', yellow: '#eab308', green: '#22c55e',
    };
    return colors[a] || '#3b82f6';
  }

  const c = ind;
  const accent = accentColor(c.accent);

  const features = c.features.slice(0, 3);
  const pages = c.pages;

  const code = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Segoe UI',system-ui,-apple-system,sans-serif;background:${c.heroBg};color:#fff;overflow-x:hidden}
a{text-decoration:none;color:inherit}
.hero{min-height:100vh;background:linear-gradient(135deg,${c.heroBg},${c.cardBg});position:relative;overflow:hidden}
.hero::before{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle at 30% 50%,${accent}22,transparent 70%);animation:pulse 8s ease-in-out infinite}
@keyframes pulse{0%,100%{transform:scale(1) rotate(0deg)}50%{transform:scale(1.1) rotate(3deg)}}
nav{position:fixed;top:0;width:100%;z-index:100;padding:1rem 2rem;backdrop-filter:blur(20px);background:rgba(0,0,0,.3);border-bottom:1px solid rgba(255,255,255,.05)}
.nav-inner{max-width:1200px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
.logo{font-size:1.5rem;font-weight:800;background:linear-gradient(135deg,${accent},${accent}cc);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-links{display:flex;gap:2rem;list-style:none}
.nav-links a{color:rgba(255,255,255,.6);font-size:.9rem;font-weight:500;transition:color .3s}
.nav-links a:hover{color:#fff}
.hero-content{position:relative;z-index:1;max-width:1200px;margin:0 auto;padding:8rem 2rem 4rem;display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;min-height:100vh}
.hero-text h1{font-size:4rem;font-weight:800;line-height:1.1;margin-bottom:1.5rem;background:linear-gradient(135deg,#fff,rgba(255,255,255,.6));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero-text p{font-size:1.2rem;color:${c.textMuted};line-height:1.7;margin-bottom:2.5rem;max-width:540px}
.btn{display:inline-block;padding:1rem 2.5rem;border-radius:12px;font-weight:600;font-size:1rem;transition:all .3s;border:none;cursor:pointer}
.btn-primary{background:linear-gradient(135deg,${accent},${accent}cc);color:#fff;box-shadow:0 4px 20px rgba(0,0,0,.3)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(0,0,0,.4)}
.btn-ghost{margin-left:1rem;color:rgba(255,255,255,.7);background:rgba(255,255,255,.05);backdrop-filter:blur(10px)}
.btn-ghost:hover{background:rgba(255,255,255,.1);color:#fff}
.hero-visual{position:relative;height:400px}
.floating-card{position:absolute;background:rgba(255,255,255,.05);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:1.5rem;animation:float 6s ease-in-out infinite;width:180px}
.floating-card:nth-child(1){top:10%;left:10%;animation-delay:0s}
.floating-card:nth-child(2){top:40%;right:5%;animation-delay:-2s}
.floating-card:nth-child(3){bottom:10%;left:30%;animation-delay:-4s}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
.floating-card .icon{font-size:2rem;margin-bottom:.5rem}
.floating-card .label{font-size:.8rem;color:${c.textMuted}}
.floating-card .value{font-size:1.2rem;font-weight:700;margin-top:.2rem}
.section{padding:6rem 2rem;background:${c.heroBg}}
.section-alt{background:${c.cardBg}}
.section-inner{max-width:1200px;margin:0 auto}
.section h2{font-size:2.8rem;font-weight:700;text-align:center;margin-bottom:1rem}
.section .subtitle{text-align:center;color:${c.textMuted};font-size:1.1rem;margin-bottom:4rem}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem}
.card{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:20px;padding:2.5rem;transition:all .4s;position:relative;overflow:hidden}
.card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,${accent},transparent);opacity:0;transition:opacity .4s}
.card:hover::before{opacity:1}
.card:hover{transform:translateY(-5px);background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.1)}
.card-icon{width:50px;height:50px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;margin-bottom:1.5rem;background:linear-gradient(135deg,${accent}33,transparent)}
.card h3{font-size:1.3rem;margin-bottom:.8rem}
.card p{color:${c.textMuted};font-size:.95rem;line-height:1.6}
.cta-section{text-align:center;padding:6rem 2rem;background:linear-gradient(135deg,${c.heroBg},${c.cardBg})}
.cta-section h2{font-size:3rem;font-weight:800;margin-bottom:1rem}
.cta-section p{color:${c.textMuted};font-size:1.2rem;margin-bottom:2.5rem;max-width:600px;margin-left:auto;margin-right:auto}
footer{padding:2rem;text-align:center;color:${c.textMuted};font-size:.85rem;border-top:1px solid rgba(255,255,255,.05)}
@media(max-width:768px){
.hero-content{grid-template-columns:1fr;padding-top:6rem;text-align:center}
.hero-text h1{font-size:2.5rem}
.hero-visual{height:250px;margin-top:2rem}
.grid-3{grid-template-columns:1fr}
.nav-links{display:none}
}
</style></head><body>
<nav><div class="nav-inner"><div class="logo">${title}</div><ul class="nav-links">${pages.slice(1).slice(0,4).map(n => `<li><a href="#${n.toLowerCase()}">${n}</a></li>`).join('')}</ul></div></nav>
<section class="hero"><div class="hero-content"><div class="hero-text"><h1>${ind.getHeading(title)}</h1><p>${ind.getSubheading(title)}</p><div><button class="btn btn-primary">Get Started</button><button class="btn btn-ghost">Learn More</button></div></div><div class="hero-visual"><div class="floating-card"><div class="icon">${ind.heroGraphic}</div><div class="label">Industry</div><div class="value">${ind.name}</div></div><div class="floating-card"><div class="icon">${['🚀','🎯','💡','⭐','🔥','⚡','💎','🌟'][INDUSTRIES.indexOf(ind) % 8]}</div><div class="label">Innovation</div><div class="value">Next-Gen</div></div><div class="floating-card"><div class="icon">${['📊','📈','📋','✓','∞','🔗','🔄','📱'][INDUSTRIES.indexOf(ind) % 8]}</div><div class="label">Solutions</div><div class="value">Proven</div></div></div></div></section>
<section class="section section-alt"><div class="section-inner"><h2>Why Choose Us</h2><p class="subtitle">Industry-leading ${ind.name.toLowerCase()} solutions tailored for your needs.</p><div class="grid-3">${features.map((f, i) => `<div class="card"><div class="card-icon">${['⚡','🎨','🔒','🌍','🤖','📊','💪','🎵','🎯','💡','🌟','🔥'][i % 12]}</div><h3>${f}</h3><p>Powerful ${f.toLowerCase()} capabilities built for modern businesses in the ${ind.name.toLowerCase()} industry.</p></div>`).join('\n')}</div></div></section>
<section class="cta-section"><h2>Ready to Get Started?</h2><p>Join industry leaders who trust ${title} for their ${ind.name.toLowerCase()} needs.</p><button class="btn btn-primary">Start Free Trial</button></section>
<footer>&copy; ${new Date().getFullYear()} ${title}. All rights reserved.</footer></body></html>`;

  const preview = `<div style="padding:2rem;text-align:center;background:linear-gradient(135deg,${c.heroBg},${c.cardBg});color:white;min-height:400px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:sans-serif;position:relative;overflow:hidden">
<div style="position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle at 30% 50%,${accent}22,transparent 70%)"></div>
<h1 style="font-size:2.8rem;font-weight:800;margin-bottom:0.5rem;background:linear-gradient(135deg,#fff,rgba(255,255,255,.6));-webkit-background-clip:text;-webkit-text-fill-color:transparent;position:relative">${ind.getHeading(title)}</h1>
<p style="color:${c.textMuted};max-width:500px;margin-bottom:2rem;font-size:1.1rem;position:relative">${ind.getSubheading(title)}</p>
<div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;position:relative">${features.map(f => `<div style="background:rgba(255,255,255,.05);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.08);padding:0.75rem 1.5rem;border-radius:10px;font-size:0.9rem">${f}</div>`).join('')}</div></div>`;

  return {
    code, preview, title,
    techStack: ["HTML5", "CSS3", "JavaScript"],
    deploymentSteps: ["Save as index.html", "Deploy to any static host (Vercel, Netlify, GitHub Pages)"],
  };
}

export async function generateWebsite(request: WebsiteRequest): Promise<WebsiteResult> {
  const aiResult = await generateWebsiteWithAI({
    ...request,
    framework: request.framework === "nextjs" ? "html" : request.framework,
  });
  if (aiResult) return aiResult;

  if (request.framework === "nextjs") {
    return generateLandingPage({ ...request, framework: "html" });
  }
  return generateLandingPage(request);
}
