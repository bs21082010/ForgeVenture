import { callOpenCodeAI } from "@/lib/opencode-bridge";

export interface GameRequest {
  prompt: string;
  genre?: string;
  dimension?: "2d" | "3d";
}

export interface GameResult {
  html: string;
  title: string;
  description: string;
  instructions: string;
  techStack: string[];
}

async function generateGameWithAI(request: GameRequest, analysis: any, dim: string): Promise<GameResult | null> {
  const systemPrompt = `You are an expert HTML5 game developer. Generate complete, playable games as a single HTML file.

Tech requirements:
- HTML5 structure with Canvas element
- CSS3 for all styling, animations, visual effects
- JavaScript for game logic, physics, input handling, collision detection, scoring
- ${dim === "3d" ? "WebGL for GPU-accelerated 3D rendering with shaders, perspective projection, lighting" : "Canvas 2D rendering with sprites, particles, gradients, shadows"}

The game MUST:
- Be a complete, working game — no placeholders, no TODO comments
- Include score tracking, game over state, and restart functionality
- Match the user's prompt: theme, characters, setting, colors, mechanics
- Use smooth animations and visual polish (particles, glow effects, etc.)
- Handle keyboard/mouse/touch input appropriately
- Work in a sandboxed iframe (no external dependencies)

Return ONLY valid JSON: {"html":"full HTML document","title":"game title","description":"short description","instructions":"how to play","techStack":["HTML5","CSS3","JavaScript","${dim === "3d" ? "WebGL" : "Canvas 2D"}"]}`;

  const userPrompt = `Create a complete, playable ${dim.toUpperCase()} game based on this description: "${request.prompt}"

Genre: ${request.genre || "auto-detect"}
Theme/setting: ${analysis.theme || "custom"}
Colors: primary=${analysis.colors.primary}, secondary=${analysis.colors.secondary}, accent=${analysis.colors.accent}
Mechanics: ${analysis.mechanics?.join(", ") || "various"}
Character: ${analysis.characterName || "Player"}

The game SHOULD reflect these specific details from the prompt. Make it unique, not a generic template. Return ONLY valid JSON.`;

  try {
    const text = await callOpenCodeAI(systemPrompt, userPrompt, 8192);
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const result = JSON.parse(jsonMatch[0]) as GameResult;
    if (!result.html || !result.title) return null;
    result.techStack = result.techStack || ["HTML5", "CSS3", "JavaScript", dim === "3d" ? "WebGL" : "Canvas 2D"];
    return result;
  } catch (err) {
    console.error("AI game generation failed:", err);
    return null;
  }
}

function analyzePrompt(prompt: string): {
  title: string;
  theme: string;
  colors: { primary: string; secondary: string; bg: string; accent: string };
  mechanics: string[];
  setting: string;
  characterName: string;
} {
  const p = prompt.toLowerCase();

  const titleMatch = p.match(/(?:called|named|titled|叫|名)\s+["""]?([^""",.]+?)[""""]?(?:\s|,|\.|$)/i);
  let title: string;
  if (titleMatch) {
    title = titleMatch[1].trim().split(' ').slice(0, 3).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  } else {
    title = extractTitle(p);
  }

  const setting = extractSetting(p);
  const colors = extractColors(p);
  const mechanics = extractMechanics(p);
  const characterName = extractCharacter(p);

  return { title, theme: setting, colors, mechanics, setting, characterName };
}

function extractTitle(p: string): string {
  const skipWords = ['the', 'and', 'for', 'with', 'that', 'this', 'game', 'make', 'create', 'build', 'want', 'about', 'like', 'from', 'where', 'featuring', 'python', 'pygame', 'using', 'built', 'html', 'css', 'javascript'];
  const words = p.split(/\s+/).filter(w => w.length > 2 && !skipWords.includes(w.toLowerCase()));
  if (words.length >= 2) return words.slice(0, 2).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  if (words.length === 1) return words[0].charAt(0).toUpperCase() + words[0].slice(1);
  return "My Game";
}

function extractSetting(p: string): string {
  if (p.match(/space|galaxy|star|planet|cosmos|universe|astronaut|rocket/)) return "space";
  if (p.match(/underwater|ocean|sea|fish|deep sea|submarine/)) return "underwater";
  if (p.match(/forest|jungle|tree|nature|wood|jungle/)) return "forest";
  if (p.match(/city|urban|street|building|tower|skyline/)) return "city";
  if (p.match(/desert|sand|dune|egypt|pyramid/)) return "desert";
  if (p.match(/mountain|cave|rock|cliff|volcano/)) return "mountain";
  if (p.match(/castle|dungeon|knight|medieval|dragon|sword/)) return "medieval";
  if (p.match(/future|cyber|neon|robot|sci-fi|tech/)) return "futuristic";
  if (p.match(/night|dark|moon|shadow|ghost|zombie|horror/)) return "dark";
  if (p.match(/candy|sweet|sugar|chocolate|cake|cookie/)) return "candy";
  if (p.match(/snow|ice|frozen|winter|penguin|ski/)) return "arctic";
  if (p.match(/farm|crop|harvest|animal|chicken|cow/)) return "farm";
  if (p.match(/pirate|ship|sea|treasure|island/)) return "pirate";
  if (p.match(/ninja|samurai|temple|cherry blossom/)) return "japanese";
  return "default";
}

function extractColors(p: string): { primary: string; secondary: string; bg: string; accent: string } {
  const colorMap: Record<string, { primary: string; secondary: string; bg: string; accent: string }> = {
    red: { primary: '#ff4444', secondary: '#ff8888', bg: '#1a0a0a', accent: '#ff0000' },
    blue: { primary: '#4488ff', secondary: '#88bbff', bg: '#0a0a1a', accent: '#0066ff' },
    green: { primary: '#44ff88', secondary: '#88ffbb', bg: '#0a1a0a', accent: '#00ff44' },
    yellow: { primary: '#ffdd44', secondary: '#ffee88', bg: '#1a1a0a', accent: '#ffcc00' },
    purple: { primary: '#aa44ff', secondary: '#cc88ff', bg: '#1a0a1a', accent: '#8800ff' },
    orange: { primary: '#ff8844', secondary: '#ffbb88', bg: '#1a100a', accent: '#ff6600' },
    pink: { primary: '#ff66aa', secondary: '#ff99cc', bg: '#1a0a10', accent: '#ff3388' },
    cyan: { primary: '#44ddff', secondary: '#88eeff', bg: '#0a1a1a', accent: '#00ccff' },
    neon: { primary: '#00ff88', secondary: '#ff00ff', bg: '#0a0a1a', accent: '#ffff00' },
    dark: { primary: '#666666', secondary: '#999999', bg: '#0a0a0a', accent: '#ff4444' },
    gold: { primary: '#ffd700', secondary: '#ffec80', bg: '#1a150a', accent: '#ffaa00' },
    fire: { primary: '#ff4400', secondary: '#ff8844', bg: '#1a0800', accent: '#ff2200' },
    ice: { primary: '#88ddff', secondary: '#ccf0ff', bg: '#0a1520', accent: '#00bbff' },
    nature: { primary: '#44aa44', secondary: '#88cc88', bg: '#0a1a0a', accent: '#22ff22' },
  };

  for (const [name, colors] of Object.entries(colorMap)) {
    if (p.includes(name)) return colors;
  }

  return { primary: '#4fc3f7', secondary: '#81d4fa', bg: '#0a0a1a', accent: '#ff6b35' };
}

function extractMechanics(p: string): string[] {
  const mechanics: string[] = [];
  if (p.match(/jump|hop|leap|bounce/)) mechanics.push('jump');
  if (p.match(/shoot|fire|bullet|laser|gun/)) mechanics.push('shoot');
  if (p.match(/run|dash|sprint|speed/)) mechanics.push('run');
  if (p.match(/collect|gather|pick|coin|star/)) mechanics.push('collect');
  if (p.match(/avoid|dodge|escape|hide/)) mechanics.push('avoid');
  if (p.match(/build|craft|place|stack/)) mechanics.push('build');
  if (p.match(/fight|battle|attack|defend/)) mechanics.push('fight');
  if (p.match(/drive|race|steer|car/)) mechanics.push('drive');
  if (p.match(/puzzle|solve|match|connect/)) mechanics.push('puzzle');
  if (p.match(/fly|air|wing|glide/)) mechanics.push('fly');
  if (p.match(/swim|dive|water/)) mechanics.push('swim');
  if (p.match(/climb|scale|攀爬/)) mechanics.push('climb');
  if (p.match(/stealth|sneak|hide|quiet/)) mechanics.push('stealth');
  if (mechanics.length === 0) mechanics.push('move');
  return mechanics;
}

function extractCharacter(p: string): string {
  const chars: Record<string, string> = {
    cat: 'Cat', dog: 'Dog', bird: 'Bird', fish: 'Fish', dragon: 'Dragon',
    knight: 'Knight', ninja: 'Ninja', wizard: 'Wizard', robot: 'Robot', alien: 'Alien',
    ghost: 'Ghost', zombie: 'Zombie', hero: 'Hero', player: 'Player',
    car: 'Car', ship: 'Ship', plane: 'Plane', ball: 'Ball',
    cube: 'Cube', circle: 'Circle', square: 'Square',
    astronaut: 'Astronaut', pirate: 'Pirate', monkey: 'Monkey',
    snake: 'Snake', worm: 'Worm', bug: 'Bug', bee: 'Bee',
    mushroom: 'Mushroom', tree: 'Tree', flower: 'Flower',
  };
  for (const [key, name] of Object.entries(chars)) {
    if (p.includes(key)) return name;
  }
  return "Player";
}

function generateGameLocal(request: GameRequest): GameResult {
  const analysis = analyzePrompt(request.prompt);
  const p = request.prompt.toLowerCase();
  const c = analysis.colors;

  const is3D = request.dimension === "3d" || p.includes("3d") || p.includes("cube") || p.includes("polygon");
  const genre = request.genre || "platformer";

  if (is3D) {
    if (p.match(/race.*3d|asphalt|need.*speed|burnout|road.*3d|drive.*3d|car.*3d/)) return generateRacing3DGame(analysis, c);
    if (p.match(/fps|call.*duty|csgo|counter.*strike|battlefield|halo|doom|shoot.*3d|gun.*3d|war.*3d/)) return generateFPSGame(analysis, c);
    if (p.match(/battle.*royale|freefire|pubg|fortnite|last.*stand|survival.*3d/)) return generateBattleRoyaleGame(analysis, c);
    return generate3DGame(analysis, p, genre, c);
  }

  if (p.match(/asphalt|need.*speed|burnout|racing.*3d/)) return generateRacing3DGame(analysis, c);
  if (p.match(/call.*duty|csgo|fps|counter.*strike|halo|battlefield/)) return generateFPSGame(analysis, c);
  if (p.match(/freefire|pubg|fortnite|battle.*royale/)) return generateBattleRoyaleGame(analysis, c);

  if (genre === "shooter" || p.match(/shoot|gun|laser|bullet|attack|fight/)) return generateShooterGame(analysis, c);
  if (genre === "racing" || p.match(/race|car|drive|speed|road|track/)) return generateRacingGame(analysis, c);
  if (genre === "puzzle" || p.match(/puzzle|match|tile|2048|connect|logic/)) return generatePuzzleGame(analysis, c);
  if (genre === "snake" || p.match(/snake|worm|grow|length/)) return generateSnakeGame(analysis, c);
  if (genre === "pong" || p.match(/pong|tennis|paddle|ball.*bounce/)) return generatePongGame(analysis, c);
  if (genre === "flappy" || p.match(/flap|bird|fly|wing|tap/)) return generateFlappyGame(analysis, c);
  if (genre === "tetris" || p.match(/tetris|block|fall|stack|line/)) return generateTetrisGame(analysis, c);

  return generatePlatformerGame(analysis, c);
}

export async function generateGame(request: GameRequest): Promise<GameResult> {
  const dim = request.dimension || "2d";
  const analysis = analyzePrompt(request.prompt);

  const aiResult = await generateGameWithAI(request, analysis, dim);
  if (aiResult) return aiResult;

  return generateGameLocal(request);
}

// ============ 3D GAME GENERATORS ============

function generate3DGame(analysis: any, p: string, genre: string, c: any): GameResult {
  const { title, characterName, mechanics } = analysis;
  if (genre === "shooter" || mechanics.includes('shoot') || p.match(/shoot|gun|laser|space.*combat/)) {
    return {
      title, description: `3D ${title} — WebGL shooter with ${characterName}`,
      instructions: "WASD to move, Mouse to aim, Click to shoot",
      techStack: ["HTML5", "CSS3", "JavaScript", "WebGL"],
      html: genWebGLShooter(title, characterName, c)
    };
  }
  if (genre === "racing" || mechanics.includes('drive') || p.match(/race|car|speed/)) {
    return {
      title, description: `3D ${title} — WebGL racing game`,
      instructions: "Arrow keys to steer, Up to accelerate",
      techStack: ["HTML5", "CSS3", "JavaScript", "WebGL"],
      html: genWebGLRacer(title, c)
    };
  }
  return {
    title, description: `3D ${title} — Interactive WebGL scene`,
    instructions: "WASD to move, Mouse to look, Click to interact",
    techStack: ["HTML5", "CSS3", "JavaScript", "WebGL"],
    html: genWebGLExplorer(title, characterName, c)
  };
}

function genWebGLShooter(title: string, ship: string, c: any): string {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:#000;overflow:hidden;font-family:'Courier New',monospace}canvas{display:block}#ui{position:absolute;top:20px;left:20px;color:${c.accent};z-index:10;text-shadow:0 0 10px ${c.accent}}#ui h2{font-size:22px}#ui p{font-size:13px;opacity:.8}#go{display:none;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:${c.primary};font-size:48px;text-align:center;z-index:20;text-shadow:0 0 20px ${c.primary}}#go p{font-size:18px;color:#fff;margin-top:10px}</style></head><body>
<div id="ui"><h2>${title}</h2><p>Score: <span id="sc">0</span> | HP: <span id="hp">100</span></p></div>
<div id="go">GAME OVER<p id="fs"></p><p>Click to restart</p></div>
<canvas id="c"></canvas><script>
const cv=document.getElementById('c'),gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');
cv.width=innerWidth;cv.height=innerHeight;gl.viewport(0,0,cv.width,cv.height);
const vs=\`attribute vec4 aP;uniform mat4 uMV,uP;varying float vD;void main(){gl_Position=uP*uMV*aP;vD=aP.z;}\`;
const fs=\`precision mediump float;uniform vec4 uC;varying float vD;void main(){float f=clamp(1.0+vD*0.02,0.0,1.0);gl_FragColor=vec4(uC.rgb*f,uC.a);}\`;
function mkS(t,s){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);return sh}
const pg=gl.createProgram();gl.attachShader(pg,mkS(gl.VERTEX_SHADER,vs));gl.attachShader(pg,mkS(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);gl.useProgram(pg);
const aP=gl.getAttribLocation(pg,'aP'),uMV=gl.getUniformLocation(pg,'uMV'),uP=gl.getUniformLocation(pg,'uP'),uC=gl.getUniformLocation(pg,'uC');
gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
const bf=gl.createBuffer();
function setV(d){gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,0,0)}
function persp(fov,a,n,f){const t=1/Math.tan(fov/2),nf=1/(n-f);return[t/a,0,0,0,0,t,0,0,0,0,(f+n)*nf,-1,0,2*f*n*nf,0]}
function id(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}
function trans(m,x,y,z){const r=[...m];r[12]=m[0]*x+m[4]*y+m[8]*z+m[12];r[13]=m[1]*x+m[5]*y+m[9]*z+m[13];r[14]=m[2]*x+m[6]*y+m[10]*z+m[14];r[15]=m[3]*x+m[7]*y+m[11]*z+m[15];return r}
function rY(m,a){const co=Math.cos(a),si=Math.sin(a),r=[...m];r[0]=m[0]*co+m[8]*si;r[8]=m[8]*co-m[0]*si;r[2]=m[2]*co+m[10]*si;r[10]=m[10]*co-m[2]*si;return r}
function rX(m,a){const co=Math.cos(a),si=Math.sin(a),r=[...m];r[4]=m[4]*co+m[8]*si;r[8]=m[8]*co-m[4]*si;r[5]=m[5]*co+m[9]*si;r[9]=m[9]*co-m[5]*si;return r}
function cube(sx,sy,sz){return[-sx,-sy,-sz,sx,-sy,-sz,sx,sy,-sz,-sx,-sy,-sz,sx,sy,-sz,-sx,sy,-sz,-sx,-sy,sz,sx,-sy,sz,sx,sy,sz,-sx,-sy,sz,sx,sy,sz,-sx,sy,sz,-sx,-sy,-sz,-sx,sy,-sz,-sx,sy,sz,-sx,-sy,-sz,-sx,sy,sz,-sx,-sy,sz,sx,-sy,-sz,sx,sy,-sz,sx,sy,sz,sx,-sy,-sz,sx,sy,sz,sx,-sy,sz,-sx,sy,-sz,sx,sy,-sz,sx,sy,sz,-sx,sy,-sz,sx,sy,sz,-sx,sy,sz,-sx,-sy,-sz,sx,-sy,-sz,sx,-sy,sz,-sx,-sy,-sz,sx,-sy,sz,-sx,-sy,sz]}
function drawC(x,y,z,sx,sy,sz,r,g,b,a){setV(cube(sx,sy,sz).map((v,i)=>i%3===0?v:i%3===1?v:v));gl.uniform4f(uC,r,g,b,a);let mv=trans(id(),x,y,z);gl.uniformMatrix4fv(uMV,false,new Float32Array(mv));gl.drawArrays(gl.TRIANGLES,0,36)}
gl.uniformMatrix4fv(uP,false,new Float32Array(persp(Math.PI/4,cv.width/cv.height,0.1,1e3)));
let sc=0,hp=100,go=false,pZ=0,pX=0,pY=-2,buls=[],ens=[],pts=[];
let ks={},mx=0,my=0,ls=0;
document.addEventListener('keydown',e=>{ks[e.key]=true;e.preventDefault()});
document.addEventListener('keyup',e=>ks[e.key]=false);
document.addEventListener('mousemove',e=>{mx=(e.clientX/cv.width-.5)*2;my=(e.clientY/cv.height-.5)*2});
document.addEventListener('click',()=>{if(go)restart();else shoot()});
function shoot(){const n=Date.now();if(n-ls<150)return;ls=n;buls.push({x:pX,y:pY,z:pZ-1,vz:-.5})}
function spawn(){ens.push({x:(Math.random()-.5)*10,y:(Math.random()-.5)*4,z:pZ-40-Math.random()*20,sp:.05+Math.random()*.1,sz:.3+Math.random()*.5})}
function restart(){go=false;sc=0;hp=100;pZ=0;pX=0;pY=-2;buls=[];ens=[];pts=[];document.getElementById('go').style.display='none'}
setInterval(spawn,800);
function update(){if(go)return;if(ks['w']||ks['ArrowUp'])pZ-=.15;if(ks['s']||ks['ArrowDown'])pZ+=.1;if(ks['a']||ks['ArrowLeft'])pX-=.1;if(ks['d']||ks['ArrowRight'])pX+=.1;pX+=mx*.05;pY-=my*.03;pX=Math.max(-5,Math.min(5,pX));pY=Math.max(-4,Math.min(0,pY));buls.forEach(b=>b.z+=b.vz);buls=buls.filter(b=>b.z>pZ-60);ens.forEach(e=>e.z+=e.sp);ens=ens.filter(e=>e.z<pZ+5);buls.forEach((b,bi)=>{ens.forEach((e,ei)=>{if(Math.abs(b.x-e.x)<e.sz&&Math.abs(b.y-e.y)<e.sz&&Math.abs(b.z-e.z)<e.sz){for(let i=0;i<8;i++)pts.push({x:e.x,y:e.y,z:e.z,vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2,vz:(Math.random()-.5)*.2,l:1});buls.splice(bi,1);ens.splice(ei,1);sc++;document.getElementById('sc').textContent=sc}})});ens.forEach(e=>{if(Math.abs(e.x-pX)<e.sz+.3&&Math.abs(e.y-pY)<e.sz+.3&&Math.abs(e.z-pZ)<e.sz+.5){hp-=10;document.getElementById('hp').textContent=hp;if(hp<=0){go=true;document.getElementById('go').style.display='block';document.getElementById('fs').textContent='Score: '+sc}}});pts.forEach(p2=>{p2.x+=p2.vx;p2.y+=p2.vy;p2.z+=p2.vz;p2.l-=.02});pts=pts.filter(p2=>p2.l>0)}
function render(){gl.clearColor(0,0,.05,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);for(let i=0;i<50;i++){const sx2=((i*137.5+pZ*.1)%20)-10,sy2=((i*97.3)%8)-4,sz2=((i*53.7)%40)-20+pZ;drawC(sx2,sy2,sz2,.02,.02,.02,1,1,1,.5)}let mv=trans(id(),pX,pY,pZ);mv=rY(mv,mx*.3);mv=rX(mv,my*.2);setV([0,.3,-.8,-.5,-.2,.5,.5,-.2,.5,0,.3,-.8,0,-.3,.8,-.5,-.2,.5,0,.3,-.8,.5,-.2,.5,0,-.3,.8,-.5,-.2,.5,.5,-.2,.5,0,-.3,.8]);gl.uniform4f(uC,0,1,.5,1);gl.uniformMatrix4fv(uMV,false,new Float32Array(mv));gl.drawArrays(gl.TRIANGLES,0,12);buls.forEach(b=>drawC(b.x,b.y,b.z,.05,.05,.3,1,1,0,1));ens.forEach(e=>drawC(e.x,e.y,e.z,e.sz,e.sz,e.sz,1,.2,.2,1));pts.forEach(p2=>drawC(p2.x,p2.y,p2.z,.05,.05,.05,1,.5,0,p2.l));requestAnimationFrame(render)}
update();setInterval(update,16);render();</script></body></html>`;
}

function genWebGLRacer(title: string, c: any): string {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:#000;overflow:hidden;font-family:'Courier New',monospace}canvas{display:block}#ui{position:absolute;top:20px;left:20px;color:${c.accent};z-index:10;text-shadow:0 0 10px ${c.accent}}#sp{position:absolute;bottom:20px;right:20px;color:#ff0;font-size:32px;z-index:10;text-shadow:0 0 15px #ff0}</style></head><body>
<div id="ui"><h2>${title}</h2><p>Score: <span id="sc">0</span></p></div><div id="sp">0 km/h</div>
<canvas id="c"></canvas><script>
const cv=document.getElementById('c'),gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');
cv.width=innerWidth;cv.height=innerHeight;gl.viewport(0,0,cv.width,cv.height);
const vs=\`attribute vec4 aP;attribute vec3 aC;uniform mat4 uMV,uP;varying vec3 vC;void main(){gl_Position=uP*uMV*aP;vC=aC;}\`;
const fs=\`precision mediump float;varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.0);}\`;
function mkS(t,s){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);return sh}
const pg=gl.createProgram();gl.attachShader(pg,mkS(gl.VERTEX_SHADER,vs));gl.attachShader(pg,mkS(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);gl.useProgram(pg);
const aP=gl.getAttribLocation(pg,'aP'),aC=gl.getAttribLocation(pg,'aC'),uMV=gl.getUniformLocation(pg,'uMV'),uP=gl.getUniformLocation(pg,'uP');
gl.enable(gl.DEPTH_TEST);
const bf=gl.createBuffer(),cf=gl.createBuffer();
function setV(d){gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,0,0)}
function setC(d){gl.bindBuffer(gl.ARRAY_BUFFER,cf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(aC);gl.vertexAttribPointer(aC,3,gl.FLOAT,false,0,0)}
function persp(fov,a,n,f){const t=1/Math.tan(fov/2),nf=1/(n-f);return[t/a,0,0,0,0,t,0,0,0,0,(f+n)*nf,-1,0,2*f*n*nf,0]}
function id(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}
function trans(m,x,y,z){const r=[...m];r[12]=m[0]*x+m[4]*y+m[8]*z+m[12];r[13]=m[1]*x+m[5]*y+m[9]*z+m[13];r[14]=m[2]*x+m[6]*y+m[10]*z+m[14];r[15]=m[3]*x+m[7]*y+m[11]*z+m[15];return r}
function rY(m,a){const co=Math.cos(a),si=Math.sin(a),r=[...m];r[0]=m[0]*co+m[8]*si;r[8]=m[8]*co-m[0]*si;r[2]=m[2]*co+m[10]*si;r[10]=m[10]*co-m[2]*si;return r}
gl.uniformMatrix4fv(uP,false,new Float32Array(persp(Math.PI/3,cv.width/cv.height,0.1,500)));
let sc=0,spd=0,mxS=3,acc=.02,st=0,pX=0,pZ=0;
let obs=[];for(let i=0;i<20;i++)obs.push({x:(Math.random()-.5)*6,z:50+i*15,w:.8});
let ks={};
document.addEventListener('keydown',e=>{ks[e.key]=true;e.preventDefault()});
document.addEventListener('keyup',e=>ks[e.key]=false);
function update(){if(ks['ArrowUp'])spd=Math.min(spd+acc,mxS);else spd=Math.max(spd-.01,0);if(ks['ArrowDown'])spd=Math.max(spd-.05,0);if(ks['ArrowLeft'])st=Math.max(st-.02,-.3);else if(ks['ArrowRight'])st=Math.min(st+.02,.3);else st*=.9;pX+=st*spd;pX=Math.max(-3,Math.min(3,pX));pZ-=spd;sc+=Math.floor(spd*10);obs.forEach(o=>{if(Math.abs(o.x-pX)<o.w&&Math.abs(o.z-pZ%150-50)<1)spd*=.5});document.getElementById('sc').textContent=sc;document.getElementById('sp').textContent=Math.floor(spd*60)+' km/h'}
function render(){gl.clearColor(0,0,.05,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
const rv=[],rc=[];for(let i=0;i<80;i++){const z1=pZ+i*5,z2=z1+5,x1=Math.sin(z1*.02)*2+st*2,x2=Math.sin(z2*.02)*2+st*2;rv.push(x1-2,-2,-(z1%200),x1+2,-2,-(z1%200),x2+2,-2,-(z2%200),x1-2,-2,-(z1%200),x2+2,-2,-(z2%200),x2-2,-2,-(z2%200));const s=i%4<2?[.2,.2,.2]:[.3,.3,.3];rc.push(...s,...s,...s,...s,...s,...s)}
setV(rv);setC(rc);gl.uniformMatrix4fv(uMV,false,new Float32Array(id()));gl.drawArrays(gl.TRIANGLES,0,rv.length/3);
const ev=[],ec=[];for(let i=0;i<80;i++){const z1=pZ+i*5,z2=z1+5,x1=Math.sin(z1*.02)*2+st*2,x2=Math.sin(z2*.02)*2+st*2;ev.push(x1-2.1,-1.9,-(z1%200),x1-1.9,-1.9,-(z1%200),x2-1.9,-1.9,-(z2%200),x1+1.9,-1.9,-(z1%200),x1+2.1,-1.9,-(z1%200),x2+2.1,-1.9,-(z2%200));ec.push(1,.5,0,1,.5,0,1,.5,0,1,.5,0,1,.5,0,1,.5,0)}
setV(ev);setC(ec);gl.drawArrays(gl.TRIANGLES,0,ev.length/3);
let mv=trans(id(),pX,-1.5,-5);mv=rY(mv,st*.5);
setV([-.4,0,-.8,.4,0,-.8,.4,.3,-.8,-.4,0,-.8,.4,.3,-.8,-.4,.3,-.8,-.4,0,.8,.4,0,.8,.4,.3,.8,-.4,0,.8,.4,.3,.8,-.4,.3,.8,-.4,0,-.8,-.4,.3,-.8,-.4,.3,.8,-.4,0,-.8,-.4,.3,.8,-.4,0,.8,.4,0,-.8,.4,.3,-.8,.4,.3,.8,.4,0,-.8,.4,.3,.8,.4,0,.8,-.4,.3,-.8,.4,.3,-.8,.4,.3,.8,-.4,.3,-.8,.4,.3,.8,-.4,.3,.8]);
const rc2=[];for(let i=0;i<36;i++){const m=i%9;if(m<3)rc2.push(0,.6,.2);else if(m<6)rc2.push(.2,.4,.8);else rc2.push(.1,.1,.2)}
setC(rc2);gl.uniformMatrix4fv(uMV,false,new Float32Array(mv));gl.drawArrays(gl.TRIANGLES,0,36);
obs.forEach(o=>{const oz=(o.z-pZ)%150;if(oz>-5&&oz<50){const omv=trans(id(),o.x,-1.2,-oz);setV([-.3,-.5,-.3,.3,-.5,-.3,.3,.5,-.3,-.3,-.5,-.3,.3,.5,-.3,-.3,.5,-.3,-.3,-.5,.3,.3,-.5,.3,.3,.5,.3,-.3,-.5,.3,.3,.5,.3,-.3,.5,.3,-.3,-.5,-.3,-.3,.5,-.3,.3,.5,-.3,-.3,-.5,-.3,.3,-.5,-.3,.3,.5,.3,-.3,-.5,.3,.3,.5,.3,-.3,.5,.3]);setC(new Array(36).fill(0).map((_,i)=>i%3===0?1:.2));gl.uniformMatrix4fv(uMV,false,new Float32Array(omv));gl.drawArrays(gl.TRIANGLES,0,36)}});
const sv=[],scl=[];for(let i=0;i<100;i++){sv.push(((i*173)%20)-10,((i*91)%8)+2,-((i*37)%40));scl.push(1,1,1)}
setV(sv);setC(scl);gl.uniformMatrix4fv(uMV,false,new Float32Array(id()));gl.drawArrays(gl.POINTS,0,100);
requestAnimationFrame(render)}
setInterval(update,16);render();</script></body></html>`;
}

function genWebGLExplorer(title: string, entity: string, c: any): string {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:#000;overflow:hidden;font-family:'Courier New',monospace}canvas{display:block}#ui{position:absolute;top:20px;left:20px;color:${c.accent};z-index:10;text-shadow:0 0 10px ${c.accent}}#ui h2{font-size:22px}#ui p{font-size:12px;opacity:.7;margin-top:4px}</style></head><body>
<div id="ui"><h2>${title}</h2><p>WASD move | Mouse look | Click place block</p><p>Blocks: <span id="cnt">5</span></p></div>
<canvas id="c"></canvas><script>
const cv=document.getElementById('c'),gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');
cv.width=innerWidth;cv.height=innerHeight;gl.viewport(0,0,cv.width,cv.height);
const vs=\`attribute vec4 aP;attribute vec3 aC;uniform mat4 uMV,uP;varying vec3 vC;void main(){gl_Position=uP*uMV*aP;vC=aC;}\`;
const fs=\`precision mediump float;varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.0);}\`;
function mkS(t,s){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);return sh}
const pg=gl.createProgram();gl.attachShader(pg,mkS(gl.VERTEX_SHADER,vs));gl.attachShader(pg,mkS(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);gl.useProgram(pg);
const aP=gl.getAttribLocation(pg,'aP'),aC=gl.getAttribLocation(pg,'aC'),uMV=gl.getUniformLocation(pg,'uMV'),uP=gl.getUniformLocation(pg,'uP');
gl.enable(gl.DEPTH_TEST);
const bf=gl.createBuffer(),cf=gl.createBuffer();
function setV(d){gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,0,0)}
function setC(d){gl.bindBuffer(gl.ARRAY_BUFFER,cf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(aC);gl.vertexAttribPointer(aC,3,gl.FLOAT,false,0,0)}
function persp(fov,a,n,f){const t=1/Math.tan(fov/2),nf=1/(n-f);return[t/a,0,0,0,0,t,0,0,0,0,(f+n)*nf,-1,0,2*f*n*nf,0]}
function id(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}
function trans(m,x,y,z){const r=[...m];r[12]=m[0]*x+m[4]*y+m[8]*z+m[12];r[13]=m[1]*x+m[5]*y+m[9]*z+m[13];r[14]=m[2]*x+m[6]*y+m[10]*z+m[14];r[15]=m[3]*x+m[7]*y+m[11]*z+m[15];return r}
function rY(m,a){const co=Math.cos(a),si=Math.sin(a),r=[...m];r[0]=m[0]*co+m[8]*si;r[8]=m[8]*co-m[0]*si;r[2]=m[2]*co+m[10]*si;r[10]=m[10]*co-m[2]*si;return r}
function rX(m,a){const co=Math.cos(a),si=Math.sin(a),r=[...m];r[4]=m[4]*co+m[8]*si;r[8]=m[8]*co-m[4]*si;r[5]=m[5]*co+m[9]*si;r[9]=m[9]*co-m[5]*si;return r}
let camX=0,camY=3,camZ=8,camRX=-.3,camRY=0,keys={};
const blocks=[{x:0,y:0,z:0,r:.2,g:.6,b:1},{x:1,y:0,z:0,r:1,g:.3,b:.3},{x:0,y:1,z:0,r:.3,g:1,b:.3},{x:-1,y:0,z:-1,r:1,g:1,b:.3},{x:2,y:0,z:1,r:.8,g:.3,b:.8}];
document.addEventListener('keydown',e=>{keys[e.key]=true;e.preventDefault()});
document.addEventListener('keyup',e=>keys[e.key]=false);
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===cv){camRY+=e.movementX*.002;camRX-=e.movementY*.002;camRX=Math.max(-1.5,Math.min(1.5,camRX))}});
cv.addEventListener('click',()=>{if(!document.pointerLockElement)cv.requestPointerLock();else{const bx=Math.floor(camX-Math.sin(camRY)*3),bz=Math.floor(camZ-Math.cos(camRY)*3);blocks.push({x:bx,y:0,z:bz,r:Math.random(),g:Math.random(),b:Math.random()});document.getElementById('cnt').textContent=blocks.length}});
function update(){const s=.1;if(keys['w']){camZ-=s*Math.cos(camRY);camX-=s*Math.sin(camRY)}if(keys['s']){camZ+=s*Math.cos(camRY);camX+=s*Math.sin(camRY)}if(keys['a']){camX-=s*Math.cos(camRY);camZ+=s*Math.sin(camRY)}if(keys['d']){camX+=s*Math.cos(camRY);camZ-=s*Math.sin(camRY)}}
function drawC(x,y,z,sx,sy,sz,r,g,b){const v=[-1,-1,-1,1,-1,-1,1,1,-1,-1,-1,-1,1,1,-1,-1,1,-1,-1,-1,1,1,-1,1,1,1,1,-1,-1,1,1,1,1,-1,1,1,-1,-1,-1,-1,1,-1,-1,1,1,-1,-1,-1,-1,1,1,-1,-1,1,1,-1,-1,1,1,-1,1,1,1,1,-1,-1,1,1,-1,1,-1,1,1,-1,-1,1,1,1,1,-1,1,-1,1,-1,1,1,-1,1,1,1,-1,1,-1,1,1,-1,-1,-1,1,-1,-1,1,-1,1,-1,-1,-1,1,-1,1,-1,-1,1];const d=[];for(let i=0;i<v.length;i+=3)d.push(v[i]*sx,v[i+1]*sy,v[i+2]*sz);setV(d);const cl=[];for(let i=0;i<d.length/3;i++)cl.push(r,g,b);setC(cl);let mv=trans(id(),x,y+.5,z);gl.uniformMatrix4fv(uMV,false,new Float32Array(mv));gl.drawArrays(gl.TRIANGLES,0,36)}
function render(){gl.clearColor(.02,.02,.08,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
let view=trans(id(),0,0,-8);view=rX(view,camRX);view=rY(view,camRY);view=trans(view,-camX,-camY,-camZ);
gl.uniformMatrix4fv(uP,false,new Float32Array(persp(Math.PI/3,cv.width/cv.height,0.1,200)));gl.uniformMatrix4fv(uMV,false,new Float32Array(view));
const gv=[],gc=[];for(let i=-10;i<=10;i++){gv.push(i,0,-10,i,0,10,-10,0,i,10,0,i);gc.push(.1,.1,.15,.1,.1,.15,.1,.1,.15,.1,.1,.15,.1,.1,.15,.1,.1,.15)}setV(gv);setC(gc);gl.drawArrays(gl.LINES,0,gv.length/3);
blocks.forEach(b=>drawC(b.x,b.y,b.z,1,1,1,b.r,b.g,b.b));
setV([0,0,0,3,0,0,0,0,0,0,3,0,0,0,0,0,0,3]);setC([1,0,0,1,0,0,0,1,0,0,1,0,0,0,1,0,0,1]);gl.drawArrays(gl.LINES,0,6);
requestAnimationFrame(render)}
setInterval(update,16);render();</script></body></html>`;
}

// ============ 2D GAME GENERATORS ============

function generatePlatformerGame(analysis: any, c: any): GameResult {
  const { title, characterName, mechanics, setting } = analysis;
  const collect = mechanics.includes('collect');
  return {
    title,
    description: `${title} — A ${setting} platformer with ${characterName}`,
    instructions: `SPACE/UP to jump, LEFT/RIGHT to move${collect ? ', collect items!' : '! Avoid obstacles!'}`,
    techStack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:${c.bg};display:flex;justify-content:center;align-items:center;height:100vh;overflow:hidden}canvas{border:2px solid ${c.accent};border-radius:8px;background:${c.bg}}</style></head><body>
<canvas id="g" width="700" height="350"></canvas><script>
const ctx=document.getElementById('g').getContext('2d');
let x=80,y=280,w=35,h=35,vy=0,g=.6,jmp=-10,ground=315;
let obs=[],coins=[],sc=0,go=false,ks={};
const cols=['${c.primary}','${c.secondary}','${c.accent}','${c.primary}aa'];
document.addEventListener('keydown',e=>{ks[e.key]=true;if(go&&e.key===' ')restart()});
document.addEventListener('keyup',e=>ks[e.key]=false);
function restart(){go=false;sc=0;obs=[];coins=[];x=80;y=280;vy=0}
function update(){if(go)return;vy+=g;y+=vy;if(y>ground-h){y=ground-h;vy=0}if(y===ground-h&&(ks['ArrowUp']||ks[' ']))vy=jmp;
if(ks['ArrowLeft']&&x>0)x-=4;if(ks['ArrowRight']&&x<665)x+=4;
obs=obs.filter(o=>o.x>-50);if(sc%80===0&&!go){let oh=30+Math.random()*30;obs.push({x:700,y:ground-oh,w:25+Math.random()*15,h:oh})}
if(Math.random()<.02&&coins.length<5)coins.push({x:700,y:ground-40-Math.random()*100,r:8});
obs.forEach(o=>{o.x-=4+sc/200;if(x<o.x+o.w&&x+w>o.x&&y<o.y+o.h&&y+h>o.y)go=true});
coins.forEach(cn=>{cn.x-=4+sc/200;if(Math.abs(x+w/2-cn.x)<w/2+cn.r&&Math.abs(y+h/2-cn.y)<h/2+cn.r){sc+=20;cn.x=-100}});
coins=coins.filter(cn=>cn.x>-50);sc++}
function draw(){ctx.clearRect(0,0,700,350);
ctx.fillStyle='#2d5a27';ctx.fillRect(0,ground,700,350-ground);
ctx.fillStyle='${c.primary}';ctx.shadowBlur=15;ctx.shadowColor='${c.accent}';ctx.fillRect(x,y,w,h);ctx.shadowBlur=0;
ctx.fillStyle='#fff';ctx.fillRect(x+5,y+5,8,8);ctx.fillStyle='#000';ctx.fillRect(x+8,y+8,3,3);
obs.forEach(o=>{ctx.fillStyle='${c.accent}';ctx.shadowBlur=10;ctx.shadowColor='${c.accent}';ctx.fillRect(o.x,o.y,o.w,o.h);ctx.shadowBlur=0});
coins.forEach(cn=>{ctx.fillStyle='#ffd700';ctx.shadowBlur=10;ctx.shadowColor='#ffd700';ctx.beginPath();ctx.arc(cn.x,cn.y,cn.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0});
ctx.fillStyle='#fff';ctx.font='20px sans-serif';ctx.fillText('Score: '+sc,10,25);
if(go){ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(0,0,700,350);ctx.fillStyle='${c.accent}';ctx.font='bold 36px sans-serif';ctx.textAlign='center';ctx.fillText('GAME OVER',350,170);ctx.font='18px sans-serif';ctx.fillStyle='#fff';ctx.fillText('Score: '+sc+' | Press SPACE',350,220)}
requestAnimationFrame(draw)}
setInterval(update,16);draw();</script></body></html>`
  };
}

function generateShooterGame(analysis: any, c: any): GameResult {
  const { title, characterName } = analysis;
  return {
    title,
    description: `${title} — Blast enemies as ${characterName}`,
    instructions: "LEFT/RIGHT to move, SPACE to shoot",
    techStack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:${c.bg};display:flex;justify-content:center;align-items:center;height:100vh;overflow:hidden}canvas{border:2px solid ${c.accent};border-radius:8px;background:${c.bg}}</style></head><body>
<canvas id="g" width="600" height="500"></canvas><script>
const ctx=document.getElementById('g').getContext('2d');
let ship={x:270,w:60,y:430,h:40},buls=[],ens=[],pts=[],sc=0,go=false,ks={};
document.addEventListener('keydown',e=>{ks[e.key]=true;if(e.key===' '&&!go)buls.push({x:ship.x+ship.w/2-3,y:ship.y-10,w:6,h:15});if(go&&e.key===' ')restart()});
document.addEventListener('keyup',e=>ks[e.key]=false);
function restart(){go=false;sc=0;ens=[];buls=[];pts=[]}
setInterval(()=>{if(!go)ens.push({x:Math.random()*540,y:-30,w:30+Math.random()*20,h:25+Math.random()*20,sp:1+Math.random()*2,col:['${c.primary}','${c.secondary}','${c.accent}'][Math.floor(Math.random()*3)]})},600);
function update(){if(go)return;if(ks['ArrowLeft']&&ship.x>0)ship.x-=6;if(ks['ArrowRight']&&ship.x<540)ship.x+=6;
buls.forEach(b=>b.y-=8);buls=buls.filter(b=>b.y>-20);ens.forEach(e=>e.y+=e.sp);ens=ens.filter(e=>e.y<520);
buls.forEach((b,bi)=>{ens.forEach((e,ei)=>{if(b.x<e.x+e.w&&b.x+b.w>e.x&&b.y<e.y+e.h&&b.y+b.h>e.y){for(let i=0;i<12;i++)pts.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:(Math.random()-.5)*6,vy:(Math.random()-.5)*6,l:1,col:e.col});buls.splice(bi,1);ens.splice(ei,1);sc+=10}})});
pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.l-=.03;p.vy+=.1});pts=pts.filter(p=>p.l>0);
ens.forEach(e=>{if(e.y+e.h>ship.y&&e.x<ship.x+ship.w&&e.x+e.w>ship.x)go=true})}
function draw(){ctx.clearRect(0,0,600,500);
ctx.fillStyle='${c.primary}';ctx.shadowBlur=20;ctx.shadowColor='${c.accent}';ctx.beginPath();ctx.moveTo(ship.x+ship.w/2,ship.y-10);ctx.lineTo(ship.x,ship.y+ship.h);ctx.lineTo(ship.x+ship.w,ship.y+ship.h);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
buls.forEach(b=>{ctx.fillStyle='#ffeb3b';ctx.shadowBlur=10;ctx.shadowColor='#ffeb3b';ctx.fillRect(b.x,b.y,b.w,b.h);ctx.shadowBlur=0});
ens.forEach(e=>{ctx.fillStyle=e.col;ctx.shadowBlur=10;ctx.shadowColor=e.col;ctx.fillRect(e.x,e.y,e.w,e.h);ctx.shadowBlur=0});
pts.forEach(p=>{ctx.globalAlpha=p.l;ctx.fillStyle=p.col;ctx.fillRect(p.x-2,p.y-2,4,4)});ctx.globalAlpha=1;
ctx.fillStyle='#fff';ctx.font='18px sans-serif';ctx.fillText('Score: '+sc,10,25);
if(go){ctx.fillStyle='rgba(0,0,0,.8)';ctx.fillRect(0,0,600,500);ctx.fillStyle='${c.accent}';ctx.font='bold 36px sans-serif';ctx.textAlign='center';ctx.fillText('GAME OVER',300,230);ctx.fillStyle='#fff';ctx.font='18px sans-serif';ctx.fillText('Score: '+sc+' | Press SPACE',300,280)}
requestAnimationFrame(draw)}
setInterval(update,16);draw();</script></body></html>`
  };
}

function generateRacingGame(analysis: any, c: any): GameResult {
  const { title } = analysis;
  return {
    title,
    description: `${title} — Dodge traffic and survive`,
    instructions: "LEFT/RIGHT to steer, A for AI Analyzer, survive!",
    techStack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:#0a0a1a;display:flex;justify-content:center;align-items:center;height:100vh;overflow:hidden;font-family:'Courier New',monospace}#wrap{position:relative}canvas{display:block}</style></head><body>
<div id="wrap"><canvas id="g" width="400" height="650"></canvas></div>
<script>
var cv=document.getElementById('g'),ctx=cv.getContext('2d');
var W=400,H=650;
var ROAD_L=60,ROAD_W=280,ROAD_R=ROAD_L+ROAD_W,LW=ROAD_W/3;
var RL=ROAD_L,RR=ROAD_R,RW=ROAD_W;
var player={x:170,y:530,w:36,h:68,speed:0,color:'#00bfff'};
var cars=[],stars=[],score=0,best=0,gameSpeed=3,alive=true,aiMode=false;
var aiDec=0,aiDodges=0,aiCrashes=0,aiReact=[];
var frameCount=0;
try{best=parseInt(localStorage.getItem('race_best')||'0')}catch(e){best=0}
var COLORS=['#e74c3c','#c0392b','#3498db','#2980b9','#2ecc71','#27ae60','#f39c12','#e67e22','#9b59b6','#8e44ad','#1abc9c','#16a085','#ecf0f1','#bdc3c7','#d35400'];
function drawCarShape(x,y,w,h,color,isPlayer){
  var cx=Math.floor(x+w/2);
  ctx.fillStyle='#000';ctx.fillRect(x+2,y+h,w-4,3);
  ctx.fillStyle='#111';
  ctx.fillRect(x-3,y+Math.floor(h*0.28),5,Math.floor(h*0.18));
  ctx.fillRect(x+w-2,y+Math.floor(h*0.28),5,Math.floor(h*0.18));
  ctx.fillRect(x-3,y+Math.floor(h*0.72),5,Math.floor(h*0.18));
  ctx.fillRect(x+w-2,y+Math.floor(h*0.72),5,Math.floor(h*0.18));
  ctx.fillStyle='#222';
  ctx.fillRect(x-2,y+Math.floor(h*0.32),3,Math.floor(h*0.08));
  ctx.fillRect(x+w-1,y+Math.floor(h*0.32),3,Math.floor(h*0.08));
  ctx.fillStyle=color;
  ctx.fillRect(x,y+Math.floor(h*0.55),w,Math.floor(h*0.4));
  ctx.fillRect(x,y+Math.floor(h*0.05),w,Math.floor(h*0.25));
  var r=parseInt(color.substr(1,2),16),g=parseInt(color.substr(3,2),16),b=parseInt(color.substr(5,2),16);
  ctx.fillStyle='rgb('+Math.floor(r*0.5)+','+Math.floor(g*0.5)+','+Math.floor(b*0.5)+')';
  ctx.fillRect(x+3,y+Math.floor(h*0.3),w-6,Math.floor(h*0.25));
  ctx.fillStyle=isPlayer?'#0a3060':'#0a0a0a';
  ctx.fillRect(x+Math.floor(w*0.15),y+Math.floor(h*0.06),Math.floor(w*0.7),Math.floor(h*0.22));
  ctx.fillStyle='#5ac8fa';
  ctx.fillRect(x+Math.floor(w*0.18),y+Math.floor(h*0.08),Math.floor(w*0.64),Math.floor(h*0.16));
  ctx.fillStyle='#fff';
  ctx.fillRect(x+Math.floor(w*0.2),y+Math.floor(h*0.09),Math.floor(w*0.2),Math.floor(h*0.14));
  ctx.fillStyle='rgba(90,200,250,0.6)';
  ctx.fillRect(x+Math.floor(w*0.18),y+Math.floor(h*0.6),Math.floor(w*0.64),Math.floor(h*0.12));
  ctx.fillStyle='#ffe066';
  ctx.fillRect(x+3,y+Math.floor(h*0.28),6,5);
  ctx.fillRect(x+w-9,y+Math.floor(h*0.28),6,5);
  ctx.fillStyle='#ff2222';
  ctx.fillRect(x+3,y+Math.floor(h*0.85),6,5);
  ctx.fillRect(x+w-9,y+Math.floor(h*0.85),6,5);
  if(isPlayer){ctx.fillStyle='rgba(255,255,255,0.25)';ctx.fillRect(cx-1,y+Math.floor(h*0.3),2,Math.floor(h*0.5))}
}
function spawnCar(){
  var w=34+Math.random()*8;
  var col=COLORS[Math.floor(Math.random()*COLORS.length)];
  var lane=Math.floor(Math.random()*3);
  var lx=ROAD_L+lane*LW+LW/2-w/2;
  for(var i=0;i<cars.length;i++){
    if(Math.abs(cars[i].x-lx)<50&&cars[i].y<100)return;
  }
  cars.push({x:lx,y:-80,w:w,h:62+Math.random()*10,col:col});
}
function drawRoad(){
  ctx.fillStyle='#0d2d0d';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#0a1f0a';ctx.fillRect(0,0,RL,H);ctx.fillRect(RR,0,W-RR,H);
  ctx.fillStyle='#1a1a2e';ctx.fillRect(RL,0,RW,H);
  ctx.fillStyle='#ff6600';
  ctx.fillRect(RL-2,0,3,H);ctx.fillRect(RR-1,0,3,H);
  var off=(frameCount*gameSpeed)%60;
  ctx.fillStyle='#fff';
  for(var i=-60;i<H+60;i+=60){var yy=i+off;if(yy>0&&yy<H){ctx.fillRect(RL+LW-1,yy,2,22);ctx.fillRect(RL+LW*2-1,yy,2,22)}}
}
function drawHUD(){
  ctx.fillStyle='rgba(0,0,0,0.7)';ctx.fillRect(0,0,W,32);
  ctx.fillStyle='#fff';ctx.font='bold 14px Courier New';
  ctx.textAlign='left';ctx.fillText('SCORE: '+score,10,22);
  ctx.textAlign='right';ctx.fillText('BEST: '+best,W-10,22);
  ctx.textAlign='center';ctx.fillStyle='#ff6600';ctx.fillText(Math.floor(gameSpeed*18)+' km/h',W/2,22);
}
function drawAIPanel(){
  if(!aiMode)return;
  var px=8,py=H-110,pw=W-16,ph=100;
  ctx.fillStyle='rgba(0,0,0,0.9)';ctx.fillRect(px,py,pw,ph);
  ctx.fillStyle='#ff6600';ctx.fillRect(px,py,pw,1);ctx.fillRect(px,py+ph-1,pw,1);ctx.fillRect(px,py,1,ph);ctx.fillRect(px+pw-1,py,1,ph);
  ctx.fillStyle='#ff6600';ctx.font='bold 12px Courier New';ctx.textAlign='left';
  ctx.fillText('AI ANALYZER',px+8,py+16);
  ctx.fillStyle='#fff';ctx.font='11px Courier New';
  var avgR=aiReact.length>0?(aiReact.reduce(function(a,b){return a+b},0)/aiReact.length).toFixed(1):'0';
  var acc=aiDodges+aiCrashes>0?Math.floor(aiDodges/(aiDodges+aiCrashes)*100):0;
  ctx.fillText('Decisions: '+aiDec,px+8,py+34);
  ctx.fillText('Dodges: '+aiDodges,px+8,py+50);
  ctx.fillText('Crashes: '+aiCrashes,px+130,py+34);
  ctx.fillText('React: '+avgR+'ms',px+130,py+50);
  ctx.fillStyle='#333';ctx.fillRect(px+8,py+60,pw-16,8);
  ctx.fillStyle='#4caf50';ctx.fillRect(px+8,py+60,(pw-16)*acc/100,8);
  ctx.fillStyle='#fff';ctx.font='10px Courier New';ctx.fillText('Accuracy: '+acc+'%',px+8,py+80);
  ctx.fillStyle=alive?'#4caf50':'#ff4444';
  ctx.fillText('Status: '+(alive?'Playing':'Crashed @ '+score+'pts'),px+130,py+80);
}
function drawGameOver(){
  ctx.fillStyle='rgba(0,0,0,0.8)';ctx.fillRect(0,32,W,H-32);
  ctx.fillStyle='#ff6600';ctx.font='bold 42px Courier New';ctx.textAlign='center';
  ctx.fillText('GAME OVER',W/2,H/2-40);
  ctx.fillStyle='#fff';ctx.font='18px Courier New';ctx.fillText('Score: '+score,W/2,H/2+10);
  ctx.fillStyle='#aaa';ctx.font='14px Courier New';ctx.fillText('SPACE to restart | A for AI mode',W/2,H/2+50);
  if(aiMode){ctx.fillStyle='#ff6600';ctx.font='12px Courier New';ctx.fillText('AI mode: ON — watching AI play...',W/2,H/2+80)}
}
function aiControl(){
  if(!aiMode||!alive)return;
  var t0=performance.now();
  var danger=false,dangerLeft=false;
  for(var i=0;i<cars.length;i++){
    var o=cars[i];
    if(o.y>player.y-200&&o.y<player.y+player.h){
      var ox=o.x+o.w/2,px2=player.x+player.w/2;
      if(Math.abs(ox-px2)<55){danger=true;dangerLeft=ox>px2}
    }
  }
  if(danger){
    if(dangerLeft&&player.x>ROAD_L+5)player.x-=5;
    else if(!dangerLeft&&player.x<ROAD_R-player.w-5)player.x+=5;
    aiDec++;aiReact.push(performance.now()-t0);
  }
}
function update(){
  frameCount++;if(!alive)return;
  aiControl();
  if(!aiMode){
    if(keys.ArrowLeft&&player.x>ROAD_L+2)player.x-=5;
    if(keys.ArrowRight&&player.x<ROAD_R-player.w-2)player.x+=5;
  }
  gameSpeed=3+Math.floor(score/80)*0.15;if(gameSpeed>9)gameSpeed=9;
  if(frameCount%Math.max(20,50-Math.floor(score/20))===0)spawnCar();
  for(var i=cars.length-1;i>=0;i--){
    cars[i].y+=gameSpeed;
    if(cars[i].y>H+100){cars.splice(i,1);continue}
    var o=cars[i];
    if(player.x<o.x+o.w&&player.x+player.w>o.x&&player.y<o.y+o.h&&player.y+player.h>o.y){
      alive=false;aiCrashes++;
      if(score>best){best=score;try{localStorage.setItem('race_best',String(best))}catch(e){}}
    }
  }
  score++;
}
function draw(){
  drawRoad();
  for(var i=0;i<cars.length;i++)drawCarShape(cars[i].x,cars[i].y,cars[i].w,cars[i].h,cars[i].col,false);
  drawCarShape(player.x,player.y,player.w,player.h,player.color,true);
  drawHUD();drawAIPanel();
  if(!alive)drawGameOver();
  requestAnimationFrame(draw);
}
var keys={};
document.addEventListener('keydown',function(e){
  keys[e.key]=true;
  if(e.key===' '&&!alive){
    alive=true;score=0;gameSpeed=3;cars=[];player.x=170;
    aiDec=0;aiDodges=0;aiCrashes=0;aiReact=[];
  }
  if(e.key==='a'||e.key==='A')aiMode=!aiMode;
  e.preventDefault();
});
document.addEventListener('keyup',function(e){keys[e.key]=false});
setInterval(update,16);
draw();
</script></body></html>`
  };
}

function generatePuzzleGame(analysis: any, c: any): GameResult {
  const { title } = analysis;
  return {
    title,
    description: `${title} — Merge tiles and score big`,
    instructions: "Arrow keys to move, same numbers merge!",
    techStack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:${c.bg};display:flex;justify-content:center;align-items:center;height:100vh;overflow:hidden}canvas{border:2px solid ${c.accent};border-radius:8px;background:${c.bg}}</style></head><body>
<canvas id="g" width="400" height="400"></canvas><script>
const ctx=document.getElementById('g').getContext('2d');
let grid=Array(4).fill().map(()=>Array(4).fill(0)),sc=0,go=false;
const cls={2:'#eee4da',4:'#ede0c8',8:'#f2b179',16:'#f59563',32:'#f67c5f',64:'#f65e3b',128:'#edcf72',256:'#edcc61',512:'#edc850',1024:'#edc53f',2048:'#edc22e'};
function add(){let e=[];for(let r=0;r<4;r++)for(let c2=0;c2<4;c2++)if(!grid[r][c2])e.push([r,c2]);if(e.length){let[r,c2]=e[Math.floor(Math.random()*e.length)];grid[r][c2]=Math.random()<.9?2:4}}
function slide(row){let a=row.filter(v=>v);for(let i=0;i<a.length-1;i++){if(a[i]===a[i+1]){a[i]*=2;sc+=a[i];a.splice(i+1,1)}}while(a.length<4)a.push(0);return a}
function move(dir){let ch=false;for(let i=0;i<4;i++){let col=grid.map(r=>r[i]);
if(dir==='left'){let n=slide(grid[i]);if(n.join()!==grid[i].join())ch=true;grid[i]=n}
if(dir==='right'){let n=slide(grid[i].reverse()).reverse();if(n.join()!==grid[i].join())ch=true;grid[i]=n}
if(dir==='up'){let n=slide(col);for(let r=0;r<4;r++){if(grid[r][i]!==n[r])ch=true;grid[r][i]=n[r]}}
if(dir==='down'){let n=slide(col.reverse()).reverse();for(let r=0;r<4;r++){if(grid[r][i]!==n[r])ch=true;grid[r][i]=n[r]}}}
if(ch)add();if(!ch&&grid.every(r=>r.every(v=>v)))go=true}
document.addEventListener('keydown',e=>{if(go&&e.key===' '){grid=Array(4).fill().map(()=>Array(4).fill(0));sc=0;go=false;add();add();return}if(e.key.startsWith('Arrow')){e.preventDefault();move(e.key.slice(5).toLowerCase())}});
add();add();
function draw(){ctx.clearRect(0,0,400,400);
grid.forEach((row,r)=>row.forEach((v,c2)=>{let x=c2*100+5,y=r*100+5;ctx.fillStyle=cls[v]||'#3c3a32';ctx.shadowBlur=v>0?10:0;ctx.shadowColor='rgba(255,255,255,.1)';ctx.fillRect(x,y,90,90);ctx.shadowBlur=0;
if(v){ctx.fillStyle=v>4?'#fff':'#776e65';ctx.font='bold 28px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(v,x+45,y+45)}}));
ctx.fillStyle='#fff';ctx.font='18px sans-serif';ctx.textAlign='left';ctx.fillText('Score: '+sc,10,385);
if(go){ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(0,0,400,400);ctx.fillStyle='${c.accent}';ctx.font='bold 32px sans-serif';ctx.textAlign='center';ctx.fillText('GAME OVER',200,200);ctx.font='16px sans-serif';ctx.fillStyle='#fff';ctx.fillText('Press SPACE',200,240)}
requestAnimationFrame(draw)}
draw();</script></body></html>`
  };
}

function generateSnakeGame(analysis: any, c: any): GameResult {
  const { title } = analysis;
  return {
    title,
    description: `${title} — Eat, grow, survive`,
    instructions: "Arrow keys to move. Eat food to grow!",
    techStack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:${c.bg};display:flex;justify-content:center;align-items:center;height:100vh;overflow:hidden}canvas{border:2px solid ${c.accent};border-radius:8px;background:${c.bg}}</style></head><body>
<canvas id="g" width="400" height="400"></canvas><script>
const ctx=document.getElementById('g').getContext('2d'),sz=20;
let snake=[{x:10,y:10}],food={x:15,y:15},dir={x:0,y:0},nd={x:0,y:0},sc=0,go=false;
document.addEventListener('keydown',e=>{if(go&&e.key===' '){snake=[{x:10,y:10}];dir={x:0,y:0};nd={x:0,y:0};sc=0;go=false;pf();return}
const d={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}}[e.key];if(d&&(dir.x+d.x!==0||dir.y+d.y!==0))nd=d});
function pf(){food={x:Math.floor(Math.random()*20),y:Math.floor(Math.random()*20)}}pf();
setInterval(()=>{if(go)return;dir=nd;let h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
if(h.x<0||h.x>=20||h.y<0||h.y>=20||snake.some(s=>s.x===h.x&&s.y===h.y)){go=true;return}
snake.unshift(h);if(h.x===food.x&&h.y===food.y){sc++;pf()}else snake.pop()},150);
function draw(){ctx.clearRect(0,0,400,400);
snake.forEach((s,i)=>{ctx.fillStyle=i===0?'${c.primary}':'${c.secondary}';ctx.shadowBlur=i===0?15:5;ctx.shadowColor='${c.accent}';ctx.fillRect(s.x*sz,s.y*sz,sz-2,sz-2);ctx.shadowBlur=0});
ctx.fillStyle='#ff5252';ctx.shadowBlur=10;ctx.shadowColor='#ff5252';ctx.fillRect(food.x*sz,food.y*sz,sz-2,sz-2);ctx.shadowBlur=0;
ctx.fillStyle='#fff';ctx.font='18px sans-serif';ctx.fillText('Score: '+sc,10,20);
if(go){ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(0,0,400,400);ctx.fillStyle='${c.accent}';ctx.font='bold 32px sans-serif';ctx.textAlign='center';ctx.fillText('GAME OVER',200,200);ctx.font='16px sans-serif';ctx.fillStyle='#fff';ctx.fillText('Score: '+sc+' | SPACE',200,240)}
requestAnimationFrame(draw)}
draw();</script></body></html>`
  };
}

function generatePongGame(analysis: any, c: any): GameResult {
  const { title } = analysis;
  return {
    title,
    description: `${title} — Beat the AI opponent`,
    instructions: "Move mouse up/down. First to 5 wins!",
    techStack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:${c.bg};display:flex;justify-content:center;align-items:center;height:100vh;overflow:hidden}canvas{border:2px solid ${c.accent};border-radius:8px;background:${c.bg}}</style></head><body>
<canvas id="g" width="600" height="400"></canvas><script>
const ctx=document.getElementById('g').getContext('2d');
let ball={x:300,y:200,r:8,vx:4,vy:3},p1={y:160,w:10,h:80,sc:0},p2={y:160,w:10,h:80,sc:0},go=false;
document.getElementById('g').addEventListener('mousemove',e=>{let r=e.target.getBoundingClientRect();p1.y=e.clientY-r.top-p1.h/2});
function reset(){ball.x=300;ball.y=200;ball.vx=(Math.random()>.5?1:-1)*4;ball.vy=(Math.random()>.5?1:-1)*3}
function update(){if(go)return;ball.x+=ball.vx;ball.y+=ball.vy;
if(ball.y-ball.r<0||ball.y+ball.r>400)ball.vy*=-1;
if(ball.x-ball.r<0){p2.sc++;if(p2.sc>=5)go=true;reset()}
if(ball.x+ball.r>600){p1.sc++;if(p1.sc>=5)go=true;reset()}
if(ball.x-ball.r<p1.w+10&&ball.y>p1.y&&ball.y<p1.y+p1.h){ball.vx=Math.abs(ball.vx);ball.vx*=1.05}
if(ball.x+ball.r>590-p2.w&&ball.y>p2.y&&ball.y<p2.y+p2.h){ball.vx=-Math.abs(ball.vx);ball.vx*=1.05}
let t=ball.y-p2.h/2;p2.y+=(t-p2.y)*.08}
setInterval(update,16);
function draw(){ctx.clearRect(0,0,600,400);
ctx.fillStyle='${c.primary}';ctx.shadowBlur=10;ctx.shadowColor='${c.accent}';ctx.fillRect(10,p1.y,p1.w,p1.h);ctx.fillRect(580,p2.y,p2.w,p2.h);ctx.shadowBlur=0;
ctx.beginPath();ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);ctx.fillStyle='#fff';ctx.shadowBlur=20;ctx.shadowColor='#fff';ctx.fill();ctx.shadowBlur=0;
ctx.setLineDash([10,10]);ctx.beginPath();ctx.moveTo(300,0);ctx.lineTo(300,400);ctx.strokeStyle='rgba(255,255,255,.2)';ctx.stroke();ctx.setLineDash([]);
ctx.font='24px sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(p1.sc,150,40);ctx.fillText(p2.sc,450,40);
if(go){ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(0,0,600,400);ctx.fillStyle='${c.accent}';ctx.font='bold 36px sans-serif';ctx.fillText('GAME OVER',300,200);ctx.font='18px sans-serif';ctx.fillStyle='#fff';ctx.fillText((p1.sc>p2.sc?'You Win!':'AI Wins!')+' '+p1.sc+'-'+p2.sc,300,250)}
requestAnimationFrame(draw)}
draw();</script></body></html>`
  };
}

function generateFlappyGame(analysis: any, c: any): GameResult {
  const { title } = analysis;
  return {
    title,
    description: `${title} — Flap through obstacles`,
    instructions: "SPACE/CLICK to flap. Don't hit the pipes!",
    techStack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:${c.bg};display:flex;justify-content:center;align-items:center;height:100vh;overflow:hidden}canvas{border:2px solid ${c.accent};border-radius:8px;background:${c.bg}}</style></head><body>
<canvas id="g" width="400" height="600"></canvas><script>
const ctx=document.getElementById('g').getContext('2d');
let bird={x:80,y:250,vy:0,r:15},pipes=[],sc=0,go=false,fr=0;
const GV=.35,FL=-6.5,PW=50,GAP=150,PS=2.5;
document.addEventListener('keydown',e=>{if(e.code==='Space')flap()});
document.addEventListener('click',flap);
document.addEventListener('touchstart',e=>{e.preventDefault();flap()});
function flap(){if(go){bird={x:80,y:250,vy:0,r:15};pipes=[];sc=0;go=false;fr=0}else bird.vy=FL}
function update(){if(go)return;fr++;bird.vy+=GV;bird.y+=bird.vy;
if(bird.y>580||bird.y<0)go=true;
if(fr%90===0){const gy=80+Math.random()*300;pipes.push({x:400,gy,sc:false})}
pipes.forEach(p=>{p.x-=PS;if(!p.sc&&p.x+PW<bird.x){p.sc=true;sc++;document.getElementById('sc').textContent=sc}
if(bird.x+bird.r>p.x&&bird.x-bird.r<p.x+PW){if(bird.y-bird.r<p.gy||bird.y+bird.r>p.gy+GAP)go=true}});
pipes=pipes.filter(p=>p.x>-PW)}
function draw(){ctx.fillStyle='${c.bg}';ctx.fillRect(0,0,400,600);
pipes.forEach(p=>{ctx.fillStyle='${c.accent}';ctx.shadowBlur=15;ctx.shadowColor='${c.accent}';ctx.fillRect(p.x,0,PW,p.gy);ctx.fillRect(p.x,p.gy+GAP,PW,600-p.gy-GAP);ctx.shadowBlur=0;
ctx.fillStyle='${c.primary}';ctx.fillRect(p.x+5,0,PW-10,p.gy-10);ctx.fillRect(p.x+5,p.gy+GAP+10,PW-10,600-p.gy-GAP-10)});
ctx.fillStyle='${c.secondary}';ctx.shadowBlur=20;ctx.shadowColor='${c.accent}';ctx.beginPath();ctx.arc(bird.x,bird.y,bird.r,0,Math.PI*2);ctx.fill();
ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(bird.x+5,bird.y-4,4,0,Math.PI*2);ctx.fill();
ctx.fillStyle='#000';ctx.beginPath();ctx.arc(bird.x+6,bird.y-4,2,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
if(go){ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(0,0,400,600);ctx.fillStyle='${c.accent}';ctx.font='bold 36px Courier New';ctx.textAlign='center';ctx.fillText('GAME OVER',200,280);ctx.fillStyle='#fff';ctx.font='18px Courier New';ctx.fillText('Score: '+sc,200,320);ctx.fillText('Tap or SPACE',200,350)}
requestAnimationFrame(draw)}
setInterval(update,16);draw();</script></body></html>`
  };
}

function generateTetrisGame(analysis: any, c: any): GameResult {
  const { title } = analysis;
  return {
    title,
    description: `${title} — Classic falling blocks`,
    instructions: "Arrow keys to move, UP to rotate, SPACE for hard drop",
    techStack: ["HTML5", "CSS3", "JavaScript", "Canvas 2D"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title>
<style>*{margin:0;padding:0;box-sizing:border-box}body{background:${c.bg};display:flex;justify-content:center;align-items:center;height:100vh;overflow:hidden;font-family:'Courier New',monospace}canvas{border:2px solid ${c.accent}}#hud{position:absolute;top:10px;left:10px;color:${c.accent};font-size:14px}</style></head><body><div id="hud">Score: <span id="sc">0</span></div>
<canvas id="g" width="300" height="600"></canvas><script>
const ctx=document.getElementById('g').getContext('2d'),COLS=10,ROWS=20,SZ=30;
let board=Array(ROWS).fill().map(()=>Array(COLS).fill(0)),sc=0,go=false;
const PIECES=[[[1,1,1,1]],[[1,1],[1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]],[[0,1,0],[1,1,1]]];
const COLORS={1:'${c.primary}',2:'${c.secondary}',3:'${c.accent}',4:'#ffeb3b',5:'#ff9800',6:'#e91e63',7:'#9c27b0'};
let cur={p:PIECES[Math.floor(Math.random()*PIECES.length)],x:3,y:0,type:1};
function collide(b,p,x,y){for(let r=0;r<p.length;r++)for(let c=0;c<p[r].length;c++)if(p[r][c]&&(y+r>=ROWS||x+c<0||x+c>=COLS||b[y+r][x+c]))return true;return false}
function merge(){for(let r=0;r<cur.p.length;r++)for(let c=0;c<cur.p[r].length;c++)if(cur.p[r][c])board[cur.y+r][cur.x+c]=cur.type;let cleared=0;for(let r=ROWS-1;r>=0;r--){if(board[r].every(v=>v)){board.splice(r,1);board.unshift(Array(COLS).fill(0));cleared++;r++}}sc+=cleared*100;document.getElementById('sc').textContent=sc;spawn()}
function spawn(){cur={p:PIECES[Math.floor(Math.random()*PIECES.length)],x:3,y:0,type:Math.floor(Math.random()*7)+1};if(collide(board,cur.p,cur.x,cur.y))go=true}
function rotate(){const r=cur.p[0].map((_,i)=>cur.p.map(row=>row[i]).reverse());if(!collide(board,r,cur.x,cur.y))cur.p=r}
document.addEventListener('keydown',e=>{if(go&&e.key===' '){board=Array(ROWS).fill().map(()=>Array(COLS).fill(0));sc=0;go=false;spawn();return}if(e.key==='ArrowLeft'&&!collide(board,cur.p,cur.x-1,cur.y))cur.x--;if(e.key==='ArrowRight'&&!collide(board,cur.p,cur.x+1,cur.y))cur.x++;if(e.key==='ArrowUp')rotate();if(e.key==='ArrowDown'&&!collide(board,cur.p,cur.x,cur.y+1))cur.y++;if(e.key===' ')while(!collide(board,cur.p,cur.x,cur.y+1))cur.y++;e.preventDefault()});
spawn();
function draw(){ctx.fillStyle='#111';ctx.fillRect(0,0,300,600);
for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(board[r][c]){ctx.fillStyle=COLORS[board[r][c]];ctx.shadowBlur=8;ctx.shadowColor=COLORS[board[r][c]];ctx.fillRect(c*SZ,r*SZ,SZ-1,SZ-1);ctx.shadowBlur=0}}
for(let r=0;r<cur.p.length;r++)for(let c=0;c<cur.p[r].length;c++){if(cur.p[r][c]){ctx.fillStyle=COLORS[cur.type];ctx.shadowBlur=10;ctx.shadowColor=COLORS[cur.type];ctx.fillRect((cur.x+c)*SZ,(cur.y+r)*SZ,SZ-1,SZ-1);ctx.shadowBlur=0}}
ctx.strokeStyle='#333';ctx.lineWidth=1;for(let i=0;i<=COLS;i++){ctx.beginPath();ctx.moveTo(i*SZ,0);ctx.lineTo(i*SZ,600);ctx.stroke()}for(let i=0;i<=ROWS;i++){ctx.beginPath();ctx.moveTo(0,i*SZ);ctx.lineTo(300,i*SZ);ctx.stroke()}
if(go){ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(0,0,300,600);ctx.fillStyle='${c.accent}';ctx.font='bold 24px sans-serif';ctx.textAlign='center';ctx.fillText('GAME OVER',150,280);ctx.fillStyle='#fff';ctx.font='14px sans-serif';ctx.fillText('Score: '+sc,150,320);ctx.fillText('SPACE to restart',150,350)}
requestAnimationFrame(draw)}
setInterval(()=>{if(!go&&!collide(board,cur.p,cur.x,cur.y+1))cur.y++;else if(!go)merge()},400);
draw();</script></body></html>`
  };
}

// ============ THREE.JS AAA-GRADE 3D GAMES ============

function generateRacing3DGame(analysis: any, c: any): GameResult {
  const { title, characterName } = analysis;
  return {
    title,
    description: `${title} — 3D Racing with realistic physics, traffic, and speed boosts`,
    instructions: "Arrow keys to steer, UP accelerate, DOWN brake. Dodge traffic and collect speed boosts!",
    techStack: ["HTML5", "Three.js", "WebGL", "JavaScript"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title><style>
*{margin:0;padding:0;box-sizing:border-box}body{background:#000;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;user-select:none}
canvas{display:block}
#hud{position:absolute;top:20px;left:20px;color:#fff;z-index:10;pointer-events:none;text-shadow:0 2px 10px rgba(0,0,0,.8)}
#hud h2{font-size:22px;letter-spacing:2px;text-transform:uppercase}
#hud p{font-size:13px;opacity:.8;margin-top:4px}
#hud .stat{display:inline-block;margin-right:20px;font-size:14px}
#hud .stat span{color:${c.accent};font-weight:bold}
#speed{position:absolute;bottom:30px;right:30px;color:#fff;z-index:10;font-size:42px;font-weight:bold;text-shadow:0 0 20px ${c.accent};font-family:'Courier New',monospace}
#boost-bar{position:absolute;bottom:30px;left:30px;z-index:10;width:200px}
#boost-bar .label{color:#fff;font-size:11px;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}
#boost-bar .track{width:100%;height:6px;background:rgba(255,255,255,.15);border-radius:3px;overflow:hidden}
#boost-bar .fill{height:100%;background:linear-gradient(90deg,${c.accent},${c.primary});border-radius:3px;transition:width .1s}
#go{display:none;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:${c.accent};z-index:20;text-align:center;text-shadow:0 0 30px ${c.accent}}
#go h1{font-size:64px;margin-bottom:10px}
#go p{font-size:18px;color:#ccc;margin:4px 0}
#go .sub{font-size:14px;color:#888;margin-top:10px}
</style></head><body>
<div id="hud"><h2>${title}</h2><p><span class="stat">Score: <span id="sc">0</span></span><span class="stat">Distance: <span id="dist">0</span>m</span><span class="stat">Top Speed: <span id="top">0</span></span></p></div>
<div id="speed">0</div>
<div id="boost-bar"><div class="label">BOOST</div><div class="track"><div class="fill" id="boostfill" style="width:100%"></div></div></div>
<div id="go"><h1>GAME OVER</h1><p id="fs">Score: 0</p><p id="fd">Distance: 0m</p><p class="sub">Press SPACE to restart</p></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
const S={W:window.innerWidth,H:window.innerHeight};
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x0a0a1a,80,200);
const cam=new THREE.PerspectiveCamera(70,S.W/S.H,0.1,500);cam.position.set(0,5,-8);cam.lookAt(0,0,20);
const ren=new THREE.WebGLRenderer({antialias:true});ren.setSize(S.W,S.H);ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.shadowMap.enabled=true;ren.toneMapping=3;ren.toneMappingExposure=1.2;
document.body.prepend(ren.domElement);
const sun=new THREE.DirectionalLight(0xffeedd,1);sun.position.set(50,80,30);sun.castShadow=true;scene.add(sun);
const amb=new THREE.AmbientLight(0x222244,.4);scene.add(amb);
const hemi=new THREE.HemisphereLight(0x4488ff,.2);scene.add(hemi);

function road(){const g=new THREE.BufferGeometry();const v=[],uv=[];for(let i=0;i<300;i++){const z=i*2-100;const w=4+Math.sin(i*.03)*1.5;v.push(-w,-.1,z,w,-.1,z,-w,-.1,z+2,w,-.1,z+2);uv.push(0,i*.05,1,i*.05,0,i*.05+.1,1,i*.05+.1)}g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex([0,1,2,2,1,3].concat(...Array.from({length:299},(_,i)=>[i*4+4,i*4+5,i*4+6,i*4+6,i*4+5,i*4+7])));g.computeVertexNormals();const m=new THREE.MeshStandardMaterial({map:(()=>{const c=document.createElement('canvas');c.width=512;c.height=8;const x=c.getContext('2d');x.fillStyle='#1a1a2e';x.fillRect(0,0,512,8);x.fillStyle='#ff6600';x.fillRect(0,0,2,8);x.fillStyle='#ff6600';x.fillRect(254,0,4,8);x.fillStyle='#ff6600';x.fillRect(510,0,2,8);return new THREE.CanvasTexture(c)})(),roughness:.9,metalness:.1});const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;return mesh}
const rd=road();scene.add(rd);

function mkCar(col){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.8,.2,.4),new THREE.MeshStandardMaterial({color:col,roughness:.3,metalness:.6}));b.position.y=.25;b.castShadow=true;g.add(b);const c2=new THREE.Mesh(new THREE.BoxGeometry(.6,.15,.3),new THREE.MeshStandardMaterial({color:0x222244,roughness:.6,metalness:.8}));c2.position.set(0,.45,.05);c2.castShadow=true;g.add(c2);const w1=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.06,8),new THREE.MeshStandardMaterial({color:0x111111,roughness:1}));w1.rotation.x=Math.PI/2;w1.position.set(-.35,.12,-.15);g.add(w1);const w2=w1.clone();w2.position.x=.35;g.add(w2);const w3=w1.clone();w3.position.z=.15;g.add(w3);const w4=w2.clone();w4.position.z=.15;g.add(w4);return g}
const player=mkCar(c.primary);player.position.set(0,.05,0);scene.add(player);

const traffic=[];const trafficCols=[0xff4444,0x44ff44,0x4488ff,0xffaa00,0xff44ff,0xffff44,0x44ffff,0xff8844];
for(let i=0;i<12;i++){const t=mkCar(trafficCols[i%trafficCols.length]);t.position.x=(Math.random()-.5)*3;t.position.z=20+Math.random()*120;t.userData={speed:1+Math.random()*.6,lane:Math.floor(Math.random()*3)};t.rotation.y=Math.PI;scene.add(t);traffic.push(t)}

const trees=[];for(let i=0;i<80;i++){const tr=new THREE.Mesh(new THREE.ConeGeometry(.3+Math.random()*.4,1+Math.random()*.8,5),new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(.3+Math.random()*.1,.6,.15+Math.random()*.1),roughness:1}));tr.position.set((Math.random()<.5?-1:1)*(3.5+Math.random()*5),0,Math.random()*200-20);tr.castShadow=true;scene.add(tr);trees.push(tr);const tr2=new THREE.Mesh(new THREE.CylinderGeometry(.05,.08,.3),new THREE.MeshStandardMaterial({color:0x3a2a1a}));tr2.position.copy(tr.position);tr2.position.y=-.2;scene.add(tr2)}

const boosts=[];for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.1,.5),new THREE.MeshStandardMaterial({color:0x00ff88,emissive:0x00ff88,emissiveIntensity:.5,transparent:true,opacity:.8}));b.position.set((Math.random()-.5)*3,.1,20+Math.random()*130);b.userData={used:false};scene.add(b);boosts.push(b)}

const stars=new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({length:500},()=>({x:(Math.random()-.5)*500,y:Math.random()*100+20,z:(Math.random()-.5)*500}))),new THREE.PointsMaterial({color:0xffffff,size:.3,transparent:true,opacity:.8}));scene.add(stars);

let sc=0,spd=0,topSpd=0,dist=0,boost=100,go=false,keys={};
let trail=[];for(let i=0;i<20;i++){const t=new THREE.Mesh(new THREE.PlaneGeometry(.3,.3),new THREE.MeshBasicMaterial({color:c.accent,transparent:true,opacity:.3,depthWrite:false,side:2}));t.rotation.x=-Math.PI/2;t.position.set(0,0,-10);scene.add(t);trail.push(t)}

document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '&&go)restart();e.preventDefault()});
document.addEventListener('keyup',e=>{keys[e.key]=false});
window.addEventListener('resize',()=>{S.W=innerWidth;S.H=innerHeight;cam.aspect=S.W/S.H;cam.updateProjectionMatrix();ren.setSize(S.W,S.H)});

function restart(){go=false;sc=0;spd=0;dist=0;boost=100;player.position.set(0,.05,0);player.rotation.set(0,0,0);traffic.forEach((t,i)=>{t.position.x=(Math.random()-.5)*3;t.position.z=20+Math.random()*120});document.getElementById('go').style.display='none'}

let gameFrame=0;
function update(){
if(go)return;gameFrame++;
const acc=.015,dec=.01,brake=.03,maxSpd=.6,steerSpd=.025;
if(keys['ArrowUp']||keys['w'])spd=Math.min(spd+acc,maxSpd);
else if(keys['ArrowDown']||keys['s'])spd=Math.max(spd-brake,-.2);
else spd=Math.max(spd-dec,0);
if(boost>0&&(keys['Shift']||keys['x'])){spd=Math.min(spd+.04,maxSpd*1.5);boost=Math.max(0,boost-.5)}else boost=Math.min(100,boost+.1);
let steer=0;
if(keys['ArrowLeft']||keys['a'])steer=-steerSpd;if(keys['ArrowRight']||keys['d'])steer=steerSpd;
const drift=spd>.3?steer*1.5:steer;
player.position.x+=drift*spd*4;player.position.x=Math.max(-2.2,Math.min(2.2,player.position.x));
player.position.z+=spd*.8;
player.rotation.y=drift*2;
const body=player.children[0];if(body)body.rotation.x=Math.sin(gameFrame*.05)*.03*spd*5;
cam.position.set(player.position.x+drift*3,5+spd*2,player.position.z-8+spd*4);
cam.lookAt(player.position.x,1,player.position.z+20);
rd.position.z=player.position.z%2;
stars.position.z=player.position.z%200;

traffic.forEach(t=>{t.position.z+=t.userData.speed*.3;if(t.position.z>player.position.z+30)t.position.z=player.position.z-80-Math.random()*40;t.position.x+=Math.sin(gameFrame*.01+t.position.z*.005)*.005;
const dx=t.position.x-player.position.x,dz=t.position.z-player.position.z;
if(Math.abs(dx)<.7&&Math.abs(dz)<1.2&&dz>0){spd*=.3;sc=Math.max(0,sc-5)}});
trees.forEach(t=>{const z=t.position.z-player.position.z;if(z<-10)t.position.z+=220});
boosts.forEach(b=>{if(b.userData.used)return;const dx=b.position.x-player.position.x,dz=b.position.z-player.position.z;if(Math.abs(dx)<.7&&Math.abs(dz)<.8&&dz<1){b.userData.used=true;b.visible=false;boost=Math.min(100,boost+30);spd=Math.min(spd+.1,maxSpd*1.5);sc+=50;setTimeout(()=>{b.userData.used=false;b.visible=true;b.position.x=(Math.random()-.5)*3;b.position.z=player.position.z+30+Math.random()*50},5000)}});
sc+=Math.floor(spd*5);dist+=Math.floor(spd*3);
if(spd>topSpd)topSpd=spd;
document.getElementById('sc').textContent=sc;
document.getElementById('dist').textContent=dist;
document.getElementById('top').textContent=(topSpd*100).toFixed(0);
document.getElementById('speed').textContent=(spd*100).toFixed(0);
document.getElementById('boostfill').style.width=boost+'%';
trail.forEach((t,i)=>{const p=i/trail.length;t.position.copy(player.position);t.position.y=.02;t.position.z-=p*2;t.material.opacity=p*.3});
}

function render(){
if(!go){update()}
ren.render(scene,cam);
requestAnimationFrame(render)
}
render();
</script></body></html>`
  };
}

function generateFPSGame(analysis: any, c: any): GameResult {
  const { title, characterName } = analysis;
  return {
    title,
    description: `${title} — 3D First-Person Shooter with waves of enemies and multiple weapons`,
    instructions: "WASD move, Mouse look, Click/Left Click shoot, R reload, 1-3 switch weapon. Survive the waves!",
    techStack: ["HTML5", "Three.js", "WebGL", "JavaScript"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title><style>
*{margin:0;padding:0;box-sizing:border-box}body{background:#000;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;cursor:crosshair;user-select:none}
canvas{display:block}
#hud{position:absolute;top:20px;left:20px;color:#fff;z-index:10;pointer-events:none;text-shadow:0 2px 10px rgba(0,0,0,.8)}
#hud h2{font-size:20px;letter-spacing:1px}
#hud .stat{display:inline-block;margin-right:20px;font-size:13px}
#hud .stat span{color:${c.accent};font-weight:bold}
#health-bar{position:absolute;bottom:30px;left:30px;z-index:10;width:250px}
#health-bar .label{color:#fff;font-size:11px;text-transform:uppercase;letter-spacing:1px;margin-bottom:3px}
#health-bar .track{width:100%;height:8px;background:rgba(255,255,255,.1);border-radius:4px;overflow:hidden}
#health-bar .fill{height:100%;background:linear-gradient(90deg,#ff4444,#44ff44);border-radius:4px;transition:width .3s}
#ammo{position:absolute;bottom:30px;right:30px;color:#fff;z-index:10;text-align:right;text-shadow:0 2px 10px rgba(0,0,0,.8)}
#ammo .count{font-size:48px;font-weight:bold;font-family:'Courier New',monospace}
#ammo .count span{color:${c.accent}}
#ammo .type{font-size:12px;opacity:.6;text-transform:uppercase;letter-spacing:1px}
#weapons{position:absolute;bottom:30px;left:50%;transform:translateX(-50%);z-index:10;display:flex;gap:8px}
#weapons .w{padding:8px 16px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);border-radius:6px;color:#fff;font-size:12px;cursor:pointer;transition:all .2s}
#weapons .w.active{background:rgba(255,255,255,.15);border-color:${c.accent};box-shadow:0 0 15px ${c.accent}44}
#weapons .w .key{font-size:10px;opacity:.5;margin-right:6px}
#wave{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:${c.accent};font-size:48px;font-weight:bold;z-index:15;text-shadow:0 0 40px ${c.accent};opacity:0;transition:opacity 1s;pointer-events:none}
#go{display:none;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:${c.accent};z-index:20;text-align:center;text-shadow:0 0 30px ${c.accent}}
#go h1{font-size:56px;margin-bottom:8px}
#go p{font-size:16px;color:#ccc;margin:3px 0}
#crosshair{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:10;pointer-events:none}
#crosshair::before,#crosshair::after{content:'';position:absolute;background:#fff}
#crosshair::before{width:2px;height:20px;top:-10px;left:-1px}
#crosshair::after{width:20px;height:2px;top:-1px;left:-10px}
#crosshair .dot{width:4px;height:4px;background:${c.accent};border-radius:50%;position:absolute;top:-2px;left:-2px;box-shadow:0 0 6px ${c.accent}}
</style></head><body>
<div id="hud"><h2>${title}</h2><p><span class="stat">Wave: <span id="wave-num">1</span></span><span class="stat">Score: <span id="sc">0</span></span><span class="stat">Kills: <span id="kills">0</span></span><span class="stat">Enemies: <span id="enemy-count">0</span></span></p></div>
<div id="health-bar"><div class="label">HEALTH</div><div class="track"><div class="fill" id="hpf" style="width:100%"></div></div></div>
<div id="ammo"><div class="count"><span id="ammo-c">30</span> / <span id="ammo-r">90</span></div><div class="type" id="weapon-name">Assault Rifle</div></div>
<div id="weapons"><div class="w active" data-w="0"><span class="key">1</span> Rifle</div><div class="w" data-w="1"><span class="key">2</span> Shotgun</div><div class="w" data-w="2"><span class="key">3</span> Pistol</div></div>
<div id="wave">WAVE 1</div>
<div id="crosshair"><div class="dot"></div></div>
<div id="go"><h1>GAME OVER</h1><p id="fs">Score: 0 | Kills: 0</p><p id="fd">Waves Survived: 1</p><p class="sub">Click to restart</p></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
const S={W:window.innerWidth,H:window.innerHeight};
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x0a0a12,30,80);
const cam=new THREE.PerspectiveCamera(75,S.W/S.H,0.1,200);cam.position.set(0,2,0);
const ren=new THREE.WebGLRenderer({antialias:true});ren.setSize(S.W,S.H);ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.shadowMap.enabled=true;ren.toneMapping=3;
document.body.prepend(ren.domElement);
const amb=new THREE.AmbientLight(0x222244,.6);scene.add(amb);
const dir=new THREE.DirectionalLight(0xffeedd,.8);dir.position.set(30,60,20);dir.castShadow=true;scene.add(dir);
const pl=new THREE.PointLight(0xff4400,1,20);pl.position.set(0,5,0);scene.add(pl);

function floor(){const g=new THREE.Mesh(new THREE.PlaneGeometry(120,120),new THREE.MeshStandardMaterial({color:0x1a1a2e,roughness:1}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;scene.add(g)}
floor();

const walls=[];function addWall(x,z,w,h,rot){const g=new THREE.Mesh(new THREE.BoxGeometry(w,2.5,h),new THREE.MeshStandardMaterial({color:0x2a2a4e,roughness:.8,metalness:.2}));g.position.set(x,1.25,z);g.rotation.y=rot;g.castShadow=true;g.receiveShadow=true;scene.add(g);walls.push(g)}
addWall(0,15,20,.3,0);addWall(-10,5,.3,8,0);addWall(10,5,.3,8,0);addWall(-8,-5,8,.3,0);addWall(8,-5,8,.3,0);
addWall(-5,10,5,.3,Math.PI/4);addWall(5,10,5,.3,-Math.PI/4);

const enemies=[];
function mkEnemy(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.3,.4,1.2,6),new THREE.MeshStandardMaterial({color:0xff2244,roughness:.8,emissive:0xff0000,emissiveIntensity:.1}));b.position.y=.6;b.castShadow=true;g.add(b);
const h=new THREE.Mesh(new THREE.SphereGeometry(.25,6,6),new THREE.MeshStandardMaterial({color:0xcc3344,roughness:.7}));h.position.y=1.3;h.castShadow=true;g.add(h);
const e=new THREE.Mesh(new THREE.SphereGeometry(.06,4,4),new THREE.MeshStandardMaterial({color:0xffff00,emissive:0xffff00,emissiveIntensity:1}));e.position.set(.15,1.35,.2);g.add(e);const e2=e.clone();e2.position.x=-.15;g.add(e2);
return g}
let go=false,hp=100,maxHp=100,sc2=0,kills=0,wave=1,enemiesAlive=0;
let weapons=[{name:'Assault Rifle',ammo:30,reserve:90,maxReserve:90,fireRate:6,dmg:15,spread:.03,reloadTime:1.5},{name:'Shotgun',ammo:6,reserve:24,maxReserve:24,fireRate:1.2,dmg:40,spread:.12,reloadTime:2.2},{name:'Pistol',ammo:12,reserve:48,maxReserve:48,fireRate:4,dmg:20,spread:.02,reloadTime:1}];
let curW=0,lastShot=0,reloading=false,keys={},mx=0,my=0,locked=false;
let muzzleFlash=null;

document.getElementById('weapons').childNodes.forEach(el=>{if(el.dataset){el.addEventListener('click',()=>switchW(parseInt(el.dataset.w)))}});
document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key==='1')switchW(0);if(e.key==='2')switchW(1);if(e.key==='3')switchW(2);if(e.key==='r'&&!reloading)reload();if(e.key===' '&&go){restart();document.getElementById('go').style.display='none'}});
document.addEventListener('keyup',e=>keys[e.key]=false);
document.addEventListener('mousemove',e=>{if(locked){mx+=e.movementX*.002;my-=e.movementY*.002;my=Math.max(-1.5,Math.min(1.5,my))}});
document.addEventListener('click',()=>{if(!locked)ren.domElement.requestPointerLock();else if(!reloading&&!go)shoot()});
document.addEventListener('pointerlockchange',()=>{locked=!!document.pointerLockElement});
ren.domElement.addEventListener('click',()=>{if(!locked)ren.domElement.requestPointerLock()});

function switchW(i){if(i===curW||reloading)return;curW=i;const w=weapons[curW];document.querySelectorAll('#weapons .w').forEach((el,idx)=>el.classList.toggle('active',idx===curW));updateAmmo()}
function reload(){const w=weapons[curW];if(w.ammo===w.maxReserve||reloading||w.reserve===0)return;reloading=true;setTimeout(()=>{const need=w.maxReserve-w.ammo;const give=Math.min(need,w.reserve);w.ammo+=give;w.reserve-=give;reloading=false;updateAmmo()},w.reloadTime*1000)}
function shoot(){const now=Date.now();const w=weapons[curW];if(now-lastShot<1000/w.fireRate||w.ammo<=0||reloading)return;lastShot=now;w.ammo--;updateAmmo();
const dir=new THREE.Vector3(0,0,-1);dir.applyAxisAngle(new THREE.Vector3(1,0,0),my);dir.applyAxisAngle(new THREE.Vector3(0,1,0),mx);
const spread=new THREE.Vector3((Math.random()-.5)*w.spread,(Math.random()-.5)*w.spread,(Math.random()-.5)*w.spread);dir.add(spread);dir.normalize();
const raycaster=new THREE.Raycaster(cam.position,dir);const hits=raycaster.intersectObjects(enemies,true);
if(hits.length>0){let e=hits[0].object;while(e.parent&&!enemies.includes(e))e=e.parent;if(enemies.includes(e)){const idx=enemies.indexOf(e);if(idx>=0){const hp2=e.userData||{hp:100};if(!hp2.hp)hp2.hp=100;hp2.hp-=w.dmg;e.userData=hp2;if(hp2.hp<=0){scene.remove(e);enemies.splice(idx,1);enemiesAlive--;kills++;sc2+=wave*10;document.getElementById('kills').textContent=kills;document.getElementById('sc').textContent=sc2;checkWave()}}}}
if(muzzleFlash){scene.remove(muzzleFlash)}const mf=new THREE.Mesh(new THREE.SphereGeometry(.05,4,4),new THREE.MeshBasicMaterial({color:0xffff00}));mf.position.copy(cam.position);mf.position.add(dir.clone().multiplyScalar(.5));scene.add(mf);muzzleFlash=mf;setTimeout(()=>{if(muzzleFlash){scene.remove(muzzleFlash);muzzleFlash=null}},50)};

function updateAmmo(){const w=weapons[curW];document.getElementById('ammo-c').textContent=w.ammo;document.getElementById('ammo-r').textContent=w.reserve;document.getElementById('weapon-name').textContent=w.name+(reloading?' [RELOADING]':'')}
function restart(){go=false;hp=maxHp;sc2=0;kills=0;wave=1;enemiesAlive=0;enemies.forEach(e=>scene.remove(e));enemies=[];updateHUD();spawnWave()}
function updateHUD(){document.getElementById('hpf').style.width=(hp/maxHp*100)+'%';document.getElementById('sc').textContent=sc2;document.getElementById('kills').textContent=kills;document.getElementById('wave-num').textContent=wave;document.getElementById('enemy-count').textContent=enemiesAlive}
function checkWave(){if(enemiesAlive<=0){wave++;document.getElementById('wave-num').textContent=wave;const we=document.getElementById('wave');we.textContent='WAVE '+wave;we.style.opacity=1;setTimeout(()=>we.style.opacity=0,2000);spawnWave()}}
function spawnWave(){const count=3+wave*2;for(let i=0;i<count;i++){setTimeout(()=>{if(go)return;const e=mkEnemy();const angle=Math.random()*Math.PI*2;const dist=15+Math.random()*20;e.position.set(Math.cos(angle)*dist,0,Math.sin(angle)*dist);e.lookAt(0,0,0);e.userData={hp:30+wave*10,speed:.8+wave*.1};scene.add(e);enemies.push(e);enemiesAlive++;updateHUD()},i*300)}}
spawnWave();updateAmmo();

function update(){
if(go){enemies.forEach(e=>scene.remove(e));enemies=[];return}
const spd=.08;if(keys['w']||keys['ArrowUp']){cam.position.x-=Math.sin(mx)*spd;cam.position.z-=Math.cos(mx)*spd}
if(keys['s']||keys['ArrowDown']){cam.position.x+=Math.sin(mx)*spd;cam.position.z+=Math.cos(mx)*spd}
if(keys['a']||keys['ArrowLeft']){cam.position.x-=Math.cos(mx)*spd;cam.position.z+=Math.sin(mx)*spd}
if(keys['d']||keys['ArrowRight']){cam.position.x+=Math.cos(mx)*spd;cam.position.z-=Math.sin(mx)*spd}
cam.position.y=2;pl.position.copy(cam.position);
enemies.forEach(e=>{if(!e.parent)return;const dx=-e.position.x,dz=-e.position.z;const dist=Math.sqrt(dx*dx+dz*dz);if(dist>.5){const spd2=(e.userData?.speed||.8)/Math.max(dist,1);e.position.x+=dx*spd2;e.position.z+=dz*spd2}e.lookAt(cam.position);
if(dist<1.2&&!go){hp-=.2;if(hp<=0){hp=0;go=true;document.getElementById('fs').textContent='Score: '+sc2+' | Kills: '+kills;document.getElementById('fd').textContent='Waves Survived: '+wave;document.getElementById('go').style.display='block'}updateHUD()}});
updateHUD()
}

function render(){
update();
cam.rotation.order='YXZ';cam.rotation.y=mx;cam.rotation.x=my;
ren.render(scene,cam);
requestAnimationFrame(render)
}
render();
</script></body></html>`
  };
}

function generateBattleRoyaleGame(analysis: any, c: any): GameResult {
  const { title, characterName } = analysis;
  return {
    title,
    description: `${title} — 3D Battle Royale with AI enemies, loot zones, and shrinking map`,
    instructions: "WASD move, Mouse aim, Click shoot, SPACE jump, R reload, E pickup. Survive and eliminate all enemies!",
    techStack: ["HTML5", "Three.js", "WebGL", "JavaScript"],
    html: `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${title}</title><style>
*{margin:0;padding:0;box-sizing:border-box}body{background:#000;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;cursor:default;user-select:none}
canvas{display:block}
#hud{position:absolute;top:20px;left:20px;color:#fff;z-index:10;pointer-events:none;text-shadow:0 2px 10px rgba(0,0,0,.8)}
#hud h2{font-size:18px;letter-spacing:1px}
#hud .stat{display:inline-block;margin-right:15px;font-size:12px}
#hud .stat span{color:${c.accent};font-weight:bold}
#health-bar{position:absolute;bottom:25px;left:25px;z-index:10;width:220px}
#health-bar .label{color:#fff;font-size:10px;text-transform:uppercase;letter-spacing:1px;margin-bottom:3px}
#health-bar .track{width:100%;height:6px;background:rgba(255,255,255,.1);border-radius:3px;overflow:hidden}
#health-bar .fill{height:100%;background:linear-gradient(90deg,#ff4444,#44ff44);border-radius:3px;transition:width .3s}
#ammo{position:absolute;bottom:25px;right:25px;color:#fff;z-index:10;text-align:right;text-shadow:0 2px 10px rgba(0,0,0,.8)}
#ammo .count{font-size:36px;font-weight:bold;font-family:'Courier New',monospace}
#ammo .count span{color:${c.accent}}
#ammo .type{font-size:11px;opacity:.6;text-transform:uppercase}
#mini-map{position:absolute;top:20px;right:20px;z-index:10;width:140px;height:140px;background:rgba(0,0,0,.6);border:2px solid ${c.accent};border-radius:8px;overflow:hidden}
#mini-map canvas{width:100%;height:100%}
#zone-bar{position:absolute;top:20px;left:50%;transform:translateX(-50%);z-index:10;width:300px;text-align:center}
#zone-bar .label{color:#fff;font-size:10px;text-transform:uppercase;letter-spacing:2px;margin-bottom:2px}
#zone-bar .track{width:100%;height:4px;background:rgba(255,255,255,.1);border-radius:2px;overflow:hidden}
#zone-bar .fill{height:100%;background:${c.accent};border-radius:2px;transition:width .5s}
#count{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:${c.accent};font-size:72px;font-weight:bold;z-index:15;text-shadow:0 0 50px ${c.accent};opacity:0;pointer-events:none}
#msg{position:absolute;top:60%;left:50%;transform:translate(-50%,-50%);color:#fff;font-size:18px;z-index:15;opacity:0;pointer-events:none;text-shadow:0 2px 10px rgba(0,0,0,.8);text-align:center}
#go{display:none;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:${c.accent};z-index:20;text-align:center;text-shadow:0 0 30px ${c.accent}}
#go h1{font-size:48px;margin-bottom:5px}
#go p{font-size:14px;color:#ccc;margin:2px 0}
#go .sub{font-size:12px;color:#888;margin-top:8px}
</style></head><body>
<div id="hud"><h2>${title}</h2><p><span class="stat">Kills: <span id="kills">0</span></span><span class="stat">Alive: <span id="alive">10</span></span><span class="stat">Time: <span id="time">0:00</span></span></p></div>
<div id="health-bar"><div class="label">HEALTH</div><div class="track"><div class="fill" id="hpf" style="width:100%"></div></div></div>
<div id="ammo"><div class="count"><span id="ammo-c">30</span></div><div class="type" id="weapon-name">Assault Rifle</div></div>
<div id="zone-bar"><div class="label">SAFE ZONE</div><div class="track"><div class="fill" id="zonef" style="width:100%"></div></div></div>
<div id="mini-map"><canvas id="minimap" width="140" height="140"></canvas></div>
<div id="count"></div><div id="msg"></div>
<div id="go"><h1>#1 WINNER!</h1><p id="fs">Kills: 0 | Survived: 0:00</p><p class="sub">Click to play again</p></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
const S={W:window.innerWidth,H:window.innerHeight};
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x1a2a1a,40,100);
const cam=new THREE.PerspectiveCamera(70,S.W/S.H,0.1,200);cam.position.set(0,15,-15);cam.lookAt(0,0,0);
const ren=new THREE.WebGLRenderer({antialias:true});ren.setSize(S.W,S.H);ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.shadowMap.enabled=true;ren.toneMapping=3;ren.toneMappingExposure=1.1;
document.body.prepend(ren.domElement);
const amb=new THREE.AmbientLight(0x334433,.5);scene.add(amb);
const sun=new THREE.DirectionalLight(0xffeedd,.9);sun.position.set(40,60,30);sun.castShadow=true;sun.shadow.mapSize.width=1024;sun.shadow.mapSize.height=1024;scene.add(sun);
const hemi=new THREE.HemisphereLight(0x4488ff,0x334433,.3);scene.add(hemi);

const MAP=40;const mapSize=MAP;
function ground(){const g=new THREE.Mesh(new THREE.PlaneGeometry(MAP*2,MAP*2),new THREE.MeshStandardMaterial({color:0x2d4a2d,roughness:1}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;scene.add(g)}
ground();

const trees=[];for(let i=0;i<50;i++){const tr=new THREE.Mesh(new THREE.CylinderGeometry(.1,.2,.8,4),new THREE.MeshStandardMaterial({color:0x4a2a1a,roughness:1}));tr.position.set((Math.random()-.5)*MAP*1.5,0,(Math.random()-.5)*MAP*1.5);tr.castShadow=true;scene.add(tr);
const cr=new THREE.Mesh(new THREE.ConeGeometry(.4+Math.random()*.3,.6+Math.random()*.4,5),new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(.28+Math.random()*.06,.5,.2+Math.random()*.1),roughness:1}));cr.position.y=.8+Math.random()*.3;cr.castShadow=true;tr.add(cr);trees.push(tr)}
const rocks=[];for(let i=0;i<20;i++){const r=new THREE.Mesh(new THREE.DodecahedronGeometry(.2+Math.random()*.3),new THREE.MeshStandardMaterial({color:0x556655,roughness:.9,metalness:.1}));r.position.set((Math.random()-.5)*MAP*1.5,0,(Math.random()-.5)*MAP*1.5);r.rotation.set(Math.random(),Math.random(),Math.random());r.castShadow=true;scene.add(r);rocks.push(r)}

const crates=[];for(let i=0;i<15;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.4),new THREE.MeshStandardMaterial({color:0x8B6914,roughness:.8}));c.position.set((Math.random()-.5)*MAP*1.2,.2,(Math.random()-.5)*MAP*1.2);c.castShadow=true;scene.add(c);crates.push(c)}

const zoneCenter=new THREE.Vector3(0,0,0);let zoneRadius=MAP*1.2,zoneTarget=MAP*.4,zoneShrinking=false;
let go=false,hp=100,maxHp=100,kills=0,totalEnemies=10,alive=totalEnemies,gameTime=0;
let playerPos=new THREE.Vector3(0,0,0),playerRot=0,camRotY=0,camRotX=-.4;
let keys={},locked=false,mx=0,my=0;

const weapons=[{name:'Assault Rifle',ammo:30,reserve:90,dmg:18,fireRate:8,spread:.04,reloadTime:1.5},{name:'Shotgun',ammo:6,reserve:24,dmg:45,spread:.15,reloadTime:2},{name:'SMG',ammo:40,reserve:120,dmg:12,fireRate:12,spread:.06,reloadTime:1.2}];
let curW=0,lastShot=0,reloading=false;

const enemies=[];
function mkBot(id){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.25,.3,1,6),new THREE.MeshStandardMaterial({color:0x4488ff,roughness:.7}));b.position.y=.5;b.castShadow=true;g.add(b);
const h=new THREE.Mesh(new THREE.SphereGeometry(.2,6,6),new THREE.MeshStandardMaterial({color:0x6688cc,roughness:.6}));h.position.y=1.1;g.add(h);
const e2=new THREE.Mesh(new THREE.SphereGeometry(.04,4,4),new THREE.MeshStandardMaterial({color:0xff0000,emissive:0xff0000,emissiveIntensity:1}));e2.position.set(.1,1.15,.15);g.add(e2);
const e3=e2.clone();e3.position.x=-.1;g.add(e3);
g.position.set((Math.random()-.5)*MAP*.8,.1,(Math.random()-.5)*MAP*.8);g.userData={id,hp:80,spd:.5+Math.random()*.3,weapon:Math.floor(Math.random()*3),state:'patrol',target:new THREE.Vector3()};scene.add(g);return g}
for(let i=0;i<totalEnemies;i++){const e=mkBot(i);enemies.push(e)}

const minimap=document.getElementById('minimap');const mmCtx=minimap.getContext('2d');

function updateAmmo(){const w=weapons[curW];document.getElementById('ammo-c').textContent=w.ammo;document.getElementById('weapon-name').textContent=w.name+(reloading?' [R]':'')}
function switchW(i){if(i===curW||reloading)return;curW=i;updateAmmo()}
function reload(){const w=weapons[curW];if(w.ammo===w.reserve||reloading||w.reserve===0)return;reloading=true;setTimeout(()=>{const need=w.reserve-w.ammo;const give=Math.min(need,w.reserve);w.ammo+=give;w.reserve-=give;reloading=false;updateAmmo()},w.reloadTime*1000)}
function shoot(){const now=Date.now();const w=weapons[curW];if(now-lastShot<1000/w.fireRate||w.ammo<=0||reloading)return;lastShot=now;w.ammo--;updateAmmo();
const dir=new THREE.Vector3(0,0,-1);dir.applyAxisAngle(new THREE.Vector3(1,0,0),camRotX);dir.applyAxisAngle(new THREE.Vector3(0,1,0),camRotY);
dir.x+=(Math.random()-.5)*w.spread;dir.y+=(Math.random()-.5)*w.spread;dir.z+=(Math.random()-.5)*w.spread;dir.normalize();
const raycaster=new THREE.Raycaster(cam.position,dir);const hits=raycaster.intersectObjects(enemies,true);
if(hits.length>0){let e=hits[0].object;while(e.parent&&!enemies.includes(e))e=e.parent;if(enemies.includes(e)){const ud=e.userData;ud.hp-=w.dmg;ud.state='hit';if(ud.hp<=0){scene.remove(e);enemies.splice(enemies.indexOf(e),1);kills++;alive=Math.max(0,alive-1);document.getElementById('kills').textContent=kills;document.getElementById('alive').textContent=alive;if(alive<=1){winGame()}}}}}
function winGame(){go=true;document.getElementById('go').style.display='block';document.getElementById('fs').textContent='Kills: '+kills+' | Survived: '+formatTime(gameTime)}

function formatTime(s){const m=Math.floor(s/60);return m+':'+(s%60).toString().padStart(2,'0')}

function findLoot(){const closest=null,minD=Infinity;crates.forEach((c,i)=>{if(c.userData.looted)return;const d=c.position.distanceTo(playerPos);if(d<.8&&d<minD){minD=d;closest=i}});if(closest!==null){const w=Math.floor(Math.random()*3);switchW(w);crates[closest].userData.looted=true;crates[closest].visible=false;document.getElementById('msg').textContent='Picked up '+weapons[w].name;document.getElementById('msg').style.opacity=1;setTimeout(()=>document.getElementById('msg').style.opacity=0,1500)}}

document.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key==='1')switchW(0);if(e.key==='2')switchW(1);if(e.key==='3')switchW(2);if(e.key==='r'&&!reloading)reload();if(e.key==='e')findLoot();if(e.key===' '&&go){location.reload()}});
document.addEventListener('keyup',e=>keys[e.key]=false);
document.addEventListener('mousemove',e=>{if(locked){mx+=e.movementX*.003;my-=e.movementY*.003;my=Math.max(-1,Math.min(1,my))}});
document.addEventListener('click',()=>{if(!locked)ren.domElement.requestPointerLock();else if(!reloading&&!go)shoot()});
document.addEventListener('pointerlockchange',()=>{locked=!!document.pointerLockElement});

updateAmmo();

let lastZoneShrink=0;
function update(){
if(go)return;
gameTime+=.016;document.getElementById('time').textContent=formatTime(gameTime);
const spd=.07;let dx=0,dz=0;
if(keys['w']||keys['ArrowUp'])dz-=1;if(keys['s']||keys['ArrowDown'])dz+=1;
if(keys['a']||keys['ArrowLeft'])dx-=1;if(keys['d']||keys['ArrowRight'])dx+=1;
if(dx||dz){const a=Math.atan2(dx,dz)+camRotY;playerPos.x+=Math.sin(a)*spd;playerPos.z+=Math.cos(a)*spd}
playerPos.x=Math.max(-MAP*1.2,Math.min(MAP*1.2,playerPos.x));playerPos.z=Math.max(-MAP*1.2,Math.min(MAP*1.2,playerPos.z));
camRotY+=mx;camRotX=Math.max(-1,Math.min(1,camRotX+my));mx=0;my=0;
const tp=new THREE.Vector3(playerPos.x,2.5,playerPos.z);tp.y+=8;const tlook=new THREE.Vector3(playerPos.x,0,playerPos.z);
cam.position.lerp(tp,.1);cam.lookAt(tlook);
playerPos.y=0;

if(gameTime>lastZoneShrink+5){lastZoneShrink=gameTime;zoneRadius=Math.max(zoneTarget,zoneRadius-.5);const pct=zoneRadius/(MAP*1.2);document.getElementById('zonef').style.width=(pct*100)+'%'}

const inZone=playerPos.length()<zoneRadius;if(!inZone)hp-=.5;
if(hp<=0){hp=0;go=true;document.getElementById('go').querySelector('h1').textContent='ELIMINATED';document.getElementById('fs').textContent='Kills: '+kills+' | '+formatTime(gameTime);document.getElementById('go').style.display='block'}
document.getElementById('hpf').style.width=(hp/maxHp*100)+'%';

enemies.forEach((e,i)=>{if(!e.parent)return;const ud=e.userData;
if(ud.state==='patrol'){const target=e.position.clone().add(new THREE.Vector3((Math.random()-.5)*.2,0,(Math.random()-.5)*.2));ud.target.copy(target);ud.state='move'}
if(ud.state==='move'){const d=e.position.distanceTo(ud.target);if(d>.2){const dir2=new THREE.Vector3().subVectors(ud.target,e.position).normalize();e.position.x+=dir2.x*ud.spd*.05;e.position.z+=dir2.z*ud.spd*.05}else{ud.state='patrol'}}
const dist2=e.position.distanceTo(playerPos);
if(dist2<15){ud.state='chase';const dir2=new THREE.Vector3().subVectors(playerPos,e.position).normalize();e.position.x+=dir2.x*ud.spd*.1;e.position.z+=dir2.z*ud.spd*.1;e.lookAt(playerPos);
if(dist2<8&&Date.now()-lastShot>500){const w2=weapons[ud.weapon];const dmg2=Math.random()<.3?w2.dmg*.5:0;if(dmg2>0)hp-=dmg2*.5;document.getElementById('hpf').style.width=(hp/maxHp*100)+'%';lastShot=Date.now()}}
const eInZone=e.position.length()<zoneRadius;if(!eInZone)ud.hp-=.2;
if(ud.hp<=0){scene.remove(e);enemies.splice(i,1);alive--;document.getElementById('alive').textContent=alive;if(alive<=1)winGame()}});
document.getElementById('alive').textContent=alive;

mmCtx.fillStyle='#1a2a1a';mmCtx.fillRect(0,0,140,140);
mmCtx.fillStyle='#666';trees.forEach(t=>{const x=(t.position.x/MAP)*70+70,z=(t.position.z/MAP)*70+70;mmCtx.fillRect(x-1,z-1,2,2)});
mmCtx.fillStyle='#8B6914';crates.forEach(c=>{if(c.visible){const x=(c.position.x/MAP)*70+70,z=(c.position.z/MAP)*70+70;mmCtx.fillRect(x-1,z-1,2,2)}});
mmCtx.fillStyle='#4488ff';enemies.forEach(e=>{const x=(e.position.x/MAP)*70+70,z=(e.position.z/MAP)*70+70;mmCtx.fillRect(x-1,z-1,2,2)});
mmCtx.fillStyle='${c.accent}';const px=(playerPos.x/MAP)*70+70,pz=(playerPos.z/MAP)*70+70;mmCtx.beginPath();mmCtx.arc(px,pz,3,0,Math.PI*2);mmCtx.fill();
mmCtx.beginPath();mmCtx.arc(70,70,(zoneRadius/MAP)*70,0,Math.PI*2);mmCtx.strokeStyle='${c.accent}44';mmCtx.lineWidth=1;mmCtx.stroke();
}

function render(){update();ren.render(scene,cam);requestAnimationFrame(render)}
render();
</script></body></html>`
  };
}
