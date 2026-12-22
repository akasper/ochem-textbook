# Chapter 3: 3D Molecular Shapes, Hybridization, and Intermolecular Forces

*AP Chemistry Bridge — Units 2 & 3: VSEPR, Hybridization & Intermolecular Forces*

!!! info "Learning Objectives (Bloom's Taxonomy)"
    By the end of this chapter, you will be able to:

    - **Predict** *(Apply)* 3D molecular geometry and bond angles from steric number using VSEPR theory.
    - **Assign** *(Apply)* $sp^3$, $sp^2$, or $sp$ hybridization to any carbon, nitrogen, or oxygen atom in an organic molecule.
    - **Contrast** *(Analyze)* sigma ($\sigma$) and pi ($\pi$) bonds and explain why double bonds cannot freely rotate.
    - **Translate** *(Apply)* between Lewis structures and organic **skeletal (bond-line)** drawings.
    - **Rank** *(Evaluate)* boiling points and water solubility using London dispersion, dipole–dipole, and hydrogen bonding forces.

**Prerequisites:** [Chapter 2 — Lewis Structures & Bond Polarity](../02-bonding-lewis-resonance/index.md)

---

## 3.1 VSEPR: Molecules Live in 3D

Flat Lewis structures on paper are misleading—molecules are 3D! **VSEPR** (*Valence Shell Electron Pair Repulsion*) has one simple rule: **regions of electron density repel each other and get as far apart in 3D space as possible.**

Count the **Steric Number (SN)** around an atom:
$$\text{Steric Number} = (\text{number of bonded atoms}) + (\text{number of lone pairs})$$

*(Note: A double or triple bond counts as **ONE** bonded atom / electron domain!)*

| Steric Number | Hybridization | Electron Geometry | Bond Angle | Example |
|:---:|:---:|---|:---:|---|
| **4** | $sp^3$ | Tetrahedral (or pyramidal/bent with lone pairs) | $109.5^\circ$ ($107^\circ, 104.5^\circ$) | $\ce{CH4}$, $\ce{NH3}$, $\ce{H2O}$ |
| **3** | $sp^2$ | Trigonal Planar | $120^\circ$ | $\ce{H2C=CH2}$, $\ce{H2C=O}$ |
| **2** | $sp$ | Linear | $180^\circ$ | $\ce{HC#CH}$, $\ce{CO2}$ |

### Interactive MicroSim: VSEPR & Hybridization Explorer

Click the bonding patterns below to see how steric number and lone pairs dictate hybridization, bond angles, and 3D shape:

<div class="iframe-container">
  <iframe class="microsim" src="../../sims/vsepr-hybridization-explorer/main.html" height="430" title="VSEPR and Hybridization Explorer"></iframe>
</div>

---

## 3.2 Orbital Hybridization, $\sigma$ Bonds, and $\pi$ Bonds

How does carbon—whose ground-state valence orbitals are one $2s$ and three $2p$ orbitals at $90^\circ$—form four identical bonds at $109.5^\circ$ in methane ($\ce{CH4}$)? It mathematically blends ("hybridizes") its orbitals:

- **$sp^3$ (1 $s$ + 3 $p$):** 4 hybrid orbitals pointing to tetrahedral corners ($109.5^\circ$). Used for **single bonds only**.
- **$sp^2$ (1 $s$ + 2 $p$):** 3 flat hybrid orbitals ($120^\circ$) + **1 unhybridized $p$ orbital** sticking straight up and down. Used for **double bonds**.
- **$sp$ (1 $s$ + 1 $p$):** 2 linear hybrid orbitals ($180^\circ$) + **2 perpendicular unhybridized $p$ orbitals**. Used for **triple bonds**.

### Sigma ($\sigma$) vs. Pi ($\pi$) Bonds
- **Sigma ($\sigma$) bond:** Head-on orbital overlap along the axis between two atoms. **Strong** and allows **free rotation** around the bond axis. Every single bond is $1\,\sigma$.
- **Pi ($\pi$) bond:** Side-by-side overlap of parallel unhybridized $p$ orbitals above and below the $\sigma$ bond. **Weaker and more exposed** than a $\sigma$ bond—which is why double bonds are reactive!
  - Double bond $= 1\,\sigma + 1\,\pi$.
  - Triple bond $= 1\,\sigma + 2\,\pi$.
  - **Restricted rotation:** Twisting a double bond would snap the side-by-side $\pi$ overlap, so double bonds are locked rigid!

---

## 3.3 Reading Skeletal (Bond-Line) Structures

Drawing every C and H in a 20-carbon drug molecule would be unreadable. Organic chemists use **skeletal structures**:
1. **Every bend (vertex) and every line end is a Carbon atom.**
2. **Hydrogens attached to Carbon are invisible**—simply add enough H's so every neutral carbon has 4 total bonds!
3. **Heteroatoms (O, N, Cl, Br, etc.) AND any hydrogens attached to them** are ALWAYS drawn explicitly.

<div class="mol-grid">
  <div class="mol-card">
    <div class="mol-name">Propane ($\ce{CH3CH2CH3}$)</div>
    <canvas data-smiles="CCC" width="200" height="140"></canvas>
    <div class="mol-meta">3 carbons: two ends ($\ce{CH3}$) + middle bend ($\ce{CH2}$)</div>
  </div>
  <div class="mol-card">
    <div class="mol-name">Ethanol ($\ce{CH3CH2OH}$)</div>
    <canvas data-smiles="CCO" width="200" height="140"></canvas>
    <div class="mol-meta">O–H is always shown explicitly</div>
  </div>
  <div class="mol-card">
    <div class="mol-name">Acetone ($\ce{CH3COCH3}$)</div>
    <canvas data-smiles="CC(=O)C" width="200" height="140"></canvas>
    <div class="mol-meta">Central $sp^2$ carbonyl carbon at $120^\circ$</div>
  </div>
</div>

---

## 3.4 Intermolecular Forces (IMFs), Boiling Points & Solubility

While covalent bonds hold atoms *inside* a molecule, **Intermolecular Forces (IMFs)** are the sticky attractions *between* neighboring molecules. Stronger IMFs = higher boiling point!

From weakest to strongest:
1. **London Dispersion Forces (LDF):** Present in *all* molecules due to temporary electron-cloud fluctuations. Stronger in **larger, longer molecules** with more surface area (pentane boils higher than methane; straight chains boil higher than compact spheres).
2. **Dipole–Dipole Forces:** Attractions between the $\delta^+$ end of one polar molecule and the $\delta^-$ end of another (e.g., acetone, $\ce{CH3COCH3}$).
3. **Hydrogen Bonding (H-Bonding):** A super-strong dipole–dipole attraction when H is directly bonded to **N, O, or F** and attracted to a lone pair on another N, O, or F.
   - Compare **ethanol** ($\ce{CH3CH2OH}$, bp $78^\circ\text{C}$, H-bonds!) vs. **dimethyl ether** ($\ce{CH3OCH3}$, exact same formula $\ce{C2H6O}$, bp $-24^\circ\text{C}$, NO O–H bond!). That $102^\circ\text{C}$ jump is pure hydrogen bonding!

**"Like Dissolves Like":** Polar, H-bonding molecules (like ethanol and sugar) dissolve in polar water; nonpolar hydrocarbons (like oil and hexane) dissolve in nonpolar solvents.

---

## Key Takeaways

- **Steric Number** instantly tells you hybridization: $4 \rightarrow sp^3$ ($109.5^\circ$), $3 \rightarrow sp^2$ ($120^\circ$), $2 \rightarrow sp$ ($180^\circ$).
- Single bonds ($\sigma$) rotate freely; double bonds ($\sigma + \pi$) are rigid and reactive.
- **Hydrogen bonding** (N–H, O–H, F–H) dramatically boosts boiling points and water solubility.

[Take the Chapter 3 Quiz](quiz.md){ .md-button .md-button--primary }
