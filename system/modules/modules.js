const KEY = "lumen-lite.modules";

export function renderModules(el, modules) {
  let st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  el.innerHTML = "";
  for (const m of modules) {
    const label = document.createElement("label");
    label.className = "mod";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = st[m.id] === true;
    const tag = document.createElement("span");
    const show = () => { tag.textContent = box.checked ? " 已启用" : " 已关闭"; };
    box.onchange = () => {
      st[m.id] = box.checked;
      try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
      show();
    };
    show();
    label.append(box, " " + m.name + "（" + m.id + "）", tag);
    el.append(label);
  }
}
