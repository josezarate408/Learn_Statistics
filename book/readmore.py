"""Add 'Read more: a plain-language guide' boxes and their APA references.

For chapters with an APA section, the box goes into apa/NN.md before '### Sources for this section'
and the references are appended there (then addapa.py re-inserts the section).
For chapters without one (17), the box and a short source list go before '## Summary' in the chapter.
"""
import glob, pathlib, re, subprocess

here = pathlib.Path(__file__).parent

R = {
 "schober_r": "Schober, P., Boer, C., & Schwarte, L. A. (2018). Correlation coefficients: Appropriate use and interpretation. *Anesthesia & Analgesia, 126*(5), 1763–1768. https://doi.org/10.1213/ANE.0000000000002864",
 "schober_p": "Schober, P., Bossers, S. M., & Schwarte, L. A. (2018). Statistical significance versus clinical importance of observed effect sizes: What do P values and confidence intervals really represent? *Anesthesia & Analgesia, 126*(3), 1068–1072. https://doi.org/10.1213/ANE.0000000000002798",
 "mchugh": "McHugh, M. L. (2013). The chi-square test of independence. *Biochemia Medica, 23*(2), 143–149. https://doi.org/10.11613/BM.2013.018",
 "kim_t": "Kim, T. K. (2015). T test as a parametric statistic. *Korean Journal of Anesthesiology, 68*(6), 540–546. https://doi.org/10.4097/kjae.2015.68.6.540",
 "lakens": "Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology, 4*, Article 863. https://doi.org/10.3389/fpsyg.2013.00863",
 "kim_anova": "Kim, H.-Y. (2014a). Analysis of variance (ANOVA) comparing means of more than two groups. *Restorative Dentistry & Endodontics, 39*(1), 74–77. https://doi.org/10.5395/rde.2014.39.1.74",
 "kim_posthoc": "Kim, H.-Y. (2015). Statistical notes for clinical researchers: Post-hoc multiple comparisons. *Restorative Dentistry & Endodontics, 40*(2), 172–176. https://doi.org/10.5395/rde.2015.40.2.172",
 "kim_2way": "Kim, H.-Y. (2014b). Statistical notes for clinical researchers: Two-way analysis of variance (ANOVA)—exploring possible interaction between factors. *Restorative Dentistry & Endodontics, 39*(2), 143–147. https://doi.org/10.5395/rde.2014.39.2.143",
 "schneider": "Schneider, A., Hommel, G., & Blettner, M. (2010). Linear regression analysis: Part 14 of a series on evaluation of scientific publications. *Deutsches Ärzteblatt International, 107*(44), 776–782. https://doi.org/10.3238/arztebl.2010.0776",
 "kim_ancova": "Kim, H.-Y. (2018). Statistical notes for clinical researchers: Analysis of covariance (ANCOVA). *Restorative Dentistry & Endodontics, 43*(4), Article e43. https://doi.org/10.5395/rde.2018.43.e43",
 "brown": "Brown, V. A. (2021). An introduction to linear mixed-effects modeling in R. *Advances in Methods and Practices in Psychological Science, 4*(1). https://doi.org/10.1177/2515245920960351",
 "tavakol": "Tavakol, M., & Dennick, R. (2011). Making sense of Cronbach's alpha. *International Journal of Medical Education, 2*, 53–55. https://doi.org/10.5116/ijme.4dfb.8dfd",
 "kang": "Kang, H. (2013). The prevention and handling of the missing data. *Korean Journal of Anesthesiology, 64*(5), 402–406. https://doi.org/10.4097/kjae.2013.64.5.402",
 "meule": "Meule, A. (2019). Contemporary understanding of mediation testing. *Meta-Psychology, 3*. https://doi.org/10.15626/MP.2018.870",
 "vds": "van de Schoot, R., Kaplan, D., Denissen, J., Asendorpf, J. B., Neyer, F. J., & van Aken, M. A. G. (2014). A gentle introduction to Bayesian analysis: Applications to developmental research. *Child Development, 85*(3), 842–860. https://doi.org/10.1111/cdev.12169",
}

B = {
"05": (["schober_r"], """
[Schober et al. (2018)](https://doi.org/10.1213/ANE.0000000000002864) is a short, free tutorial on reading correlation output. It explains:

- why *r* has no units and runs from −1 to +1;
- when to use Spearman instead of Pearson (ordinal data or outliers);
- one set of labels for strength, from negligible to very strong.

**Use it to read:** the `cor` line of `cor.test()` and the correlation table.
"""),
"10": (["schober_p"], """
[Schober, Bossers and Schwarte (2018)](https://doi.org/10.1213/ANE.0000000000002798) explain *p* values and confidence intervals in words rather than formulas. They also separate **statistical** significance (is there an effect?) from **practical** importance (is it big enough to matter?).

**Use it to read:** the *p*-value and 95% CI lines of any test printout.
"""),
"11": (["mchugh"], """
[McHugh (2013)](https://doi.org/10.11613/BM.2013.018) walks through a chi-square test of independence from a table of counts to the result. It explains:

- why χ² tells you only whether there's a relationship, so you should follow it with Cramér's *V* for strength;
- the assumptions: counts rather than percentages, each person in one cell only, independent groups;
- how to see which categories drive the difference.

**Use it to read:** the `X-squared`, `df` and `p-value` line, and the residuals.
"""),
"12": (["kim_t", "lakens"], """
Two free articles:

- [T. K. Kim (2015)](https://doi.org/10.4097/kjae.2015.68.6.540) explains where the *t* statistic comes from (the *t* distribution, used when the population SD is unknown), when to use the independent versus the paired test, and its assumptions.
- [Lakens (2013)](https://doi.org/10.3389/fpsyg.2013.00863) is a practical guide to calculating and reporting effect sizes such as Cohen's *d* for *t* tests, for designs with separate groups and with repeated measures.

**Use them to read:** the `t`, `df` and `p-value` line, and to add the effect size R doesn't print.
"""),
"13": (["kim_anova", "kim_posthoc"], """
Two short articles by H.-Y. Kim:

- [Kim (2014a)](https://doi.org/10.5395/rde.2014.39.1.74) explains why comparing several means is called analysis of **variance**: *F* compares the variation **between** groups with the variation **within** them, and running many *t* tests instead inflates false alarms.
- [Kim (2015)](https://doi.org/10.5395/rde.2015.40.2.172) compares post-hoc procedures, including Tukey's, and when each is used.

**Use them to read:** the `Sum Sq`, `Mean Sq` and `F value` columns, and the `TukeyHSD()` table.
"""),
"14": (["schneider"], """
[Schneider, Hommel and Blettner (2010)](https://doi.org/10.3238/arztebl.2010.0776) is a plain-language introduction to linear regression. It shows that a negative coefficient (*b* < 0) means a falling line and a positive one a rising line, and it walks through common errors of interpretation with practical examples.

**Use it to read:** the `Estimate` column of `summary(lm())`, especially the sign and size of each slope.
"""),
"15": (["kim_2way", "lakens"], """
- [H.-Y. Kim (2014b)](https://doi.org/10.5395/rde.2014.39.2.143) shows why running a separate one-way ANOVA for each group misses interactions, and how a model with an interaction term differs from one with main effects only.
- [Lakens (2013)](https://doi.org/10.3389/fpsyg.2013.00863) explains partial η² and how effect sizes differ when the same people are measured repeatedly.

**Use them to read:** the interaction row (`condition:fg`) first, then the main effects and their effect sizes.
"""),
"20": (["brown"], """
[Brown (2021)](https://doi.org/10.1177/2515245920960351) is an approachable tutorial on mixed-effects models in R with the lme4 package, the package used in this chapter. It avoids heavy math, includes R code throughout, and shares its data and script so you can follow along.

**Use it to read:** the random-effects and fixed-effects blocks of `summary(lmer())`.
"""),
"21": (["tavakol", "kang", "meule"], """
Three short guides, one for each part of this chapter:

- [Tavakol and Dennick (2011)](https://doi.org/10.5116/ijme.4dfb.8dfd) explain what Cronbach's α means. It rises with more items and with items that correlate, and it belongs to **your** sample, so compute it each time. Commonly cited acceptable values range from .70 to .95.
- [Kang (2013)](https://doi.org/10.4097/kjae.2013.64.5.402) describes the three types of missing data (MCAR, MAR, MNAR) and the main ways of handling them.
- [Meule (2019)](https://doi.org/10.15626/MP.2018.870) describes the modern view of mediation testing: the indirect effect is *a* × *b*, and you test it directly rather than following the old step-by-step rules.

**Use them to read:** `raw_alpha`, the missing-data counts and the indirect-effect line of `parameterEstimates()`.
"""),
"22": (["vds"], """
[van de Schoot et al. (2014)](https://doi.org/10.1111/cdev.12169) is a gentle introduction to Bayesian analysis without formulas, written for developmental researchers. It explains priors, how to interpret the results, and gives guidelines for reporting a Bayesian analysis.

**Use it to read:** the posterior summaries, credible intervals and priors in this chapter.
"""),
}

ch17 = (["kim_ancova"], """
[H.-Y. Kim (2018)](https://doi.org/10.5395/rde.2018.43.e43) explains ANCOVA: a model with a categorical predictor (the group) and a continuous one (the covariate). Its example shows a group difference that might partly be due to a covariate, the same reason we adjust for the pre-test here.

**Use it to read:** how the condition coefficient changes once `stigma_pre` is added to the model.
""")

def box(text):
    return "::: {.box .readmore}\n" + text.strip() + "\n:::\n\n"

for nn, (refs, text) in B.items():
    p = here / "apa" / f"{nn}.md"; s = p.read_text()
    s = re.sub(r"::: \{\.box \.readmore\}\n.*?\n:::\n\n", "", s, flags=re.S)
    s = s.replace("### Sources for this section", box(text) + "### Sources for this section", 1)
    for r in refs:
        if R[r] not in s:
            s = s.rstrip("\n") + "\n\n" + R[r] + "\n"
    p.write_text(s)
    subprocess.run(["python3", str(here / "addapa.py"), nn], check=True)

src = pathlib.Path(glob.glob(str(here / "src" / "17-*.Rmd"))[0]); s = src.read_text()
if ".box .readmore" not in s:
    blk = "## Read more\n\n" + box(ch17[1]) + "### Source\n\n" + R[ch17[0][0]] + "\n\n"
    i = s.index("\n## Summary"); s = s[:i + 1] + blk + s[i + 1:]
    src.write_text(s)
print("done")
