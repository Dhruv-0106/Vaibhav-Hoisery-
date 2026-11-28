// ====== EDIT THESE DETAILS ======
const SHOP = {
  name: "Vaibhav Uniform & Hosiery Centre",
  phone: "919371108104",          // main WhatsApp number (country code, no + or spaces)
  phone2: "919637051540",         // second number
  phoneShow: "+91 93711 08104",
  phone2Show: "+91 96370 51540",
  map: "https://maps.app.goo.gl/mLfc8J1PJyVzSrFq6",
  address: "Patel Chowk, Barshi - 413401",
  hours: "Open 10 am – 10 pm"
};
// ====== PRODUCTS (change names, sizes, colours freely) ======
const P = {
 "boys-uniform":{title:"Boys' school uniform",intro:"Shirts, shorts, trousers and accessories for school boys. We stock colours for most local schools.",items:[
  ["School shirt","Half & full sleeve · sizes 20–38","#bfe0ff"],
  ["School shorts","Elastic & belt types · all sizes","#c9d3ee"],
  ["School trousers","Grey, navy, khaki · sizes 20–38","#d6dbe8"],
  ["Tie, belt & badge","Per school colours","#ffdf85"],
  ["School socks","White, grey & navy","#e5f3ff"],
  ["Sweaters & blazers","Winter uniform","#b9c8f2"]]},
 "girls-uniform":{title:"Girls' school uniform",intro:"Shirts, pinafores, skirts and hair accessories for school girls, in school colours.",items:[
  ["School shirt / blouse","Half & full sleeve · all sizes","#bfe0ff"],
  ["Pinafore / tunic","Checks & plain · by school","#c9d3ee"],
  ["School skirt","Pleated & plain","#d6dbe8"],
  ["School trousers","Grey & navy","#e0e5f1"],
  ["Ribbons & hair bands","Matching school colours","#ffb3ab"],
  ["Socks & stockings","White, grey & navy","#e5f3ff"]]},
 "boys-kidswear":{title:"Boys' kids wear",intro:"Everyday, party and festival clothes for boys, plus hosiery and innerwear.",items:[
  ["T-shirts","Printed & plain · 1–14 years","#9fd0ff"],
  ["Shorts & 3/4ths","Cotton, comfortable fits","#8fe3c3"],
  ["Jeans & pants","Soft stretch, all sizes","#b9c8f2"],
  ["Night suits","Cotton sets","#ffdf85"],
  ["Kurta & ethnic sets","Festivals & functions","#ffb3ab"],
  ["Hosiery & innerwear","Vests, briefs, socks","#e5f3ff"]]},
 "girls-kidswear":{title:"Girls' kids wear",intro:"Frocks, tops, ethnic wear and innerwear for girls, from toddlers to teens.",items:[
  ["Frocks","Casual & party · 1–14 years","#ffb3ab"],
  ["Tops & leggings","Cotton, many colours","#8fe3c3"],
  ["Skirt sets","Co-ord sets","#ffdf85"],
  ["Night suits","Soft cotton","#9fd0ff"],
  ["Lehenga & kurti sets","Festivals & weddings","#ffc2d9"],
  ["Hosiery & innerwear","Camisoles, shorts, socks","#e5f3ff"]]}
};
const NAV=[["index.html","Home"],["boys-uniform.html","Boys uniform"],["girls-uniform.html","Girls uniform"],["boys-kidswear.html","Boys kids wear"],["girls-kidswear.html","Girls kids wear"]];
const page=document.body.dataset.page||"index";
document.getElementById("hdr").innerHTML=`<div class="bar wrap"><a class="logo" href="index.html">Vaibhav Uniform<small>& Hosiery Centre</small></a><nav aria-label="Main">${NAV.map(([h,t])=>`<a href="${h}"${h.startsWith(page)?' aria-current="page"':''}>${t}</a>`).join("")}</nav></div>`;
document.getElementById("ftr").innerHTML=`<div class="wrap"><div><h3>${SHOP.name}</h3><p>School uniforms and kids wear, all under one roof.</p></div><div><h3>Visit us</h3><p>${SHOP.address}<br>${SHOP.hours}<br><a href="${SHOP.map}" target="_blank" rel="noopener">View on Google Maps</a></p></div><div><h3>Call or WhatsApp</h3><p><a href="tel:+${SHOP.phone}">${SHOP.phoneShow}</a><br><a href="tel:+${SHOP.phone2}">${SHOP.phone2Show}</a><br><a href="https://wa.me/${SHOP.phone}">Chat on WhatsApp</a></p></div></div>`;
const cat=P[page];
if(cat){
 document.getElementById("head").innerHTML=`<div class="wrap"><h1>${cat.title}</h1><p>${cat.intro}</p></div>`;
 const shirt=c=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 6 8 14l6 14 8-3v33h20V25l8 3 6-14-14-8c-2 5-6 8-10 8s-8-3-10-8z" fill="#fff" stroke="#1d2b4f" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
 document.getElementById("grid").innerHTML=cat.items.map(([n,d,c])=>`<article class="card"><div class="pic" style="--c:${c}">${shirt()}</div><div class="info"><h3>${n}</h3><p>${d}</p><a class="btn alt" href="https://wa.me/${SHOP.phone}?text=${encodeURIComponent("Hi, I want to ask about: "+n+" ("+cat.title+")")}">Ask on WhatsApp</a></div></article>`).join("");
}
