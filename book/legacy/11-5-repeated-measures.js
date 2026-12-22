Lesson({
id:'11.5', level:11, topic:'Repeated-measures designs', title:'Repeated-measures ANOVA and the Friedman test',
question:'How do I compare three or more measurements taken on the same people?',
intro:`<p>Many studies measure the same students more than twice: before a program, right after it, and months later. Measurements from the same person are correlated, so they can't be analyzed as if they came from different people. <b>Repeated-measures ANOVA</b> uses that correlation to its advantage by removing stable differences between people from the error term. Here you'll compare a repeated-measures analysis with an analysis that wrongly treats the three waves as independent groups.</p>`,
predict:{q:'students differ a lot from each other in their overall stigma, but each student changes by a similar amount over time. Which analysis detects the change over time more easily?', options:['An ANOVA that treats the three time points as independent groups','A repeated-measures ANOVA','Both are equally sensitive'], answer:1,
 go:'Move the "differences between students" slider up and down, and compare the two F statistics. Then change the size of the time effect.',
 reveal:'Repeated-measures ANOVA removes each student\'s overall level from the error, so large differences between students don\'t hide the change over time. The independent-groups ANOVA leaves those differences in the error term, so its F shrinks as students differ more. That\'s why within-person designs are so efficient.'},
lab(el,A){
 const st=A.state; st.bsd=st.bsd??1.0; st.eff=st.eff??0.3; const seen=st.seen||(st.seen={});
 const svg=A.svg(el,260,'Spaghetti plot of students over three time points');
 const set=A.stats(el,[{id:'frm',label:'Repeated-measures F',color:'var(--g)'},{id:'fin',label:'Independent-groups F',color:'var(--bad)'},{id:'prm',label:'p (repeated / independent)'}]);
 const n=20,k=3;
 const data=()=>{const r=A.S.rng(77),Y=[];for(let i=0;i<n;i++){const b=A.S.rnorm(r,0,st.bsd);Y.push([0,1,2].map(t=>3+b-st.eff*(t>0?1:0)-st.eff*0.3*(t===2?-1:0)+A.S.rnorm(r,0,0.35)))}return Y};
 const anova=Y=>{const all=Y.flat(),gm=A.S.mean(all),tm=[0,1,2].map(t=>A.S.mean(Y.map(y=>y[t]))),sm=Y.map(y=>A.S.mean(y));
  const sst=A.S.sum(all.map(v=>(v-gm)**2)),sstime=n*A.S.sum(tm.map(m=>(m-gm)**2)),sss=k*A.S.sum(sm.map(m=>(m-gm)**2)),sserr=sst-sstime-sss;
  const Frm=(sstime/(k-1))/(sserr/((k-1)*(n-1))),Fin=(sstime/(k-1))/((sst-sstime)/(k*n-k));
  return{tm,Frm,Fin,prm:1-A.S.pf(Frm,k-1,(k-1)*(n-1)),pin:1-A.S.pf(Fin,k-1,k*n-k)}};
 const draw=w=>{const Y=data(),o=anova(Y),x=A.D.scale(0,2,60,w-40),y=A.D.scale(-1,7,240,10);let s='';
  Y.forEach(r=>{s+=`<polyline points="${r.map((v,t)=>x(t)+','+y(v)).join(' ')}" fill="none" stroke="var(--b)" stroke-width="1.5" opacity=".45"/>`});
  s+=`<polyline points="${o.tm.map((v,t)=>x(t)+','+y(v)).join(' ')}" fill="none" stroke="var(--a)" stroke-width="5"/>`;
  ['Pre','Post','Follow-up'].forEach((l,t)=>{s+=`<text x="${x(t)}" y="256" text-anchor="middle" font-size="13" fill="var(--mute)">${l}</text>`});
  svg.innerHTML=s;set('frm',o.Frm.toFixed(1));set('fin',o.Fin.toFixed(1));set('prm',A.S.fp(o.prm)+' / '+A.S.fp(o.pin));};
 const re=A.resize(svg,draw);
 const chk=()=>{if(st.bsd>=1.5)seen.hi=1;if(st.bsd<=0.3)seen.lo=1;A.save();if(seen.hi&&seen.lo)A.done();else A.say('Try both a large and a very small amount of difference between students.')};
 A.slider(el,{id:'bsd',label:'Differences between students (SD)',min:0,max:2,step:0.1,value:st.bsd,on:v=>{st.bsd=v;A.save();re();chk()}});
 A.slider(el,{id:'eff',label:'Drop in stigma after the program',min:0,max:0.8,step:0.05,value:st.eff,on:v=>{st.eff=v;A.save();re()}});
 re();
},
mathTitle:'Partitioning variance within people',
math:`<p>With n people each measured at k time points, repeated-measures ANOVA splits the total sum of squares into three parts:</p>
<div class="math-box" data-say="The total sum of squares equals the sum of squares for time, plus the sum of squares for subjects, plus the error sum of squares.">$$SS_{\\text{total}} = SS_{\\text{time}} + SS_{\\text{subjects}} + SS_{\\text{error}}$$</div>
<p>\\(SS_{\\text{subjects}} = k\\sum_i(\\bar{y}_{i\\cdot} - \\bar{y})^2\\) captures stable differences between people. Because each person serves as their own control, it's removed from the error term. The F test for time is</p>
<div class="math-box" data-say="F equals the mean square for time, divided by the error mean square, on k minus 1 and k minus 1 times n minus 1 degrees of freedom.">$$F = \\frac{SS_{\\text{time}}/(k-1)}{SS_{\\text{error}}/\\big((k-1)(n-1)\\big)}$$</div>
<p>Compare the independent-groups ANOVA (Chapter 11.3), whose error term would be \\(SS_{\\text{subjects}} + SS_{\\text{error}}\\): if people differ a lot, that error is much larger.</p>
<h3>Sphericity</h3>
<p>The F test assumes <b>sphericity</b>: the variances of the differences between every pair of time points are equal. Mauchly's test checks it (with the same power problems as other assumption tests). When it's violated, the F test is too liberal, so the degrees of freedom are multiplied by an estimate \\(\\hat{\\varepsilon}\\) between \\(1/(k-1)\\) and 1. The <b>Greenhouse–Geisser</b> correction is conservative; <b>Huynh–Feldt</b> is less so.</p>
<h3>Effect size</h3>
<div class="math-box" data-say="Partial eta squared for time equals the sum of squares for time divided by the sum of squares for time plus the error sum of squares.">$$\\eta_p^2 = \\frac{SS_{\\text{time}}}{SS_{\\text{time}} + SS_{\\text{error}}}$$</div>
<h3>The Friedman test</h3>
<p>A rank-based alternative: rank each person's k scores from 1 to k, then test whether the average ranks differ across time points. Its statistic approximately follows \\(\\chi^2_{k-1}\\).</p>
<h3>Mixed (split-plot) designs</h3>
<p>Adding a between-person factor, such as condition, gives a mixed ANOVA. Its key result is the <b>time × condition interaction</b>: did the groups change differently over time?</p>`,
r:{code:String.raw`
# Five students measured three times (long format: one row per measurement)
d <- data.frame(student = factor(rep(1:5, each = 3)),
                time    = factor(rep(c("pre", "post", "followup"), 5), levels = c("pre", "post", "followup")),
                stigma  = c(3.5, 2.75, 3.0,   2.0, 1.5, 1.75,   4.0, 3.5, 3.5,
                            3.0, 2.5, 2.75,  2.5, 2.0, 2.0))
tapply(d$stigma, d$time, mean)

# Repeated-measures ANOVA: the Error() term tells R which measurements belong together
summary(aov(stigma ~ time + Error(student / time), data = d))

# The wrong analysis: treating the 15 measurements as independent
summary(aov(stigma ~ time, data = d))

# The Friedman test on the wide data (one row per student, one column per time)
wide <- matrix(d$stigma, ncol = 3, byrow = TRUE, dimnames = list(NULL, levels(d$time)))
friedman.test(wide)
`, expected:""},
task:'Add a constant of 1 to all of student 3\'s scores. Which F changes: the repeated-measures F or the independent-groups F? Why?',
terms:[['Within-subjects factor','A factor whose levels are all experienced by each person, such as time.'],['Between-subjects factor','A factor whose levels divide people into separate groups, such as condition.'],['Sphericity','The assumption that differences between every pair of repeated measures have equal variance.'],['Greenhouse–Geisser correction','A reduction of the degrees of freedom that protects the F test when sphericity is violated.'],['Mixed (split-plot) ANOVA','A design with both within- and between-subjects factors.'],['Friedman test','A rank-based alternative to one-way repeated-measures ANOVA.'],['Long vs. wide format','Long has one row per measurement; wide has one row per person with a column per time point.']],
r2:{title:'Did the program\'s effect last? Three waves of stigma data', data:'school_survey.csv', extra:['school_followup.csv'], pkgs:['dplyr','tidyr','ggplot2','lme4'],
intro:`<p>A six-month follow-up adds a third wave of stigma scores (<code>school_followup.csv</code>, simulated for teaching). You'll join it to the main file, reshape to long format, run a one-way repeated-measures ANOVA for CRMHL students, check sphericity and apply the Greenhouse–Geisser correction, run the Friedman test, then fit the mixed time × condition ANOVA and the equivalent mixed-effects model.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(tidyr)
library(ggplot2)
suppressPackageStartupMessages(library(lme4))
survey <- read.csv("school_survey.csv")
follow <- read.csv("school_followup.csv")
d <- survey |> left_join(follow, by = "student_id") |>
  select(student_id, school_id, condition, stigma_pre, stigma_post, stigma_followup) |>
  drop_na()                                   # repeated-measures ANOVA needs complete cases
nrow(d)

# 1. Means at each wave, and the picture
long <- d |> pivot_longer(starts_with("stigma_"), names_to = "time", names_prefix = "stigma_",
                          values_to = "stigma") |>
  mutate(time = factor(time, levels = c("pre", "post", "followup")), student_id = factor(student_id))
long |> group_by(condition, time) |> summarise(M = round(mean(stigma), 2), .groups = "drop") |>
  pivot_wider(names_from = time, values_from = M)
long |> group_by(condition, time) |>
  summarise(M = mean(stigma), se = sd(stigma) / sqrt(n()), .groups = "drop") |>
  ggplot(aes(x = time, y = M, colour = condition, group = condition)) +
  geom_line(linewidth = 1.2) + geom_pointrange(aes(ymin = M - 2 * se, ymax = M + 2 * se)) +
  scale_colour_manual(values = c(CRMHL = "#1d7a4c", control = "grey45")) +
  labs(x = NULL, y = "Mean stigma (1-5)", colour = NULL,
       title = "Stigma before, after and six months after the program") +
  theme_minimal(base_size = 14)

# 2. One-way repeated-measures ANOVA for CRMHL students
crm <- long |> filter(condition == "CRMHL") |> droplevels()
rm1 <- summary(aov(stigma ~ time + Error(student_id / time), data = crm))
rm1

# 3. Sphericity: Mauchly's test and the Greenhouse-Geisser epsilon
Y <- d |> filter(condition == "CRMHL") |> select(stigma_pre, stigma_post, stigma_followup) |> as.matrix()
mauchly.test(lm(Y ~ 1), X = ~ 1)$p.value
k <- 3; C <- diag(k) - 1 / k; Sc <- C %*% cov(Y) %*% C
eps <- sum(diag(Sc))^2 / ((k - 1) * sum(Sc^2))
tab <- rm1[["Error: student_id:time"]][[1]]
F_time <- tab$"F value"[1]; df1 <- tab$Df[1]; df2 <- tab$Df[2]
signif(c(epsilon_GG = eps, F = F_time, df1_GG = eps * df1, df2_GG = eps * df2,
         p_GG = pf(F_time, eps * df1, eps * df2, lower.tail = FALSE)), 4)
round(c(partial_eta_sq = tab$"Sum Sq"[1] / sum(tab$"Sum Sq")), 3)

# 4. Friedman test (rank-based)
friedman.test(Y)

# 5. Mixed ANOVA: does the change over time differ by condition?
summary(aov(stigma ~ condition * time + Error(student_id / time), data = long))

# 6. The modern equivalent: a mixed-effects model (handles missing waves and clustering too)
mm <- lmer(stigma ~ condition * time + (1 | student_id), data = long)
round(summary(mm)$coefficients, 3)
`, expected2:"", plots:[],
task:'Test the post-to-follow-up change on its own for CRMHL students with a paired t-test, <code>t.test(Y[, "stigma_followup"], Y[, "stigma_post"], paired = TRUE)</code>. Did the program\'s effect fade between the post-test and six months later?'},
practice(R,S){
 const t=R.int(0,4);
 if(t===0){const n=R.pick([10,15,20,30,50]),k=R.int(3,5),ss1=+(R.int(20,200)/10).toFixed(1),sse=+(R.int(50,500)/10).toFixed(1),df1=k-1,df2=(k-1)*(n-1),F=(ss1/df1)/(sse/df2);return{q:`<p>A repeated-measures ANOVA has n = ${n} people and k = ${k} time points. SS<sub>time</sub> = ${ss1} and SS<sub>error</sub> = ${sse}. What is F? Give two decimals.</p>`,a:+F.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${F.toFixed(2)}.</b> df<sub>time</sub> = ${df1}, df<sub>error</sub> = (k − 1)(n − 1) = ${df2}. F = (${ss1}/${df1})/(${sse}/${df2}) = ${(ss1/df1).toFixed(3)}/${(sse/df2).toFixed(4)} = ${F.toFixed(2)}.`}}
 if(t===1){const n=R.pick([12,20,25,40]),k=R.int(3,6);return{q:`<p>A repeated-measures ANOVA has ${n} participants measured at ${k} time points. What are the degrees of freedom for the error term?</p>`,a:(k-1)*(n-1),hint:'a whole number',sol:`<b>${(k-1)*(n-1)}.</b> (k − 1)(n − 1) = ${k-1} × ${n-1}. The ${n-1} df for subjects are removed from the error, unlike an independent-groups ANOVA, whose error df would be ${k*n-k}.`}}
 if(t===2){const e=+(R.int(50,99)/100).toFixed(2),k=R.int(3,5),n=R.pick([15,20,30]),d1=k-1,d2=(k-1)*(n-1);return{q:`<p>With ${k} time points and ${n} people, the Greenhouse–Geisser epsilon is ${e}. What is the corrected <b>error</b> degrees of freedom? Give one decimal.</p>`,a:+(e*d2).toFixed(1),hint:'one decimal',tol:0.051,sol:`<b>${(e*d2).toFixed(1)}.</b> Both df are multiplied by ε: ${d1} × ${e} = ${(e*d1).toFixed(2)} and ${d2} × ${e} = ${(e*d2).toFixed(1)}. The F value stays the same; its p-value grows.`}}
 if(t===3){const s1=+(R.int(20,200)/10).toFixed(1),se=+(R.int(50,400)/10).toFixed(1),eta=s1/(s1+se);return{q:`<p>SS<sub>time</sub> = ${s1} and SS<sub>error</sub> = ${se}. What is partial η² for time? Give three decimals.</p>`,a:+eta.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${eta.toFixed(3)}.</b> ${s1}/(${s1} + ${se}) = ${eta.toFixed(3)}. The subjects' sum of squares is excluded, which is why partial η² in repeated-measures designs is larger than η² from the same data analyzed as independent groups.`}}
 const k=R.int(3,5);return{q:`<p>Which minimum value can the Greenhouse–Geisser epsilon take with k = ${k} repeated measures? Give three decimals.</p>`,a:+(1/(k-1)).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${(1/(k-1)).toFixed(3)}.</b> ε ranges from 1/(k − 1) = 1/${k-1} (the worst violation of sphericity) to 1 (sphericity holds).`};
},
chapterTitle:'Repeated measures: analyzing change within people',
chapter:`<p>Measuring the same people more than once is one of the most powerful designs in research. A pre-post-follow-up study of a mental health program, a diary study, a series of classroom observations: in each, the comparison of interest is <i>within</i> people, and every person serves as their own control. This chapter shows how repeated-measures ANOVA exploits that design, the extra assumption it needs, the rank-based Friedman test, and why mixed-effects models (Chapter 12.1) have largely replaced repeated-measures ANOVA in modern research.</p>

<h3>Why repeated measures need their own analysis</h3>
<p>The ANOVA of Chapter 11.3 assumes every observation is independent. With repeated measures, that's false: a student with high stigma before the program tends to have relatively high stigma afterward too. Ignoring this has two consequences. Treating 300 measurements from 100 students as 300 independent observations misstates the uncertainty, and, more importantly, it wastes the design's main advantage. Students differ from each other far more than they change over a few months, and an analysis that leaves those stable differences in the error term buries the change it's looking for.</p>

<h3>Partitioning within people</h3>
<p>Repeated-measures ANOVA splits the total variation into three parts. <b>Time</b> is variation of the time-point means around the grand mean. <b>Subjects</b> is variation of each person's own average around the grand mean: stable individual differences. <b>Error</b> is what remains: the extent to which people change differently from each other, plus measurement noise. Because the subjects' variation is removed before forming the F ratio, the error term contains only within-person inconsistency. When people differ a lot but change similarly, as in the simulation, the repeated-measures F is many times larger than the independent-groups F for the same data. The paired t-test (Chapter 6.4) is the special case with two time points: with k = 2, the repeated-measures F equals the paired t².</p>

<h3>Sphericity and its corrections</h3>
<p>Repeated-measures ANOVA adds an assumption: <b>sphericity</b>, which requires the variance of the difference between every pair of time points to be equal. It often fails in longitudinal data, because measurements close in time are more strongly correlated than measurements far apart. In the case study, post-test and follow-up stigma are much more closely related than pre-test and follow-up, so sphericity is clearly violated (Mauchly's p &lt; .001, Greenhouse–Geisser ε ≈ 0.66). With only two time points, sphericity holds automatically, since there's only one difference.</p>
<p>When sphericity fails, the F test rejects H₀ too often. The usual fix multiplies both degrees of freedom by an estimate ε of how badly sphericity fails: ε = 1 means no violation, and its minimum is 1/(k − 1). The <b>Greenhouse–Geisser</b> estimate is conservative; the <b>Huynh–Feldt</b> estimate is less so and is sometimes preferred when ε is above about 0.75. Many researchers simply report the Greenhouse–Geisser-corrected test routinely rather than deciding based on Mauchly's test, which, like other assumption tests, has low power in small samples. An alternative that avoids the assumption altogether is the <b>multivariate approach</b> (MANOVA on the differences), or a mixed-effects model with a flexible covariance structure.</p>
<div class="example"><b>Worked example</b>For the 266 CRMHL students with all three waves, mean stigma was 2.84 before, 2.45 after and 2.51 at follow-up. The repeated-measures ANOVA gives F(2, 530) = 61.5, p &lt; .001, partial η² = .19. With the Greenhouse–Geisser correction (ε = 0.66) the degrees of freedom become 1.32 and 349.7; the effect is so large that p remains far below .001. The Friedman test agrees, χ²(2) = 68.7, p &lt; .001. Follow-up tests show stigma fell from pre to post and rose only slightly by follow-up: most of the program's effect lasted.</div>

<h3>Follow-up comparisons</h3>
<p>A significant effect of time says the means differ somewhere. To find where, run <b>paired t-tests</b> between pairs of time points with a correction for multiple comparisons (Holm, Chapter 6.5), or test planned contrasts such as "pre versus the average of post and follow-up" and "post versus follow-up". Paired tests use only the two time points involved, so they don't rely on sphericity.</p>

<h3>The Friedman test</h3>
<p>The <b>Friedman test</b> is the rank-based counterpart of one-way repeated-measures ANOVA, as the Kruskal–Wallis test is for between-groups ANOVA. Within each person, rank the k scores from 1 to k. If time doesn't matter, every time point should have an average rank of (k + 1)/2; the test statistic measures how far the actual average ranks are from that, and follows approximately a chi-square distribution with k − 1 df. It suits ordinal outcomes and strongly non-normal data, but it discards how large the changes are, and ties (common with rating scales) reduce its power.</p>

<h3>Mixed designs</h3>
<p>Most intervention studies combine a within-person factor (time) with a between-person factor (condition): a <b>mixed</b> or <b>split-plot ANOVA</b>. Its key result is the <b>time × condition interaction</b>: did the two groups change differently? Main effects are rarely the point. The main effect of condition averages over time points, including the pre-test, where randomized groups shouldn't differ, and the main effect of time averages over both groups. In the case study the interaction is large, because stigma fell in CRMHL schools and barely moved in control schools. For a simple pre-post design, the interaction test is equivalent to a t-test on change scores; the ANCOVA approach of Chapter 7.2 is usually more powerful for estimating a program effect.</p>

<h3>Why mixed-effects models are now preferred</h3>
<p>Repeated-measures ANOVA has three practical limits. It drops every person with any missing wave, which in longitudinal studies can be many people and can bias results (Chapter 12.2). It needs the same time points for everyone. And it can't easily include clustering in schools or continuous time-varying predictors. <b>Mixed-effects models</b> (Chapter 12.1), with a random intercept for each student, give the same answers as repeated-measures ANOVA when data are complete and balanced, but use all available measurements, allow unequal spacing, model more realistic covariance structures, and add school-level random effects naturally. For new research, they're usually the better choice; repeated-measures ANOVA remains common in published work and on exams, so you need to understand both.</p>
<div class="warn"><b>Common mistake</b>Running a one-way ANOVA on data in long format, or separate t-tests on each time point between groups, when the data are repeated measures. The first ignores the pairing; the second inflates the familywise error rate and doesn't test change at all. Always ask which observations come from the same person.</div>

<div class="research"><b>In research</b>For a CRMHL trial with a follow-up, report the means and SDs at each wave by condition, plot them, and test the time × condition interaction, with the Greenhouse–Geisser correction if you use repeated-measures ANOVA. Better, fit a mixed-effects model with random intercepts for students and schools, which uses students who missed a wave and respects the cluster-randomized design. "Did the effect last?" is answered by the planned contrast between post-test and follow-up.</div>

<div class="summary"><b>Summary</b><ul>
<li>Repeated measures from the same person are correlated; analyze them within people.</li>
<li>SS<sub>total</sub> = SS<sub>time</sub> + SS<sub>subjects</sub> + SS<sub>error</sub>; removing subjects from the error makes the design powerful.</li>
<li>With two time points, repeated-measures ANOVA equals the paired t-test (F = t²).</li>
<li>Sphericity requires equal variances of all pairwise differences; correct with Greenhouse–Geisser (or Huynh–Feldt) ε.</li>
<li>Follow up a significant effect with corrected paired comparisons or planned contrasts.</li>
<li>The Friedman test is the rank-based alternative.</li>
<li>In mixed designs, the time × condition interaction is usually the key test.</li>
<li>Mixed-effects models handle missing waves, clustering and unequal timing, and are usually preferred.</li></ul></div>`,
//@@story
story:{title:'Episode 37: Six months later', panels:[
 {bg:'office', chars:[{who:'rivera', x:85, mood:'excited', pose:'clipboard', say:'We surveyed the same students again six months later!'},{who:'santos', x:240, mood:'happy', flip:true, say:'Did the effect last?'}]},
 {bg:'class', board:'pre → post → follow-up', chars:[{who:'linh', x:85, mood:'think', pose:'point', say:'Same students three times. Their scores aren\'t independent.'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'class', board:'long format: one row per time', chars:[{who:'amara', x:85, mood:'smile', say:'So we stack the data: one row per student per time point.'},{who:'linh', x:240, mood:'excited', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Each student is their own comparison. That removes a lot of noise.'}]}
]},
pictures:[
 {at:'Why repeated measures need their own analysis</h3>', tip:'Repeated measures remove the stable differences between people, so real changes stand out.'}
],
challenges:[
 {title:'Join the follow-up data', who:'linh', mood:'excited', ask:'Attach the six-month scores to the main survey.',
  task:'<p><code>merge()</code> joins two tables by a shared ID column.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fu <- read.csv("school_followup.csv")
both <- merge(survey, fu, by = "___")
nrow(both)
round(colMeans(both[, c("stigma_pre", "stigma_post", "stigma_followup")], na.rm = TRUE), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fu <- read.csv("school_followup.csv")
both <- merge(survey, fu, by = "student_id")
nrow(both)
round(colMeans(both[, c("stigma_pre", "stigma_post", "stigma_followup")], na.rm = TRUE), 3)
`, check:String.raw`
if (!exists("both") || !("stigma_followup" %in% names(both)) || nrow(both) == 0) "Join by student_id." else TRUE
`, hint:'Both files share <code>student_id</code>.', win:'Three time points per student, side by side.', data:['school_survey.csv','school_followup.csv']},
 {title:'Did the program effect last?', who:'santos', mood:'think', ask:'Compare the conditions at follow-up.',
  task:'<p>Welch t-test on the follow-up scores by condition.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
both <- merge(survey, read.csv("school_followup.csv"), by = "student_id")
res <- t.test(stigma_followup ~ ___, data = both)
round(c(res$estimate, p = res$p.value), 4)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
both <- merge(survey, read.csv("school_followup.csv"), by = "student_id")
res <- t.test(stigma_followup ~ condition, data = both)
round(c(res$estimate, p = res$p.value), 4)
`, check:String.raw`
if (!exists("res") || !grepl("condition", res$data.name)) "Group by condition." else TRUE
`, hint:'Compare by <code>condition</code>.', win:'Compare the gap with the post-test gap of 0.42: has it held up?', data:['school_survey.csv','school_followup.csv']},
 {title:'Reshape to long format', who:'amara', mood:'smile', ask:'Stack the three time points into one column.',
  task:'<p><code>reshape()</code> in base R turns wide data long. Fill in the direction.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
both <- merge(survey, read.csv("school_followup.csv"), by = "student_id")
wide <- both[, c("student_id", "condition", "stigma_pre", "stigma_post", "stigma_followup")]
long <- reshape(wide, direction = "___", varying = c("stigma_pre", "stigma_post", "stigma_followup"),
                v.names = "stigma", timevar = "time", times = c("pre", "post", "followup"), idvar = "student_id")
head(long[order(long$student_id), ], 6)
aggregate(stigma ~ condition + time, data = long, FUN = mean)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
both <- merge(survey, read.csv("school_followup.csv"), by = "student_id")
wide <- both[, c("student_id", "condition", "stigma_pre", "stigma_post", "stigma_followup")]
long <- reshape(wide, direction = "long", varying = c("stigma_pre", "stigma_post", "stigma_followup"),
                v.names = "stigma", timevar = "time", times = c("pre", "post", "followup"), idvar = "student_id")
head(long[order(long$student_id), ], 6)
aggregate(stigma ~ condition + time, data = long, FUN = mean)
`, check:String.raw`
if (!exists("long") || nrow(long) != 3 * nrow(wide)) "direction = \"long\"." else TRUE
`, hint:'You are going from wide to <code>"long"</code>.', win:'Three rows per student: the shape that repeated-measures and mixed models expect.', data:['school_survey.csv','school_followup.csv']}
],
//@@end
//@@comic
comic:[{"cap": "The same 266 CRMHL students were surveyed three times: before, after and at follow-up.", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "think", "say": "Should I just run the ANOVA from Chapter 11.3?", "x": 85}, {"who": "rivera", "mood": "worried", "say": "Those 798 scores aren't independent. And that would waste the design's best feature.", "x": 240, "flip": true}]}, {"cap": "Every student is their own control.", "bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Students differ from EACH OTHER far more than they change over a few months.", "x": 85}, {"who": "linh", "mood": "excited", "say": "So remove those stable differences from the noise!", "x": 240, "flip": true}]}, {"cap": "Three-way split.", "w": 2, "board": "<div class=\"math-box\">$$SS_{\\text{total}} = SS_{\\text{time}} + SS_{\\text{subjects}} + SS_{\\text{error}}$$</div>\n<div class=\"math-box\">$$SS_{\\text{subjects}} = k\\sum_i(\\bar{y}_{i\\cdot} - \\bar{y})^2$$</div>\nSubjects = stable individual differences, taken OUT of the error term.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "The F test for time.", "w": 2, "board": "<div class=\"math-box\">$$F = \\frac{SS_{\\text{time}}/(k-1)}{SS_{\\text{error}}/\\big((k-1)(n-1)\\big)}$$</div>\nAn independent-groups ANOVA would use SS<sub>subjects</sub> + SS<sub>error</sub> as error, much bigger. With k = 2, F = paired t².", "bg": "#ffffff"}, {"cap": "Sphericity.", "w": 2, "board": "<p>The variance of the difference between every pair of time points must be equal. It often fails: nearby waves correlate more than distant ones. Then F rejects too often.</p>", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "Pre–follow-up vs post–follow-up correlate differently here?", "x": 85}, {"who": "linh", "pose": "point", "say": "Yes: Mauchly's p < .001. Multiply both df by ε, between 1/(k − 1) and 1. Greenhouse–Geisser is conservative; Huynh–Feldt less so above ~0.75.", "x": 240, "flip": true}]}, {"cap": "Our three waves.", "bg": "class", "boardText": "2.84 → 2.45 → 2.51", "w": 2, "chars": [{"who": "amara", "mood": "excited", "say": "F(2, 530) = 61.5, p < .001, partial η² = .19!", "x": 85}, {"who": "linh", "mood": "smile", "say": "With ε = 0.66, df become 1.32 and 349.7. Still p < .001.", "x": 240, "flip": true}]}, {"cap": "Effect size.", "w": 2, "board": "<div class=\"math-box\">$$\\eta_p^2 = \\frac{SS_{\\text{time}}}{SS_{\\text{time}} + SS_{\\text{error}}}$$</div>", "bg": "#ffffff"}, {"cap": "Where did it change?", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Paired t-tests between pairs with Holm's correction, or planned contrasts like \"pre vs average of post and follow-up.\" Stigma fell, then rose only slightly. The effect mostly lasted!", "x": 160}]}, {"cap": "The Friedman test.", "w": 2, "board": "<p>Rank each person's k scores from 1 to k. With no time effect, each wave averages (k + 1)/2. The statistic ≈ χ²<sub>k−1</sub>. Ours: χ²(2) = 68.7, p < .001. Good for ordinal or very skewed data, but it ignores how big the changes are.</p>", "bg": "#ffffff"}, {"cap": "Mixed (split-plot) designs.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Add condition as a between-person factor?", "x": 85}, {"who": "linh", "pose": "point", "say": "Then the key result is the time × condition interaction: did the groups change differently? Mixed-effects models (Chapter 12.1) now handle this more flexibly.", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Same people over time? Let them be their own controls!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'In a repeated-measures ANOVA, what is removed from the error term?',o:['The time effect','Stable differences between people','The interaction'],a:1,w:'The subjects\' sum of squares (stable individual differences) is separated out, so the error is only within-person inconsistency.'},
 {q:'Sphericity can\'t be violated when there are:',o:['Two time points','Three time points','More than 30 people'],a:0,w:'With two time points there is only one difference, so there is nothing to compare.'},
 {q:'Mauchly\'s test is significant. A common response is to:',o:['Abandon the analysis','Report the Greenhouse–Geisser corrected F test','Use more decimal places'],a:1,w:'The correction reduces the df so the F test keeps its error rate.'},
 {q:'In a pre/post/follow-up study with a control group, the key test of whether the program worked is usually:',o:['The main effect of time','The main effect of condition','The time × condition interaction'],a:2,w:'The interaction asks whether the groups changed differently over time.'}],
derive:`<p><b>Why removing subjects helps.</b> Model each score as \\(y_{it} = \\mu + \\tau_t + \\pi_i + e_{it}\\), with time effects \\(\\tau_t\\), person effects \\(\\pi_i \\sim N(0, \\sigma_\\pi^2)\\) and errors \\(e_{it} \\sim N(0, \\sigma_e^2)\\). An independent-groups ANOVA uses the within-time-point variance, whose expected value is \\(\\sigma_\\pi^2 + \\sigma_e^2\\). The repeated-measures error mean square removes the person effects:</p>
<div class="math-box" data-say="The expected error mean square in repeated-measures ANOVA is sigma e squared, while the independent-groups error mean square has expected value sigma pi squared plus sigma e squared.">$$E[MS_{\\text{error}}^{\\text{RM}}] = \\sigma_e^2 \\qquad \\text{vs.} \\qquad E[MS_{\\text{within}}^{\\text{indep}}] = \\sigma_\\pi^2 + \\sigma_e^2$$</div>
<p>The ratio \\((\\sigma_\\pi^2 + \\sigma_e^2)/\\sigma_e^2\\) is roughly how much larger the repeated-measures F is. When people differ a lot relative to how much they fluctuate, the gain is large.</p>
<p><b>Two time points: F = t².</b> With k = 2, each person contributes a difference \\(d_i = y_{i2} - y_{i1}\\). The time sum of squares is \\(n\\bar{d}^2/2\\) and the error sum of squares is \\(\\sum(d_i - \\bar{d})^2/2\\), on 1 and n − 1 df. So</p>
<div class="math-box" data-say="F equals n d bar squared over s d squared, which is the paired t statistic squared.">$$F = \\frac{n\\bar{d}^2/2}{\\sum(d_i - \\bar{d})^2/\\big(2(n-1)\\big)} = \\frac{n\\bar{d}^2}{s_d^2} = \\left(\\frac{\\bar{d}}{s_d/\\sqrt{n}}\\right)^2 = t^2$$</div>
<p><b>Sphericity.</b> The variance of a difference between time points t and u is \\(\\sigma_t^2 + \\sigma_u^2 - 2\\sigma_{tu}\\). In the model above every pair has the same covariance \\(\\sigma_\\pi^2\\) and the same variance, so all differences have variance \\(2\\sigma_e^2\\): sphericity holds. Real longitudinal data, where nearby waves correlate more strongly, break this, which is why corrections or more flexible models are needed.</p>`,
defend:[
{q:`Why did you use repeated-measures ANOVA rather than a one-way ANOVA across time points?`,a:`The same students were measured at each wave, so the observations are correlated. Repeated-measures ANOVA respects that and removes stable differences between students from the error term, which gives a valid and much more powerful test of change over time.`},
{q:`How did you handle sphericity?`,a:`Mauchly's test indicated a violation and the Greenhouse–Geisser epsilon was about 0.66, so I reported the Greenhouse–Geisser corrected degrees of freedom and p-value. I didn't rely on Mauchly's test alone, since it has low power in small samples; reporting the corrected test is a safe default with three or more waves.`},
{q:`Why might a mixed-effects model be better than repeated-measures ANOVA here?`,a:`Repeated-measures ANOVA drops every student who missed a wave, needs equally timed measurements and can't easily represent schools. A mixed-effects model uses all available data under a missing-at-random assumption, allows flexible covariance structures, and adds random effects for schools, which matters in a cluster-randomized trial.`},
{q:`What does the time × condition interaction tell you that the main effects don't?`,a:`Whether the two groups changed differently over time, which is the program effect. The main effect of time averages over both groups, and the main effect of condition averages over all waves including the pre-test, so neither answers the question on its own.`}],
read:'Navarro, Foxcroft &amp; Faulkenberry, <i>Learning Statistics with JASP</i>, Chapter 12, Sections 12.8–12.9. Maxwell, S. E., Delaney, H. D., &amp; Kelley, K. (2018). <i>Designing Experiments and Analyzing Data</i> (3rd ed.), the repeated-measures chapters. Routledge.',
next:['11.6 Permutation tests and bootstrapping','11-6-resampling.html']
});
