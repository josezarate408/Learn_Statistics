Lesson({
id:'11.1', level:11, topic:'Categorical data analysis', title:'Chi-square tests for categorical data',
question:'Are these categories distributed the way I expected, and are two categorical variables related?',
intro:`<p>Many outcomes are categories, not scores: sought help or not, home language, condition. To analyze them you count how many cases fall in each category and compare the counts with what a hypothesis predicts. The <b>chi-square test</b> measures how far observed counts are from expected counts. Here you'll build a 2 × 2 table of condition by help-seeking and watch the test respond.</p>`,
predict:{q:'keep both groups\' help-seeking percentages fixed and double the number of students. What happens to the chi-square statistic?', options:['It stays the same, because the percentages are the same','It roughly doubles','It halves'], answer:1,
 go:'Set the two help-seeking rates, then move the sample size slider. Watch the expected counts, χ², p and Cramér\'s V.',
 reveal:'Chi-square grows in proportion to the sample size when the percentages stay the same, so the p-value shrinks. Cramér\'s V, the effect size, doesn\'t change, because it divides the sample size back out. That\'s why you report an effect size with every chi-square test.'},
lab(el,A){
 const st=A.state; st.p1=st.p1||39; st.p2=st.p2||25; st.n=st.n||100; const seen=st.seen||(st.seen={});
 const box=A.div(el); const set=A.stats(el,[{id:'x2',label:'χ² (df = 1)',color:'var(--a)'},{id:'p',label:'p-value'},{id:'v',label:'Cramér\'s V',color:'var(--b)'}]);
 const calc=()=>{const n=st.n,a=Math.round(n*st.p1/100),b=n-a,c=Math.round(n*st.p2/100),d=n-c,N=2*n,r1=n,r2=n,c1=a+c,c2=b+d;
  const O=[[a,b],[c,d]],E=[[r1*c1/N,r1*c2/N],[r2*c1/N,r2*c2/N]];let x2=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(E[i][j]>0)x2+=(O[i][j]-E[i][j])**2/E[i][j];
  const p=1-A.S.pchisq(x2,1),V=Math.sqrt(x2/N);
  const cell=(o,e)=>`<td style="padding:8px 10px;text-align:center"><b>${o}</b><br><span class="small mute">expected ${e.toFixed(1)}</span></td>`;
  box.innerHTML=`<table style="width:100%;border-collapse:collapse;margin:4px 0 10px;font-size:15px"><tr><th></th><th>Sought help</th><th>Did not</th><th>Total</th></tr>
  <tr><th style="text-align:left">CRMHL</th>${cell(a,E[0][0])}${cell(b,E[0][1])}<td style="text-align:center">${r1}</td></tr>
  <tr><th style="text-align:left">Control</th>${cell(c,E[1][0])}${cell(d,E[1][1])}<td style="text-align:center">${r2}</td></tr>
  <tr><th style="text-align:left">Total</th><td style="text-align:center">${c1}</td><td style="text-align:center">${c2}</td><td style="text-align:center">${N}</td></tr></table>`;
  set('x2',x2.toFixed(2));set('p',A.S.fp(p));set('v',V.toFixed(3));};
 A.slider(el,{id:'p1',label:'CRMHL: % who sought help',min:5,max:95,value:st.p1,fmt:v=>v+'%',on:v=>{st.p1=v;A.save();calc()}});
 A.slider(el,{id:'p2',label:'Control: % who sought help',min:5,max:95,value:st.p2,fmt:v=>v+'%',on:v=>{st.p2=v;A.save();calc()}});
 A.slider(el,{id:'n',label:'Students per group',min:20,max:400,step:10,value:st.n,on:v=>{seen[v>=st.n*1.8?'big':'x']=1;st.n=v;A.save();calc();if(Object.keys(seen).length>=2||v>=300)A.done()}});
 calc();
},
mathTitle:'Observed versus expected counts',
math:`<p>Both chi-square tests compare <b>observed</b> counts \\(O\\) with the counts \\(E\\) <b>expected</b> if the null hypothesis were true, summing the squared discrepancies relative to the expected counts:</p>
<div class="math-box" data-say="Chi-square is the sum over all cells of observed minus expected, squared, divided by expected.">$$\\chi^2 = \\sum_{\\text{cells}} \\frac{(O - E)^2}{E}$$</div>
<h3>Goodness of fit: one categorical variable</h3>
<p>Do the counts in k categories match hypothesized proportions \\(p_1, \\dots, p_k\\)? The expected count in category i is \\(E_i = n\\,p_i\\), and \\(df = k - 1\\).</p>
<p>Example: a district is 35% English-speaking, 30% Spanish, 10% Tagalog, 10% Vietnamese and 15% other. In the sample of 600, the expected counts are 210, 180, 60, 60 and 90. The observed counts are 210, 195, 66, 65 and 64, giving \\(\\chi^2(4) = 9.78\\), p = .044: the sample's language mix differs somewhat from the district's, mainly because there are fewer "other" speakers than expected.</p>
<h3>Test of independence: two categorical variables</h3>
<p>Are two variables related? If they were independent, the expected count in row i, column j would be</p>
<div class="math-box" data-say="The expected count in a cell is its row total times its column total, divided by the grand total.">$$E_{ij} = \\frac{(\\text{row } i \\text{ total}) \\times (\\text{column } j \\text{ total})}{N}, \\qquad df = (r - 1)(c - 1)$$</div>
<h3>Effect size: Cramér's V</h3>
<div class="math-box" data-say="Cramer's V is the square root of chi-square divided by N times the smaller of rows minus 1 and columns minus 1.">$$V = \\sqrt{\\frac{\\chi^2}{N\\,(\\min(r, c) - 1)}}$$</div>
<p>V runs from 0 (no association) to 1. For a 2 × 2 table it equals the absolute value of the phi coefficient, the correlation between two 0/1 variables.</p>
<h3>Continuity correction and exact tests</h3>
<p>For 2 × 2 tables, R applies <b>Yates' continuity correction</b> by default, subtracting 0.5 from each \\(|O - E|\\). It makes the test conservative; many statisticians prefer the uncorrected test, or <b>Fisher's exact test</b> when expected counts are small.</p>`,
r:{code:String.raw`
# Goodness of fit: does a sample's language mix match the district's?
observed <- c(English = 210, Spanish = 195, Tagalog = 66, Vietnamese = 65, Other = 64)
district <- c(0.35, 0.30, 0.10, 0.10, 0.15)
expected <- sum(observed) * district
round(rbind(observed, expected), 1)
chisq.test(observed, p = district)

# Test of independence: condition by help-seeking (a 2 x 2 table)
tab <- matrix(c(110, 173, 69, 212), nrow = 2, byrow = TRUE,
              dimnames = list(condition = c("CRMHL", "control"), sought_help = c("yes", "no")))
tab
test <- chisq.test(tab, correct = FALSE)        # without Yates' correction
test
round(test$expected, 1)                          # all expected counts are large

# By hand
E <- outer(rowSums(tab), colSums(tab)) / sum(tab)
round(sum((tab - E)^2 / E), 3)

# Effect size: Cramer's V
round(sqrt(unname(test$statistic) / (sum(tab) * (min(dim(tab)) - 1))), 3)

# With Yates' correction (R's default for 2 x 2) and Fisher's exact test
round(c(yates_p = chisq.test(tab)$p.value, fisher_p = fisher.test(tab)$p.value), 5)
`, expected:""},
task:'Change the counts to <code>c(11, 17, 7, 21)</code> (one-tenth of the sample). Compare <code>chisq.test()</code> and <code>fisher.test()</code>. Does R warn you about small expected counts?',
terms:[['Contingency table','A table of counts for combinations of two categorical variables.'],['Observed count (O)','How many cases actually fall in a cell.'],['Expected count (E)','How many cases would fall in a cell if the null hypothesis were true.'],['Goodness-of-fit test','Tests whether one variable\'s counts match hypothesized proportions.'],['Test of independence','Tests whether two categorical variables are associated.'],['Standardized residual','(O − E) scaled by its SE; values beyond about ±2 show which cells drive a significant result.'],['Cramér\'s V','An effect size for association in a table, from 0 to 1.'],['Fisher\'s exact test','An exact test for small tables that doesn\'t rely on the chi-square approximation.']],
r2:{title:'Categorical questions in the CRMHL trial', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>You'll test whether actual help-seeking differs by condition, check whether the conditions are balanced on home language (a randomization check), find which cells drive a result with standardized residuals, and see why clustering in schools makes the ordinary chi-square test too optimistic.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(sought_help))

# 1. Help-seeking by condition
tab <- table(condition = d$condition, sought_help = d$sought_help)
addmargins(tab)
round(prop.table(tab, 1), 3)                     # row percentages
test <- chisq.test(tab, correct = FALSE)
test
V <- sqrt(unname(test$statistic) / sum(tab))
round(c(cramers_V = V), 3)

# 2. Randomization check: is home language balanced across conditions?
lang <- table(condition = survey$condition, language = survey$home_language)
lang
chisq.test(lang)
round(chisq.test(lang)$stdres, 2)                # which cells differ most?

# 3. Picture help-seeking by condition and language
d |> group_by(home_language, condition) |>
  summarise(p = mean(sought_help), .groups = "drop") |>
  ggplot(aes(x = home_language, y = p, fill = condition)) +
  geom_col(position = "dodge") +
  scale_fill_manual(values = c(CRMHL = "#2f6fe0", control = "grey65")) +
  scale_y_continuous(labels = function(x) paste0(round(100 * x), "%")) +
  labs(x = NULL, y = "Share who sought help", fill = NULL,
       title = "Help-seeking by condition within each language group") +
  theme_minimal(base_size = 14)

# 4. Clustering: the same question with schools as the unit
schools <- d |> group_by(school_id, condition) |> summarise(p = mean(sought_help), .groups = "drop")
t.test(p ~ condition, data = schools)$p.value |> signif(3)   # 20 schools, still clear but less extreme

# 5. APA-style sentence
sprintf("Help-seeking differed by condition, chi2(1, N = %d) = %.2f, p %s, V = %.2f.",
        sum(tab), unname(test$statistic),
        ifelse(test$p.value < .001, "< .001", sprintf("= %.3f", test$p.value)), V)
`, expected2:"", plots:[],
task:'Test whether help-seeking differs by <code>first_gen</code> with <code>chisq.test(table(d$first_gen, d$sought_help), correct = FALSE)</code>, compute Cramér\'s V, and write the APA sentence.'},
practice(R,S){
 const t=R.int(0,4);
 if(t===0){const r1=R.int(40,200),r2=R.int(40,200),c1=R.int(20,Math.min(r1+r2-20,150)),N=r1+r2,i=R.int(0,1),j=R.int(0,1);const rt=i?r2:r1,ct=j?N-c1:c1,E=rt*ct/N;return{q:`<p>A 2 × 2 table has row totals ${r1} and ${r2}, and column totals ${c1} and ${N-c1} (N = ${N}). What is the expected count in row ${i+1}, column ${j+1} under independence? Give one decimal.</p>`,a:+E.toFixed(1),hint:'one decimal',tol:0.051,sol:`<b>${E.toFixed(1)}.</b> \\(E = \\dfrac{\\text{row total} \\times \\text{column total}}{N} = \\dfrac{${rt} \\times ${ct}}{${N}} = ${E.toFixed(1)}\\).`}}
 if(t===1){const E=+(R.int(100,800)/10).toFixed(1),O=Math.round(E+R.pick([-1,1])*R.int(3,20)),c=(O-E)**2/E;return{q:`<p>A cell has observed count ${O} and expected count ${E}. What is its contribution to χ²? Give three decimals.</p>`,a:+c.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${c.toFixed(3)}.</b> \\((O - E)^2/E = (${O} - ${E})^2/${E} = ${((O-E)**2).toFixed(2)}/${E} = ${c.toFixed(3)}\\).`}}
 if(t===2){const r=R.int(2,5),c=R.int(2,6),k=R.int(0,1);return{q:k?`<p>A goodness-of-fit test compares counts in ${c+1} categories with hypothesized proportions. What are the degrees of freedom?</p>`:`<p>A test of independence uses an ${r} × ${c} table. What are the degrees of freedom?</p>`,a:k?c:(r-1)*(c-1),hint:'a whole number',sol:k?`<b>${c}.</b> df = k − 1 = ${c+1} − 1 = ${c}: once k − 1 counts are known, the last is fixed by the total.`:`<b>${(r-1)*(c-1)}.</b> df = (r − 1)(c − 1) = ${r-1} × ${c-1} = ${(r-1)*(c-1)}.`}}
 if(t===3){const N=R.pick([100,200,300,500,600]),r=R.int(2,4),c=R.int(2,4),x2=+(R.int(30,400)/10).toFixed(1),m=Math.min(r,c)-1,V=Math.sqrt(x2/(N*m));return{q:`<p>A ${r} × ${c} table with N = ${N} gives χ² = ${x2}. What is Cramér's V? Give three decimals.</p>`,a:+V.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${V.toFixed(3)}.</b> \\(V = \\sqrt{\\chi^2/(N(\\min(r,c) - 1))} = \\sqrt{${x2}/(${N} \\times ${m})} = ${V.toFixed(3)}\\).`}}
 const k=R.int(3,5),n=R.pick([100,200,300,400]),p=k===3?[0.5,0.3,0.2]:k===4?[0.4,0.3,0.2,0.1]:[0.3,0.25,0.2,0.15,0.1],i=R.int(0,k-1);return{q:`<p>A goodness-of-fit test with n = ${n} tests the proportions ${p.join(', ')}. What is the expected count in category ${i+1}?</p>`,a:+(n*p[i]).toFixed(1),hint:'a number',sol:`<b>${+(n*p[i]).toFixed(1)}.</b> \\(E_i = n p_i = ${n} \\times ${p[i]} = ${+(n*p[i]).toFixed(1)}\\).`};
},
chapterTitle:'Chi-square tests: analyzing counts',
chapter:`<p>Not every research question involves a mean. Does help-seeking differ between program and comparison schools? Does the sample's mix of home languages match the district's? Are first-generation students more likely to screen positive? These questions involve <b>categorical variables</b>, and the data are counts: how many students fall in each category. The chi-square tests, introduced by Karl Pearson in 1900, are the classic way to analyze them. They're simple to compute, widely reported, and easy to misuse, so this chapter covers both how they work and their limits.</p>

<h3>The idea: compare what you see with what you'd expect</h3>
<p>Both chi-square tests follow one recipe. State a null hypothesis that tells you how counts should be distributed. Work out the <b>expected count</b> E in every category or cell under that hypothesis. Then measure how far the <b>observed counts</b> O are from the expected ones:</p>
<p>\\(\\chi^2 = \\sum \\dfrac{(O - E)^2}{E}\\)</p>
<p>Squaring makes every discrepancy positive. Dividing by E puts discrepancies on a comparable scale: being off by 10 matters more when you expected 20 than when you expected 2,000. When H₀ is true and expected counts are reasonably large, this statistic approximately follows a chi-square distribution (Chapter 3.2), so the p-value is the area to its right. Large values mean the counts are further from the hypothesis than chance usually produces.</p>

<h3>Goodness of fit</h3>
<p>The <b>goodness-of-fit test</b> asks whether one categorical variable follows a specified distribution. The expected count in category i is the sample size times the hypothesized proportion, \\(E_i = np_i\\), and there are k − 1 degrees of freedom for k categories, because once k − 1 counts are known, the last one is fixed by the total.</p>
<div class="example"><b>Worked example</b>Suppose the district's students are 35% English-speaking, 30% Spanish, 10% Tagalog, 10% Vietnamese and 15% other. For a sample of 600, the expected counts are 210, 180, 60, 60 and 90. The case-study sample has 210, 195, 66, 65 and 64. The "other" category contributes most: \\((64 - 90)^2/90 = 7.5\\) of the total \\(\\chi^2(4) = 9.78\\), p = .044. The sample under-represents students in the "other" group, worth noting when you describe how well it represents the district.</div>
<p>Goodness-of-fit tests are used to compare a sample with known population figures, to check whether a die or a random assignment procedure is fair, and to compare observed counts with a theoretical distribution.</p>

<h3>Test of independence</h3>
<p>The more common use is the <b>test of independence</b> (also called the test of association) for a <b>contingency table</b>, which cross-classifies cases on two categorical variables. The null hypothesis is that the variables are independent: knowing one tells you nothing about the other. Under independence, the probability of being in row i and column j is the product of the row and column probabilities (Chapter 3.1), so the expected count is</p>
<p>\\(E_{ij} = \\dfrac{\\text{row}_i \\text{ total} \\times \\text{column}_j \\text{ total}}{N}\\)</p>
<p>with \\((r - 1)(c - 1)\\) degrees of freedom. In the case study, 110 of 283 CRMHL students (38.9%) and 69 of 281 control students (24.6%) sought help. If help-seeking were independent of condition, about 31.7% of each group would have sought help: an expected 89.8 CRMHL students and 89.2 control students. The observed counts are far from that, giving \\(\\chi^2(1) = 13.34\\), p &lt; .001.</p>

<h3>Which cells matter? Standardized residuals</h3>
<p>A significant chi-square says the table departs from independence somewhere, not where. <b>Standardized residuals</b>, which scale each cell's \\(O - E\\) by its standard error, show which cells drive the result: values beyond about ±2 are larger than chance usually produces. In R, <code>chisq.test(tab)$stdres</code> gives them. For tables larger than 2 × 2, they're the natural follow-up to a significant test, similar to post-hoc tests after an ANOVA.</p>

<h3>Effect size</h3>
<p>Like every test statistic, χ² grows with sample size: doubling the sample while keeping the same percentages doubles χ². So report an effect size. <b>Cramér's V</b> rescales χ² to run from 0 to 1, \\(V = \\sqrt{\\chi^2/(N(\\min(r, c) - 1))}\\). For a 2 × 2 table it equals the absolute value of the <b>phi coefficient</b>, the correlation between two 0/1 variables. Cohen's rough benchmarks for a 2 × 2 table are 0.1 small, 0.3 medium and 0.5 large. For a 2 × 2 table, the difference in proportions (14.3 percentage points here), the relative risk and the odds ratio (Chapter 10.1) are often more meaningful to readers: V = 0.15 means little to a school principal, but "39% versus 25%" does.</p>

<h3>Assumptions</h3>
<ul class="steps">
<li><b>Independent observations.</b> Each case contributes to exactly one cell, and cases don't influence each other. Repeated measurements of the same people need McNemar's test instead. Students clustered in schools violate independence: the CRMHL test above treats 564 students as independent although whole schools were randomized, so its p-value is too small. A school-level analysis or a multilevel logistic model (Chapter 12.1) is the correct analysis.</li>
<li><b>Large enough expected counts.</b> The chi-square distribution is an approximation that works well when expected counts are not too small. A common guideline is that all expected counts should be at least 5 (some allow a few between 1 and 5 in large tables). When this fails, use <b>Fisher's exact test</b>, which computes the p-value exactly from all tables with the same margins, or combine sparse categories if that makes substantive sense.</li>
<li><b>Counts, not percentages or means.</b> The test must be computed on frequencies. Running it on percentages gives meaningless results.</li>
</ul>

<h3>The continuity correction</h3>
<p>Counts are whole numbers, but the chi-square distribution is continuous. For 2 × 2 tables, <b>Yates' correction</b> subtracts 0.5 from each \\(|O - E|\\) before squaring, to compensate. R applies it by default in <code>chisq.test()</code> for 2 × 2 tables. It tends to overcorrect, making the test too conservative, so many methodologists recommend the uncorrected test for adequate samples and Fisher's exact test for small ones. Whichever you use, say so: "χ²(1) = 13.34 without continuity correction". In the case study the corrected statistic is 12.68; the conclusion is the same.</p>
<div class="warn"><b>Common mistake</b>Treating χ² tests as measures of how strong a relationship is. With 10,000 students, a trivial difference gives an enormous χ²; with 40, an important one may be non-significant. Always report the proportions and an effect size.</div>

<h3>Beyond chi-square</h3>
<p>Chi-square tests answer one question about one table. For more complex questions, such as whether the program effect on help-seeking holds after adjusting for baseline stigma, or differs by language group, use <b>logistic regression</b> (Chapter 8.1), which handles several predictors and interactions and extends to clustered data. A chi-square test of independence on a 2 × 2 table is, in fact, closely related to a logistic regression with one binary predictor.</p>

<div class="research"><b>In research</b>In a CRMHL report, chi-square tests are useful for describing samples (do conditions differ in language or grade composition?) and for simple outcome comparisons. Report the table of counts and percentages, the test, its df, N and an effect size: "Help-seeking was more common in CRMHL schools (38.9%) than control schools (24.6%), χ²(1, N = 564) = 13.34, p &lt; .001, V = 0.15." Then report the primary analysis that accounts for clustering. Baseline balance checks are common in trials but debated: with randomization, differences at baseline are by definition due to chance, so report the descriptive balance rather than relying on p-values.</div>

<div class="summary"><b>Summary</b><ul>
<li>Chi-square tests compare observed counts with counts expected under H₀: \\(\\chi^2 = \\sum (O - E)^2/E\\).</li>
<li>Goodness of fit: one variable against hypothesized proportions, \\(E_i = np_i\\), df = k − 1.</li>
<li>Independence: two variables in a table, \\(E_{ij}\\) = row total × column total / N, df = (r − 1)(c − 1).</li>
<li>Standardized residuals show which cells drive a significant result.</li>
<li>Report Cramér's V (or phi) and the proportions; χ² grows with N.</li>
<li>Assumptions: independent observations and adequate expected counts (about 5 or more); otherwise use Fisher's exact test.</li>
<li>Yates' continuity correction is conservative; say whether you used it.</li>
<li>Clustered data and multiple predictors call for (multilevel) logistic regression.</li></ul></div>`,
//@@story
story:{title:'Episode 33: Counting in boxes', panels:[
 {bg:'class', board:'condition × sought help', chars:[{who:'amara', x:85, mood:'think', say:'Our data are just counts in boxes: program or not, sought help or not.'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard'}]},
 {bg:'class', board:'observed vs. expected', chars:[{who:'linh', x:85, mood:'happy', pose:'point', say:'Compare what we SAW with what we\'d EXPECT if the program did nothing.'},{who:'mateo', x:240, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Big gaps between observed and expected make a big chi-square.'},{who:'mateo', x:240, mood:'surprised', flip:true, say:'And grade? Does it matter for help-seeking?'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Chi-square = sum of (observed − expected)² / expected.'}]}
]},
pictures:[
 {at:'Test of independence</h3>', tip:'Expected count for a cell = (row total × column total) / grand total. That\'s what "no relationship" would look like.'}
],
challenges:[
 {title:'Make the table', who:'linh', mood:'excited', ask:'Cross-tabulate condition by help-seeking.',
  task:'<p><code>table(rows, columns)</code> counts every combination.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
tab <- table(survey$condition, survey$___)
tab
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
tab <- table(survey$condition, survey$sought_help)
tab
`, check:String.raw`
if (!exists("tab") || !all(dim(tab) == c(2, 2)) || tab["CRMHL", "1"] != 110) "Cross condition with sought_help." else TRUE
`, hint:'The help-seeking column is <code>sought_help</code>.', win:'110 of the CRMHL students and 69 of the control students sought help.'},
 {title:'Expected counts by hand', who:'mateo', mood:'think', ask:'What would the table look like if the program did nothing?',
  task:'<p>Expected = row total × column total / grand total. <code>outer()</code> multiplies every row total by every column total.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
tab <- table(survey$condition, survey$sought_help)
expected <- outer(rowSums(tab), colSums(tab)) / ___(tab)
round(expected, 1)
chi2 <- sum((tab - expected)^2 / expected)
round(chi2, 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
tab <- table(survey$condition, survey$sought_help)
expected <- outer(rowSums(tab), colSums(tab)) / sum(tab)
round(expected, 1)
chi2 <- sum((tab - expected)^2 / expected)
round(chi2, 2)
`, check:String.raw`
if (!exists("chi2") || abs(chi2 - 13.335) > 0.01) "Divide by the grand total: sum(tab)." else TRUE
`, hint:'The grand total is <code>sum(tab)</code>.', win:'χ² = 13.33, the same as the two-proportion test squared (Chapter 6.3).'},
 {title:'Does grade matter?', who:'amara', mood:'think', ask:'Is help-seeking related to grade?',
  task:'<p>Run <code>chisq.test()</code> on the grade × help-seeking table.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
res <- chisq.test(table(survey$___, survey$sought_help))
res
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
res <- chisq.test(table(survey$grade, survey$sought_help))
res
`, check:String.raw`
if (!exists("res") || res$parameter != 2) "Use the grade column (3 grades, so df = 2)." else TRUE
`, hint:'The column is <code>grade</code>.', win:'p is large: help-seeking rates look about the same across grades 6, 7 and 8.'}
],
//@@end
//@@comic
comic:[{"cap": "Not every question is about a mean.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Does help-seeking differ by condition? Does our sample's language mix match the district's?", "x": 85}, {"who": "linh", "mood": "smile", "say": "Those are counts in categories. Time for Pearson's chi-square tests (1900)!", "x": 240, "flip": true}]}, {"cap": "One recipe: observed vs expected.", "w": 2, "board": "<div class=\"math-box\">$$\\chi^2 = \\sum_{\\text{cells}} \\frac{(O - E)^2}{E}$$</div>\nSquaring makes discrepancies positive. Dividing by E scales them: off by 10 matters more when you expected 20 than 2,000. p = area to the right on the χ² curve.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Goodness of fit: one variable.", "w": 2, "board": "<p>E<sub>i</sub> = n p<sub>i</sub>, df = k − 1 (the last count is fixed by the total). District: 35% English, 30% Spanish, 10% Tagalog, 10% Vietnamese, 15% other.</p>", "bg": "#ffffff"}, {"bg": "class", "boardText": "E: 210 180 60 60 90", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Observed: 210, 195, 66, 65, 64. \"Other\" alone gives (64 − 90)²/90 = 7.5!", "x": 85}, {"who": "linh", "mood": "think", "say": "Total χ²(4) = 9.78, p = .044. Our sample under-represents \"other\" speakers.", "x": 240, "flip": true}]}, {"cap": "Test of independence: two variables.", "w": 2, "board": "<div class=\"math-box\">$$E_{ij} = \\frac{\\text{row}_i \\text{ total} \\times \\text{column}_j \\text{ total}}{N}, \\qquad df = (r - 1)(c - 1)$$</div>\nUnder independence, joint probability = product of the margins.", "bg": "#ffffff"}, {"bg": "class", "boardText": "110/283 vs 69/281", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "If independent, 31.7% of each group: expected 89.8 CRMHL and 89.2 control seekers.", "x": 85}, {"who": "mateo", "mood": "surprised", "say": "Observed 110 and 69. χ²(1) = 13.34, p < .001!", "x": 240, "flip": true}]}, {"cap": "Which cells matter?", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "A significant χ² says \"somewhere.\" Standardized residuals beyond about ±2 show where: chisq.test(tab)$stdres.", "x": 160}]}, {"cap": "Effect size: Cramér's V.", "w": 2, "board": "<div class=\"math-box\">$$V = \\sqrt{\\frac{\\chi^2}{N\\,(\\min(r, c) - 1)}}$$</div>\nχ² doubles if the sample doubles; V doesn't. 0 to 1; for 2 × 2 it equals |phi|. Benchmarks: 0.1 / 0.3 / 0.5.", "bg": "#ffffff"}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "V = 0.15 means little to me.", "x": 85}, {"who": "rivera", "mood": "smile", "say": "Then say \"39% versus 25%.\" Differences, risk ratios and odds ratios speak to people.", "x": 240, "flip": true}]}, {"cap": "Assumptions.", "w": 2, "board": "<ul><li>Independent observations; each case in one cell. Same people twice? McNemar's test.</li><li>Clustered students make p too small.</li><li>Expected counts not too small; otherwise Fisher's exact test.</li><li>R's 2 × 2 default: Yates' correction (subtract 0.5 from |O − E|), conservative.</li></ul>", "bg": "#ffffff"}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Compare what you see with what you'd expect, then report an effect size!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Row totals are 100 and 100, column totals are 60 and 140, N = 200. The expected count in row 1, column 1 is:',o:['30','50','60'],a:0,w:'E = 100 × 60 / 200 = 30.'},
 {q:'A 3 × 4 table has how many degrees of freedom?',o:['6','7','12'],a:0,w:'(3 − 1)(4 − 1) = 6.'},
 {q:'Several expected counts are below 5 in a 2 × 2 table. A good choice is:',o:['Run the chi-square test anyway','Fisher\'s exact test','Convert counts to percentages first'],a:1,w:'Fisher\'s exact test doesn\'t rely on the large-sample approximation.'},
 {q:'Doubling N with the same percentages makes Cramér\'s V:',o:['Double','Stay the same','Halve'],a:1,w:'χ² doubles, but V divides by N, so the effect size doesn\'t change.'}],
derive:`<p><b>Why the statistic is approximately chi-square.</b> Consider one category with expected count \\(E = np\\). The observed count is binomial with mean np and variance np(1 − p), and for large n it's approximately normal (Chapter 3.2). So</p>
<div class="math-box" data-say="Observed minus expected, divided by the square root of n p times 1 minus p, is approximately standard normal.">$$Z = \\frac{O - np}{\\sqrt{np(1-p)}} \\;\\dot\\sim\\; N(0, 1)$$</div>
<p>With two categories (p and 1 − p), the two \\((O - E)^2/E\\) terms add up to exactly \\(Z^2\\):</p>
<div class="math-box" data-say="The two chi-square terms sum to O minus n p, squared, times 1 over n p plus 1 over n times 1 minus p, which equals Z squared.">$$\\frac{(O_1 - np)^2}{np} + \\frac{(O_2 - n(1-p))^2}{n(1-p)} = (O_1 - np)^2\\left[\\frac{1}{np} + \\frac{1}{n(1-p)}\\right] = \\frac{(O_1 - np)^2}{np(1-p)} = Z^2$$</div>
<p>using \\(O_2 - n(1-p) = -(O_1 - np)\\). A squared standard normal is \\(\\chi^2_1\\). With k categories the same argument gives k − 1 independent squared normals, so the statistic is approximately \\(\\chi^2_{k-1}\\). The approximation relies on the normal approximation to the binomial, which is why small expected counts are a problem.</p>
<p><b>Degrees of freedom for a table.</b> An r × c table has rc cells. Given the row and column totals, you can fill in only (r − 1)(c − 1) cells freely; the last row and column are then determined.</p>`,
defend:[
{q:`Why did you use a chi-square test rather than a t-test?`,a:`The outcome, whether a student sought help, is categorical. A chi-square test compares counts in each category with the counts expected under independence. For a binary outcome with a single binary predictor it gives essentially the same answer as comparing two proportions; for adjusted or clustered analyses I'd use (multilevel) logistic regression.`},
{q:`Your chi-square test is significant. Does that mean the association is strong?`,a:`No. χ² grows with sample size, so I also report Cramér's V and the proportions in each group. Here V was 0.15, a modest association, but the difference in help-seeking, 39% versus 25%, is practically meaningful.`},
{q:`Did you use the continuity correction, and why?`,a:`I reported the uncorrected Pearson test because all expected counts were large, and Yates' correction tends to be overly conservative. With small expected counts I'd use Fisher's exact test instead. I state the choice so readers can reproduce the result.`},
{q:`What assumptions does the test make, and were they met?`,a:`Independent observations, each case in one cell, and adequate expected counts (about 5 or more). Expected counts were large. Independence is questionable because students were clustered in schools that were randomized as units, so I treat the student-level chi-square as descriptive and base inference on a school-level or multilevel analysis.`}],
read:'Navarro, Foxcroft &amp; Faulkenberry, <i>Learning Statistics with JASP</i>, Chapter 9. Agresti, A. (2019). <i>An Introduction to Categorical Data Analysis</i> (3rd ed.). Wiley.',
next:['11.2 Checking normality and rank-based tests','11-2-normality-rank-tests.html']
});
