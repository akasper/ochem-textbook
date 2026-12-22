# Concept List

All 136 concepts in **Organic Chemistry from Scratch**, ordered topologically so every prerequisite appears before the concepts that depend on it.

| ID | Concept | Prerequisites (IDs) | Taxonomy |
|---:|---------|---------------------|----------|
| 1 | Matter and Pure Substances | — (Foundational) | `FOUND` |
| 2 | Elements and Atoms | 1 | `FOUND` |
| 3 | Protons, Neutrons, and Electrons | 2 | `FOUND` |
| 4 | Atomic Number and Mass Number | 3 | `FOUND` |
| 5 | Isotopes and Atomic Mass | 4 | `FOUND` |
| 6 | Electron Shells and Energy Levels | 3 | `FOUND` |
| 7 | Atomic Orbitals (s and p) | 6 | `FOUND` |
| 8 | Electron Configuration | 4|7 | `FOUND` |
| 9 | Valence Electrons | 8 | `FOUND` |
| 10 | Periodic Table Organization | 4|9 | `FOUND` |
| 11 | Octet Rule | 9|10 | `FOUND` |
| 12 | Atomic Radius Trend | 10 | `FOUND` |
| 13 | Electronegativity | 10|12 | `FOUND` |
| 14 | Ionization Energy and Electron Affinity | 10|12 | `FOUND` |
| 15 | Why Carbon Forms Four Bonds | 9|11|13 | `FOUND` |
| 16 | Ionic Bonding and Ions | 11|13|14 | `BOND` |
| 17 | Covalent Bonding | 11|13 | `BOND` |
| 18 | Nonpolar vs Polar Covalent Bonds | 13|17 | `BOND` |
| 19 | Bond Dipoles and Partial Charges | 18 | `BOND` |
| 20 | Lewis Dot Structures | 9|11|17 | `BOND` |
| 21 | Single, Double, and Triple Bonds | 20 | `BOND` |
| 22 | Lone Pairs and Bonding Pairs | 20 | `BOND` |
| 23 | Formal Charge | 9|20|22 | `BOND` |
| 24 | Resonance Structures | 20|21|23 | `BOND` |
| 25 | Resonance Hybrid and Electron Delocalization | 24 | `BOND` |
| 26 | Curved Arrows for Resonance | 22|24 | `BOND` |
| 27 | Major vs Minor Resonance Contributors | 23|24|25 | `BOND` |
| 28 | Steric Number and Electron Domains | 20|22 | `SHAPE` |
| 29 | VSEPR Molecular Geometry | 28 | `SHAPE` |
| 30 | Tetrahedral, Trigonal Planar, and Linear Shapes | 29 | `SHAPE` |
| 31 | Molecular Polarity and Net Dipole Moment | 19|29 | `SHAPE` |
| 32 | Orbital Hybridization | 7|28|30 | `SHAPE` |
| 33 | sp3, sp2, and sp Hybrid Orbitals | 32 | `SHAPE` |
| 34 | Sigma and Pi Bonds | 21|33 | `SHAPE` |
| 35 | Restricted Rotation Around Double Bonds | 34 | `SHAPE` |
| 36 | Skeletal (Bond-Line) Structures | 15|20|30 | `SHAPE` |
| 37 | Intermolecular Forces Overview | 31 | `SHAPE` |
| 38 | London Dispersion Forces | 37 | `SHAPE` |
| 39 | Dipole-Dipole and Hydrogen Bonding | 19|31|37 | `SHAPE` |
| 40 | Boiling Point and Solubility Trends | 38|39 | `SHAPE` |
| 41 | Bond Dissociation Energy | 17|21 | `ENERG` |
| 42 | Enthalpy (Delta H) and Exothermic vs Endothermic | 41 | `ENERG` |
| 43 | Entropy (Delta S) | 1 | `ENERG` |
| 44 | Gibbs Free Energy (Delta G) | 42|43 | `ENERG` |
| 45 | Chemical Equilibrium and Keq | 44 | `ENERG` |
| 46 | Le Chatelier's Principle | 45 | `ENERG` |
| 47 | Reaction Rate and Rate Laws | 44 | `ENERG` |
| 48 | Activation Energy (Ea) and Transition States | 47 | `ENERG` |
| 49 | Reaction Coordinate Diagrams | 42|44|48 | `ENERG` |
| 50 | Reactive Intermediates vs Transition States | 48|49 | `ENERG` |
| 51 | Hammond Postulate and Catalysts | 48|49|50 | `ENERG` |
| 52 | Bronsted-Lowry Acids and Bases | 20|22 | `ACID` |
| 53 | Conjugate Acid-Base Pairs | 52 | `ACID` |
| 54 | Ka and the pKa Scale | 45|53 | `ACID` |
| 55 | Predicting Acid-Base Equilibrium with pKa | 45|54 | `ACID` |
| 56 | ARIO: Atom Effect on Acidity | 12|13|53 | `ACID` |
| 57 | ARIO: Resonance Stabilization of Conjugate Base | 25|53 | `ACID` |
| 58 | ARIO: Inductive Effect | 18|53 | `ACID` |
| 59 | ARIO: Orbital Hybridization Effect | 33|53 | `ACID` |
| 60 | Lewis Acids and Lewis Bases | 22|52 | `ACID` |
| 61 | Hydrocarbons and Alkanes | 15|36 | `FUNC` |
| 62 | Functional Groups Overview | 19|36|40 | `FUNC` |
| 63 | Alkenes, Alkynes, and Aromatics | 34|62 | `FUNC` |
| 64 | Oxygen-Containing Functional Groups | 39|62 | `FUNC` |
| 65 | Nitrogen and Halogen Functional Groups | 62 | `FUNC` |
| 66 | Degree of Unsaturation (IHD) | 21|61|63 | `FUNC` |
| 67 | Constitutional Isomers | 36|61 | `FUNC` |
| 68 | IUPAC Nomenclature Basics | 61|62|67 | `FUNC` |
| 69 | Conformational Analysis and Newman Projections | 30|34|61 | `FUNC` |
| 70 | Torsional and Steric Strain | 69 | `FUNC` |
| 71 | Cycloalkanes and Ring Strain | 61|70 | `FUNC` |
| 72 | Cyclohexane Chair Conformations | 71 | `FUNC` |
| 73 | Axial vs Equatorial Substituents and Ring Flips | 70|72 | `FUNC` |
| 74 | Stereoisomers vs Constitutional Isomers | 67 | `STEREO` |
| 75 | Chirality and Chiral Centers | 30|74 | `STEREO` |
| 76 | Enantiomers and Mirror Images | 75 | `STEREO` |
| 77 | Cahn-Ingold-Prelog (R/S) Configuration | 4|75|76 | `STEREO` |
| 78 | Optical Activity and Racemic Mixtures | 76 | `STEREO` |
| 79 | Diastereomers | 75|76 | `STEREO` |
| 80 | Meso Compounds | 75|79 | `STEREO` |
| 81 | Cis-Trans and E/Z Alkene Stereoisomers | 35|77|79 | `STEREO` |
| 82 | Chirality in Biology and Medicine | 76|79 | `STEREO` |
| 83 | Homolytic vs Heterolytic Bond Cleavage | 17|41 | `MECH` |
| 84 | Nucleophiles and Electrophiles | 19|60 | `MECH` |
| 85 | Leaving Group Ability | 54|83|84 | `MECH` |
| 86 | Four Fundamental Arrow-Pushing Patterns | 26|52|84|85 | `MECH` |
| 87 | Carbocation Stability and Hyperconjugation | 33|50|83 | `MECH` |
| 88 | Carbocation Rearrangements (Hydride and Methyl Shifts) | 86|87 | `MECH` |
| 89 | Polar Protic vs Polar Aprotic Solvents | 39|40|84 | `MECH` |
| 90 | Alkyl Halides and Substrate Classification (1, 2, 3) | 65|68 | `MECH` |
| 91 | SN2 Mechanism and Walden Inversion | 48|77|84|85|89|90 | `MECH` |
| 92 | SN1 Mechanism and Racemization | 50|78|85|87|89|90 | `MECH` |
| 93 | E2 Mechanism and Anti-Periplanar Geometry | 48|52|69|85|90 | `MECH` |
| 94 | Zaitsev vs Hofmann Regioselectivity | 81|93 | `MECH` |
| 95 | E1 Mechanism | 50|87|92|93 | `MECH` |
| 96 | Competition Between SN2, SN1, E2, and E1 | 91|92|93|94|95 | `MECH` |
| 97 | Kinetic vs Thermodynamic Control | 44|49|94 | `MECH` |
| 98 | Electrophilic Addition to Alkenes | 34|63|84|87 | `ADD` |
| 99 | Markovnikov's Rule | 87|98 | `ADD` |
| 100 | Hydrohalogenation and Acid-Catalyzed Hydration | 88|99 | `ADD` |
| 101 | Oxymercuration and Hydroboration-Oxidation | 98|99 | `ADD` |
| 102 | Halogenation and Anti-Addition via Halonium Ion | 79|98 | `ADD` |
| 103 | Catalytic Hydrogenation and Ozonolysis | 51|98 | `ADD` |
| 104 | Alkyne Acidity and Acetylide Alkylation | 59|63|91 | `ADD` |
| 105 | Alkyne Reduction (Lindlar and Dissolving Metal) | 81|103|104 | `ADD` |
| 106 | Alcohol Properties and Acid-Base Behavior | 39|54|64 | `ADD` |
| 107 | Converting Alcohols to Good Leaving Groups (TsCl, SOCl2, PBr3) | 85|91|106 | `ADD` |
| 108 | Oxidation of Alcohols (PCC vs Chromic Acid) | 64|106 | `ADD` |
| 109 | Williamson Ether Synthesis | 64|91|106 | `ADD` |
| 110 | Epoxide Ring-Opening (Acidic vs Basic Conditions) | 71|91|92|109 | `ADD` |
| 111 | Conjugated Dienes and Allylic Resonance | 25|34|63 | `AROM` |
| 112 | Diels-Alder Cycloaddition Reaction | 34|81|111 | `AROM` |
| 113 | Benzene Structure and Aromatic Stability | 25|63|111 | `AROM` |
| 114 | Huckel's Rule (4n + 2 Pi Electrons) | 113 | `AROM` |
| 115 | Electrophilic Aromatic Substitution (EAS) | 84|87|113 | `AROM` |
| 116 | Activating, Deactivating, and Directing Groups | 27|58|115 | `AROM` |
| 117 | Carbonyl Group Polarity and Reactivity | 19|33|64|84 | `CARB` |
| 118 | Nucleophilic Addition to Aldehydes and Ketones | 86|117 | `CARB` |
| 119 | Hydride Reductions (NaBH4 and LiAlH4) | 106|118 | `CARB` |
| 120 | Grignard Reagents and Carbon-Carbon Bond Formation | 84|118 | `CARB` |
| 121 | Hemiacetals, Acetals, and Imines | 65|118 | `CARB` |
| 122 | Carboxylic Acid Derivatives Reactivity Ladder | 25|64|85|117 | `CARB` |
| 123 | Nucleophilic Acyl Substitution and Fischer Esterification | 46|122 | `CARB` |
| 124 | Alpha-Carbon Acidity, Enols, and Enolates | 25|54|57|117 | `CARB` |
| 125 | Aldol Addition and Condensation | 118|124 | `CARB` |
| 126 | Mass Spectrometry and Molecular Formula | 5|66 | `SPEC` |
| 127 | Infrared (IR) Spectroscopy and Functional Groups | 41|62 | `SPEC` |
| 128 | Proton (1H) NMR: Chemical Shift and Integration | 19|36|126 | `SPEC` |
| 129 | 1H NMR Spin-Spin Splitting (n + 1 Rule) | 128 | `SPEC` |
| 130 | Carbon-13 (13C) NMR and Structure Elucidation | 126|127|128|129 | `SPEC` |
| 131 | Carbohydrates and Stereochemistry of Glucose | 75|79|121 | `SPEC` |
| 132 | Amino Acids, Zwitterions, and Peptide Bonds | 54|65|75|123 | `SPEC` |
| 133 | Lipids, Fatty Acids, and Cell Membranes | 40|81|123 | `SPEC` |
| 134 | Nucleic Acids and Hydrogen-Bonded Base Pairing | 39|114|131 | `SPEC` |
| 135 | Retrosynthetic Analysis and Synthons | 96|101|120|123 | `SPEC` |
| 136 | Multi-Step Organic Synthesis Strategy | 108|116|125|130|135 | `SPEC` |
