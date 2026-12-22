Lesson({
id:'11.4', level:11, topic:'Factorial ANOVA in depth', title:'Factorial ANOVA: contrasts and unbalanced designs',
question:'How do I test specific comparisons, and what changes when group sizes are unequal?',
intro:`<p>Chapter 11.3 introduced two-way ANOVA with main effects and an interaction. Real designs raise two further questions. First, an F test for a factor says only that some means differ; <b>contrasts</b> test the specific comparisons your hypotheses are about. Second, when cell sizes are unequal (an <b>unbalanced design</b>, the norm outside the lab), the factors become correlated and "the effect of A" can be defined in more than one way. Here you'll make a design unbalanced and watch the sums of squares change with the order of entry.</p>`,
predict:{q:'in a 2 × 2 design, program students are more often first-generation than control students. If you test "first-generation status" before or after "condition" in a sequential (Type I) ANOVA, will its sum of squares be the same?', options:['Yes, the order never matters','No, the order matters when the design is unbalanced','Only the interaction changes'], answer:1,
 go:'Move the "imbalance" slider and compare the sums of squares for first-gen status entered first and entered second. Then set it to 50%, a balanced design.',
 reveal:'When cell sizes are unequal, condition and first-gen status are correlated, so they share some explained variance. Sequential (Type I) sums of squares give the shared part to whichever factor enters first, so the order changes the answer. In a balanced design the factors are uncorrelated and the order doesn\'t matter. Type II and Type III sums of squares avoid order dependence.'},
lab(el,A){
 const st=A.state; st.imb=st.imb??60; st.ea=st.ea??0.6; st.eb=st.eb??0.3; const seen=st.seen||(st.seen={});
 const box=A.div(el);
 const solve=(X,y)=>{const p=X[0].length,M=Array.from({length:p},()=>Array(p+1).fill(0));X.forEach((r,i)=>{for(let a=0;a<p;a++){for(let b=0;b<p;b++)M[a][b]+=r[a]*r[b];M[a][p]+=r[a]*y[i]}});
  for(let c=0;c<p;c++){let piv=c;for(let r=c+1;r<p;r++)if(Math.abs(M[r][c])>Math.abs(M[piv][c]))piv=r;[M[c],M[piv]]=[M[piv],M[c]];for(let r=0;r<p;r++)if(r!==c){const f=M[r][c]/M[c][c];for(let k=c;k<=p;k++)M[r][k]-=f*M[c][k]}}
  const b=M.map((r,i)=>r[p]/r[i]);return A.S.sum(X.map((r,i)=>(y[i]-r.reduce((s,v,j)=>s+v*b[j],0))**2))};
 const calc=()=>{const r=A.S.rng(9),n=100,q=st.imb/100,rows=[],y=[];
  [[1,q],[0,1-q]].forEach(([a,pb])=>{for(let i=0;i<n;i++){const b=r()<pb?1:0;rows.push([a,b]);y.push(4.5+st.ea*a+st.eb*b+A.S.rnorm(r,0,1.2))}});
  const X0=rows.map(()=>[1]),XA=rows.map(([a])=>[1,a]),XB=rows.map(([,b])=>[1,b]),XAB=rows.map(([a,b])=>[1,a,b]),XI=rows.map(([a,b])=>[1,a,b,a*b]);
  const r0=solve(X0,y),rA=solve(XA,y),rB=solve(XB,y),rAB=solve(XAB,y),rI=solve(XI,y);
  const cells=[[1,1],[1,0],[0,1],[0,0]].map(([a,b])=>rows.filter(x=>x[0]===a&&x[1]===b).length);
  const f=v=>v.toFixed(2);
  box.innerHTML=`<p class="small mute" style="margin:0 0 6px">Cell sizes: CRMHL first-gen ${cells[0]}, CRMHL continuing ${cells[1]}, control first-gen ${cells[2]}, control continuing ${cells[3]}</p>
  <table style="width:100%;border-collapse:collapse;font-size:15px;margin-bottom:8px"><tr><th style="text-align:left">Sum of squares for…</th><th>Condition</th><th>First-gen</th></tr>
  <tr><td>Type I, condition entered first</td><td style="text-align:center">${f(r0-rA)}</td><td style="text-align:center"><b>${f(rA-rAB)}</b></td></tr>
  <tr><td>Type I, first-gen entered first</td><td style="text-align:center">${f(rB-rAB)}</td><td style="text-align:center"><b>${f(r0-rB)}</b></td></tr>
  <tr><td>Type II (each adjusted for the other)</td><td style="text-align:center">${f(rB-rAB)}</td><td style="text-align:center">${f(rA-rAB)}</td></tr></table>`;
  return Math.abs((r0-rB)-(rA-rAB));};
 const chk=d=>{if(st.imb>=80||st.imb<=20){if(d>1)seen.unb=1}if(st.imb===50)seen.bal=1;A.save();if(seen.unb&&seen.bal)A.done();else A.say(seen.unb?'Now set the imbalance to 50% (balanced) and compare again.':'Push the imbalance to 80% or more and compare the two first-gen rows.')};
 A.slider(el,{id:'imb',label:'Share of first-gen students in CRMHL (control gets the reverse)',min:10,max:90,step:5,value:st.imb,fmt:v=>v+'%',on:v=>{st.imb=v;A.save();chk(calc())}});
 A.slider(el,{id:'ea',label:'Program effect',min:0,max:1.5,step:0.1,value:st.ea,on:v=>{st.ea=v;A.save();calc()}});
 A.slider(el,{id:'eb',label:'First-gen effect',min:-1,max:1,step:0.1,value:st.eb,on:v=>{st.eb=v;A.save();calc()}});
 calc();
},
mathTitle:'Contrasts, simple effects and types of sums of squares',
math:`<h3>Contrasts</h3>
<p>A <b>contrast</b> is a weighted sum of group means whose weights add to zero:</p>
<div class="math-box" data-say="A contrast psi is the sum of weights c j times group means mu j, where the weights sum to zero.">$$\\psi = \\sum_j c_j\\,\\mu_j, \\qquad \\sum_j c_j = 0$$</div>
<p>It's estimated by \\(\\hat{\\psi} = \\sum c_j \\bar{y}_j\\), with standard error and t test</p>
<div class="math-box" data-say="The standard error of the contrast is the square root of the error mean square times the sum of c j squared over n j. The t statistic is psi hat divided by its standard error.">$$SE(\\hat{\\psi}) = \\sqrt{MS_{\\text{error}}\\sum_j \\frac{c_j^2}{n_j}}, \\qquad t = \\frac{\\hat{\\psi}}{SE(\\hat{\\psi})}$$</div>
<p>Example with grades 6, 7 and 8: weights (1, 0, −1) compare grade 6 with grade 8; (1, −½, −½) compare grade 6 with the average of grades 7 and 8; the <b>linear trend</b> (−1, 0, 1) and <b>quadratic trend</b> (1, −2, 1) test whether means rise steadily or bend. Two contrasts are <b>orthogonal</b> when \\(\\sum c_j d_j / n_j = 0\\); a set of k − 1 orthogonal contrasts splits the factor's sum of squares exactly.</p>
<h3>Coding schemes in R</h3>
<p><b>Treatment</b> (dummy) coding compares each level with a reference level: R's default. <b>Sum</b> (deviation) coding compares each level with the grand mean, and is needed for Type III tests. <b>Helmert</b> coding compares each level with the mean of the previous ones. <b>Polynomial</b> coding tests linear, quadratic, … trends across ordered levels.</p>
<h3>Simple effects</h3>
<p>When there's an interaction, test the effect of one factor <b>at each level</b> of the other, for example the program effect within grade 6, grade 7 and grade 8.</p>
<h3>Three types of sums of squares</h3>
<ul class="steps"><li><b>Type I (sequential):</b> each term adjusted only for the terms entered before it. Order matters in unbalanced designs. R's <code>anova()</code>.</li>
<li><b>Type II (hierarchical):</b> each main effect adjusted for the other main effects but not for interactions containing it. Most powerful when there's no interaction.</li>
<li><b>Type III (marginal):</b> each term adjusted for all others, including interactions; tests main effects as averages of the cell means. Requires sum-to-zero coding. The default in SPSS and JASP.</li></ul>
<p>In balanced designs all three agree.</p>`,
r:{code:String.raw`
# A 2 x 3 design: condition by grade (simulated, unbalanced)
set.seed(47)
d <- expand.grid(condition = c("control", "CRMHL"), grade = c("6", "7", "8"))
n <- c(30, 20, 25, 30, 35, 20)
d <- d[rep(1:6, n), ]
d$y <- 4.5 + 0.6 * (d$condition == "CRMHL") + 0.3 * (d$grade == "8") + rnorm(nrow(d), 0, 1.2)
table(d$condition, d$grade)

# Type I sums of squares depend on the order of entry when cells are unequal
anova(lm(y ~ condition * grade, data = d))["Sum Sq"]
anova(lm(y ~ grade * condition, data = d))["Sum Sq"]

# Type II for main effects: compare additive models with and without each factor
add <- lm(y ~ condition + grade, data = d)
round(c(condition = anova(lm(y ~ grade, data = d), add)$"Sum of Sq"[2],
        grade = anova(lm(y ~ condition, data = d), add)$"Sum of Sq"[2]), 3)

# Type III: sum-to-zero contrasts, then drop each term from the full model
op <- options(contrasts = c("contr.sum", "contr.poly"))
drop1(lm(y ~ condition * grade, data = d), . ~ ., test = "F")
options(op)

# A planned contrast: linear trend across grades, using polynomial coding
d$grade_ord <- factor(d$grade, ordered = TRUE)
round(summary(lm(y ~ condition + grade_ord, data = d))$coefficients, 3)
`, expected:""},
task:'Make the design balanced by setting <code>n &lt;- rep(25, 6)</code>. Do the two Type I tables now agree, and do they match Type II and III?',
terms:[['Contrast','A weighted comparison of group means with weights that sum to zero.'],['Planned comparison','A contrast specified before seeing the data, tied to a hypothesis.'],['Orthogonal contrasts','Contrasts that carry non-overlapping information; k − 1 of them split a factor\'s sum of squares.'],['Simple effect','The effect of one factor at a single level of another.'],['Balanced design','Equal numbers of observations in every cell.'],['Type I / II / III sums of squares','Different ways of attributing shared variance among correlated factors in unbalanced designs.'],['Marginal mean','The mean of one factor\'s level, averaged over the levels of another (weighted or unweighted).']],
r2:{title:'Unbalanced factorial analysis of help-seeking intention', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>The CRMHL data are naturally unbalanced: CRMHL schools happen to have more first-generation and more grade-8 students. You'll see the order of entry change a Type I result, compute Type II and Type III tests, test simple effects of the program within each grade, test a planned linear trend across grades, and plot the cell means with confidence intervals.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
d <- read.csv("school_survey.csv") |>
  filter(!is.na(help_intent)) |>
  mutate(condition = factor(condition, levels = c("control", "CRMHL")),
         first_gen = factor(first_gen, labels = c("continuing", "first")),
         grade = factor(grade))

# 1. The design is unbalanced
table(d$condition, d$first_gen)
table(d$condition, d$grade)

# 2. Type I: the first-gen test depends on the order of entry
round(anova(lm(help_intent ~ condition * first_gen, data = d))[, c("Sum Sq", "F value", "Pr(>F)")], 4)
round(anova(lm(help_intent ~ first_gen * condition, data = d))[, c("Sum Sq", "F value", "Pr(>F)")], 4)

# 3. Type III for condition x grade (sum-to-zero coding)
op <- options(contrasts = c("contr.sum", "contr.poly"))
type3 <- drop1(lm(help_intent ~ condition * grade, data = d), . ~ ., test = "F")
type3
options(op)
sse <- deviance(lm(help_intent ~ condition * grade, data = d))
round(type3$"Sum of Sq"[-1] / (type3$"Sum of Sq"[-1] + sse), 3)   # partial eta squared

# 4. Simple effects: the program effect within each grade
d |> group_by(grade) |>
  summarise(control = mean(help_intent[condition == "control"]),
            CRMHL   = mean(help_intent[condition == "CRMHL"]),
            effect  = CRMHL - control,
            p       = t.test(help_intent ~ condition)$p.value) |>
  mutate(p_holm = p.adjust(p, "holm"), across(where(is.numeric), ~ round(.x, 3)))

# 5. A planned contrast: linear trend in help-seeking intention across grades
d$grade_ord <- factor(d$grade, ordered = TRUE)
round(summary(lm(help_intent ~ condition + grade_ord, data = d))$coefficients, 3)

# 6. Cell means with 95% CIs
d |> group_by(grade, condition) |>
  summarise(n = n(), M = mean(help_intent), se = sd(help_intent) / sqrt(n), .groups = "drop") |>
  mutate(lo = M - qt(.975, n - 1) * se, hi = M + qt(.975, n - 1) * se) |>
  ggplot(aes(x = grade, y = M, colour = condition, group = condition)) +
  geom_line(linewidth = 1, position = position_dodge(0.2)) +
  geom_pointrange(aes(ymin = lo, ymax = hi), position = position_dodge(0.2)) +
  scale_colour_manual(values = c(control = "grey45", CRMHL = "#1d7a4c")) +
  labs(x = "Grade", y = "Help-seeking intention (1-7)", colour = NULL,
       title = "Program effect on help-seeking intention in each grade") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'Run the Type I tables for <code>condition * grade</code> in both orders. Which term changes most, and why is that consistent with how unbalanced the grade × condition table is?'},
practice(R,S){
 const t=R.int(0,4);
 if(t===0){const m=[R.int(40,55)/10,R.int(40,55)/10,R.int(40,55)/10].map(v=>+v.toFixed(1)),c=R.pick([[1,0,-1],[1,-0.5,-0.5],[-1,0,1],[1,-2,1]]),psi=S.sum(m.map((v,i)=>v*c[i]));return{q:`<p>Group means are ${m.join(', ')}. What is the value of the contrast with weights (${c.join(', ')})? Give two decimals.</p>`,a:+psi.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${psi.toFixed(2)}.</b> ${m.map((v,i)=>`(${c[i]})(${v})`).join(' + ')} = ${psi.toFixed(2)}.`}}
 if(t===1){const c=R.pick([[1,-1,0],[1,0,-1],[0,1,-1],[1,-0.5,-0.5],[1,-2,1],[-1,0,1]]),d=R.pick([[1,-1,0],[1,0,-1],[0,1,-1],[1,-0.5,-0.5],[1,-2,1],[-1,0,1]]),dot=S.sum(c.map((v,i)=>v*d[i]));return{q:`<p>With equal group sizes, are the contrasts (${c.join(', ')}) and (${d.join(', ')}) orthogonal?</p>`,choices:['Yes','No'],a:Math.abs(dot)<1e-9?0:1,sol:`<b>${Math.abs(dot)<1e-9?'Yes':'No'}.</b> With equal n, orthogonal means the products of the weights sum to zero: ${c.map((v,i)=>`(${v})(${d[i]})`).join(' + ')} = ${+dot.toFixed(3)}.`}}
 if(t===2){const ms=+(R.int(100,250)/100).toFixed(2),n=R.pick([10,20,25,40]),c=R.pick([[1,-1,0],[1,0,-1],[1,-0.5,-0.5],[1,-2,1]]),se=Math.sqrt(ms*S.sum(c.map(v=>v*v/n)));return{q:`<p>Three groups of n = ${n} each, MS<sub>error</sub> = ${ms}. What is the standard error of the contrast (${c.join(', ')})? Give three decimals.</p>`,a:+se.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${se.toFixed(3)}.</b> \\(\\sqrt{${ms} \\times (${c.map(v=>v+'^2').join(' + ')})/${n}} = \\sqrt{${ms} \\times ${S.sum(c.map(v=>v*v))}/${n}} = ${se.toFixed(3)}\\).`}}
 if(t===3){const sc=R.int(0,2),txt=['Each main effect is adjusted for the other main effect, but not for their interaction.','Each term is adjusted only for the terms entered before it, so the order matters.','Each term is adjusted for every other term, including the interaction, using sum-to-zero coding.'];return{q:`<p>Which type of sums of squares is described?</p><p>${txt[sc]}</p>`,choices:['Type I','Type II','Type III'],a:[1,0,2][sc],sol:`<b>${['Type II','Type I','Type III'][sc]}.</b> ${['Type II is the most powerful choice for main effects when there is no interaction.','Type I is R\'s anova() default; with unequal cell sizes, the first factor gets the shared variance.','Type III is the SPSS and JASP default; in R it requires sum-to-zero contrasts.'][sc]}`}}
 const a=R.int(30,120),b=R.int(30,120),c2=R.int(30,120),dd=R.int(30,120);return{q:`<p>Cell sizes in a 2 × 2 design are ${a}, ${b} (row 1) and ${c2}, ${dd} (row 2). Is the design balanced, and will Type I, II and III sums of squares agree?</p>`,choices:['Balanced: they agree','Unbalanced: they can differ'],a:(a===b&&b===c2&&c2===dd)?0:1,sol:`<b>${(a===b&&b===c2&&c2===dd)?'Balanced':'Unbalanced'}.</b> ${(a===b&&b===c2&&c2===dd)?'Equal cells make the factors uncorrelated.':'Unequal cells make the factors correlated, so the three types of sums of squares attribute shared variance differently. (Proportional cell sizes, where each row has the same split, keep main effects uncorrelated, but the interaction tests can still differ.)'}`};
},
chapterTitle:'Factorial designs in depth: contrasts, simple effects and unbalanced data',
chapter:`<p>Factorial designs answer richer questions than one-way designs: does the program work, does it work equally for first-generation students, does its effect change with grade? Chapter 11.3 showed the basic two-way ANOVA. This chapter covers the tools needed to use factorial designs well: contrasts that test specific hypotheses, simple effects that unpack an interaction, the coding schemes that connect ANOVA to regression, and the complications of unequal cell sizes, which are the rule in field research.</p>

<h3>From omnibus tests to contrasts</h3>
<p>An F test for a factor with three or more levels is an <b>omnibus</b> test: it asks whether any of the means differ. Researchers' hypotheses are usually more specific. "Older students benefit less from the program" predicts a trend across grades; "grade 6 differs from grades 7 and 8" predicts a particular comparison. A <b>contrast</b> tests such a hypothesis directly. It's a weighted sum of group means, \\(\\psi = \\sum c_j\\mu_j\\), with weights that sum to zero, so that the contrast is zero when all means are equal. Weights (1, 0, −1) compare the first and third groups; (1, −½, −½) compare the first group with the average of the other two; (−1, 0, 1) and (1, −2, 1) test linear and quadratic trends across three ordered levels.</p>
<p>A contrast has one degree of freedom and is tested with t = \\(\\hat{\\psi}/SE(\\hat{\\psi})\\), using the ANOVA's error mean square. Because it concentrates on one pattern, a well-chosen contrast is more powerful than the omnibus F, and it can be significant even when the F test isn't. Contrasts specified before seeing the data, <b>planned comparisons</b>, need little or no correction for multiple testing if there are few of them and they follow from the hypotheses. Comparisons chosen after looking at the means are <b>post-hoc</b> and need corrections such as Tukey's HSD for pairwise comparisons or Scheffé's method for arbitrary contrasts.</p>
<div class="note"><b>Orthogonal contrasts</b>Two contrasts are orthogonal (with equal group sizes) when the products of their weights sum to zero, like (1, 0, −1) and (1, −2, 1). A set of k − 1 orthogonal contrasts splits the factor's sum of squares into independent pieces, each answering a separate question. Orthogonality is convenient but not required; hypotheses should drive the choice of contrasts.</div>

<h3>Contrast coding in regression</h3>
<p>Because ANOVA is regression with categorical predictors (Chapter 7.2), contrasts appear as coding schemes. <b>Treatment</b> (dummy) coding, R's default, gives coefficients comparing each level with a reference level. <b>Sum</b> (deviation) coding gives each level's difference from the unweighted grand mean. <b>Helmert</b> coding compares each level with the mean of the levels before it. <b>Polynomial</b> coding, R's default for ordered factors, gives linear, quadratic and higher trends. The coding never changes the model's fit or its predictions; it changes what the individual coefficients mean, and, when interactions are present, what the "main effect" tests are testing.</p>

<h3>Interactions and simple effects</h3>
<p>An interaction means the effect of one factor depends on the level of the other. When an interaction is present, main effects describe an average that may not apply to any actual group, so the natural follow-up is <b>simple effects</b>: the effect of one factor at each level of the other. In the case study the condition × grade interaction is marginal (p = .09), but the simple effects are instructive: the program raised help-seeking intention by about 0.65 points in grade 6, 0.28 in grade 7 and 0.84 in grade 8. The grade-7 effect isn't significant on its own; as always, "significant in one group but not another" doesn't show the effects differ (Chapter 6.5). The interaction test is the comparison of the effects.</p>

<h3>Unbalanced designs</h3>
<p>In a <b>balanced</b> design every cell has the same number of observations. The factors are then uncorrelated, each sum of squares is unambiguous, and the sums of squares for main effects, interaction and error add up to the total. In field research cells are rarely equal: in the case study, CRMHL schools happen to contain more first-generation students (158 of 263) than control schools (140 of 272). Condition and first-generation status are then correlated, and part of the variance in help-seeking intention could be attributed to either. There are three conventions for dividing it.</p>
<ul class="steps">
<li><b>Type I (sequential) sums of squares</b> credit each term with what it explains beyond the terms entered before it. The first factor gets the shared variance, so the order matters. In the case study, first-generation status explains 7.6 units of variance when entered first (p = .029) but only 4.7 when entered after condition (p = .085). R's <code>anova()</code> uses Type I.</li>
<li><b>Type II (hierarchical)</b> tests each main effect adjusted for the other main effects, but not for interactions that contain it. It respects the principle that main effects are interpretable only when the interaction is negligible, and is then the most powerful choice.</li>
<li><b>Type III (marginal)</b> tests each term adjusted for every other term, including interactions, and compares unweighted marginal means: the average of the cell means, each cell counting equally whatever its size. It requires sum-to-zero coding (in R, <code>options(contrasts = c("contr.sum", "contr.poly"))</code>). It's the default in SPSS and JASP, so it's what most published ANOVAs report.</li>
</ul>
<div class="example"><b>Worked example</b>For help-seeking intention by condition and grade, Type I gives condition SS = 47.2, while Type III gives 45.7: similar, because the grade imbalance is modest. For condition by first-generation status the difference is larger: whether first-generation status "matters" (p = .029 or p = .085) depends on the convention. Neither answer is wrong; they answer different questions, which is why you state which type you report.</div>
<p>How to choose? If there's no meaningful interaction, Type II is generally recommended. If there's an interaction, main effects are of limited interest anyway; Type III tests averages of the cell means, which can be sensible when cells are unequal by accident rather than because the population is unequal. Type I is appropriate when there's a logical order, as in hierarchical regression (Chapter 7.3). Whatever you choose, say which, and focus on estimated means and contrasts rather than on sums of squares.</p>
<div class="warn"><b>Common mistake</b>Comparing an ANOVA run in R with one run in SPSS or JASP and concluding one program is wrong. With unbalanced data, R's <code>anova()</code> reports Type I and SPSS/JASP report Type III by default. Specify the type and coding explicitly.</div>

<h3>Effect sizes in factorial designs</h3>
<p>η² for each effect is its sum of squares divided by the total; in unbalanced designs with Type II or III sums of squares these no longer add up to the model's R². <b>Partial η²</b>, \\(SS_{\\text{effect}}/(SS_{\\text{effect}} + SS_{\\text{error}})\\), is what most software reports. It isn't comparable across designs with different numbers of factors, because adding factors removes variance from the denominator. For communicating results, the differences between means with confidence intervals are usually clearer than any variance-explained measure.</p>

<h3>ANCOVA as a factorial extension</h3>
<p>Adding a continuous covariate to an ANOVA gives an <b>analysis of covariance</b> (ANCOVA), the model of Chapter 7.2 for adjusting a trial's outcome for its baseline. ANCOVA assumes the covariate's slope is the same in every group (homogeneity of regression slopes), which you can check by testing the condition × covariate interaction. With unequal groups, the adjusted means (estimated at the covariate's mean) are the natural summaries.</p>

<div class="research"><b>In research</b>Equity questions in CRMHL research are factorial: does the program work for first-generation students, for each language group, in each grade? State the contrasts that correspond to your hypotheses before analysis, report which type of sums of squares you used, plot the cell means with confidence intervals, and interpret simple effects only alongside the interaction test. Unequal cells are expected in school data, so be explicit about how your software attributes shared variance.</div>

<div class="summary"><b>Summary</b><ul>
<li>A contrast \\(\\sum c_j\\mu_j\\) with weights summing to zero tests a specific hypothesis about means.</li>
<li>Planned contrasts are more powerful than omnibus F tests; post-hoc comparisons need corrections.</li>
<li>Coding schemes (treatment, sum, Helmert, polynomial) change what coefficients mean, not the model's fit.</li>
<li>Unpack interactions with simple effects, but test differences between effects with the interaction.</li>
<li>Unequal cell sizes correlate the factors, so sums of squares depend on how shared variance is attributed.</li>
<li>Type I is sequential (order matters), Type II adjusts main effects for each other, Type III adjusts for everything (SPSS/JASP default).</li>
<li>State the type and coding; prefer estimated means and contrasts with CIs for interpretation.</li></ul></div>`,
//@@story
story:{title:'Episode 36: Does it work for everyone?', panels:[
 {bg:'meeting', board:'program × first-gen', chars:[{who:'santos', x:85, mood:'think', say:'Does the program work as well for first-generation students?'},{who:'rivera', x:240, mood:'smile', flip:true}]},
 {bg:'class', board:'is the gap the same?', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'That\'s an interaction: does the program effect depend on first-gen status?'},{who:'amara', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'parallel lines = no interaction', chars:[{who:'amara', x:85, mood:'happy', say:'Parallel lines in the plot means the effect is the same for both!'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Check the interaction first. If it matters, main effects alone can mislead.'}]}
]},
pictures:[
 {at:'Interactions and simple effects</h3>', svg:'<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two interaction plots: parallel lines labeled no interaction, crossing lines labeled interaction."><rect width="320" height="150" fill="#f3f7ff"/><g><line x1="30" y1="40" x2="130" y2="80" stroke="#c2185b" stroke-width="3"/><line x1="30" y1="70" x2="130" y2="110" stroke="#2f6fe0" stroke-width="3"/><text x="80" y="135" text-anchor="middle" font-size="11">parallel: no interaction</text></g><g transform="translate(160,0)"><line x1="30" y1="40" x2="130" y2="110" stroke="#c2185b" stroke-width="3"/><line x1="30" y1="100" x2="130" y2="50" stroke="#2f6fe0" stroke-width="3"/><text x="80" y="135" text-anchor="middle" font-size="11">crossing: interaction</text></g></svg>', caption:'An interaction means the effect of one factor changes across levels of the other.'}
],
challenges:[
 {title:'Two factors and their interaction', who:'linh', mood:'excited', ask:'Fit condition × first_gen on post-program stigma.',
  task:'<p><code>A * B</code> includes both main effects and their interaction.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- aov(stigma_post ~ condition ___ first_gen, data = survey)
summary(fit)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- aov(stigma_post ~ condition * first_gen, data = survey)
summary(fit)
`, check:String.raw`
if (!exists("fit") || !("condition:first_gen" %in% trimws(rownames(summary(fit)[[1]])))) "Use * to include the interaction." else TRUE
`, hint:'The star <code>*</code> gives main effects plus interaction.', win:'Strong condition effect; interaction p ≈ 0.74: the program works about equally for first-gen students.'},
 {title:'Cell means', who:'amara', mood:'smile', ask:'Show me the four group averages.',
  task:'<p><code>tapply()</code> with a list of two factors gives a 2 × 2 table of means.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
cells <- tapply(survey$stigma_post, list(survey$condition, survey$___), mean, na.rm = TRUE)
round(cells, 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
cells <- tapply(survey$stigma_post, list(survey$condition, survey$first_gen), mean, na.rm = TRUE)
round(cells, 2)
`, check:String.raw`
if (!exists("cells") || !all(dim(cells) == c(2, 2))) "The second factor is first_gen." else TRUE
`, hint:'The second factor is <code>first_gen</code>.', win:'The program gap is about the same in both columns.'},
 {title:'Draw the interaction plot', who:'mateo', mood:'think', ask:'Are the lines parallel?',
  task:'<p><code>interaction.plot(x.factor, trace.factor, response)</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post), ]
interaction.plot(d$condition, d$first_gen, d$___, col = c("#2f6fe0", "#c2185b"), lwd = 3,
                 xlab = "Condition", ylab = "Mean post-program stigma", trace.label = "First-gen")
ok <- TRUE
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- survey[!is.na(survey$stigma_post), ]
interaction.plot(d$condition, d$first_gen, d$stigma_post, col = c("#2f6fe0", "#c2185b"), lwd = 3,
                 xlab = "Condition", ylab = "Mean post-program stigma", trace.label = "First-gen")
ok <- TRUE
`, check:String.raw`
if (!exists("ok")) "Plot stigma_post as the response." else TRUE
`, hint:'The response is <code>stigma_post</code>.', win:'Nearly parallel lines: no meaningful interaction.'}
],
//@@end
//@@comic
comic:[{"cap": "Principal Santos has a specific hunch.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "I think older students benefit less from the program.", "x": 85}, {"who": "linh", "mood": "smile", "say": "That's a specific pattern. An omnibus F only asks \"any difference?\" A contrast tests YOUR hypothesis.", "x": 240, "flip": true}]}, {"cap": "Contrasts.", "w": 2, "board": "<div class=\"math-box\">$$\\psi = \\sum_j c_j\\,\\mu_j, \\qquad \\sum_j c_j = 0$$</div>\n<div class=\"math-box\">$$SE(\\hat{\\psi}) = \\sqrt{MS_{\\text{error}}\\sum_j \\frac{c_j^2}{n_j}}, \\qquad t = \\frac{\\hat{\\psi}}{SE(\\hat{\\psi})}$$</div>\nOne df. Zero when all means are equal.", "bg": "#ffffff"}, {"cap": "Weights for grades 6, 7, 8.", "w": 2, "board": "<ul><li>(1, 0, −1): grade 6 vs grade 8</li><li>(1, −½, −½): grade 6 vs the average of 7 and 8</li><li>(−1, 0, 1): a linear trend</li><li>(1, −2, 1): a quadratic bend</li></ul>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Planned or post hoc?", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Planned contrasts from your hypothesis need little correction. Chosen after looking? Tukey's HSD for pairs, Scheffé for any contrast.", "x": 85}, {"who": "linh", "mood": "excited", "say": "And a good contrast can be significant even when F isn't!", "x": 240, "flip": true}]}, {"cap": "Orthogonal contrasts.", "w": 2, "board": "<p>With equal n, contrasts c and d are orthogonal when Σ c<sub>j</sub>d<sub>j</sub>/n<sub>j</sub> = 0, like (1, 0, −1) and (1, −2, 1). A set of k − 1 of them splits the factor's SS into independent pieces.</p>", "bg": "#ffffff"}, {"cap": "Coding schemes (ANOVA is regression).", "w": 2, "board": "<ul><li><b>Treatment</b>: each level vs a reference (R's default)</li><li><b>Sum</b>: each level vs the grand mean (needed for Type III)</li><li><b>Helmert</b>: each level vs the mean of earlier levels</li><li><b>Polynomial</b>: trends for ordered factors</li></ul>\nCoding never changes the fit, only what coefficients mean.", "bg": "#ffffff"}, {"cap": "Simple effects.", "bg": "class", "boardText": "6: 0.65  7: 0.28  8: 0.84", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Interaction p = .09. Program effect by grade: 0.65, 0.28, 0.84. Grade 7 alone isn't significant.", "x": 85}, {"who": "mateo", "mood": "think", "say": "So the program doesn't work in grade 7?", "x": 240, "flip": true}]}, {"bg": "office", "w": 2, "sfx": "CAREFUL", "chars": [{"who": "rivera", "mood": "worried", "say": "\"Significant here, not there\" doesn't show the effects differ. The interaction test compares them.", "x": 160}]}, {"cap": "Unbalanced designs.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "CRMHL schools have 158 first-gen of 263; control 140 of 272. The factors correlate, so variance is shared.", "x": 160}]}, {"cap": "Three types of sums of squares.", "w": 2, "board": "<ul><li><b>Type I</b> (sequential): order matters. First-gen: 7.6 entered first (p = .029), 4.7 after condition (p = .085). R's anova().</li><li><b>Type II</b>: main effects adjusted for each other, not interactions. Most powerful with no interaction.</li><li><b>Type III</b>: each term adjusted for all others; needs sum coding. SPSS and JASP default.</li></ul>\nBalanced designs: all three agree.", "bg": "#ffffff"}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Test the hypothesis you actually have, and say which sums of squares you used!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Which set of weights is a valid contrast for three groups?',o:['(1, 1, 1)','(1, −0.5, −0.5)','(1, 0, 0)'],a:1,w:'Contrast weights must sum to zero.'},
 {q:'In an unbalanced design, the Type I sum of squares for factor B changes when you enter B first instead of second. Why?',o:['Rounding error','The factors are correlated, so they share explained variance','R has a bug'],a:1,w:'Unequal cells correlate the factors; Type I gives the shared part to whichever factor enters first.'},
 {q:'SPSS and JASP report which type of sums of squares by default?',o:['Type I','Type II','Type III'],a:2,w:'Type III, which in R requires sum-to-zero contrasts and drop1() or the car package.'},
 {q:'There\'s a clear condition × grade interaction. The best follow-up is:',o:['Interpret the main effect of condition','Test the simple effects of condition within each grade','Drop the interaction term'],a:1,w:'With an interaction, the effect depends on grade, so examine it at each level.'}],
derive:`<p><b>The variance of a contrast.</b> Group means from independent groups have variances \\(\\sigma^2/n_j\\). For \\(\\hat{\\psi} = \\sum c_j \\bar{y}_j\\), constants come out squared and variances of independent terms add:</p>
<div class="math-box" data-say="The variance of psi hat is the sum of c j squared times sigma squared over n j.">$$\\text{Var}(\\hat{\\psi}) = \\sum_j c_j^2\\,\\frac{\\sigma^2}{n_j} = \\sigma^2\\sum_j \\frac{c_j^2}{n_j}$$</div>
<p>Replacing σ² with \\(MS_{\\text{error}}\\) gives the SE in the formulas section, and t follows a t distribution with the error df.</p>
<p><b>A contrast's sum of squares.</b> With one df, \\(SS_\\psi = \\hat{\\psi}^2 / \\sum(c_j^2/n_j)\\), so \\(F = SS_\\psi / MS_{\\text{error}} = t^2\\). For k − 1 orthogonal contrasts these sums of squares add up exactly to \\(SS_{\\text{between}}\\).</p>
<p><b>Why order matters in unbalanced designs.</b> In regression terms, a Type I sum of squares for B after A is \\(RSS(A) - RSS(A, B)\\), and for B first it's \\(RSS(\\text{intercept}) - RSS(B)\\). These are equal only if adding A doesn't change how much B explains, which happens exactly when the coded predictors for A and B are uncorrelated, as they are with equal cell sizes. With unequal cells the shared variance, \\(SS_B^{\\text{first}} - SS_B^{\\text{second}}\\), goes to whichever factor enters first.</p>`,
defend:[
{q:`Why did you test planned contrasts instead of only the omnibus F test?`,a:`My hypotheses were specific: a linear trend in the program effect across grades, and grade 6 versus grades 7–8. Contrasts test those directly with one degree of freedom, which is more powerful and more interpretable than the omnibus test. Because they were specified in advance and few, they didn't need a post-hoc correction.`},
{q:`Your design was unbalanced. Which sums of squares did you use, and why?`,a:`I used Type II for main effects because the interaction was negligible; Type II tests each main effect adjusted for the other and is the most powerful choice then. I also report Type III, the SPSS/JASP default, as a check. In an unbalanced design Type I depends on the order of entry, so I didn't use it for these tests.`},
{q:`The interaction wasn't significant, but the program effect was significant in grades 6 and 8 and not in grade 7. Can you conclude the program doesn't work in grade 7?`,a:`No. Separate simple-effect tests can differ in significance just from different sample sizes and noise. The interaction test, which compares the effects directly, wasn't significant, so the data don't show that the effect differs by grade. I'd report the simple effects with confidence intervals and describe them as consistent with a similar effect across grades.`},
{q:`How does contrast coding relate to regression coefficients?`,a:`A factor enters a regression as k − 1 coded variables. With treatment coding the coefficients compare each level with a reference level; with sum coding they compare each level with the grand mean; with polynomial coding they're trend components. The fit is identical; only the meaning of the coefficients changes.`}],
read:'Navarro, Foxcroft &amp; Faulkenberry, <i>Learning Statistics with JASP</i>, Chapter 13, especially Sections 13.5–13.10. Maxwell, Delaney &amp; Kelley (2018), <i>Designing Experiments and Analyzing Data</i> (3rd ed.), the chapters on contrasts and higher-order designs.',
next:['11.5 Repeated-measures designs','11-5-repeated-measures.html']
});
