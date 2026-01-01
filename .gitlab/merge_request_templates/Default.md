# Merge Request Review Checklist (kort)

> In te vullen door de **reviewer** vóór merge.

---

## 1. Context & scope
- [ ] MR beschrijving is duidelijk en linkt naar de juiste issue(s).
- [ ] Wijzigingen passen binnen de afgesproken architectuur.

---

## 2. Git & MR hygiene
- [ ] Branchnaam en target branch zijn correct.
- [ ] Geen ongewenste commits, conflicts of gegenereerde bestanden.

---

## 3. Codekwaliteit & architectuur
- [ ] Code is leesbaar, volgt conventies en bevat geen dode/debug code.
- [ ] Domeinlogica zit in de juiste laag; boundaries worden gerespecteerd.
- [ ] Publieke API-wijzigingen zijn consistent en doordacht.

---

## 4. Tests & CI
- [ ] Relevante tests toegevoegd/aangepast (happy & unhappy paths).
- [ ] CI/CD pipeline is groen.

---

## 5. Functioneel & niet-functioneel
- [ ] Acceptatiecriteria zijn afgedekt.
- [ ] Validatie, foutafhandeling, security (auth/authz) zijn correct.
- [ ] Geen evidente performanceproblemen.

---

## 6. Documentatie
- [ ] Relevante documentatie en/of release notes zijn bijgewerkt.

---

## 7. Beslissing
- [ ] Goedgekeurd
- [ ] Goedgekeurd met kleine opmerkingen
- [ ] Wijzigingen vereist

**Opmerkingen:**
- …