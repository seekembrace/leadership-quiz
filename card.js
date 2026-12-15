import { styles } from "./data.js?v=trip2";

const palettes = {
  L: ["#19414c","#cae4de","#6a9e97","#f9bb68"],
  T: ["#283756","#ffdbb7","#9b8aa2","#e56140"],
  D: ["#123c40","#b3dfdc","#609f99","#f87c49"],
  A: ["#512c37","#ffdbad","#cd7460","#ffb638"],
  X: ["#233f60","#b6dded","#628aab","#f8c260"]
};

// One illustration for the page and the exported card. All paths are local.
export function landscape(key = "D") {
  const [ink, sky, hills, van] = palettes[key];
  function pine(x,y,s) {
    return `<path transform="translate(${x} ${y}) scale(${s})" fill="${ink}" d="M0 0 -38 0 -16 -38 -31 -38 -11 -73 -22 -73 0 -120 22 -73 11 -73 31 -38 16 -38 38 0Z"/>`;
  }
  function wheel(x) {
    return `<circle cx="${x}" cy="342" r="32" fill="#142c35"/><circle cx="${x}" cy="342" r="15" fill="#fff3d4"/><circle cx="${x}" cy="342" r="7" fill="${hills}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 420" width="1080" height="420" aria-hidden="true">
    <rect width="1080" height="420" fill="${sky}"/>
    <circle cx="779" cy="144" r="103" fill="#fff3bd"/>
    <path fill="#fff8df" d="M45 103h304q-8-22-61-20-40-58-98-9-32-30-62 3-61 0-83 26M833 106h225q-17-19-41-16-38-42-78-10-48-12-58 10z"/>
    <path fill="${hills}" d="M0 192 170 109 250 151 392 43 596 202 640 185 696 207 900 113 1080 196V360H0Z"/>
    <path fill="#fff8e8" d="m305 109 87-66 104 81-74-26 5 17-43-29-34 39 4-20z"/>
    <path fill="${ink}" opacity=".6" d="M0 137Q218 235 315 210T609 242Q852 218 1080 126V332H0Z"/>
    <path fill="#fff2c9" d="M0 242H1080V350H0Z"/>
    <path fill="${sky}" d="M0 251h684l-95 8h298l-190 13h383v90H0Z"/>
    <path fill="${ink}" d="M0 234q181 28 332 83 509 17 748-90v193H0Z"/>
    ${[[20,315,2.2],[100,302,1.5],[157,294,1],[209,314,.7],[865,300,.75],[921,300,1.3],[1033,301,2.2],[979,300,.9]].map(p=>pine(...p)).join("")}
    <path d="M545 82q11-3 24 9 5-17 23-17m22-22q14-2 21 7 7-12 20-13" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M45 384H1030" stroke="#fff4d7" opacity=".7" stroke-width="4" stroke-dasharray="78 38"/>
    <g stroke="#193340" stroke-width="5" stroke-linejoin="round">
      <path d="M387 223v-21h165v21M365 217h218" fill="none"/>
      <rect x="407" y="179" width="91" height="31" rx="8" fill="#df7648"/>
      <path d="M428 180v30m45-30v30" />
      <path d="M342 340V235q0-16 22-16h239q28 0 38 16l37 47q18 3 18 19v39Z" fill="#fff3d4"/>
      <path d="M342 283h337q17 0 17 18v39H342Z" fill="${van}"/>
      <path d="M358 236h66v36h-66zm83 0h63v36h-63zm81 0h55v36h-55zm72 0h30l29 36h-59z" fill="${ink}"/>
      <path d="M584 231v105M557 293h16M356 306h-14M692 302h-15" fill="none"/>
      <path d="M334 335h372v11H334Z" fill="#fff3d4"/>
    </g>${wheel(411)}${wheel(628)}
  </svg>`;
}

export async function buildCard(result, state) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  const [ink, sky] = palettes[result.first];
  const art = new Image();
  art.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(landscape(result.first));
  await art.decode();
  ctx.fillStyle = "#fffaf0";
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.drawImage(art, 0, 0);
  ctx.textBaseline = "top";
  function lines(text, x, y, width, height, size, weight = "normal", font = "Arial", color = ink) {
    let list;
    for (;;) {
      ctx.font = weight + " " + size + "px " + font;
      list = [""];
      for (const word of text.split(" ")) {
        const next = (list.at(-1) + " " + word).trim();
        if (ctx.measureText(next).width > width && list.at(-1)) list.push(word);
        else list[list.length - 1] = next;
      }
      if (list.length * size * 1.2 <= height && list.every(line => ctx.measureText(line).width <= width)) break;
      size--;
    }
    ctx.fillStyle = color;
    list.forEach((line,i) => ctx.fillText(line, x, y + i * size * 1.2));
  }
  const label = (text,y) => lines(text,66,y,952,42,30,"bold");
  label("MY TRIP PERSONALITY", 465);
  lines(result.personality,66,516,948,134,76,"bold","Georgia");
  label("LEADERSHIP ARCHETYPE",656);
  lines(result.archetype,66,704,948,64,48,"bold");
  lines(styles[result.first].name + " + " + styles[result.second].name,66,769,948,62,42);
  lines(result.meaning,66,851,948,152,41);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 1028, 1080, 300);
  const items = [["MY GOAL", styles[state.aim].name],["TRIP PREFERENCE",result.everyday],["HOTEL CRISIS",styles[state.crisis].name]];
  items.forEach(([k,v],i) => {
    lines(k,66,1080+i*84,351,44,30,"bold");
    lines(v,435,1068+i*84,589,65,46,"bold");
  });
  lines(result.insight,66,1366,948,154,41);
  label("A QUESTION TO CONSIDER",1544);
  lines(result.tension,66,1595,948,182,43,"bold","Georgia");
  ctx.fillStyle = ink;
  ctx.fillRect(0,1810,1080,110);
  lines("LEADERSHIP COMPASS     /     THE GROUP TRIP",66,1851,948,48,32,"bold","Arial","#fffaf0");
  return new Promise((resolve,reject) => canvas.toBlob(blob =>
    blob ? resolve(new File([blob], "my-leadership-card.png", {type: "image/png"})) : reject(Error("No image")), "image/png"));
}
