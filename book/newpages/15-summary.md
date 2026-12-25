## Summary

- In **repeated-measures** designs every person is measured under every condition; differences **between** people (SS~B~) are removed from the error, so tests are more sensitive.
- SS~T~ = SS~B~ + SS~W~, and SS~W~ = SS~M~ (the effect) + SS~R~ (inconsistent change). F = MS~M~ ÷ MS~R~.
- **Sphericity:** the differences between every pair of conditions have equal variance. Judge it with **epsilon**, not just Mauchly's test, and correct the df with **Greenhouse–Geisser** (or Huynh–Feldt when ε > .75).
- Alternatives that don't need sphericity: **multilevel models** and **MANOVA**; robust options include Friedman's test and trimmed means.
- Follow up with corrected pairwise comparisons or **trend** contrasts; report the corrected F, ε and **generalized η²**.
- **Factorial repeated-measures** designs test each effect against its own error term; 2-level factors never violate sphericity.
