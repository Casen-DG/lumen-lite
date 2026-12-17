const KEY = "lumen-lite.rules";

export function renderRules(list, form, input, base) {
  let rules = base;
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (Array.isArray(s)) rules = s;
  } catch (e) {}
  const draw = () => {
    list.innerHTML = "";
    rules.forEach((r, i) => {
      const li = document.createElement("li");
      li.append(r + " ");
      const b = document.createElement("button");
      b.textContent = "删除";
      b.onclick = () => { rules = rules.filter((_, j) => j !== i); save(); };
      li.append(b);
      list.append(li);
    });
  };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(rules)); } catch (e) {}
    draw();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const t = input.value.trim();
    if (t) { rules = rules.concat(t); input.value = ""; save(); }
  };
  draw();
}
