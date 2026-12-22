const g = window.GUILD;
const $ = (id) => document.getElementById(id);
const fmt = (n) => n.toLocaleString("en-US");

$("name").textContent = g.name;
$("tagline").textContent = g.tagline;
$("sample").hidden = !g.sample;

const ranked = [...g.members].sort((a, b) => b.glory - a.glory);
const total = ranked.reduce((sum, m) => sum + m.glory, 0);
$("total").textContent = fmt(total);
$("count").textContent = ranked.length;
$("average").textContent = fmt(ranked.length ? Math.round(total / ranked.length) : 0);

function render(query = "") {
  const q = query.trim().toLowerCase();
  const rows = ranked
    .map((m, i) => ({ ...m, rank: i + 1 }))
    .filter((m) => m.name.toLowerCase().includes(q))
    .map((m) => {
      const tr = document.createElement("tr");
      if (m.rank <= 3) tr.className = `top top${m.rank}`;
      for (const value of [m.rank, m.name, fmt(m.glory)]) tr.insertCell().textContent = value;
      const role = document.createElement("small");
      role.textContent = m.role;
      tr.cells[1].append(role);
      return tr;
    });
  $("rows").replaceChildren(...rows);
  $("empty").hidden = rows.length > 0;
}
render();
$("search").addEventListener("input", (e) => render(e.target.value));

for (const rule of g.rules) {
  const li = document.createElement("li");
  li.textContent = rule;
  $("ruleList").append(li);
}

$("guildId").textContent = g.guildId || "Coming soon";
$("region").textContent = g.region || "Coming soon";
if (g.guildId) {
  $("copy").hidden = false;
  $("copy").addEventListener("click", async () => {
    await navigator.clipboard.writeText(g.guildId);
    $("copy").textContent = "Copied";
  });
}
if (g.joinLink) {
  $("joinLink").href = g.joinLink;
  $("joinLink").hidden = false;
}
