## Summary

- **Exploratory data analysis (EDA)** means getting to know your data before testing anything: looking for patterns, problems and questions. It **suggests** hypotheses; confirmatory analysis **tests** them. A pattern found by exploring must be checked on new data or reported as exploratory.
- Work in order: (1) **structure** (`dim()`, `str()`, unique IDs, design, codebook); (2) **missing values** (`colSums(is.na())`, who is missing, and whether they differ); (3) **one variable at a time** (`psych::describe()`, histograms, counts for categories, rare categories); (4) **pairs** (correlation matrix plus scatterplots, summaries and boxplots by group, cross-tables); (5) **groups and clusters** (schools, patterns within groups); (6) **unusual cases**; (7) **notes**.
- The **five-number summary** (min, Q1, median, Q3, max) and **Tukey's fences** (Q1 − 1.5 × IQR, Q3 + 1.5 × IQR) flag possible outliers. Flagged doesn't mean wrong: check against the raw data, fix only errors, and run a **sensitivity analysis**.
- Always **look** as well as summarize: a correlation or a mean can hide curves, clusters, skew and gaps.
- Write down what you found, which questions to test, and every decision about dropping cases or handling missing data.
