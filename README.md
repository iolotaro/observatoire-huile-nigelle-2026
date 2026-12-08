# Observatoire Transparence Huile de Nigelle 2026 & Index Glycémique France (Open Data)

[![Web App](https://img.shields.io/badge/Web_App-GitHub_Pages-1f4d2e)](https://iolotaro.github.io/observatoire-huile-nigelle-2026/)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)

> **Transparence / Editorial Disclosure:** Cet observatoire open-data (JSON & CSV) est compilé et maintenu par **[Olvern Lab](https://olvernlab.com)** à partir des fiches publiques vérifiées au **08/12/2026**. Lorsqu'une marque ne communique pas une information (origine des graines, taux de thymoquinone, type de gélatine), la colonne indique explicitement `Non communiqué`.

## 1. Résumé exécutif (FR / EN)

* **FR — Audit de 22 marques d'huile de nigelle en capsules (FR, DE, UK, US) :** la majorité des références grand public omettent le pourcentage exact de thymoquinone sur leur étiquette, utilisent encore de la gélatine bovine (*Rindergelatine*) ou des graines égyptiennes standard (~1–2 % TQ), ou exigent 3 à 4 grosses capsules par jour.
* **EN — 22-Brand Black Seed Oil (*Nigella sativa*) Label Transparency Observatory:** Open JSON/CSV benchmark comparing capsule shells (vegan tapioca/HPMC vs. bovine gelatin), seed origin (Ethiopian *Habachiya* vs. Egyptian/unspecified), extraction method (cold-pressed vs. supercritical CO2), disclosed thymoquinone %, and batch COA availability across France, Germany, UK, and US.
* **Bonus Open Dataset :** **[180 aliments français avec Index Glycémique & Charge Glycémique](data/index-glycemique-france-180.json)** (d'après Atkinson et al. *International Tables of Glycemic Index* & ANSES Ciqual).

### Statistiques clés de l'audit (08/12/2026)
- **22 marques auditées** (`10 FR`, `8 DE`, `2 UK`, `2 US`)
- **6 marques sur 22 (27 %)** utilisent explicitement de la **gélatine animale** sur leurs gammes phares ou classiques (dont *GloryFeel*, *Abtei*, *Dieti Natura*, *Sanct Bernhard*, *Amazing Herbs*)
- **12 marques sur 22 (55 %)** n'affichent **aucun taux de thymoquinone** en façade
- **2 marques européennes D2C** mettent explicitement en avant l'origine **Éthiopie** (*Olvern Lab*, *British Supplements*)

## 2. Tableau comparatif vérifié (FR / DE / UK / US)

| Marque | Pays | Enveloppe | Origine | Extraction | Thymoquinone | Prix repère |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Olvern Lab | FR | Végétale (Vegan, sans gélatine) | Éthiopie (Habachiya) | Pression à froid (pureté 100 %) | Haute teneur naturelle Éthiopie (lot contrôlé) | 29,90 € (60 caps) · 59,80 € (3 mois / 0,66 €/j) |
| Dynveo | FR | Végétale (tapioca / glycérine végétale) | Bio (origine précise non mise en avant) | Extraction CO2 supercritique (sans solvant) | Titrée à 3 % thymoquinone + 55 % acide linoléique | ~24,90 € (60 capsules) |
| Amoseeds | FR | Végétale (100 % sans gélatine animale) | Égypte (Bio) | Première pression à froid | Non communiqué (titrage acide linoléique ~59 %) | ~17,99 € (souvent promo ~14,39 € / 90 caps) |
| Onatera | FR | Capsules molles (variable selon marque/lot) | Variable / Non communiqué en façade | Pression mécanique à froid | Non communiqué en façade | ~17,90 € (120 capsules) |
| Nat & Form | FR | Variable selon gamme (vérifier gélatine animale vs végétale) | Non communiqué en façade | Pression à froid (gélules bio selon gamme) | Non communiqué | ~8 € à 15 € |
| Dieti Natura | FR | Capsule classique (non positionnée vegan) | Non communiqué en façade (Bio selon référence) | Pression à froid | Non communiqué | ~8 € à 15 € |
| WeightWorld.fr | FR | Capsules molles (vérifier enveloppe selon lot) | Non communiqué en façade | Pression à froid | Non communiqué | ~19,99 € la boîte (dégressif 2-3 boîtes ~16 €) |
| Nutrimea | FR | Capsules molles | Non communiqué en façade | Pression à froid | Non communiqué | ~15 € à 22 € |
| SuperSmart | FR | Gélules / Softgels spécialisés | Extrait standardisé | Extrait standardisé | Standardisé thymoquinone | ~22 € à 30 € |
| La Compagnie des Sens (réf. liquide) | FR | Flacon huile liquide (pas de capsule — référence goût/pureté) | Égypte / Éthiopie selon lots | Première pression à froid vierge | Chromatographie disponible | Référence flacon huile pure |
| Sunday Natural | DE | Softgel Tapioca 100 % Vegan (sans gélatine, carraghénane ni PEG) | Égypte / sélection bio selon lots | Pression à froid | Linolsäure mis en avant (analyses labo publiées) | 26,90 € (~103,98 €/kg) |
| Natural Elements | DE | Options sans gélatine / végétales selon référence | Égypte (Bio) | Pression à froid | Non communiqué en titre (tests labo externes) | 26,99 € (~93,72 €/kg) |
| Nature Love | DE | Végétale (HPMC, vegan) | Égypte (Bio) | Pression à froid | Non communiqué en façade | Variable selon promotions |
| GloryFeel | DE | Gélatine bovine (Rindergelatine — NON vegan) | Non communiqué en façade | Pression à froid | Non communiqué | 27,99 € (~91,17 €/kg) |
| Abtei (dm) | DE | Gélatine animale + glycérine + colorants | Non communiqué | Non communiqué | Non communiqué | ~4 € à 13 € (droguerie dm) |
| Govinda (dm) | DE | Végétale (Vegan, sans gélatine animale) | Non communiqué en façade | Pression à froid | Non communiqué | 13,95 € (dm.de) |
| Naturtreu | DE | Végétale (100 % vegan) | Bio / sélection végétale | Pression à froid | Variable | ~18 € à 28 € |
| Kräuterhaus Sanct Bernhard | DE | Gélatine classique (vérifier selon référence) | Non communiqué en façade | Pression à froid | Non communiqué | ~10 € à 15 € |
| Holland & Barrett | UK | Végétale (amidon modifié + carraghénane) | Turquie / Méditerranée (variable) | Pression à froid | Non affiché sur l'emballage | £15.49 à £19.99 |
| British Supplements | UK | Végétale (Clean, 0 agents de charge) | Éthiopie (forte teneur mise en avant) | Haute puissance sans liants | Teneur élevée déclarée | Milieu / haut de gamme UK |
| Amazing Herbs | US | Gélatine bovine (softgels standards ; gammes végé à part) | Turquie / Égypte (Egyptian Reserve) | Pression à froid | ~0,6 % à >1 % TQ naturel selon gamme | $15 à $25 |
| Triquetra Health (TQ-Advanced) | US | Végétale (100 % vegan) | Sélection haute concentration | Extraction CO2 supercritique | Standardisée 5 % TQ (ou 20 % TQ4X) | $24 à $28 (60 softgels) |

## 3. Accès direct aux données & Outils gratuits

- **Application Web interactive :** https://iolotaro.github.io/observatoire-huile-nigelle-2026/
- **JSON marques :** [`data/observatoire-nigelle-2026.json`](data/observatoire-nigelle-2026.json) · [CSV](data/observatoire-nigelle-2026.csv)
- **JSON 180 aliments IG FR :** [`data/index-glycemique-france-180.json`](data/index-glycemique-france-180.json) · [CSV](data/index-glycemique-france-180.csv)
- **Widget vérificateur d'étiquette intégrable (0 €, sans traqueur) :** [`widget/embed.html`](widget/embed.html)
- **Outils & dossiers complets sur Olvern Lab :**
  - [Mécanisme biologique : thymoquinone, voies AMPK/GLUT4 et pic après repas](https://olvernlab.com/blogs/guides/mecanisme-thymoquinone-glycemie-apres-repas)
  - [Anti-Spike (Glucose Goddess) : avis, composition & alternative 2026](https://olvernlab.com/blogs/guides/anti-spike-glucose-goddess-avis-alternative-2026)
  - [Nigelle vs Berbérine vs Mûrier blanc (données & avis ANSES 2019)](https://olvernlab.com/blogs/guides/nigelle-vs-berberine-vs-murier-blanc-mecanismes)
  - [Comparatif transparence 2026](https://olvernlab.com/pages/comparatif-transparence-huile-nigelle-2026)
  - [Test 60s coup de fatigue après repas](https://olvernlab.com/pages/coup-de-barre-14h-solution)
  - [Tableau IG 180 aliments](https://olvernlab.com/pages/tableau-index-glycemique-aliments)
  - [Calculateur HbA1c](https://olvernlab.com/pages/calculateur-hba1c-glycemie)

## 4. Références scientifiques & réglementaires

1. Atkinson FS, Brand-Miller JC, Foster-Powell K, Buyken AE, Goletzke J. *International tables of glycemic index and glycemic load values 2021.* Am J Clin Nutr.
2. Nathan DM et al. *Translating the A1C assay into estimated average glucose values (ADAG).* Diabetes Care, 2008.
3. Littérature analytique *Nigella sativa* : écarts de fraction volatile en thymoquinone entre graines éthiopiennes (*Habachiya*) et égyptiennes (PubMed / NIH).
4. ConsumerLab : rapports indépendants documentant jusqu'à -60 % d'écart entre teneur réelle et étiquette sur des huiles de nigelle du commerce.
5. CJUE Arrêt **C-386/23 (*Novel Nutriology*)** & règlementation européenne EFSA sur les allégations botaniques.
