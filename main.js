/* ===== EDIT YOUR DETAILS HERE ===== */
const CONTACT_EMAIL = "your-email@example.com";   // messages open in the visitor's mail app (mailto)
const FORM_ENDPOINT = "";                         // optional: paste a Formspree URL to send without a mail app

const socials = [
  { label: "GitHub",   url: "#" },
  { label: "LinkedIn", url: "#" },
  { label: "Telegram", url: "#" },
  { label: "Email",    url: "mailto:" + CONTACT_EMAIL }
];

const skills = [
  { name: "HTML", icon: "🌐", level: 90 },
  { name: "CSS", icon: "🎨", level: 88 },
  { name: "JavaScript", icon: "⚡", level: 80 },
  { name: "Responsive Web Design", icon: "📱", level: 90 },
  { name: "WordPress", icon: "📝", level: 80 },
  { name: "Joomla", icon: "🧩", level: 75 },
  { name: "Frontend Development", icon: "🖥️", level: 85 },
  { name: "Backend Development", icon: "🗄️", level: 70 }
];

// Real projects only. Add image: 'images/shot.webp' for a screenshot and a real url for the button.
const projects = [
  { title: "Dagi Habesha Lbs", desc: "Website for a Habesha traditional clothing business.", url: "#" },
  { title: "Admas Consulting Office", desc: "Company profile website for a consulting office.", url: "#" },
  { title: "Job Finder Website", desc: "Job board website for finding local job listings.", url: "#" }
];
/* ================================== */

const $ = (s, r = document) => r.querySelector(s);

$("#skillGrid").innerHTML = skills.map(s => `
  <div class="skill reveal"><div class="ico">${s.icon}</div>
  <h4>${s.name}<span class="grad">${s.level}%</span></h4>
  <div class="bar"><i data-w="${s.level}"></i></div></div>`).join("");

$("#projectGrid").innerHTML = projects.map(p => `
  <article class="proj reveal">
    <div class="thumb">${p.image ? `<img src="${p.image}" alt="${p.title} screenshot" loading="lazy">` : p.title.charAt(0)}</div>
    <div class="pbody"><h4>${p.title}</h4><p>${p.desc}</p>
    <a href="${p.url}" ${p.url !== "#" ? 'target="_blank" rel="noopener"' : ""}>View Project →</a></div>
  </article>`).join("");

$("#socials").innerHTML = socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join("");
$("#year").textContent = new Date().getFullYear();

/* Reveal + skill bars */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll("[data-w]").forEach(b => b.style.width = b.dataset.w + "%");
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* Nav, progress bar, scroll parallax */
const links = [...document.querySelectorAll("nav a")];
const secs = links.map(a => $(a.getAttribute("href")));
const img = $(".frame img"), portrait = $("#portrait");
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (y / h * 100) + "%";
  $("#nav").classList.toggle("solid", y > 30);
  let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === cur));
  img.style.transform = `translateY(${-(y / h) * 7}%)`;
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
addEventListener("mousemove", e => {
  const mx = (e.clientX / innerWidth - .5) * 8, my = (e.clientY / innerHeight - .5) * 6;
  portrait.style.transform = `perspective(900px) rotateY(${mx}deg) rotateX(${-my}deg)`;
});

/* Mobile menu */
const menu = $("#menu");
$("#burger").onclick = () => menu.classList.toggle("open");
links.forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

/* Typing effect */
const words = ["Full-Stack Web Developer", "Frontend Developer", "WordPress & Joomla Developer"];
let wi = 0, ci = words[0].length, del = false, pause = 0;
setInterval(() => {
  if (pause > 0) { pause--; return; }
  ci += del ? -1 : 1;
  $("#typed").textContent = words[wi].slice(0, ci);
  if (!del && ci === words[wi].length) { del = true; pause = 22; }
  else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
}, 85);

/* Contact form */
$("#form").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, st = $("#status"), d = Object.fromEntries(new FormData(f));
  st.className = "status";
  if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email) || !d.message) { st.classList.add("err"); st.textContent = "Please fill in all fields with a valid email."; return; }
  if (FORM_ENDPOINT) {
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw 0; f.reset(); st.textContent = "Thank you! Your message was sent.";
    } catch { st.classList.add("err"); st.textContent = "Something went wrong. Please try again."; }
  } else {
    location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Portfolio message from " + d.name)}&body=${encodeURIComponent(d.message + "\n\n" + d.name + " (" + d.email + ")")}`;
    st.textContent = "Opening your email app…";
  }
});
