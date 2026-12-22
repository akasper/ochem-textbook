# Chapter 2: Chemical Bonding, Lewis Structures, and Resonance

*AP Chemistry Bridge — Unit 2: Compound Structure & Properties*

!!! info "Learning Objectives (Bloom's Taxonomy)"
    By the end of this chapter, you will be able to:

    - **Distinguish** *(Understand)* between ionic, nonpolar covalent, and polar covalent bonds using electronegativity differences.
    - **Draw** *(Apply)* valid Lewis dot structures for organic molecules, including single, double, and triple bonds.
    - **Calculate** *(Apply)* formal charge on any atom in a Lewis structure.
    - **Construct** *(Create)* valid resonance structures using curved electron-pushing arrows and identify the major resonance contributor.

**Prerequisites:** [Chapter 1 — Valence Electrons, Octet Rule, Electronegativity](../01-matter-atoms-periodic-table/index.md)

---

## 2.1 Ionic vs. Covalent Bonding

When two atoms meet, their electronegativity difference ($\Delta\chi$) determines what happens to their valence electrons:

| Bond Type | Typical $\Delta\chi$ | What Electrons Do | Example |
|-----------|----------------------|-------------------|---------|
| **Nonpolar Covalent** | $0 - 0.4$ | Shared nearly equally | $\ce{C-C}$, $\ce{C-H}$, $\ce{H-H}$ |
| **Polar Covalent** | $0.5 - 1.7$ | Shared unequally (creates $\delta^+$ and $\delta^-$) | $\ce{C-O}$, $\ce{O-H}$, $\ce{C-Cl}$, $\ce{C=O}$ |
| **Ionic** | $> 1.7$ | Transferred completely (metal $\rightarrow$ nonmetal) | $\ce{Na+ Cl-}$, $\ce{Na+ OH-}$ |

In a **polar covalent bond** like $\ce{C^{\delta+}-O^{\delta-}}$, oxygen pulls the shared electron cloud closer to itself, giving oxygen a **partial negative charge ($\delta^-$)** and leaving carbon with a **partial positive charge ($\delta^+$)**. This charge imbalance is called a **bond dipole**—and it is the GPS that tells organic reactions where to happen!

---

## 2.2 Drawing Lewis Dot Structures

A **Lewis structure** is a 2D blueprint showing every atom, every shared pair of electrons (drawn as a line: 1 line = 2 electrons), and every unshared **lone pair** (drawn as two dots).

### Step-by-Step Method
1. **Count total valence electrons** (add 1 for each negative charge; subtract 1 for each positive charge).
2. **Connect atoms with single bonds** (put carbon in the center; hydrogen is always on the outside).
3. **Complete octets** on outer atoms using lone pairs (2 electrons for H).
4. **Form double or triple bonds** if the central atom still lacks an octet, by converting a neighbor's lone pair into a shared bond.

**Worked Example — Formaldehyde ($\ce{CH2O}$):**
- Valence electrons: $\text{C}(4) + 2\times\text{H}(1) + \text{O}(6) = 12\,e^-$.
- Connect $\text{C}$ to two $\text{H}$'s and one $\text{O}$ (3 single bonds = $6\,e^-$ used; $6\,e^-$ left).
- Put 3 lone pairs on $\text{O}$ — now $\text{O}$ has 8, but $\text{C}$ only has 6!
- Share one lone pair from $\text{O}$ with $\text{C}$ to make a **double bond ($\ce{C=O}$)**. Now C has 8, O has 8 (2 bonds + 2 lone pairs), and each H has 2!

---

## 2.3 Formal Charge: Bookkeeping for Electrons

Sometimes an atom in a molecule has more or fewer electrons than it normally owns as a neutral atom. **Formal Charge (FC)** tracks this:

$$\text{FC} = (\text{Valence } e^-) - (\text{Nonbonding } e^-) - \frac{1}{2}(\text{Bonding } e^-)$$

Or even simpler: **$\text{FC} = \text{Valence } e^- - (\text{dots} + \text{lines})$**.

| Atom | Neutral Pattern (FC = 0) | Positive (+1) | Negative (-1) |
|------|--------------------------|---------------|---------------|
| **Carbon** (4 val) | 4 bonds, 0 LP | 3 bonds, 0 LP (**carbocation**) | 3 bonds, 1 LP (**carbanion**) |
| **Nitrogen** (5 val) | 3 bonds, 1 LP | 4 bonds, 0 LP ($\ce{NH4+}$) | 2 bonds, 2 LP ($\ce{NH2-}$) |
| **Oxygen** (6 val) | 2 bonds, 2 LP | 3 bonds, 1 LP ($\ce{H3O+}$) | 1 bond, 3 LP ($\ce{OH-}$) |

!!! tip "Quick Sanity Check"
    The sum of all formal charges in a structure must ALWAYS equal the overall charge of the molecule or ion!

---

## 2.4 Resonance: When One Drawing Isn't Enough

Consider the **acetate ion** ($\ce{CH3COO-}$), formed when vinegar loses a proton. You can draw two equally valid Lewis structures: one with the double bond to the top oxygen and the negative charge on the bottom oxygen, and another with those roles swapped.

Does the ion flip back and forth? **NO!** Experiments show both C–O bonds have the *exact same length* (halfway between a single and double bond), and each oxygen carries a $-\frac{1}{2}$ charge.

The true molecule is a single **resonance hybrid**—a weighted blend of all valid **resonance structures**, connected by a double-headed arrow ($\leftrightarrow$). Just as a rhinoceros is not a unicorn flipping back and forth into a dragon, a resonance hybrid is a single static structure whose electrons are **delocalized** (spread out).

### Rules for Drawing Resonance with Curved Arrows
1. **Only move $\pi$ electrons (double/triple bonds) and lone pairs.** NEVER break a single ($\sigma$) bond or move atoms!
2. **Never violate the octet rule** for C, N, O, or F (carbon can NEVER have 5 bonds = 10 electrons).
3. A **curved arrow** starts at the **electron source** (lone pair or $\pi$ bond) and points to the **electron destination** (an atom or adjacent bond).

### Identifying the Major Resonance Contributor
When resonance structures are not identical, the most stable (**major**) contributor:
1. Gives every second-row atom a **full octet** (most important rule!).
2. Has the **fewest formal charges**.
3. Places any **negative charge on the more electronegative atom** (e.g., on O rather than C).

---

## Key Takeaways

- Polar covalent bonds ($\Delta\chi \approx 0.5-1.7$) create $\delta^+$ and $\delta^-$ partial charges that guide organic reactions.
- **Formal Charge** $= \text{Valence } e^- - (\text{dots} + \text{lines})$.
- **Resonance** spreads (delocalizes) electrons over multiple atoms, stabilizing molecules and ions without moving any nuclei.

[Take the Chapter 2 Quiz](quiz.md){ .md-button .md-button--primary }
