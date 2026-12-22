# About the Course

## Why This Textbook Exists

Organic chemistry is famous for being the "gatekeeper" science course—yet the underlying logic of organic chemistry is surprisingly visual, pattern-based, and intuitive. Almost every reaction in organic chemistry comes down to **where electrons are** (electron-rich nucleophiles) and **where electrons want to go** (electron-poor electrophiles).

Traditional courses require two semesters of General Chemistry first, spending months on gas laws, electrochemistry, and complex stoichiometry tables before ever introducing a carbon–carbon bond. For a curious self-learner, engineer, or biology enthusiast with **no chemistry background**, that prerequisite wall is unnecessarily tall.

## Design Principles (Dan McCreary's iBook Architecture)

This textbook is built using **Dan McCreary's Agent Skills for Intelligent Textbooks** (`ibook-skills`) and modeled directly on his AP Chemistry intelligent textbook ([dmccreary.github.io/chemistry](https://dmccreary.github.io/chemistry/)):

1. **Zero-Prerequisite Dependency Order:** Every concept belongs to a verified Directed Acyclic Graph (DAG) of 136 concepts (`bk-check-loops` verified).
2. **AP Chemistry Bridge:** Chapters 1–4 extract the high-leverage concepts from the College Board AP Chemistry Course and Exam Description (CED)—specifically Units 1, 2, 3, 5, 6, 7, 8, and 9—while omitting heavy inorganic/physical calculations that aren't needed for organic mechanisms.
3. **Interactive MicroSims:** Browser-based HTML/JavaScript simulations let you test hypotheses immediately rather than passively memorizing rules.
4. **Live Chemical Rendering:** Chemical formulas render via MathJax `mhchem` ($\ce{H2SO4}$, $\ce{CH3COOH}$) and 2D organic structures render live via `SmilesDrawer`.
5. **Formative Self-Assessment:** Every chapter includes a multiple-choice quiz with collapsible, concept-tagged explanations.
