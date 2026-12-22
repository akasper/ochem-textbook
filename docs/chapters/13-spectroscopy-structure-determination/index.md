# Chapter 13: Spectroscopy and Structure Determination

*Part IV — Structure Determination & Real-World Synthesis*

!!! info "Learning Objectives (Bloom's Taxonomy)"
    By the end of this chapter, you will be able to:

    - **Determine** *(Apply)* molecular weight and halogen clues (Cl/Br isotope ratios) from a **Mass Spectrum**.
    - **Identify** *(Apply)* key functional groups ($\ce{O-H}$, $\ce{N-H}$, $\ce{C=O}$, $\ce{C#N}$, $\ce{C=C}$) from **Infrared (IR)** absorption bands.
    - **Interpret** *(Analyze)* **$^1\text{H}$ NMR** spectra using number of signals, chemical shift ($\delta$ ppm), integration, and the **$n+1$ splitting rule**.
    - **Combine** *(Evaluate)* MS, IR, $^1\text{H}$ NMR, and $^{13}\text{C}$ NMR data to solve the exact structure of an unknown organic molecule.

**Prerequisites:** [Chapter 1 — Isotopes](../01-matter-atoms-periodic-table/index.md), [Chapter 5 — Functional Groups & IHD](../05-functional-groups-nomenclature-alkanes/index.md)

---

## 13.1 How Do Chemists "See" Molecules?

Molecules are a thousand times smaller than the wavelength of visible light—you cannot put ethanol under a microscope and see its bonds. Instead, chemists probe molecules with energy and read four complementary **spectroscopic fingerprints**:

| Technique | What It Measures | What It Tells You |
|-----------|------------------|-------------------|
| **Mass Spectrometry (MS)** | Mass-to-charge ratio ($m/z$) of ionized fragments | **Molecular weight** ($M^+$ peak), formula, and halogens (Br = 1:1 $M:M+2$; Cl = 3:1 $M:M+2$) |
| **Infrared (IR)** | Bond stretching vibrations (wavenumber $\text{cm}^{-1}$) | **Which functional groups** are present |
| **$^1\text{H}$ NMR** | Radio-wave resonance of proton nuclei in a magnetic field | **Exact carbon–hydrogen connectivity** (the #1 structural tool!) |
| **$^{13}\text{C}$ NMR** | Radio-wave resonance of $^{13}\text{C}$ nuclei | **How many chemically distinct carbons** exist (symmetry!) |

---

## 13.2 Infrared (IR) Spectroscopy: Functional Group Radar

Think of covalent bonds as tiny springs vibrating at characteristic frequencies. Stronger bonds and lighter atoms vibrate faster (higher $\text{cm}^{-1}$):

| IR Peak ($\text{cm}^{-1}$) | Appearance | Functional Group |
|----------------------------|------------|------------------|
| **3200–3600** | **Broad, smooth U-shape** | Alcohol **$\ce{O-H}$** (H-bonding broadens it!) |
| **2500–3300** | **Very broad, messy** (overlaps C–H) | Carboxylic acid **$\ce{O-H}$** |
| **3300–3500** | Medium (1 spike = $2^\circ$, 2 spikes = $1^\circ$) | Amine / Amide **$\ce{N-H}$** |
| **2100–2260** | Sharp | Triple bonds (**$\ce{C#C}$** or **$\ce{C#N}$**) |
| **1680–1750** | **Very strong, sharp dagger!** | Carbonyl **$\ce{C=O}$** (aldehyde, ketone, ester, acid) |

---

## 13.3 $^1\text{H}$ NMR Spectroscopy: Four Pieces of Information

1. **Number of Signals:** Tells you how many **chemically unique types of hydrogens** exist (symmetry merges equivalent H's into one signal).
2. **Chemical Shift ($\delta$, in ppm):** Electronegative atoms (O, N, halogens) pull electron clouds away (**deshielding**), pushing signals **downfield** (higher ppm):
   - Alkane $\ce{C-H}$: $0.9 - 1.8\,\text{ppm}$
   - Next to $\ce{C=O}$ ($\alpha$-H): $2.0 - 2.5\,\text{ppm}$
   - Next to O or halogen ($\ce{H-C-O}$): $3.3 - 4.5\,\text{ppm}$
   - Alkene ($\ce{C=C-H}$): $4.5 - 6.5\,\text{ppm}$
   - Aromatic ring ($\ce{Ar-H}$): $6.5 - 8.5\,\text{ppm}$
   - Aldehyde ($\ce{-CHO}$): $9.5 - 10.0\,\text{ppm}$
   - Carboxylic acid ($\ce{-COOH}$): $10.5 - 12.5\,\text{ppm}$
3. **Integration (Area under peak):** Gives the **relative number of hydrogens** producing each signal (e.g., 3H = methyl $\ce{-CH3}$; 2H = methylene $\ce{-CH2-}$).
4. **Spin–Spin Splitting ($n + 1$ Rule):** If a proton has **$n$ equivalent neighboring protons** on adjacent carbons (within 3 bonds), its signal splits into **$n + 1$ peaks**!
   - **Classic Ethyl Pattern ($\ce{-CH2-CH3}$):** The $\ce{-CH3}$ (3H) has 2 neighbors $\rightarrow$ **triplet** ($2+1=3$); the $\ce{-CH2-}$ (2H) has 3 neighbors $\rightarrow$ **quartet** ($3+1=4$)!

---

## Key Takeaways

- Always solve unknowns in order: **Formula & IHD (MS) $\rightarrow$ Functional Groups (IR) $\rightarrow$ Carbon Symmetry ($^{13}\text{C}$ NMR) $\rightarrow$ Piece Together Connectivity ($^1\text{H}$ NMR)**.
- A sharp IR peak at **$1715\,\text{cm}^{-1}$** screams **carbonyl ($\ce{C=O}$)**; a broad peak at **$3350\,\text{cm}^{-1}$** screams **alcohol ($\ce{O-H}$)**.
- In $^1\text{H}$ NMR, **integration** counts *these* hydrogens, while **$n+1$ splitting** counts *neighboring* hydrogens!

[Take the Chapter 13 Quiz](quiz.md){ .md-button .md-button--primary }
