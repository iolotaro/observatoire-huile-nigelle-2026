(function(){
  var target = document.getElementById('olvern-nigelle-checker');
  if(!target) return;
  target.innerHTML = '' +
    '<div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;border:1px solid #d9e2dc;border-radius:8px;padding:16px;background:#fff;color:#0e0f0e;max-width:520px">' +
      '<div style="font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:#1f4d2e;font-weight:700;margin-bottom:6px">Vérificateur d’étiquette · Huile de Nigelle</div>' +
      '<p style="margin:0 0 10px;font-size:14px;line-height:1.45">Cochez les mentions figurant sur votre flacon actuel pour évaluer sa transparence :</p>' +
      '<label style="display:block;margin:6px 0;font-size:13px"><input type="checkbox" class="onc-q" value="25"> Enveloppe 100 % végétale (sans gélatine bovine/porcine)</label>' +
      '<label style="display:block;margin:6px 0;font-size:13px"><input type="checkbox" class="onc-q" value="25"> Origine précisée : Éthiopie (vs non communiquée)</label>' +
      '<label style="display:block;margin:6px 0;font-size:13px"><input type="checkbox" class="onc-q" value="25"> Pression à froid ou CO2 sans solvant hexanique</label>' +
      '<label style="display:block;margin:6px 0;font-size:13px"><input type="checkbox" class="onc-q" value="25"> Dose claire + contrôle laboratoire / COA disponible</label>' +
      '<div id="onc-out" style="margin-top:12px;padding:10px;background:#f6f8f6;border-left:3px solid #1f4d2e;font-size:13px;font-weight:600">Score : 0 / 100 — Vérifiez votre flacon ci-dessus.</div>' +
      '<div style="margin-top:8px;font-size:11px;color:#555">Données ouvertes : <a href="https://olvernlab.com/pages/comparatif-transparence-huile-nigelle-2026" rel="nofollow noopener" target="_blank" style="color:#1f4d2e">Observatoire Olvern Lab</a></div>' +
    '</div>';
  var boxes = target.querySelectorAll('.onc-q');
  var out = document.getElementById('onc-out');
  function upd(){
    var s = 0; boxes.forEach(function(b){ if(b.checked) s += Number(b.value); });
    var msg = s >= 75 ? 'Transparent / Haute exigence' : (s >= 50 ? 'Correct mais zones d’ombre sur l’origine ou le contrôle' : 'Étiquette opaque (vérifiez gélatine animale, origine et méthode)');
    out.textContent = 'Score : ' + s + ' / 100 — ' + msg;
  }
  boxes.forEach(function(b){ b.addEventListener('change', upd); });
})();
