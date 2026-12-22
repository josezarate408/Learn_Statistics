Lesson({
id:'6.5', level:6, topic:'Hypothesis testing', title:'Errors and multiple comparisons',
question:'How often will I fool myself?',
intro:`<p>A researcher measures 20 different outcomes after a school program: attendance, grades, sleep, stress, and so on. In truth, the program does nothing to any of them. Each outcome gets its own t-test at α = 0.05.</p>`,
predict:{q:'what is the chance that at least one of the 20 tests comes out "significant"?', options:['About 5%','About 36%','About 64%'], answer:2,
 go:'Tap "Run 20 tests on pure noise" several times. Then turn on the Bonferroni correction.',
 reveal:'Each test has a 5% false-positive rate, but across 20 tests the chance of at least one false positive is 1 − 0.95²⁰ ≈ 64%. Without a correction, "finding something" is the likely outcome even when nothing is there.'},
lab(el,A){
 const st=A.state; st.bon=!!st.bon; let seed=1, runs=0, any=0;
 const svg=A.svg(el,150,'p-values of 20 tests');
 const set=A.stats(el,[{id:'sig',label:'Significant this run',color:'var(--a)'},{id:'any',label:'Runs with ≥1 false positive',color:'var(--c)'}]);
 let ps=[];
 const thr=()=>st.bon?0.05/20:0.05;
 const draw=w=>{const x=A.D.scale(0,1,24,w-16);let h=A.D.axis(x,0,1,0.1,110,w,'p-value',v=>v.toFixed(1))+A.D.vline(x(thr()),12,110,'var(--a)',st.bon?'α = 0.0025':'α = 0.05',true,10);
  ps.forEach((p,i)=>{h+=`<circle cx="${x(p)}" cy="${100-(i%5)*16}" r="6" fill="${p<thr()?'var(--a)':'var(--mute)'}"/>`});svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const run=()=>{const r=A.S.rng(seed++*977);ps=Array.from({length:20},()=>A.S.welch(A.S.rnorms(r,25),A.S.rnorms(r,25)).p);runs++;
  const k=ps.filter(p=>p<thr()).length;if(k)any++;set('sig',k);set('any',`${any} of ${runs} (${Math.round(100*any/runs)}%)`);re();
  if(runs>=5&&st.bon)A.done();else if(runs>=5)A.say('Now turn on the Bonferroni correction and run a few more.');};
 const b=A.div(el,'btns');A.button(b,'Run 20 tests on pure noise',run,'primary');
 const bb=A.button(b,'Bonferroni: '+(st.bon?'on':'off'),()=>{st.bon=!st.bon;A.save();bb.textContent='Bonferroni: '+(st.bon?'on':'off');bb.setAttribute('aria-pressed',st.bon);runs=0;any=0;set('any','–');re()});
 bb.setAttribute('aria-pressed',st.bon);
},
mathTitle:'Type I and Type II errors, and corrections',
math:`<p>Every test can go wrong in two ways:</p>
<ul class="steps"><li><b>Type I error</b> (false positive): rejecting \\(H_0\\) when it's true. Its rate is \\(\\alpha\\).</li><li><b>Type II error</b> (false negative): missing a real effect. Its rate is \\(\\beta\\), and <b>power</b> is \\(1 - \\beta\\) (Chapter 11.7).</li></ul>
<p>With \\(m\\) independent tests, each at level \\(\\alpha\\), the <b>familywise error rate</b> is:</p>
<div class="math-box" data-say="The familywise error rate is 1 minus the chance that none of the m tests is a false positive. For 20 tests at 0.05, that is about 64%.">$$\\text{FWER} = 1 - (1 - \\alpha)^m = 1 - 0.95^{20} \\approx 0.64$$</div>
<p>The <b>Bonferroni correction</b> tests each outcome at \\(\\alpha / m\\), which keeps the familywise rate at or below \\(\\alpha\\):</p>
<div class="math-box" data-say="Bonferroni: divide alpha by the number of tests. 0.05 over 20 gives 0.0025 per test.">$$\\alpha_{\\text{per test}} = \\frac{0.05}{20} = 0.0025$$</div>
<p>Bonferroni is simple but strict. The <b>Holm</b> method is uniformly more powerful, and <b>false discovery rate</b> methods (Benjamini–Hochberg) control the share of false positives among your discoveries instead.</p>
<h3>Degrees of freedom</h3>
<p>Degrees of freedom count how many values are free to vary after you've estimated something. With \\(n\\) values and their mean fixed, only \\(n - 1\\) can vary, which is the same \\(n - 1\\) in the sample variance.</p>
<p class="mute">p-hacking, meaning trying analyses until one is significant, is multiple comparisons in disguise. Preregistering your outcomes and analysis plan is the cure.</p>`,
r:{code:String.raw`
# Familywise error rate for 20 tests
1 - 0.95^20

# Simulate: 20 t-tests on pure noise, repeated 1000 times
set.seed(10)
any_sig <- replicate(1000, {
  p <- replicate(20, t.test(rnorm(25), rnorm(25))$p.value)
  any(p < 0.05)
})
mean(any_sig)

# Adjusting a set of p-values
p <- c(0.001, 0.012, 0.030, 0.041, 0.20)
p.adjust(p, method = "bonferroni")
p.adjust(p, method = "holm")
p.adjust(p, method = "BH")
`, expected:""},
task:'Change <code>any(p &lt; 0.05)</code> to <code>any(p &lt; 0.05 / 20)</code>. What is the familywise error rate now?',
symbols:[
[/(?<![A-Za-z\\])m(?![A-Za-z])/,'m','m: the number of tests'],
[/A_i/,'A_i','A-sub-i: the event "test i is a false positive"'],
],
terms:[['Type I error','A false positive: rejecting a true null hypothesis.'],['Type II error','A false negative: missing a real effect.'],['Familywise error rate','The chance of at least one false positive across several tests.'],['Bonferroni correction','Testing each hypothesis at α divided by the number of tests.'],['False discovery rate','The expected share of false positives among your significant results.'],['p-hacking','Trying analyses until something is significant.']],
r2:{title:'Many outcomes, many subgroups: controlling errors in the CRMHL data', data:'school_survey.csv', pkgs:['dplyr','tidyr','ggplot2'],
intro:`<p>Real evaluations test many things: several outcomes, several subgroups. You'll run the program comparison on five outcomes and in five language groups, see how quickly the number of tests grows, and apply Bonferroni, Holm and Benjamini–Hochberg corrections. A final simulation shows how often subgroup "findings" appear when the program does nothing.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(tidyr)
set.seed(408)
survey <- read.csv("school_survey.csv")

# 1. One test per outcome
outcomes <- c("stigma_post", "mhl_post", "help_intent", "sleep_hrs", "counselor_visits")
res <- data.frame(outcome = outcomes,
                  p = sapply(outcomes, function(v)
                    t.test(survey[[v]] ~ survey$condition)$p.value),
                  row.names = NULL)
res |>
  mutate(bonferroni = p.adjust(p, "bonferroni"),
         holm       = p.adjust(p, "holm"),
         BH         = p.adjust(p, "BH"),
         across(p:BH, ~ signif(.x, 3)))

# 2. Subgroup analyses: the effect on help-seeking intention in each language group
sub <- survey |>
  filter(!is.na(help_intent)) |>
  group_by(home_language) |>
  summarise(n = n(),
            diff = mean(help_intent[condition == "CRMHL"]) - mean(help_intent[condition == "control"]),
            p = t.test(help_intent ~ condition)$p.value) |>
  mutate(p_holm = p.adjust(p, "holm"), across(c(diff, p, p_holm), ~ round(.x, 3)))
sub

# 3. Familywise error rate if all H0 were true
k <- c(1, 5, 10, 25)
round(data.frame(tests = k, FWER = 1 - 0.95^k), 3)

# 4. Fishing in pure noise: shuffle condition, test 5 subgroups, repeat
fishing <- replicate(1000, {
  fake <- survey |> filter(!is.na(help_intent)) |> mutate(condition = sample(condition))
  ps <- sapply(split(fake, fake$home_language),
               function(g) t.test(help_intent ~ condition, data = g)$p.value)
  c(any_raw = any(ps < .05), any_holm = any(p.adjust(ps, "holm") < .05))
})
rowMeans(fishing)


# 5. Subgroup estimates with 95% CIs: overlapping intervals, different p-values
library(ggplot2)
survey |> filter(!is.na(help_intent)) |> group_by(home_language) |>
  summarise(tt = list(t.test(help_intent[condition == "CRMHL"], help_intent[condition == "control"]))) |>
  mutate(est = sapply(tt, function(x) diff(rev(x$estimate))),
         lo = sapply(tt, function(x) x$conf.int[1]), hi = sapply(tt, function(x) x$conf.int[2])) |>
  ggplot(aes(x = est, y = home_language)) +
  geom_vline(xintercept = 0, linetype = "dashed") +
  geom_pointrange(aes(xmin = lo, xmax = hi), colour = "#2f6fe0") +
  labs(x = "Program effect on help-seeking intention (95% CI)", y = NULL,
       title = "Subgroup effects: compare intervals, not significance labels") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'In step 4, change the grouping to <code>grade</code> (3 groups) and then to <code>school_id</code> (20 groups). How does the chance of at least one false "finding" change?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const k=R.pick([2,3,5,8,10,15,20]),a=R.pick([0.05,0.01]);const f=1-Math.pow(1-a,k);return{q:`<p>You run ${k} independent tests at α = ${a}, and every null hypothesis is true. What is the probability of at least one false positive? Give three decimals.</p>`,a:+f.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${f.toFixed(3)}.</b> P(no false positives) = \\((1 - ${a})^{${k}} = ${Math.pow(1-a,k).toFixed(4)}\\), so P(at least one) = 1 − ${Math.pow(1-a,k).toFixed(4)} = ${f.toFixed(3)}.`}}
 if(t===1){const k=R.pick([4,5,8,10,20,25]),a=R.pick([0.05,0.01]);return{q:`<p>With a Bonferroni correction for ${k} tests at overall α = ${a}, what p-value threshold does each test use? Give four decimals.</p>`,a:+(a/k).toFixed(4),hint:'four decimals',tol:0.00006,sol:`<b>${(a/k).toFixed(4)}.</b> Bonferroni divides α by the number of tests: ${a}/${k} = ${(a/k).toFixed(4)}. Equivalently, multiply each p-value by ${k} and compare with ${a}.`}}
 if(t===2){const ps=[R.int(1,9)/1000,R.int(10,25)/1000,R.int(26,45)/1000,R.int(60,300)/1000];const k=4,i=R.int(0,3),sorted=[...ps],adj=[];let run=0;for(let j=0;j<k;j++){run=Math.max(run,Math.min(1,(k-j)*sorted[j]));adj.push(run)}return{q:`<p>Four p-values: ${ps.join(', ')}. What is the <b>Holm-adjusted</b> p-value for ${ps[i]}? Give three decimals.</p>`,a:+adj[i].toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${adj[i].toFixed(3)}.</b> Holm multiplies the smallest p by 4, the next by 3, then 2, then 1: ${sorted.map((p,j)=>`${k-j} × ${p} = ${+((k-j)*p).toFixed(3)}`).join('; ')}. Each adjusted value is also forced to be at least as large as the one before it, giving ${adj.map(x=>+x.toFixed(3)).join(', ')}.`}}
 const sc=R.int(0,3),txt=['The program truly reduces stigma, but your study finds p = .24.','The program has no effect, but your study finds p = .01.','The program truly reduces stigma, and your study finds p = .002.','The program has no effect, and your study finds p = .47.'],ans=[1,0,2,2];return{q:`<p>Classify the outcome:</p><p>${txt[sc]}</p>`,choices:['Type I error','Type II error','Correct decision'],a:ans[sc],sol:`<b>${['Type II error','Type I error','Correct decision','Correct decision'][sc]}.</b> ${['A real effect was missed (a false negative). Its probability is β; power is 1 − β.','H₀ was true but rejected (a false positive). Its probability is α.','A real effect was detected. The probability of this is the power, 1 − β.','H₀ was true and not rejected. The probability of this is 1 − α.'][sc]}`};
},
chapterTitle:'Errors in testing: false positives, false negatives and multiple comparisons',
chapter:`<p>A significance test makes a decision under uncertainty, so it can be wrong. No procedure eliminates errors; the goal is to understand how often each kind happens and to keep them at acceptable rates. This chapter introduces the two types of error, the trade-off between them, and the problem that catches many researchers out: when you run many tests, false positives become nearly guaranteed.</p>

<h3>Four possible outcomes</h3>
<p>Every test ends in one of four situations, depending on the unknown truth and your decision:</p>
<table><thead><tr><th></th><th>H₀ true (no effect)</th><th>H₀ false (real effect)</th></tr></thead><tbody>
<tr><td><b>Reject H₀</b></td><td>Type I error (false positive), probability α</td><td>Correct: detected, probability 1 − β (power)</td></tr>
<tr><td><b>Don't reject H₀</b></td><td>Correct, probability 1 − α</td><td>Type II error (false negative), probability β</td></tr></tbody></table>
<p>A <b>Type I error</b> is concluding there's an effect when there isn't one: declaring CRMHL effective when it does nothing. A <b>Type II error</b> is missing a real effect: concluding nothing was found when the program does work. The probabilities are conditional: α is the chance of a false positive <i>if</i> H₀ is true, and β is the chance of a false negative <i>if</i> a particular effect is real.</p>
<div class="note"><b>A memory aid</b>Think of a smoke alarm. A Type I error is the alarm going off when you're only making toast. A Type II error is the alarm staying silent during a real fire. You can make either rarer, but making one rarer makes the other more common unless you buy a better alarm, which in statistics means more data.</div>

<h3>The trade-off</h3>
<p>For a fixed study, lowering α (say from .05 to .01) makes false positives rarer but requires stronger evidence, so real effects are missed more often: β rises. The only ways to reduce both errors together are to increase the information in the study: a larger sample, a more reliable outcome measure, a stronger manipulation, or a better design. <b>Power</b>, the probability of detecting a real effect of a given size, equals 1 − β. Chapter 11.7 covers how to calculate it.</p>
<p>The conventional α = .05 and target power of .80 imply that researchers treat false positives as four times as serious as false negatives (.20 versus .05). That convention isn't a law of nature. In a screening study, missing at-risk students might be the worse error; in deciding whether to adopt an expensive program district-wide, a false positive might be. Good researchers think about the costs of each error in their setting.</p>

<h3>The multiple comparisons problem</h3>
<p>α = .05 controls the false-positive rate for <i>one</i> test. Most studies run many. If you test k independent hypotheses, each at α = .05, and all of the null hypotheses are true, the probability of at least one false positive, the <b>familywise error rate</b> (FWER), is</p>
<p>\\(\\text{FWER} = 1 - (1 - \\alpha)^k\\)</p>
<p>With 5 tests, FWER is about .23. With 20 tests, it's about .64: more likely than not, at least one "significant" result is pure noise. This happens naturally in program evaluations with several outcomes, several time points, and subgroup analyses by gender, grade, language and school.</p>
<div class="example"><b>Worked example</b>In the R lab, condition labels are shuffled so the "program" can't have any effect, and its effect on help-seeking intention is tested separately in the five home-language groups. Across 1,000 shuffled datasets, about 24% produce at least one subgroup with p &lt; .05. A researcher who runs those five tests and reports the one that "worked" will publish a false finding about one time in five.</div>

<h3>Corrections that control the familywise error rate</h3>
<p>The <b>Bonferroni correction</b> tests each of k hypotheses at α/k (or, equivalently, multiplies each p-value by k). With 5 tests, each must reach p &lt; .01. It guarantees FWER ≤ α under any dependence between tests, but it's conservative: it loses power, especially with many correlated tests.</p>
<p>The <b>Holm procedure</b> is a uniformly better version. Sort the p-values from smallest to largest. Compare the smallest with α/k; if it's significant, compare the next with α/(k − 1), and so on, stopping at the first non-significant result. Holm controls the FWER just as strictly as Bonferroni but rejects at least as many hypotheses, so there's little reason to use plain Bonferroni.</p>

<h3>Controlling the false discovery rate</h3>
<p>When a study tests many hypotheses and expects several real effects, as in exploratory work with dozens of survey items, FWER control can be too strict. The <b>false discovery rate</b> (FDR) is the expected proportion of false positives <i>among the results you call significant</i>. The <b>Benjamini–Hochberg</b> procedure controls the FDR at, say, 5%: sort the p-values, find the largest rank i with \\(p_{(i)} \\le (i/k)\\alpha\\), and reject that hypothesis and all with smaller p-values. In R, all three corrections come from <code>p.adjust(p, method = "bonferroni" | "holm" | "BH")</code>.</p>
<div class="warn"><b>Common mistake</b>Correcting only the tests you report. If you ran 15 tests and report 3, a correction for 3 doesn't control anything. The family is every test you ran that could have led to a claim.</div>

<p>The subgroup results in the R lab also illustrate a second trap. The program effect is "significant" for Spanish-speaking students and not for the small "Other" group, but the estimated effects (0.76 and 0.29 points) come with very different sample sizes, and the difference between them hasn't been tested. "Significant in one group, not in another" is not evidence that the groups differ.</p>

<h3>Better than correcting: planning</h3>
<p>Corrections are one tool; design is a better one. Specify a small number of <b>primary outcomes</b> and hypotheses in advance, ideally in a preregistration, and label everything else as secondary or exploratory. Test subgroup effects with an interaction term in one model (Chapter 7.2) rather than separate tests in each subgroup; a significant effect in one group and a non-significant one in another doesn't show the groups differ. Report all tests you ran, not only the significant ones. Exploratory findings are valuable as hypotheses for the next study, not as conclusions.</p>

<h3>Why errors accumulate in a literature</h3>
<p>Type I and Type II errors don't only affect single studies. When underpowered studies are common and significant results are more likely to be published, the published literature fills with false positives and inflated effect sizes. Ioannidis (2005) showed that the share of significant findings that are true depends on power, on α and on how plausible the tested hypotheses were to begin with, the same base-rate logic as screening tests in Chapter 3.1. This is part of why some published findings fail to replicate (Chapter 9.2).</p>

<div class="research"><b>In research</b>A CRMHL evaluation might measure stigma, literacy, help-seeking intention and actual help-seeking, at two time points, by gender, grade and language. That's dozens of possible tests. A strong design names one or two primary outcomes in advance, tests equity questions (does the program work equally well for multilingual students?) with planned interaction models, controls error rates among secondary outcomes with Holm or Benjamini–Hochberg, and labels the rest as exploratory. Reviewers look for exactly this.</div>

<div class="summary"><b>Summary</b><ul>
<li>A Type I error is a false positive (probability α); a Type II error is a false negative (probability β).</li>
<li>Power is 1 − β. Reducing both errors requires more information: larger samples, better measures, better designs.</li>
<li>Running k tests inflates the familywise error rate to 1 − (1 − α)^k.</li>
<li>Bonferroni and the more powerful Holm procedure control the familywise error rate.</li>
<li>Benjamini–Hochberg controls the false discovery rate, suited to exploratory work.</li>
<li>Preregistered primary outcomes and interaction tests beat post-hoc subgroup fishing.</li>
<li>Low power and selective publication fill literatures with false positives.</li></ul></div>`,
//@@story
story:{title:'Episode 23: Twenty tests', panels:[
 {bg:'office', chars:[{who:'mateo', x:85, mood:'excited', pose:'clipboard', say:'I tested the program on 20 different outcomes. One was significant!'},{who:'rivera', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'20 tests × 5% = 1 false alarm', chars:[{who:'linh', x:85, mood:'think', pose:'point', say:'With 20 tests, you EXPECT about one false alarm.'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Correct for multiple tests, or say in advance which one is primary.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Type I: crying wolf. Type II: missing the wolf. Every test risks both.'}]}
]},
pictures:[
 {at:'Four possible outcomes</h3>', svg:'<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A 2 by 2 table: correct decisions, Type I error (false alarm) and Type II error (missed effect)."><rect width="320" height="180" fill="#f3f7ff"/><text x="200" y="20" text-anchor="middle" font-size="12" font-weight="700">The truth</text><text x="150" y="38" text-anchor="middle" font-size="11">no effect</text><text x="260" y="38" text-anchor="middle" font-size="11">real effect</text><text x="40" y="80" font-size="11">Reject H₀</text><text x="40" y="140" font-size="11">Don\'t reject</text><rect x="100" y="48" width="100" height="56" rx="8" fill="#fde2dc"/><text x="150" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b3261e">Type I</text><text x="150" y="90" text-anchor="middle" font-size="10">false alarm (α)</text><rect x="210" y="48" width="100" height="56" rx="8" fill="#dcf3e6"/><text x="260" y="80" text-anchor="middle" font-size="12" fill="#1d7a4c">correct ✓</text><rect x="100" y="112" width="100" height="56" rx="8" fill="#dcf3e6"/><text x="150" y="144" text-anchor="middle" font-size="12" fill="#1d7a4c">correct ✓</text><rect x="210" y="112" width="100" height="56" rx="8" fill="#fff1cc"/><text x="260" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#a26b00">Type II</text><text x="260" y="154" text-anchor="middle" font-size="10">missed effect (β)</text></svg>', caption:'Two ways to be right, two ways to be wrong.'},
 {at:'Better than correcting: planning</h3>', tip:'Name ONE primary outcome before you collect data. Everything else is exploratory.'}
],
challenges:[
 {title:'20 tests of nothing', who:'mateo', mood:'surprised', ask:'How many false alarms do 20 null tests give?',
  task:'<p>Run 20 t-tests where both groups come from the same distribution, and count p &lt; 0.05. Rerun with different seeds.</p>',
  starter:String.raw`
set.seed(23)
p <- replicate(20, t.test(rnorm(30), rnorm(30))$p.value)
n_sig <- sum(p < ___)
round(sort(p), 3)
n_sig
`, solution:String.raw`
set.seed(23)
p <- replicate(20, t.test(rnorm(30), rnorm(30))$p.value)
n_sig <- sum(p < 0.05)
round(sort(p), 3)
n_sig
`, check:String.raw`
if (!exists("n_sig") || !exists("p") || n_sig != sum(p < 0.05)) "Count p-values below 0.05." else TRUE
`, hint:'The usual cutoff: 0.05.', win:'Change the seed a few times: you\'ll often get one or two "discoveries" out of pure noise.'},
 {title:'Correct with Holm', who:'rivera', mood:'smile', ask:'Adjust those 20 p-values so the whole family stays at 5%.',
  task:'<p><code>p.adjust(p, method = "holm")</code> controls the familywise error rate.</p>',
  starter:String.raw`
set.seed(23)
p <- replicate(20, t.test(rnorm(30), rnorm(30))$p.value)
p_holm <- p.adjust(p, method = "___")
c(raw_sig = sum(p < 0.05), holm_sig = sum(p_holm < 0.05))
`, solution:String.raw`
set.seed(23)
p <- replicate(20, t.test(rnorm(30), rnorm(30))$p.value)
p_holm <- p.adjust(p, method = "holm")
c(raw_sig = sum(p < 0.05), holm_sig = sum(p_holm < 0.05))
`, check:String.raw`
if (!exists("p_holm") || !isTRUE(all.equal(p_holm, p.adjust(p, "holm")))) "Use method = \"holm\"." else TRUE
`, hint:'The method name is <code>"holm"</code>.', win:'After Holm, the false alarms disappear.'},
 {title:'Missing a real effect', who:'linh', mood:'think', ask:'If the effect is real but small, how often do we miss it with 20 per group?',
  task:'<p>Simulate 2,000 studies with a true effect of 0.3 and count how often the test is NOT significant: the Type II error rate.</p>',
  starter:String.raw`
set.seed(5)
p <- replicate(2000, t.test(rnorm(20, 0.3), rnorm(20, 0))$p.value)
type2 <- mean(p >= ___)
round(c(type_II = type2, power = 1 - type2), 3)
`, solution:String.raw`
set.seed(5)
p <- replicate(2000, t.test(rnorm(20, 0.3), rnorm(20, 0))$p.value)
type2 <- mean(p >= 0.05)
round(c(type_II = type2, power = 1 - type2), 3)
`, check:String.raw`
if (!exists("type2") || type2 < 0.7 || type2 > 0.9) "A miss is p of 0.05 or more." else TRUE
`, hint:'Not significant means p ≥ 0.05.', win:'We miss the real effect about 85% of the time: tiny studies have little power (Chapter 11.7).'}
],
//@@end
//@@comic
comic:[{"cap": "The evaluation report has 20 outcomes, 4 grades and 5 language groups.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "excited", "pose": "clipboard", "say": "Three of our tests were significant!", "x": 85}, {"who": "linh", "mood": "worried", "say": "Out of how many tests?", "x": 240, "flip": true}]}, {"cap": "Four possible outcomes.", "w": 2, "board": "<table class=\"mtable\"><tr><th></th><th>H₀ true</th><th>Real effect</th></tr><tr><th>Reject</th><td><b>Type I</b> (false positive), α</td><td>Correct: power, 1 − β</td></tr><tr><th>Don't reject</th><td>Correct, 1 − α</td><td><b>Type II</b> (false negative), β</td></tr></table>", "bg": "#ffffff"}, {"bg": "office", "w": 1, "sfx": "BEEP!", "chars": [{"who": "rivera", "mood": "surprised", "say": "Type I: the smoke alarm goes off for toast.", "x": 160}]}, {"bg": "night", "w": 1, "chars": [{"who": "mateo", "mood": "worried", "say": "Type II: silence during a real fire.", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "The trade-off.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Lower α from .05 to .01 and false alarms drop, but real effects get missed more: β rises.", "x": 85}, {"who": "linh", "pose": "point", "say": "Only more information shrinks both: bigger samples, better measures, stronger designs.", "x": 240, "flip": true}]}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "α = .05 with power .80 treats false positives as four times worse than misses. In screening, missing at-risk students might be the worse error!", "x": 160}]}, {"cap": "Many tests, many false alarms.", "w": 2, "board": "<div class=\"math-box\">$$\\text{FWER} = 1 - (1 - \\alpha)^m$$</div>\n<div class=\"math-box\">$$1 - 0.95^{5} \\approx 0.23 \\qquad 1 - 0.95^{20} \\approx 0.64$$</div>\nWith 20 true-null tests, at least one \"significant\" result is more likely than not.", "bg": "#ffffff"}, {"bg": "class", "boardText": "shuffled labels × 5 language groups", "w": 2, "chars": [{"who": "linh", "mood": "surprised", "say": "With NO real effect, 24% of shuffled datasets had at least one \"significant\" subgroup!", "x": 85}, {"who": "mateo", "mood": "think", "say": "So reporting the one that \"worked\" is wrong about one time in five.", "x": 240, "flip": true}]}, {"cap": "Bonferroni.", "w": 2, "board": "<div class=\"math-box\">$$\\alpha_{\\text{per test}} = \\frac{\\alpha}{m} = \\frac{0.05}{20} = 0.0025$$</div>\nGuarantees FWER ≤ α under any dependence, but it's strict.", "bg": "#ffffff"}, {"cap": "Holm: uniformly better.", "w": 2, "board": "<p>Sort p-values smallest first. Compare the smallest with α/m, the next with α/(m − 1), and so on; stop at the first non-significant one. Same FWER guarantee, at least as many rejections.</p>", "bg": "#ffffff"}, {"cap": "The false discovery rate (Benjamini–Hochberg).", "w": 2, "board": "<p>Controls the expected share of false positives among your discoveries. Find the largest rank i with p<sub>(i)</sub> ≤ (i/m)α; reject it and all smaller ones. In R: p.adjust(p, method = \"BH\").</p>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"bg": "meeting", "w": 2, "sfx": "OOPS", "chars": [{"who": "santos", "mood": "worried", "say": "So if we ran 15 tests and report 3...", "x": 85}, {"who": "rivera", "mood": "think", "say": "Correcting for 3 controls nothing. The family is every test you ran that could have led to a claim.", "x": 240, "flip": true}]}, {"cap": "Degrees of freedom, revisited.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "smile", "say": "With n values and their mean fixed, only n − 1 are free to vary.", "x": 85}, {"who": "linh", "mood": "happy", "say": "And p-hacking is just multiple comparisons in disguise. Preregister!", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Count every test you ran, then correct for all of them.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'A Type I error is:',o:['Missing a real effect','Finding an effect that isn\'t there','Using the wrong test'],a:1,w:'Type I is a false positive. Type II is a false negative.'},
 {q:'You run 10 tests. The Bonferroni threshold for each is:',o:['0.05','0.01','0.005'],a:2,w:'0.05 / 10 = 0.005.'},
 {q:'Five independent tests at α = 0.05 when all nulls are true. Chance of at least one false positive?',o:['About 5%','About 23%','About 50%'],a:1,w:'1 − 0.95⁵ ≈ 0.23.'}],
derive:`<p><b>The familywise error rate for independent tests.</b> If each of \\(m\\) independent tests has a false-positive probability \\(\\alpha\\) when its null is true, the probability that a test is <i>not</i> a false positive is \\(1 - \\alpha\\). By independence, multiply:</p>
<div class="math-box" data-say="If each test avoids a false positive with probability 1 minus alpha, all m independent tests do so with probability (1 − alpha) to the power m.">$$P(\\text{no false positives}) = (1 - \\alpha)^m \\;\\Rightarrow\\; \\text{FWER} = 1 - (1 - \\alpha)^m$$</div>
<p><b>Why Bonferroni works, even without independence.</b> Let \\(A_i\\) be the event "test \\(i\\) is a false positive." The probability that at least one happens is the probability of their union, and a union can never be more likely than the sum of its parts (Boole's inequality):</p>
<div class="math-box" data-say="The chance that at least one false positive happens is at most the sum of the individual chances, which Bonferroni makes equal to alpha.">$$P\\left(\\bigcup_{i=1}^{m} A_i\\right) \\le \\sum_{i=1}^{m} P(A_i) = m \\cdot \\frac{\\alpha}{m} = \\alpha$$</div>
<p>So testing each hypothesis at \\(\\alpha/m\\) keeps the FWER at or below \\(\\alpha\\) whatever the correlation between tests. The bound is conservative when tests are positively correlated, which is why Bonferroni can cost power.</p>
<p><b>Holm's improvement:</b> sort p-values from smallest to largest, \\(p_{(1)} \\le \\dots \\le p_{(m)}\\). Compare \\(p_{(1)}\\) with \\(\\alpha/m\\), \\(p_{(2)}\\) with \\(\\alpha/(m-1)\\), and so on, stopping at the first non-rejection. It controls the same FWER and always rejects at least as many hypotheses as Bonferroni.</p>`,
defend:[
{q:`Why did you correct (or not correct) for multiple comparisons?`,a:`I corrected because I tested several outcomes as a family and a false positive on any of them would lead to the same claim ("the program works"). I'd not correct for a single preregistered primary outcome, and I'd label secondary analyses as exploratory. The choice should be specified before seeing results.`},
{q:`Why Holm or Benjamini–Hochberg rather than Bonferroni?`,a:`Holm controls the familywise error rate like Bonferroni but is uniformly more powerful. Benjamini–Hochberg controls the false discovery rate, the expected share of false positives among discoveries, which suits exploratory work with many tests where some false positives are acceptable.`},
{q:`Prove that Bonferroni controls the familywise error rate.`,a:`By Boole's inequality, P(at least one false positive) ≤ Σ P(each false positive) = m × α/m = α. No independence assumption is needed.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 6 (Type I and Type II errors in "Hypothesis testing big ideas") and Chapter 8: "False positives and false negatives."',
next:['7.1 Correlation','7-1-correlation.html']
});
