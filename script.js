const phrases = ["Analista de Dados", "Founder da Nivelo", "Automação + Dados + Negócios", "Estudante de ADS"];
const el = document.getElementById("typing");
let pi = 0, ci = 0, del = false;
(function type(){
  const p = phrases[pi];
  el.textContent = p.slice(0, ci);
  if(!del && ci < p.length){ ci++; setTimeout(type, 70); }
  else if(!del){ del = true; setTimeout(type, 1600); }
  else if(ci > 0){ ci--; setTimeout(type, 35); }
  else { del = false; pi = (pi+1) % phrases.length; setTimeout(type, 300); }
})();
document.getElementById("themeBtn").addEventListener("click", (e) => {
  document.body.classList.toggle("dark");
  e.target.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document.querySelectorAll("#projectGrid .card").forEach(card => {
      card.style.display = (f === "all" || card.dataset.cat === f) ? "" : "none";
    });
  });
});
