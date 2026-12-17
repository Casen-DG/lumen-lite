export async function loadJSON(path) {
  const r = await fetch(path);
  if (!r.ok) throw new Error(path + " " + r.status);
  return r.json();
}

export const loadRegistry = () => loadJSON("./system/config/registry.json");
export const loadAgents = () => loadJSON("./AGENTS.json");
