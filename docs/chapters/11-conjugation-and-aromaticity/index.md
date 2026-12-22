# Chapter 11: Conjugation, Aromaticity, and Benzene Chemistry

*Part III — Core Organic Reactions*

!!! info "Learning Objectives (Bloom's Taxonomy)"
    By the end of this chapter, you will be able to:

    - **Recognize** *(Understand)* conjugated $\pi$ systems and predict the cyclohexene product of a **Diels–Alder cycloaddition**.
    - **Apply** *(Apply)* **Hückel's rule ($4n+2$)** to classify cyclic compounds as aromatic, antiaromatic, or nonaromatic.
    - **Draw** *(Create)* the two-step **Electrophilic Aromatic Substitution (EAS)** mechanism for halogenation, nitration, sulfonation, and Friedel–Crafts reactions.
    - **Predict** *(Analyze)* regioselectivity (*ortho/para* vs. *meta*) and reactivity (activating vs. deactivating) of substituted benzene rings.

**Prerequisites:** [Chapter 2 — Resonance](../02-bonding-lewis-resonance/index.md), [Chapter 9 — Alkenes](../09-alkenes-and-alkynes/index.md)

---

## 11.1 Conjugation & The Diels–Alder Reaction

When two double bonds are separated by exactly one single bond ($\ce{C=C-C=C}$), their $p$ orbitals overlap continuously across all four carbons—a **conjugated diene**. Conjugation lowers energy and enables one of the most celebrated reactions in organic chemistry:

- **Diels–Alder [4+2] Cycloaddition:** A concerted, single-step reaction between a **conjugated diene** (4 $\pi$ electrons, in its *s-cis* shape) and a **dienophile** (an alkene with electron-withdrawing groups, 2 $\pi$ electrons) that forms a **6-membered cyclohexene ring** in one step—creating two new C–C $\sigma$ bonds simultaneously!

---

## 11.2 Benzene & Hückel's Rule ($4n+2$)

<div class="mol-grid">
  <div class="mol-card">
    <div class="mol-name">Benzene ($\ce{C6H6}$)</div>
    <canvas data-smiles="c1ccccc1" width="200" height="140"></canvas>
    <div class="mol-meta">6 delocalized $\pi$ electrons ($n=1$): extraordinarily stable!</div>
  </div>
  <div class="mol-card">
    <div class="mol-name">Phenol ($\ce{C6H5OH}$)</div>
    <canvas data-smiles="Oc1ccccc1" width="200" height="140"></canvas>
    <div class="mol-meta">Strong *ortho/para* activator</div>
  </div>
  <div class="mol-card">
    <div class="mol-name">Nitrobenzene ($\ce{C6H5NO2}$)</div>
    <canvas data-smiles="[O-][N+](=O)c1ccccc1" width="200" height="140"></canvas>
    <div class="mol-meta">Strong *meta* deactivator</div>
  </div>
</div>

Benzene refuses to undergo normal alkene addition with $\ce{Br2}$—because addition would destroy its massive **aromatic stabilization energy** ($\approx 150\,\text{kJ/mol}$!). A molecule is **aromatic** if and only if it meets **4 criteria**:
1. **Cyclic** (a closed ring)
2. **Fully conjugated** (every ring atom has a $p$ orbital)
3. **Planar** (flat so $p$ orbitals overlap)
4. **Hückel's Rule:** Contains **$4n + 2$ $\pi$ electrons** ($2, 6, 10, 14, \dots$). *(A flat, cyclic, fully conjugated ring with $4n$ $\pi$ electrons—like cyclobutadiene with $4\,\pi\,e^-$—is extra-UNSTABLE, or **antiaromatic**!)*

---

## 11.3 Electrophilic Aromatic Substitution (EAS)

Instead of addition, benzene undergoes **Substitution**—swapping one ring H for an electrophile ($\ce{E+}$) so the aromatic ring is **restored** at the end!

1. **Step 1 (Slow):** Benzene's $\pi$ bond attacks a super-strong electrophile ($\ce{E+}$), forming a resonance-stabilized carbocation (**arenium / sigma complex**).
2. **Step 2 (Fast):** A base removes the proton on that carbon, **snapping aromaticity right back**!

| EAS Reaction | Reagents | Group Installed ($\ce{-E}$) |
|--------------|----------|------------------------------|
| **Bromination / Chlorination** | $\ce{Br2 / FeBr3}$ or $\ce{Cl2 / FeCl3}$ | $\ce{-Br}$ or $\ce{-Cl}$ |
| **Nitration** | $\ce{HNO3 / H2SO4}$ | $\ce{-NO2}$ |
| **Sulfonation** | $\ce{SO3 / H2SO4}$ | $\ce{-SO3H}$ |
| **Friedel–Crafts Alkylation** | $\ce{R-Cl / AlCl3}$ | $\ce{-R}$ (watch for rearrangements!) |
| **Friedel–Crafts Acylation** | $\ce{RCOCl / AlCl3}$ | $\ce{-COR}$ (no rearrangements!) |

### Directing Effects: Where Does the Second Group Go?
- **Electron-Donating Groups (Activators — faster than benzene):** $\ce{-OH, -OR, -NH2, -NR2, -R}$ donate electron density into the ring and direct incoming electrophiles to the ***ortho* (1,2) and *para* (1,4)** positions!
- **Electron-Withdrawing Groups (Deactivators — slower than benzene):** $\ce{-NO2, -CN, -SO3H, -COR, -COOH}$ pull electron density out and direct incoming electrophiles to the ***meta* (1,3)** position!
- **Halogens ($\ce{-F, -Cl, -Br, -I}$):** The famous exception—**weakly deactivating** (inductive pull), yet ***ortho/para*-directing** (lone-pair resonance donation)!

---

## Key Takeaways

- **Aromaticity** = Cyclic + Fully Conjugated + Planar + **$4n+2$ $\pi$ electrons**.
- Benzene does **substitution (EAS)** rather than addition so it keeps its aromatic stability.
- **EDGs activate & direct *ortho/para***; **EWGs deactivate & direct *meta***; **halogens deactivate & direct *ortho/para***.

[Take the Chapter 11 Quiz](quiz.md){ .md-button .md-button--primary }
