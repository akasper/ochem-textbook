# Chapter 8: Substitution and Elimination Reactions ($S_N2$, $S_N1$, $E2$, $E1$)

*Part III — Core Organic Reactions*

!!! info "Learning Objectives (Bloom's Taxonomy)"
    By the end of this chapter, you will be able to:

    - **Compare** *(Analyze)* concerted ($S_N2, E2$) and stepwise ($S_N1, E1$) mechanisms by rate law, intermediate, and stereochemistry.
    - **Predict** *(Apply)* Walden inversion ($S_N2$), racemization ($S_N1$), anti-periplanar geometry ($E2$), and Zaitsev vs. Hofmann alkene regioselectivity.
    - **Explain** *(Understand)* why polar aprotic solvents accelerate $S_N2$ while polar protic solvents favor $S_N1/E1$.
    - **Determine** *(Evaluate)* the dominant pathway ($S_N2, S_N1, E2, E1$) for any alkyl halide + reagent + solvent combination.

**Prerequisites:** [Chapter 6 — Stereochemistry](../06-stereochemistry-and-chirality/index.md), [Chapter 7 — Leaving Groups & Carbocations](../07-curved-arrows-and-mechanisms/index.md)

---

## 8.1 Two Competing Fates for an Alkyl Halide

An **alkyl halide** ($\ce{R-X}$, classified as **primary $1^\circ$**, **secondary $2^\circ$**, or **tertiary $3^\circ$** by how many carbons attach to the C–X carbon) has an electrophilic $\alpha$-carbon and a good leaving group ($\ce{X-}$). When a reagent approaches, two things can happen:

- **Substitution ($S_N$):** The reagent attacks the **carbon** and replaces the leaving group.
- **Elimination ($E$):** The reagent acts as a base, steals a neighboring **$\beta$-hydrogen**, kicks out the leaving group, and forms a **$\ce{C=C}$ double bond**!

### Interactive MicroSim: $S_N2 / S_N1 / E2 / E1$ Decision Lab

Experiment with substrate class, reagent strength/bulk, and solvent to see which mechanism wins and inspect its live energy profile:

<div class="iframe-container">
  <iframe class="microsim" src="../../sims/sn1-sn2-e1-e2-decision-lab/main.html" height="430" title="SN1 SN2 E1 E2 Decision Lab"></iframe>
</div>

---

## 8.2 The Four Mechanisms Side by Side

| Feature | $S_N2$ | $S_N1$ | $E2$ | $E1$ |
|---------|--------|--------|------|------|
| **Steps** | **1 (concerted)** | **2 (carbocation)** | **1 (concerted)** | **2 (carbocation)** |
| **Rate Law** | $k[\text{RX}][\text{Nu}]$ | $k[\text{RX}]$ | $k[\text{RX}][\text{Base}]$ | $k[\text{RX}]$ |
| **Best Substrate** | Methyl $> 1^\circ > 2^\circ$ (**NEVER $3^\circ$!**) | $3^\circ > 2^\circ$ (**NEVER $1^\circ$!**) | $3^\circ > 2^\circ > 1^\circ$ | $3^\circ > 2^\circ$ |
| **Stereochemistry** | **100% Walden inversion** (backside attack) | **Racemization** (planar carbocation attacked from both sides) | **Anti-periplanar** ($180^\circ$ between H and LG) | Mixture (favors *trans* / Zaitsev) |
| **Rearrangements?** | No | **Yes!** (watch for hydride/methyl shifts) | No | **Yes!** |
| **Best Solvent** | **Polar aprotic** (DMSO, acetone, DMF) | **Polar protic** ($\ce{H2O}$, EtOH) | Polar aprotic or protic | **Polar protic** (+ heat) |

### Key Insights That Make Everything Click
1. **Why $S_N2$ hates $3^\circ$ carbons:** The nucleophile must attack from the exact backside ($180^\circ$ opposite the leaving group). Three alkyl groups on a $3^\circ$ carbon build an impenetrable steric wall!
2. **Why polar aprotic solvents supercharge $S_N2$:** Polar protic solvents ($\ce{H2O}$, alcohols) wrap anionic nucleophiles in a tight cage of hydrogen bonds, slowing them down. Polar aprotic solvents (DMSO, acetone) leave the nucleophile "naked" and hyper-reactive.
3. **Zaitsev vs. Hofmann in $E2$:**
   - A **small strong base** ($\ce{HO-}$, $\ce{EtO-}$) gives the **more substituted, more stable alkene** (**Zaitsev product**).
   - A **bulky base** (*tert*-butoxide, $\ce{t-BuO-}$) cannot squeeze into the crowded interior, so it grabs the easiest outer H to give the **less substituted alkene** (**Hofmann product**).

---

## Key Takeaways

- Look at **Substrate** first ($1^\circ \rightarrow$ favors $S_N2$; $3^\circ \rightarrow$ NEVER $S_N2$), then **Reagent** (strong base vs. good nucleophile vs. weak neutral), then **Solvent**.
- **Walden inversion** is the signature of $S_N2$; **carbocation rearrangements & racemization** are the signatures of $S_N1$.

[Take the Chapter 8 Quiz](quiz.md){ .md-button .md-button--primary }
