/* ============ 1. CONTENT (all data, edit freely) ============ */
const GROUPS={S:["Science",["Physics","Biology","Chemistry"]],
 T:["Technology",["HTML","CSS","JavaScript","Python","Coding logic","Computer architecture","Networks"]],
 E:["Engineering",["Architecture"]],
 M:["Mathematics",["Algebra","Geometry","Trigonometry","Calculus"]]};
const SRC={HTML:"https://developer.mozilla.org/en-US/docs/Learn_web_development",CSS:"https://web.dev/learn/css",
 JavaScript:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting",Python:"https://docs.python.org/3/tutorial/",
 "Coding logic":"https://www.khanacademy.org/computing/computer-programming","Computer architecture":"https://www.khanacademy.org/computing/computer-science",
 Networks:"https://www.khanacademy.org/computing/computers-and-internet",Physics:"https://phet.colorado.edu/",
 Biology:"https://www.khanacademy.org/science/biology",Chemistry:"https://www.khanacademy.org/science/chemistry",
 Architecture:"https://www.khanacademy.org/humanities/art-history",Algebra:"https://www.khanacademy.org/math/algebra",
 Geometry:"https://www.khanacademy.org/math/geometry",Trigonometry:"https://www.khanacademy.org/math/trigonometry",
 Calculus:"https://www.khanacademy.org/math/calculus-1"};
/* [topic, title, emoji, plain-English, deeper, visual, question, [correct, wrong, wrong]]  (array order = suggested order) */
const RAW=[
["HTML","What is HTML?","🏗️","HTML is the skeleton of every web page. It labels each piece: a heading, a picture, a button.","The labels are called tags. A heading tag wraps text, and the browser reads the tags to build the page.","📄 text → 🏷️ tags → 🌐 page","HTML is mostly used to…",["Label parts of a page","Make pages move","Store passwords"]],
["HTML","Links","🔗","A link jumps you to another page. The whole web is pages joined by links.","The a tag makes a link. Its href part says where the link goes.","🏠 → 🔗 → 🌍","Which part says where a link goes?",["href","bold","title"]],
["CSS","CSS is the style","🎨","HTML builds the page. CSS picks the colors, fonts, and spacing.","A CSS rule has a target and settings, like “make every heading purple.”","⬜ plain → 🎨 styled → 😍","What does CSS change?",["How a page looks","The page address","Your Wi-Fi"]],
["JavaScript","What is JavaScript?","⚡","JavaScript makes pages react: buttons, games, and live updates.","A variable remembers a value, like a game score. Code can change it when you click.","👆 click → ⚡ code → 🎮 score +1","What does a variable do?",["Remembers a value","Draws a picture","Turns off the screen"]],
["JavaScript","Loops","🔁","A loop repeats steps so you don’t have to. Computers never get bored.","A loop can count 1, 2, 3 by adding one each time until it reaches a limit.","1️⃣ → 2️⃣ → 3️⃣ → 🛑","A loop is great for…",["Repeating steps","Saving files","Changing colors only"]],
["Python","Why Python?","🐍","Python reads almost like English, so it’s a popular first language. It powers games, science, and AI.","print shows text on the screen. Spaces at the start of a line group steps together.","⌨️ code → 🐍 Python → 💬 output","Which command shows text in Python?",["print","paint","display!"]],
["Python","Making choices","🤔","Code can decide: if something is true, do one thing. Otherwise, do another.","In a game: if health is zero, show game over. Otherwise, keep playing.","❓ check → ✅ yes path / ❌ no path","If health is 0 in the game rule, what happens?",["Game over","Keep playing","Nothing"]],
["Coding logic","Algorithms","🧩","An algorithm is a recipe: clear steps that solve a problem. Making a sandwich is one.","Computers need the steps in the exact right order with nothing missing.","🍞 → 🧈 → 🥪","An algorithm is…",["Step-by-step instructions","A kind of computer","A video game"]],
["Coding logic","Debugging","🐛","A bug is a mistake in code. Debugging is hunting it down. Every coder does it daily.","Test small pieces, read the error message, and change one thing at a time.","🐛 bug → 🔍 look → 🔧 fix","What is debugging?",["Finding and fixing mistakes","Writing a new app","Deleting code"]],
["Computer architecture","Inside a computer","🖥️","The CPU is the brain. Memory holds what it’s working on now. Storage keeps files for later.","The CPU repeats three steps billions of times a second: fetch, decode, execute.","💾 storage → 🧠 memory → ⚙️ CPU","Which part is the brain?",["CPU","Storage","Screen"]],
["Networks","How the internet works","🌐","When you open a site, your device asks a faraway computer called a server, and it sends the page back.","Messages are cut into small packets that travel separately and get rebuilt at the end.","📱 ask → 🛰️ network → 🖥️ server","Where does a website live?",["On a server","Inside your screen","Only in the air"]],
["Physics","Gravity","🍎","Gravity is the pull between things. Earth pulls you down, so you stay on the ground.","Bigger objects pull harder. The Moon’s pull moves the oceans and makes tides.","🌍 ⬇️ 🍎","Why do things fall?",["Gravity pulls them","Air pushes them","They get tired"]],
["Physics","Circuits","🔋","A circuit is a loop that lets electricity flow. Break the loop and the light goes off.","A battery pushes, wires carry, and a bulb uses the energy.","🔋 → 〰️ → 💡 → back to 🔋","What happens if a circuit is broken?",["Electricity stops","It gets brighter","Nothing"]],
["Biology","Cells","🔬","Cells are the tiny building blocks of every living thing. You have trillions.","The nucleus is like a control room that holds the cell’s instructions.","🧫 cell → 🧬 DNA inside","Cells are…",["Building blocks of life","Types of batteries","Only found in plants"]],
["Chemistry","Atoms","⚛️","Everything is made of atoms, too small to see. Atoms join to make molecules like water.","Water is two hydrogen atoms and one oxygen atom, written H2O.","H + H + O → 💧","Water is made of…",["Hydrogen and oxygen","Only oxygen","Salt"]],
["Architecture","Why buildings stand","🏛️","Engineers choose shapes and materials so weight spreads out. Triangles and arches are very strong.","A bridge’s triangles share the load, so no single piece carries too much.","🔺 shares weight → 🌉 stays up","Which shape is very strong?",["Triangle","Wobbly line","Blob"]],
["Algebra","Mystery numbers","❓","A variable is a letter standing for a number you don’t know yet, like x.","If x + 2 = 5, then x = 3. Do the same thing to both sides to keep it balanced.","⚖️ x + 2 = 5 → x = 3","If x + 2 = 5, what is x?",["3","7","2"]],
["Geometry","Shapes and angles","📐","Geometry is about shapes, sizes, and angles. The angles in a triangle always add up to 180 degrees.","A right angle is 90 degrees. A triangle with one right angle shares the other 90 between its two other angles.","🔺 90 + 45 + 45 = 180","Triangle angles add up to…",["180 degrees","90 degrees","360 degrees"]],
["Trigonometry","Angles and sides","🌊","Trigonometry connects angles to side lengths. It helps build ramps, make games, and measure heights.","Sine, cosine, and tangent are three ratios of a triangle’s sides.","📐 angle → 📏 side lengths","Trigonometry links angles to…",["Side lengths","Colors","Weather"]],
["Calculus","Rate of change","📈","Calculus measures change, like how fast a car is speeding up at one exact moment.","It splits change into tiny slices so you can add them up or zoom in on one.","🚗 speed ↗ over time","Calculus studies…",["Change","Only shapes","Spelling"]]
];
const EXTRA = [
  {
    facts: [
      "HTML stands for HyperText Markup Language.",
      "HTML uses tags to organize webpage content.",
      "Browsers interpret HTML to display webpages."
    ],

    note: "HTML controls structure, CSS controls appearance, and JavaScript controls interactions.",

    summary: "HTML provides the structure of a webpage using elements such as headings, paragraphs, images, and links."
  },

  {
    facts: [
      "The <a> element creates hyperlinks.",
      "The href attribute specifies the destination.",
      "Links can connect different pages or websites."
    ],

    note: "Always check that your href contains the correct destination.",

    summary: "HTML links allow users to navigate between webpages using anchor elements and href attributes."
  },

  {
    facts: [
      "CSS stands for Cascading Style Sheets.",
      "CSS controls colors, fonts, spacing, and layouts.",
      "CSS uses selectors to target HTML elements."
    ],

    note: "HTML and CSS work together. CSS cannot replace the structure provided by HTML.",

    summary: "CSS makes webpages visually appealing by controlling their appearance and layout."
  }

  // Continue adding information for the remaining lessons.
];

const LESSONS=RAW.map((r,i)=>({id:i,topic:r[0],title:r[1],emoji:r[2],simple:r[3],deeper:r[4],viz:r[5],q:r[6],opts:r[7],link:SRC[r[0]]}));
const GOAL=3;

/* ============ 2. SAVED STATE ============ */
const blank={name:"Olivia",topics:[],done:[],saved:[],viewed:[],xp:0,streak:0,lastDay:"",today:"",count:0};
let S={...blank};
try{S={...blank,...JSON.parse(localStorage.getItem("edu")||"{}")}}catch(e){}
const save=()=>{try{localStorage.setItem("edu",JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const dstr=d=>d.toISOString().slice(0,10), TODAY=dstr(new Date());
if(S.today!==TODAY){S.today=TODAY;S.count=0}
let view=S.topics.length?"home":"landing", openLetter="", panel="", editing=false;
const mine=()=>LESSONS.filter(l=>S.topics.includes(l.topic));
const byId=id=>LESSONS[id];
const say=t=>{$("bubble").textContent=t};

/* ============ 3. SMALL BUILDING BLOCKS ============ */
const lcard=l=>`<button class="lcard" data-open="${l.id}"><span class="em" aria-hidden="true">${l.emoji}</span><span><b>${l.title}</b><br><small>${l.topic}${S.done.includes(l.id)?" · done ✓":""}</small></span></button>`;
const list=(a,msg)=>a.length?a.map(lcard).join(""):`<p class="empty">${msg}</p>`;
const sec=(t,html)=>`<h3 class="sec">${t}</h3>${html}`;
const shuffle=a=>[...a].sort(()=>Math.random()-.5);

/* ============ 4. PAGES ============ */
const PAGES={
landing(){
  const letters=Object.keys(GROUPS).map(k=>`<button class="letter" data-letter="${k}" aria-expanded="${openLetter===k}">${k}<small>${GROUPS[k][0]}</small></button>`).join("");
  let drop="";
  if(openLetter)drop=`<div class="chips">${GROUPS[openLetter][1].map(t=>`<button class="chip" data-topic="${t}" aria-pressed="${S.topics.includes(t)}">${t}</button>`).join("")}</div>`;
  return `<div class="mascot" style="font-size:54px" aria-hidden="true">/ᐠ˵- ⩊ -˵マ </div>
  <h1>Hi! What are you curious about?</h1>
  <p class="sub">Tap a letter, then pick any topics that sound fun. You can change them anytime.</p>
  <div class="stem">${letters}</div>${drop}
  <p class="sub">${S.topics.length?"Picked: "+S.topics.join(", "):"Nothing picked yet"}</p>
  <button class="btn fill" data-start ${S.topics.length?"":"disabled"}>${editing?"Save my topics":"Start exploring"}</button>`;
},
home(){
  const v=S.viewed.map(byId), cont=v.filter(l=>!S.done.includes(l.id)).slice(0,3);
  const rec=mine().filter(l=>!S.viewed.includes(l.id)).slice(0,3);
  return `<h2>Hi ${S.name}!</h2><p class="sub">Pick up where you left off.</p>
  <div class="tools3"><button class="btn" data-panel="review">🔁 Review</button><button class="btn" data-panel="quiz">❓ Quiz</button><button class="btn" data-panel="summary">📝 Summary</button></div>
  <div id="panel"></div>
  ${sec("Recently viewed",list(v.slice(0,3),"Nothing yet. Try a lesson below."))}
  ${sec("Lessons to continue",list(cont,"You’re all caught up."))}
  ${sec("Recommended for you",list(rec,"You’ve seen everything in your topics!"))}`;
},
interests(){
  if(!S.topics.length)return `<p class="empty">No topics yet.</p>`;
  return `<h2>Your interests</h2><p class="sub">Lessons are in a suggested order, but you can start anywhere.</p>`+
  S.topics.map((t,i)=>{
    const ls=LESSONS.filter(l=>l.topic===t), n=ls.filter(l=>S.done.includes(l.id)).length;
    return `<details ${i===0?"open":""}><summary>${t} (${n}/${ls.length} done)</summary>${ls.map((l,j)=>lcard({...l,title:(j+1)+". "+l.title})).join("")}</details>`;
  }).join("")+`<button class="btn" data-edit>Add or remove topics</button>`;
},
feed(){
  const a=mine().sort((x,y)=>LESSONS.filter(l=>l.topic===x.topic).indexOf(x)-LESSONS.filter(l=>l.topic===y.topic).indexOf(y));
  return `<h2>Browse</h2><p class="sub">Short lessons from your topics.</p>`+(a.length?a.map(l=>`<div class="fcard"><span class="tag">${l.topic}</span><h3 style="margin-top:8px">${l.emoji} ${l.title}</h3><p>${l.simple}</p><button class="btn fill" data-open="${l.id}">Open lesson</button></div>`).join(""):`<p class="empty">Pick some topics first.</p>`);
},
saved(){return `<h2>Bookmarks</h2>`+list(S.saved.map(byId),"Tap the bookmark inside a lesson to save it here.")},
profile(){
  return `<h2>Profile</h2>
  <label for="nm" class="sub">Your name</label><input type="text" id="nm" value="${S.name}" maxlength="20">
  <p class="sub" style="margin-top:12px">⭐ ${S.xp} points · 🔥 ${S.streak} day streak · ${S.done.length} lessons done</p>
  <div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn" data-edit>Edit topics</button><button class="btn" data-theme>Light / dark</button><button class="btn" data-reset>Reset demo</button></div>
  ${sec("History",list(S.viewed.map(byId),"Lessons you open will show up here."))}`;
}};

/* ============ 5. LESSON SHEET ============ */
function openLesson(id){
  const l=byId(id);
  S.viewed=[id,...S.viewed.filter(x=>x!==id)];save();
  const shown=shuffle(l.opts);
  $("sheet").innerHTML=`<button class="btn" data-close>← Back</button>
  <button class="btn ${S.saved.includes(id)?"fill":""}" data-save="${id}">${S.saved.includes(id)?"Bookmarked":"Bookmark"}</button>
  <div style="margin-top:12px"><span class="tag">${l.topic}</span></div>
  <h2 style="margin-top:8px">${l.emoji} ${l.title}</h2>
  <div class="viz" aria-label="Picture of the idea">${l.viz}</div>
  <p>${l.simple}</p>
  <img src="https://picsum.photos/seed/picsum/200/100/?${l.topic}" alt="Video" style="background: gray; width:100%;border-radius:12px;margin:10px 0 height:300px;object-fit:cover">
  <button class="btn" data-deeper>Explain more</button>
  <div class="layer hidden" id="deeper"><p style="margin:0 0 10px">${l.deeper}</p><a class="btn fill" style="display:inline-flex;align-items:center;text-decoration:none" href="${l.link}" target="_blank" rel="noopener">Learn more at the source</a></div>
  <h3 class="sec">Quick check</h3><b>${l.q}</b>
  <div class="opts">${shown.map(o=>`<button class="opt" data-ans="${o}">${o}</button>`).join("")}</div>
  <p class="fb" id="fb" aria-live="polite"></p>
  `;
  $("sheet").dataset.id=id;$("sheet").classList.remove("hidden");$("sheet").scrollTop=0;
}
function answer(btn){
  const l=byId(+$("sheet").dataset.id), fb=$("fb");
  if(btn.dataset.ans===l.opts[0]){
    btn.classList.add("right");document.querySelectorAll("#sheet .opt").forEach(b=>b.disabled=true);
    if(!S.done.includes(l.id)){
      S.done.push(l.id);S.xp+=15;S.count++;streak();
      say(S.count===GOAL?"Daily goal done! See you tomorrow! 🎉":S.count+" of "+GOAL+" lessons today. Nice! 🎉");
    }else fb.textContent="Correct!";
    save();hud();
  }else{btn.classList.add("wrong");fb.textContent="Not quite. Try another, everyone gets stuck here.";}
}
function streak(){
  if(S.lastDay===TODAY)return;
  const y=new Date();y.setDate(y.getDate()-1);
  S.streak=S.lastDay===dstr(y)?S.streak+1:1;S.lastDay=TODAY;
}

/* ============ 6. HOME PANELS (review / quiz / summary) ============ */
function showPanel(kind){
  const box=$("panel");
  const pool=S.viewed.length?S.viewed.map(byId):mine();
  if(kind==="review")box.innerHTML=`<div class="panel"><b>Review what you’ve seen</b>${list(S.viewed.map(byId),"Open a lesson first, then come back to review.")}</div>`;
  if(kind==="summary")box.innerHTML=`<div class="panel"><b>Quick summaries</b>${S.viewed.length?S.viewed.map(byId).map(l=>`<p><b>${l.emoji} ${l.title}:</b> ${l.simple}</p>`).join(""):`<p class="empty">Nothing to summarize yet.</p>`}</div>`;
  if(kind==="quiz"){
    if(!pool.length){box.innerHTML=`<div class="panel empty">Pick topics first.</div>`;return}
    const l=pool[Math.floor(Math.random()*pool.length)];
    box.innerHTML=`<div class="panel"><b>${l.q}</b><div class="opts">${shuffle(l.opts).map(o=>`<button class="opt" data-qa="${o}" data-right="${l.opts[0]}">${o}</button>`).join("")}</div><p class="fb" id="qfb" aria-live="polite"></p><button class="btn" data-panel="quiz">Next question</button></div>`;
  }
}

/* ============ 7. WIRING ============ */
function hud(){
  $("xp").textContent=S.xp;$("streak").textContent=S.streak;
  $("goalfill").style.width=Math.min(100,S.count/GOAL*100)+"%";
  $("goalbar").setAttribute("aria-valuenow",Math.min(S.count,GOAL));
}
function render(){
  const app=view!=="landing";
  $("top").classList.toggle("hidden",!app);$("nav").classList.toggle("hidden",!app);
  document.querySelectorAll("#nav button").forEach(b=>b.setAttribute("aria-current",b.dataset.go===view));
  $("main").innerHTML=PAGES[view]();$("main").scrollTop=0;
  if(app)hud();
  if(view==="profile")$("nm").oninput=e=>{S.name=e.target.value||"friend";save()};
}
const go=v=>{view=v;panel="";render()};
document.addEventListener("click",e=>{
  const t=e.target.closest("button,a");if(!t)return;const d=t.dataset;
  if(d.go)go(d.go);
  else if(d.letter){openLetter=openLetter===d.letter?"":d.letter;render()}
  else if(d.topic){S.topics=S.topics.includes(d.topic)?S.topics.filter(x=>x!==d.topic):[...S.topics,d.topic];save();render()}
  else if("start" in d){save();editing=false;go("home");say("Great picks! Let’s learn something fun.")}
  else if("edit" in d){editing=true;openLetter="";go("landing")}
  else if(d.open!==undefined)openLesson(+d.open);
  else if("close" in d){$("sheet").classList.add("hidden");render();hud()}
  else if("deeper" in d)$("deeper").classList.toggle("hidden");
  else if(d.ans!==undefined)answer(t);
  else if(d.save!==undefined){const id=+d.save;S.saved=S.saved.includes(id)?S.saved.filter(x=>x!==id):[...S.saved,id];save();t.textContent=S.saved.includes(id)?"Bookmarked":"Bookmark";t.classList.toggle("fill")}
  else if(d.panel)showPanel(d.panel);
  else if(d.qa!==undefined){const ok=d.qa===d.right;t.classList.add(ok?"right":"wrong");$("qfb").textContent=ok?"Correct! 🎉":"Not quite. Try again!"}
  else if("theme" in d){const r=document.documentElement;r.dataset.theme=r.dataset.theme==="dark"?"light":"dark"}
  else if("reset" in d){try{localStorage.removeItem("edu")}catch(x){}location.reload()}
});
render();
if(view!=="landing")say("Welcome back, "+S.name+"!");
