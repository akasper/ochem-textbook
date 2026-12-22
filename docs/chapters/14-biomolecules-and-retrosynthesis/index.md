# Chapter 14: Biomolecules and Retrosynthetic Thinking

*Part IV — Structure Determination & Real-World Synthesis*

!!! info "Learning Objectives (Bloom's Taxonomy)"
    By the end of this chapter, you will be able to:

    - **Connect** *(Analyze)* the four major classes of biomolecules (carbohydrates, proteins, lipids, nucleic acids) directly to the organic functional groups and reactions you mastered in Chapters 1–12.
    - **Explain** *(Understand)* how **zwitterions** and **peptide (amide) bonds** build 3D proteins.
    - **Apply** *(Apply)* **retrosynthetic analysis** (working backward from a target molecule using retrosynthetic arrows $\Rightarrow$) to plan short organic syntheses.

**Prerequisites:** [Chapters 5–13](../index.md)

---

## 14.1 Biochemistry Is Just Organic Chemistry in Water!

Every molecule in your body obeys the exact same principles of electronegativity, hydrogen bonding, stereochemistry, and carbonyl reactivity you just learned:

1. **Carbohydrates (Sugars):** Polyhydroxy aldehydes and ketones! **D-Glucose** ($\ce{C6H12O6}$) has 4 chiral centers and cyclizes intramolecularly via an alcohol attacking its own aldehyde to form a **cyclic hemiacetal**—which adopts a super-stable **all-equatorial cyclohexane-like chair conformation**!
2. **Amino Acids & Proteins:** Each amino acid contains a basic **amine** ($\ce{-NH2}$) and an acidic **carboxylic acid** ($\ce{-COOH}$). At physiological pH ($7.4$), the acid donates its proton to the amine to form a doubly charged neutral **zwitterion** ($\ce{H3N+-CHR-COO-}$). Linking amino acids via **amide (peptide) bonds** creates resonance-stabilized, planar protein backbones.
3. **Lipids & Cell Membranes:** Fats and oils are **triesters** (triglycerides) of glycerol and long hydrophobic fatty acids. *Cis* double bonds put kinks in unsaturated fatty acids, weakening London dispersion forces and keeping olive oil liquid at room temperature!
4. **Nucleic Acids (DNA & RNA):** Aromatic nitrogen bases (A, T, G, C) attached to sugar-phosphate backbones pair across the double helix via exact **hydrogen bonding** (A=T has 2 H-bonds; G$\equiv$C has 3 H-bonds).

---

## 14.2 Retrosynthetic Analysis: Thinking Backward Like a Chemist

How do pharmaceutical chemists invent routes to build a target drug like **aspirin** or **ibuprofen** from simple, cheap starting materials? Nobel laureate E. J. Corey formalized **Retrosynthetic Analysis**—working **backward** from the Target Molecule (TM) using an open double-shafted arrow ($\Longrightarrow$, read *"is made from"*):

<div class="mol-grid">
  <div class="mol-card">
    <div class="mol-name">Aspirin (Acetylsalicylic Acid)</div>
    <canvas data-smiles="CC(=O)Oc1ccccc1C(=O)O" width="220" height="160"></canvas>
    <div class="mol-meta">Ester bond disconnected $\Rightarrow$ Salicylic Acid + Acetic Anhydride!</div>
  </div>
  <div class="mol-card">
    <div class="mol-name">Ibuprofen</div>
    <canvas data-smiles="CC(C)Cc1ccc(C(C)C(=O)O)cc1" width="220" height="160"></canvas>
    <div class="mol-meta">Chiral carboxylic acid on an aromatic ring</div>
  </div>
</div>

### The Two Golden Questions of Retrosynthesis
Whenever you design a synthesis, ask just two questions at each backward step:
1. **Did the carbon skeleton change?** If you need to **make a C–C bond**, reach for:
   - **Grignard reagent** + aldehyde/ketone/epoxide (Ch. 10 & 12)
   - **Acetylide ion** ($\ce{R-C#C-}$) + $1^\circ$ alkyl halide (Ch. 9)
   - **Aldol reaction** or **Diels–Alder** (Ch. 11 & 12)
   - **Friedel–Crafts acylation** on benzene (Ch. 11)
2. **Did a functional group change?** (Functional Group Interconversion, FGI):
   - Alkane $\leftrightarrow$ Alkene $\leftrightarrow$ Alcohol $\leftrightarrow$ Alkyl Halide $\leftrightarrow$ Carbonyl!

**Worked Example — Synthesize Aspirin:**
- *Target:* Aspirin contains an **ester** attached to a phenol oxygen ($\ce{Ar-O-COCH3}$).
- *Retrosynthesis ($\Longrightarrow$):* Disconnect the ester $\ce{O-C(=O)}$ bond $\Rightarrow$ **Salicylic acid** (phenol + carboxylic acid) + **Acetic anhydride** (high on the reactivity ladder!).
- *Forward Synthesis:* Mix salicylic acid + acetic anhydride + catalytic $\ce{H2SO4}$ $\longrightarrow$ **Aspirin** + acetic acid!

---

## Congratulations!

You started this textbook with **zero chemistry background**. You can now read atoms off the periodic table, visualize 3D molecules and chirality, predict $\text{p}K_a$ equilibria, push curved arrows through substitution, elimination, addition, aromatic, and carbonyl reactions, interpret NMR/IR spectra, and think retrosynthetically about how real medicines and biomolecules are built.

[Take the Chapter 14 Quiz](quiz.md){ .md-button .md-button--primary }
