## Page: Practice problems

```{r pr00d, include=FALSE}
raw <- read.csv("school_survey_raw.csv")
```

**1. Fill in the blanks.** Tap each one to check.

<details class="check"><summary>a. The first step of cleaning is to \_\_\_\_\_ the data and \_\_\_\_\_ at it before changing anything.</summary><div>import; look</div></details>

<details class="check"><summary>b. Codes like 999 or −99 that stand for "missing" must be changed to \_\_\_\_\_ before analysis.</summary><div>`NA`</div></details>

<details class="check"><summary>c. A sleep value of 30 hours is an \_\_\_\_\_ value and should be checked and fixed or set to missing.</summary><div>impossible</div></details>

<details class="check"><summary>d. "Girl", "girl " and "GIRL" should be made \_\_\_\_\_.</summary><div>consistent (the same text, e.g. all "girl")</div></details>

<details class="check"><summary>e. Never overwrite the \_\_\_\_\_ data file; save the cleaned data as a new file.</summary><div>raw (original)</div></details>

<details class="check"><summary>f. Keep every cleaning step in a \_\_\_\_\_ so someone else can repeat it.</summary><div>script</div></details>

**2. Spot the problems.** The raw file has `r nrow(raw)` rows. Run `summary(raw)` and `str(raw)`. List three kinds of problems you'd look for.

<details class="check"><summary>Answer</summary><div>Look for: numbers stored as text (a column shown as `chr` that should be numeric), missing-value codes (like 999 or −99) that inflate the means, impossible values (outside the scale's range), inconsistent spellings in categories (`table()` each text column), duplicated IDs (`sum(duplicated(raw$Student.ID))`), extra header rows from the survey software (the first two rows here are labels, not students), and blank rows. Each should be fixed in the script, in the order of the cleaning steps.</div></details>

**3. Recode.** Write code that turns any `sleep_hrs` value above 14 or below 3 into `NA`.

<details class="check"><summary>Answer</summary><div>`dat$sleep_hrs[dat$sleep_hrs > 14 | dat$sleep_hrs < 3] <- NA`. The square brackets pick the impossible values; `|` means "or".</div></details>
