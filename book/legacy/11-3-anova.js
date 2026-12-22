Lesson({
id:'11.3', level:11, topic:'ANOVA', title:'ANOVA',
question:'Do three or more groups really differ, and which ones?',
intro:`<p>Three middle schools teach mental health literacy in different ways: a lecture, a peer-led discussion, and a culturally adapted curriculum. Fifteen students per group take a knowledge test. Running three separate t-tests would inflate false positives (Chapter 6.5). ANOVA asks one question first: is there more variation <i>between</i> groups than you'd expect from variation <i>within</i> them?</p>`,
predict:{q:'keep the gaps between group means fixed and make students within each group more varied. What happens to F?', options:['F gets larger','F gets smaller','F stays the same'], answer:1,
 go:'Move the sliders. Push the within-group SD to 15 or more and watch F and p.',
 reveal:'F is a ratio: between-group variance over within-group variance. More noise inside groups grows the denominator, so the same gaps between means become harder to distinguish from chance.'},
lab(el,A){
 const st=A.state; st.g=st.g??4; st.s=st.s||6;
 const r=A.S.rng(41), zs=[0,1,2].map(()=>{const z=A.S.rnorms(r,15),m=A.S.mean(z),s=A.S.sd(z);return z.map(v=>(v-m)/s)});
 const svg=A.svg(el,210,'Scores in three groups');
 const set=A.stats(el,[{id:'F',label:'F (2, 42)'},{id:'p',label:'p-value',color:'var(--a)'},{id:'eta',label:'η² (share of variance explained)',color:'var(--c)'}]);
 const names=['Lecture','Peer-led','Adapted'],cols=['var(--mute)','var(--b)','var(--c)'];
 const draw=w=>{const gs=zs.map((z,j)=>z.map(v=>50+(j-1)*st.g+st.s*v)),x=A.D.scale(0,100,90,w-16);let h=A.D.axis(x,0,100,10,190,w,'knowledge score');
  gs.forEach((g,j)=>{const y=30+j*55;h+=`<text x="4" y="${y+4}" font-size="13" fill="${cols[j]}">${names[j]}</text>`;g.forEach((v,i)=>{h+=`<circle cx="${x(Math.max(0,Math.min(100,v)))}" cy="${y+((i*7)%14)-7}" r="4.5" fill="${cols[j]}" opacity=".7"/>`});
   const m=A.S.mean(g);h+=`<line x1="${x(m)}" y1="${y-16}" x2="${x(m)}" y2="${y+16}" stroke="var(--ink)" stroke-width="3"/>`});
  svg.innerHTML=h;const all=gs.flat(),gm=A.S.mean(all),ssb=gs.reduce((s,g)=>s+g.length*(A.S.mean(g)-gm)**2,0),ssw=gs.reduce((s,g)=>s+A.S.sum(g.map(v=>(v-A.S.mean(g))**2)),0),F=(ssb/2)/(ssw/42);
  set('F',F.toFixed(2));set('p',A.S.fp(1-A.S.pf(F,2,42)));set('eta',(ssb/(ssb+ssw)).toFixed(2));};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'g',label:'Gap between groups',min:0,max:15,step:0.5,value:st.g,fmt:v=>v+' pts',on:v=>{st.g=v;A.save();re()}});
 A.slider(el,{id:'s',label:'Within-group SD',min:2,max:25,value:st.s,on:v=>{st.s=v;A.save();re();if(v>=15)A.done()}});
},
mathTitle:'Partitioning variance',
math:`<p>ANOVA splits the total variation into a between-group part and a within-group part:</p>
<div class="math-box" data-say="Total variation splits into variation between group means plus variation within groups.">$$\\underbrace{\\sum_{i,j}(x_{ij} - \\bar{x})^2}_{SS_{\\text{total}}} = \\underbrace{\\sum_j n_j(\\bar{x}_j - \\bar{x})^2}_{SS_{\\text{between}}} + \\underbrace{\\sum_{i,j}(x_{ij} - \\bar{x}_j)^2}_{SS_{\\text{within}}}$$</div>
<p>Dividing each by its degrees of freedom gives mean squares. With \\(k\\) groups and \\(N\\) people:</p>
<div class="math-box" data-say="F is the between-groups mean square divided by the within-groups mean square: each sum of squares divided by its degrees of freedom.">$$F = \\frac{MS_{\\text{between}}}{MS_{\\text{within}}} = \\frac{SS_{\\text{between}}/(k-1)}{SS_{\\text{within}}/(N-k)}$$</div>
<p>Here \\(k = 3\\) and \\(N = 45\\), so \\(F\\) has \\(df = (2, 42)\\). If \\(H_0\\) (all population means equal) is true, \\(F\\) hovers around 1.</p>
<p><b>Effect size:</b> \\(\\eta^2 = SS_{\\text{between}}/SS_{\\text{total}}\\), the share of variance explained by group.</p>
<h3>After a significant F</h3>
<p>F says <i>some</i> means differ, not which. <b>Post-hoc tests</b> such as Tukey's HSD compare every pair while controlling the familywise error rate.</p>
<h3>Extensions</h3>
<ul class="steps"><li><b>Repeated-measures ANOVA:</b> the same students measured at several time points.</li>
<li><b>Two-way ANOVA:</b> two factors at once (curriculum × grade level), including their <b>interaction</b>: whether the effect of one factor depends on the other.</li>
<li><b>Kruskal–Wallis:</b> a rank-based alternative when assumptions fail.</li></ul>`,
r:{code:String.raw`
set.seed(41)
dat <- data.frame(
  group = factor(rep(c("Lecture", "Peer-led", "Adapted"), each = 15)),
  score = c(rnorm(15, 46, 6), rnorm(15, 50, 6), rnorm(15, 54, 6))
)
fit <- aov(score ~ group, data = dat)
summary(fit)

# Effect size: eta squared
ss <- summary(fit)[[1]][["Sum Sq"]]
round(ss[1] / sum(ss), 2)

# Which pairs differ?
TukeyHSD(fit)

# Checking equal variances: Levene's test (Brown-Forsythe version, built from base R):
# an ANOVA on each score's absolute distance from its group median
dat$dev <- abs(dat$score - ave(dat$score, dat$group, FUN = median))
summary(aov(dev ~ group, data = dat))[[1]][1, "Pr(>F)"]

# Welch's ANOVA: no equal-variance assumption
oneway.test(score ~ group, data = dat)

# Rank-based alternative
kruskal.test(score ~ group, data = dat)$p.value
`, expected:""},
task:'Change the within-group SD from 6 to 15 in all three <code>rnorm()</code> calls. Is the ANOVA still significant?',
symbols:[
[/./,'x_i',null],
[/x_\{ij\}/,'x_{ij}','the score of person i in group j'],
[/n_j/,'n_j','the number of people in group j'],
[/(?<![A-Za-z\\])k(?![A-Za-z])/,'k','k: the number of groups'],
[/(?<![A-Za-z\\])N(?![A-Za-z])/,'N','N: the total number of people across all groups'],
[/SS_/,'SS','sum of squares: a total of squared deviations',1],
[/MS_/,'MS','mean square: a sum of squares divided by its degrees of freedom (a variance estimate)',1],
[/\\mu_j/,'\\mu_j','the true population mean of group j'],
[/\\bar\{\\mu\}/,'\\bar{\\mu}','the average of the true group means'],
[/(?<![A-Za-z\\])i(?![A-Za-z])|_\{i/,'i,\\ j','i indexes people and j indexes groups'],
],
terms:[['ANOVA','Analysis of variance: tests whether three or more group means differ.'],['Between-group variance','How much group means differ from the overall mean.'],['Within-group variance','How much individuals differ from their own group\'s mean.'],['F ratio','Between-group variance divided by within-group variance.'],['Post-hoc test','A follow-up comparing pairs of groups while controlling false positives.'],['Interaction','When the effect of one factor depends on the level of another.']],
r2:{title:'One-way and two-way ANOVA on help-seeking intention', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>Does help-seeking intention differ across four groups formed by condition and first-generation status? You'll run a one-way ANOVA, compute the sums of squares by hand, follow up with Tukey comparisons, and then reframe the same data as a 2 × 2 factorial ANOVA that separates the program effect, the first-generation effect and their interaction.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |>
  filter(!is.na(help_intent)) |>
  mutate(condition = factor(condition, levels = c("control", "CRMHL")),
         first_gen = factor(first_gen, labels = c("continuing-gen", "first-gen")),
         group = interaction(condition, first_gen, sep = " / "))

# 1. Descriptives for the four groups
d |> group_by(group) |>
  summarise(n = n(), M = round(mean(help_intent), 2), SD = round(sd(help_intent), 2))

# 2. One-way ANOVA
fit1 <- aov(help_intent ~ group, data = d)
summary(fit1)

# 3. The sums of squares by hand
grand <- mean(d$help_intent)
ss_between <- d |> group_by(group) |>
  summarise(n = n(), m = mean(help_intent)) |>
  with(sum(n * (m - grand)^2))
ss_within <- d |> group_by(group) |>
  summarise(ss = sum((help_intent - mean(help_intent))^2)) |>
  with(sum(ss))
k <- 4; N <- nrow(d)
F_val <- (ss_between / (k - 1)) / (ss_within / (N - k))
round(c(SS_between = ss_between, SS_within = ss_within, F = F_val,
        eta_sq = ss_between / (ss_between + ss_within)), 3)

# 4. Which groups differ? Tukey's HSD controls the familywise error rate
TukeyHSD(fit1)$group |> round(3)

# 5. The same data as a 2 x 2 factorial design
fit2 <- aov(help_intent ~ condition * first_gen, data = d)
summary(fit2)

# 6. An interaction plot: parallel lines = no interaction
d |> group_by(condition, first_gen) |>
  summarise(M = mean(help_intent), se = sd(help_intent) / sqrt(n()), .groups = "drop") |>
  ggplot(aes(x = condition, y = M, colour = first_gen, group = first_gen)) +
  geom_point(size = 3) + geom_line(linewidth = 1) +
  geom_errorbar(aes(ymin = M - se, ymax = M + se), width = 0.08) +
  labs(x = NULL, y = "Help-seeking intention (mean ± SE)", colour = NULL,
       title = "Program effect for first-gen and continuing-gen students") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Run a one-way ANOVA of <code>stigma_post</code> by <code>home_language</code>. It is not significant. Look at the five group means: does that mean the program works equally for all language groups? What analysis would answer that question?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const k=R.int(3,5),n=R.pick([10,12,15,20]),N=k*n,ssb=+(R.int(40,300)/2).toFixed(1),ssw=+(R.int(400,1500)).toFixed(1),F=(ssb/(k-1))/(ssw/(N-k));return{q:`<p>A one-way ANOVA has ${k} groups of ${n} (N = ${N}). SS<sub>between</sub> = ${ssb} and SS<sub>within</sub> = ${ssw}. What is F? Give two decimals.</p>`,a:+F.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${F.toFixed(2)}.</b> MS<sub>between</sub> = ${ssb}/(${k} − 1) = ${(ssb/(k-1)).toFixed(3)}. MS<sub>within</sub> = ${ssw}/(${N} − ${k}) = ${(ssw/(N-k)).toFixed(3)}. F = ${(ssb/(k-1)).toFixed(3)}/${(ssw/(N-k)).toFixed(3)} = ${F.toFixed(2)}, on (${k-1}, ${N-k}) df.`}}
 if(t===1){const ssb=R.int(20,120),ssw=R.int(150,600);return{q:`<p>SS<sub>between</sub> = ${ssb} and SS<sub>within</sub> = ${ssw}. What is η² (eta squared)? Give three decimals.</p>`,a:+(ssb/(ssb+ssw)).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${(ssb/(ssb+ssw)).toFixed(3)}.</b> η² = SS<sub>between</sub>/SS<sub>total</sub> = ${ssb}/(${ssb} + ${ssw}) = ${ssb}/${ssb+ssw} = ${(ssb/(ssb+ssw)).toFixed(3)}: ${(100*ssb/(ssb+ssw)).toFixed(1)}% of the variance is between groups.`}}
 if(t===2){const g=[R.int(2,6),R.int(2,6),R.int(2,6)],n=R.pick([5,10,20]),gm=S.mean(g),ssb=n*S.sum(g.map(x=>(x-gm)**2));return{q:`<p>Three groups of n = ${n} each have means ${g.join(', ')}. What is SS<sub>between</sub>? Give two decimals.</p>`,a:+ssb.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${ssb.toFixed(2)}.</b> The grand mean is ${+gm.toFixed(4)}. SS<sub>between</sub> = Σ n(\\(\\bar{x}_j - \\bar{x}\\))² = ${n} × [${g.map(x=>`(${x} − ${+gm.toFixed(3)})²`).join(' + ')}] = ${ssb.toFixed(2)}.`}}
 const k=R.int(3,6),c=k*(k-1)/2;return{q:`<p>An ANOVA compares ${k} groups. How many pairwise comparisons are possible?</p>`,a:c,hint:'a whole number',sol:`<b>${c}.</b> k(k − 1)/2 = ${k} × ${k-1}/2 = ${c}. Testing all of them at α = .05 would inflate the familywise error rate, which is why post-hoc procedures such as Tukey's HSD adjust for the number of comparisons.`};
},
chapterTitle:'Analysis of variance: comparing several means',
chapter:`<p>A t-test compares two means. What if you have more? A CRMHL evaluation might compare three versions of a program, five language groups, or four groups formed by crossing condition with first-generation status. Running a t-test for every pair inflates the false-positive rate (Chapter 6.5). <b>Analysis of variance</b> (ANOVA) tests all the groups at once, and its central idea, splitting variability into parts, runs through all of regression and multilevel modeling.</p>

<h3>The question ANOVA asks</h3>
<p>The null hypothesis of a one-way ANOVA is that all k population means are equal: \\(H_0: \\mu_1 = \\mu_2 = \\dots = \\mu_k\\). The alternative is that at least one differs. Despite its name, ANOVA tests means; it gets there by comparing two estimates of variance.</p>

<h3>Partitioning the variability</h3>
<p>Each student's score differs from the grand mean of all students. ANOVA splits that difference into two parts: the distance from the grand mean to the student's group mean (explained by group membership) and the distance from the group mean to the student (unexplained, within-group variation):</p>
<p>\\(y_{ij} - \\bar{y} = (\\bar{y}_j - \\bar{y}) + (y_{ij} - \\bar{y}_j)\\)</p>
<p>Squaring and summing over all students gives the fundamental identity, because the cross-product terms sum to zero:</p>
<p>\\(SS_{\\text{total}} = SS_{\\text{between}} + SS_{\\text{within}}\\)</p>
<ul class="steps">
<li>\\(SS_{\\text{between}} = \\sum_j n_j(\\bar{y}_j - \\bar{y})^2\\): how far the group means spread around the grand mean, weighted by group size.</li>
<li>\\(SS_{\\text{within}} = \\sum_j \\sum_i (y_{ij} - \\bar{y}_j)^2\\): how much students vary inside their own groups. This is the noise.</li>
</ul>

<h3>The F ratio</h3>
<p>Each sum of squares is divided by its degrees of freedom to give a <b>mean square</b>: \\(MS_{\\text{between}} = SS_{\\text{between}}/(k-1)\\) and \\(MS_{\\text{within}} = SS_{\\text{within}}/(N-k)\\). The test statistic is their ratio:</p>
<p>\\(F = \\dfrac{MS_{\\text{between}}}{MS_{\\text{within}}}\\)</p>
<p>The logic is elegant. \\(MS_{\\text{within}}\\) estimates the population variance σ² whether or not H₀ is true. \\(MS_{\\text{between}}\\) also estimates σ² if H₀ is true, because group means then differ only by chance; if the means really differ, it's inflated. So F should be about 1 under H₀, and much larger than 1 when group means differ. Under H₀, F follows an <b>F distribution</b> with (k − 1, N − k) degrees of freedom, and the p-value is the area to its right.</p>
<div class="example"><b>Worked example</b>Help-seeking intention in four groups: control continuing-gen (M = 4.33), control first-gen (4.60), CRMHL continuing-gen (5.00) and CRMHL first-gen (5.11), N = 535. SS<sub>between</sub> = 52.7 on 3 df and SS<sub>within</sub> = 842.1 on 531 df, so F = (52.7/3)/(842.1/531) = 17.58/1.59 = 11.09, p &lt; .001. At least one group mean differs.</div>
<div class="note"><b>Two groups</b>With k = 2, a one-way ANOVA is exactly Student's t-test: F = t². ANOVA is the generalization, not a different idea.</div>

<h3>Effect size</h3>
<p><b>Eta squared</b>, \\(\\eta^2 = SS_{\\text{between}}/SS_{\\text{total}}\\), is the proportion of variance explained by group membership; in the example it's 52.7/894.8 ≈ .06. It's the ANOVA version of R². Because it's slightly biased upward in samples, <b>omega squared</b> (ω²) is sometimes reported instead. In factorial designs, <b>partial η²</b> gives each effect's share of variance after removing the other effects; it's what many programs print, but it isn't comparable across designs.</p>

<h3>After a significant F: which groups differ?</h3>
<p>F says some means differ, not which. Two strategies follow:</p>
<ul class="steps">
<li><b>Planned contrasts</b>, specified before seeing the data, test specific hypotheses, such as "CRMHL groups versus control groups". They're more powerful because they test only what you care about.</li>
<li><b>Post-hoc comparisons</b> test all pairs while controlling the familywise error rate. <b>Tukey's HSD</b> (honestly significant difference) is the standard for all pairwise comparisons. With k groups there are k(k − 1)/2 pairs: 6 for four groups, 10 for five.</li>
</ul>

<h3>Factorial ANOVA and interactions</h3>
<p>The four groups in the example come from crossing two factors: condition (control, CRMHL) and generation status (continuing, first). A <b>two-way factorial ANOVA</b> splits SS<sub>between</sub> into three parts:</p>
<ul class="steps">
<li>the <b>main effect</b> of condition (averaged over generation status);</li>
<li>the main effect of generation status (averaged over condition);</li>
<li>the <b>interaction</b>: whether the effect of condition depends on generation status.</li>
</ul>
<p>An interaction is often the most important result. If CRMHL raised help-seeking more for first-generation students, the program would narrow a gap; if less, it would widen one. An <b>interaction plot</b> shows group means as lines: parallel lines mean no interaction, non-parallel or crossing lines suggest one. In the case study, the program effect is about 0.67 points for continuing-generation students and 0.51 for first-generation students, and the interaction is far from significant: the program appears to help both groups similarly. When an interaction is present, interpret main effects with caution, since an "average" effect may describe no actual group.</p>
<div class="warn"><b>Common mistake</b>Testing for equity by checking whether the program effect is significant in each subgroup separately. With smaller subgroups, one test will often be non-significant by chance. The right test of "does the effect differ?" is the interaction term.</div>

<h3>Assumptions</h3>
<p>ANOVA shares the t-test's assumptions: independent observations (again, clustering in schools violates this), approximately normal residuals (the CLT helps with moderate n), and equal variances across groups. ANOVA is fairly robust to unequal variances when group sizes are equal, but not when they differ. <b>Levene's test</b> (an ANOVA on each score's absolute deviation from its group mean or median) checks the equal-variance assumption, though, like other assumption tests, it's better used alongside a look at the group SDs than as a gatekeeper. <b>Welch's ANOVA</b> (<code>oneway.test()</code>) drops the equal-variance assumption, and the <b>Kruskal–Wallis test</b> is a rank-based alternative for ordinal or very skewed outcomes.</p>

<h3>ANOVA is regression</h3>
<p>Everything in this chapter can be done with <code>lm()</code>: an ANOVA is a regression with categorical predictors coded as dummy variables, and F tests compare models with and without each term. Chapter 7.2 develops this <b>general linear model</b>, which is why many methodologists now teach ANOVA as a special case of regression.</p>

<div class="research"><b>In research</b>Factorial designs are central to equity questions in CRMHL work: does the program work for first-generation students, for multilingual students, for each grade? Plan these interaction tests in advance, report the interaction with its effect size and confidence interval, and plot the cell means. Because interactions typically need about four times the sample size of main effects to detect, a non-significant interaction is weak evidence that effects are equal; say so.</div>

<div class="summary"><b>Summary</b><ul>
<li>ANOVA tests whether k means are equal in one test, avoiding inflated error rates.</li>
<li>SS<sub>total</sub> = SS<sub>between</sub> + SS<sub>within</sub>.</li>
<li>F = MS<sub>between</sub>/MS<sub>within</sub> is about 1 under H₀; with two groups F = t².</li>
<li>η² is the proportion of variance explained by groups.</li>
<li>Use planned contrasts or Tukey's HSD to find which groups differ.</li>
<li>Factorial ANOVA separates main effects from interactions; test equity questions with interactions.</li>
<li>Welch's ANOVA and Kruskal–Wallis relax assumptions; ANOVA is a special case of regression.</li></ul></div>`,
//@@story
story:{title:'Episode 35: More than two groups', panels:[
 {bg:'class', board:'grade 6 · grade 7 · grade 8', chars:[{who:'amara', x:85, mood:'think', say:'Does post-program stigma differ across the three grades?'},{who:'mateo', x:240, mood:'excited', flip:true, say:'Three t-tests!'}]},
 {bg:'class', board:'3 tests → more false alarms', chars:[{who:'linh', x:85, mood:'think', pose:'point', say:'Three tests means more chances for a false alarm.'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'ANOVA asks one question: do ANY of the group means differ?'},{who:'linh', x:240, mood:'happy', flip:true, pose:'clipboard'}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'F = variation between groups / variation within groups. Signal over noise again!'}]}
]},
pictures:[
 {at:'Partitioning the variability</h3>', svg:'<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three clusters of dots for three groups with their group means and a grand mean line."><rect width="320" height="150" fill="#f3f7ff"/><line x1="20" y1="72" x2="300" y2="72" stroke="#c2185b" stroke-dasharray="5 4"/><text x="300" y="66" text-anchor="end" font-size="10" fill="#c2185b">grand mean</text>'+[[60,90,'#e8643c'],[160,70,'#2f6fe0'],[260,55,'#1d7a4c']].map(function(g){var s='';for(var i=0;i<8;i++){s+='<circle cx="'+(g[0]-28+i*8)+'" cy="'+(g[1]+((i*29)%30-15))+'" r="4" fill="'+g[2]+'" opacity=".7"/>'}return s+'<line x1="'+(g[0]-34)+'" y1="'+g[1]+'" x2="'+(g[0]+34)+'" y2="'+g[1]+'" stroke="'+g[2]+'" stroke-width="3"/>'}).join('')+'<text x="160" y="138" text-anchor="middle" font-size="11">between: group means vs grand mean · within: dots vs their group mean</text></svg>', caption:'ANOVA splits variation into between-group (signal) and within-group (noise).'},
 {at:'After a significant F: which groups differ?</h3>', tip:'A significant F says "something differs." Post-hoc tests like Tukey\'s HSD say which pairs.'}
],
challenges:[
 {title:'One-way ANOVA', who:'linh', mood:'excited', ask:'Test stigma across grades.',
  task:'<p>Wrap grade in <code>factor()</code> so R treats it as groups, not a number.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- aov(stigma_post ~ ___(grade), data = survey)
summary(fit)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- aov(stigma_post ~ factor(grade), data = survey)
summary(fit)
`, check:String.raw`
if (!exists("fit") || summary(fit)[[1]][1, "Df"] != 2) "Use factor(grade) so there are 3 groups (df = 2)." else TRUE
`, hint:'The function is <code>factor</code>.', win:'F ≈ 0.30, p ≈ 0.74: no evidence that stigma differs by grade.'},
 {title:'Eta squared by hand', who:'rivera', mood:'think', ask:'How much of the variance do grades explain?',
  task:'<p>η² = SS between / SS total.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- aov(stigma_post ~ factor(grade), data = survey)
ss <- summary(fit)[[1]][, "Sum Sq"]
eta2 <- ss[1] / ___(ss)
round(eta2, 4)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- aov(stigma_post ~ factor(grade), data = survey)
ss <- summary(fit)[[1]][, "Sum Sq"]
eta2 <- ss[1] / sum(ss)
round(eta2, 4)
`, check:String.raw`
if (!exists("eta2") || abs(eta2 - 0.00106) > 0.0002) "Divide by the total: sum(ss)." else TRUE
`, hint:'The total sum of squares is the sum of both rows.', win:'About 0.1% of the variance: practically nothing.'},
 {title:'Three groups that DO differ', who:'amara', mood:'smile', ask:'Try a variable that might differ by language group, then check pairs.',
  task:'<p>Run ANOVA on <code>stigma_pre</code> by home language, then <code>TukeyHSD()</code> for the pairs.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
fit <- aov(stigma_pre ~ home_language, data = survey)
summary(fit)
tk <- ___(fit)
tk
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
fit <- aov(stigma_pre ~ home_language, data = survey)
summary(fit)
tk <- TukeyHSD(fit)
tk
`, check:String.raw`
if (!exists("tk") || !inherits(tk, "TukeyHSD")) "Use TukeyHSD() on the fit." else TRUE
`, hint:'The function is <code>TukeyHSD</code>.', win:'Tukey compares every pair while keeping the familywise error at 5%.'}
],
//@@end
//@@comic
comic:[{"cap": "Four groups now: condition × first-generation status.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Six t-tests between every pair?", "x": 85}, {"who": "linh", "mood": "worried", "say": "That inflates false positives. One test for all of them: ANOVA.", "x": 240, "flip": true}]}, {"cap": "The question.", "w": 2, "board": "<div class=\"math-box\">$$H_0: \\mu_1 = \\mu_2 = \\dots = \\mu_k$$</div>\nAt least one differs under H₁. ANOVA tests means by comparing two variance estimates.", "bg": "#ffffff"}, {"cap": "Splitting each deviation in two.", "w": 2, "board": "<div class=\"math-box\">$$y_{ij} - \\bar{y} = (\\bar{y}_j - \\bar{y}) + (y_{ij} - \\bar{y}_j)$$</div>\nSquare and sum; the cross-products vanish:\n<div class=\"math-box\">$$SS_{\\text{total}} = \\underbrace{\\sum_j n_j(\\bar{y}_j - \\bar{y})^2}_{SS_{\\text{between}}} + \\underbrace{\\sum_{i,j}(y_{ij} - \\bar{y}_j)^2}_{SS_{\\text{within}}}$$</div>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "The F ratio.", "w": 2, "board": "<div class=\"math-box\">$$F = \\frac{MS_{\\text{between}}}{MS_{\\text{within}}} = \\frac{SS_{\\text{between}}/(k-1)}{SS_{\\text{within}}/(N-k)}$$</div>", "bg": "#ffffff"}, {"cap": "Why F is about 1 under H₀.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "MS within estimates σ² either way. MS between also estimates σ² if the means are equal, but gets inflated if they differ. Compare with the F distribution on (k − 1, N − k) df.", "x": 160}]}, {"cap": "Help-seeking intention, N = 535.", "bg": "class", "boardText": "4.33  4.60  5.00  5.11", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "SS between 52.7 on 3 df; SS within 842.1 on 531 df.", "x": 85}, {"who": "amara", "mood": "excited", "say": "F = 17.58/1.59 = 11.09, p < .001!", "x": 240, "flip": true}]}, {"cap": "Effect size.", "w": 2, "board": "<div class=\"math-box\">$$\\eta^2 = \\frac{SS_{\\text{between}}}{SS_{\\text{total}}} = \\frac{52.7}{894.8} \\approx .06$$</div>\nANOVA's R². ω² is less biased. Partial η² isn't comparable across designs. With 2 groups, F = t².", "bg": "#ffffff"}, {"bg": "class", "w": 1, "chars": [{"who": "mateo", "mood": "think", "say": "F says SOME means differ. Which?", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "smile", "say": "Contrasts planned in advance, or post-hoc tests.", "x": 160}]}, {"cap": "Following up.", "w": 2, "board": "<b>Planned contrasts</b> (e.g., CRMHL vs control) are more powerful. <b>Tukey's HSD</b> compares all k(k − 1)/2 pairs (6 for four groups) controlling familywise error.", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Two-way factorial ANOVA.", "w": 2, "board": "<p>SS between splits into the main effect of condition, the main effect of generation, and their <b>interaction</b>: does the condition effect depend on generation? Parallel lines in an interaction plot = no interaction.</p>", "bg": "#ffffff"}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "Program effect 0.67 for continuing-gen, 0.51 for first-gen?", "x": 85}, {"who": "rivera", "mood": "smile", "say": "Interaction far from significant: it helps both similarly. If it widened a gap, that would be the headline.", "x": 240, "flip": true}]}, {"cap": "Extensions.", "bg": "class", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "Repeated measures: the same students over time. Kruskal–Wallis: a rank-based alternative when assumptions fail.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Signal between groups over noise within them!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'SS between = 120 and SS within = 480. What is η²?',o:['0.20','0.25','4.0'],a:0,w:'η² = 120 / (120 + 480) = 0.20.'},
 {q:'An ANOVA with 4 groups and 40 people has df =',o:['(3, 36)','(4, 40)','(3, 39)'],a:0,w:'Between df = k − 1 = 3; within df = N − k = 36.'},
 {q:'F is significant. What should you do to learn which groups differ?',o:['Run a t-test on every pair at α = 0.05','Use a post-hoc test such as Tukey\'s HSD','Report the largest mean'],a:1,w:'Post-hoc tests compare pairs while controlling the familywise error rate.'}],
derive:`<p><b>Proving the sum-of-squares partition.</b> Write each student's deviation from the grand mean as two pieces: deviation from their group mean, plus the group mean's deviation from the grand mean.</p>
<div class="math-box" data-say="Each person's deviation from the grand mean equals their deviation from their group's mean plus their group mean's deviation from the grand mean.">$$x_{ij} - \\bar{x} = (x_{ij} - \\bar{x}_j) + (\\bar{x}_j - \\bar{x})$$</div>
<p>Square both sides and sum over everyone:</p>
<div class="math-box" data-say="Squaring and summing gives the within part, the between part, and a cross term that equals zero.">$$\\sum_{j}\\sum_{i}(x_{ij} - \\bar{x})^2 = \\sum_j\\sum_i (x_{ij} - \\bar{x}_j)^2 + \\sum_j n_j(\\bar{x}_j - \\bar{x})^2 + 2\\sum_j (\\bar{x}_j - \\bar{x})\\sum_i (x_{ij} - \\bar{x}_j)$$</div>
<p>The cross term vanishes because deviations from a group's own mean sum to zero, \\(\\sum_i (x_{ij} - \\bar{x}_j) = 0\\). That leaves \\(SS_{\\text{total}} = SS_{\\text{within}} + SS_{\\text{between}}\\).</p>
<p><b>Why F is near 1 under the null.</b> With \\(k\\) groups of equal size \\(n\\) and common variance \\(\\sigma^2\\):</p>
<ul class="steps"><li>\\(MS_{\\text{within}}\\) pools the group variances, so \\(E[MS_{\\text{within}}] = \\sigma^2\\) whether or not \\(H_0\\) is true.</li>
<li>Each group mean has variance \\(\\sigma^2/n\\), so \\(n\\) times the variance of the group means also estimates \\(\\sigma^2\\) when the population means are equal. In general,
<div class="math-box" data-say="On average, the between-groups mean square equals sigma-squared plus a term that grows with true differences between group means.">$$E[MS_{\\text{between}}] = \\sigma^2 + \\frac{n\\sum_j(\\mu_j - \\bar{\\mu})^2}{k-1}$$</div></li></ul>
<p>Under \\(H_0\\) both mean squares estimate \\(\\sigma^2\\), so F hovers around 1. Real differences add the second term to the numerator only, pushing F above 1.</p>
<p><b>Connection:</b> with two groups, \\(F = t^2\\) from Student's t-test, and the p-values are identical.</p>`,
defend:[
{q:`Why ANOVA rather than t-tests between every pair of groups?`,a:`With k groups there are k(k − 1)/2 pairs, so separate tests inflate the familywise error rate. ANOVA tests all means with one F-test at α; if it's significant, post-hoc tests such as Tukey's HSD compare pairs while controlling the familywise error rate.`},
{q:`What are ANOVA's assumptions, and how did you check them?`,a:`Independent observations, roughly normal residuals within groups and equal variances across groups. I check residual plots and group SDs. With unequal variances I'd use Welch's ANOVA (oneway.test in R); with strong non-normality and small groups, Kruskal–Wallis or a permutation test.`},
{q:`Why report ω² or partial η² instead of η²?`,a:`η² describes the sample and is biased upward as an estimate of the population effect, especially with small samples. ω² corrects that bias. Partial η² is standard in multifactor designs, but it isn't comparable across designs, so I state which measure I report.`}],
read:'Navarro, <a href="https://learningstatisticswithr.com">Learning Statistics with R</a> (free online), the chapter on comparing several means (one-way ANOVA).',
next:['11.4 Factorial ANOVA','11-4-factorial-anova.html']
});
