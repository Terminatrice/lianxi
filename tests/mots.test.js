// Onglet Mots : la liste compte plus de mille mots, tout ce qui se touche doit
// être au-dessus d'elle. « Sauvegarder maintenant » était introuvable en bas de
// page (Daphnée, 17/12/2026).
const test = require("node:test");
const assert = require("node:assert");
const { kit, APP } = require("./outils");

test("« Sauvegarder maintenant » se voit à l'ouverture de l'onglet Mots, sans faire défiler", async () => {
  const app = await kit.ouvrirApp(APP, { etat: { "lianxi-sync": JSON.stringify({ token: "jeton-de-test" }) } });
  try {
    await app.page.click("#tab-words");
    const r = await app.page.evaluate(() => {
      const b = [...document.querySelectorAll("#view-words button")].find(x => x.textContent.trim() === "Sauvegarder maintenant");
      return { bas: b.getBoundingClientRect().bottom + window.scrollY, ecran: window.innerHeight };
    });
    assert.ok(r.bas <= r.ecran, `bouton à ${Math.round(r.bas)} px pour un écran de ${r.ecran} px`);
  } finally { await app.fermer(); }
});
