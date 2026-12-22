Lesson({
id:'12.3', level:12, topic:'Measurement, CFA and SEM', title:'Measurement, CFA and SEM',
question:'Does my scale measure the construct I think it does?',
intro:`<p>You're developing a 4-item scale for mental health stigma. Each item is meant to reflect one underlying construct you can't observe directly. A <b>factor loading</b> says how strongly an item reflects it (0 = not at all, 1 = perfectly). Item 4 is new and you're not sure it belongs.</p>`,
predict:{q:'adding an item that barely reflects the construct (loading 0.1) does what to reliability?', options:['Raises it, because more items are always better','Lowers it'], answer:1,
 go:'Lower item 4\'s loading to 0.2 or below and watch reliability. Then raise the loadings of the other items.',
 reveal:'An item that barely reflects the construct adds mostly noise. Reliability drops, and the factor model flags the item with a low loading. More items only help when they measure the same thing.'},
lab(el,A){
 const st=A.state; st.l=st.l??0.7; st.l4=st.l4??0.7;
 const svg=A.svg(el,200,'Factor model path diagram');
 const set=A.stats(el,[{id:'a',label:'Cronbach\'s α (4 items)',color:'var(--c)'},{id:'a3',label:'α without item 4'},{id:'w',label:'McDonald\'s ω (4 items)',color:'var(--a)'}]);
 const draw=w=>{const L=[st.l,st.l,st.l,st.l4],cx=w/2;let h=`<ellipse cx="${cx}" cy="40" rx="78" ry="26" fill="color-mix(in srgb,var(--c) 15%,transparent)" stroke="var(--c)" stroke-width="2"/><text x="${cx}" y="45" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)">Stigma</text>`;
  L.forEach((l,i)=>{const x=w*(i+0.5)/4;h+=`<line x1="${cx}" y1="66" x2="${x}" y2="140" stroke="var(--c)" stroke-width="${1+l*9}" opacity="${0.25+0.75*l}"/><rect x="${x-34}" y="140" width="68" height="34" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="${x}" y="162" text-anchor="middle" font-size="13" fill="var(--ink)">Item ${i+1}</text><text x="${cx+(x-cx)*0.8}" y="128" paint-order="stroke" stroke="var(--soft)" stroke-width="4" text-anchor="middle" font-size="12" font-weight="600" fill="var(--c)">${l.toFixed(2)}</text>`});
  svg.innerHTML=h;
  const alpha=Ls=>{const k=Ls.length;let s=0,c=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){s+=Ls[i]*Ls[j];c++}const rb=s/c;return k*rb/(1+(k-1)*rb)};
  const om=A.S.sum(L)**2/(A.S.sum(L)**2+A.S.sum(L.map(l=>1-l*l)));
  set('a',alpha(L).toFixed(2));set('a3',alpha(L.slice(0,3)).toFixed(2));set('w',om.toFixed(2));};
 const re=A.resize(svg,draw);
 A.slider(el,{id:'l',label:'Loadings, items 1–3',min:0.3,max:0.95,step:0.05,value:st.l,fmt:v=>v.toFixed(2),on:v=>{st.l=v;A.save();re()}});
 A.slider(el,{id:'l4',label:'Loading, item 4',min:0,max:0.95,step:0.05,value:st.l4,fmt:v=>v.toFixed(2),on:v=>{st.l4=v;A.save();re();if(v<=0.2)A.done()}});
 el.insertAdjacentHTML('beforeend','<p class="small mute">Reliability here is computed from standardized loadings (items with unit variance).</p>');
},
mathTitle:'Factor models, reliability and SEM',
math:`<p>A one-factor model says each item is part construct, part noise:</p>
<div class="math-box" data-say="Each item equals its loading times the latent construct, plus item-specific error.">$$x_i = \\lambda_i\\,\\eta + \\varepsilon_i$$</div>
<p>\\(\\eta\\) is the latent construct (stigma), \\(\\lambda_i\\) is item \\(i\\)'s loading, and \\(\\varepsilon_i\\) is item-specific error. With standardized items, two items correlate at \\(\\lambda_i\\lambda_j\\).</p>
<p><b>Cronbach's α</b> (standardized form) uses the average inter-item correlation \\(\\bar{r}\\) across \\(k\\) items:</p>
<div class="math-box" data-say="Standardized Cronbach's alpha uses the number of items and their average correlation.">$$\\alpha = \\frac{k\\,\\bar{r}}{1 + (k-1)\\,\\bar{r}}$$</div>
<p><b>McDonald's ω</b> uses the loadings directly and doesn't assume all items are equally good:</p>
<div class="math-box" data-say="Omega is the squared sum of loadings divided by itself plus the summed error variances: the share of total-score variance due to the construct.">$$\\omega = \\frac{\\left(\\sum \\lambda_i\\right)^2}{\\left(\\sum \\lambda_i\\right)^2 + \\sum (1 - \\lambda_i^2)}$$</div>
<p>Values around 0.70 or higher are common targets, but reliability isn't validity: a scale can be consistent and still measure the wrong thing.</p>
<h3>CFA and SEM</h3>
<p><b>Confirmatory factor analysis</b> tests whether a specified structure fits the data, using fit indices such as CFI (above ~0.95 is good) and RMSEA (below ~0.06). <b>Structural equation modeling</b> adds regressions among latent variables, such as stigma predicting help-seeking intentions, with measurement error accounted for.</p>
<p><b>Measurement invariance</b> asks whether a scale works the same way across groups (languages, cultures, genders). Without it, group differences in scores may reflect the instrument rather than the construct, a central concern for culturally relevant research.</p>`,
r:{code:String.raw`
library(lavaan)
set.seed(64)
n <- 300
stigma <- rnorm(n)
items <- data.frame(
  item1 = 0.7 * stigma + rnorm(n, 0, sqrt(1 - 0.7^2)),
  item2 = 0.7 * stigma + rnorm(n, 0, sqrt(1 - 0.7^2)),
  item3 = 0.7 * stigma + rnorm(n, 0, sqrt(1 - 0.7^2)),
  item4 = 0.1 * stigma + rnorm(n, 0, sqrt(1 - 0.1^2))   # a weak item
)

# Cronbach's alpha by hand
alpha <- function(d) { k <- ncol(d); k / (k - 1) * (1 - sum(apply(d, 2, var)) / var(rowSums(d))) }
round(c(with_item4 = alpha(items), without = alpha(items[, 1:3])), 2)

# Confirmatory factor analysis
fit <- cfa("stigma =~ item1 + item2 + item3 + item4", data = items, std.lv = TRUE)
round(standardizedSolution(fit)[1:4, c("lhs", "rhs", "est.std")][, 3], 2)
round(fitMeasures(fit, c("cfi", "rmsea")), 3)
`, pkgs:['lavaan'], expected:""},
rIntro:'This lesson uses the <code>lavaan</code> package. On the website, the first run installs it, which can take a minute.',
task:'Change item 4\'s loading from 0.1 to 0.8 (in both places). How do α and the CFA loadings change?',
symbols:[
[/./,'\\varepsilon',null],
[/./,'r',null],
[/x_i/,'x_i','xᵢ: the score on item i'],
[/\\lambda/,'\\lambda_i','lambda: the factor loading, how strongly item i reflects the construct'],
[/\\eta/,'\\eta','eta: the latent construct (stigma), which isn\'t observed directly'],
[/\\alpha/,'\\alpha','Cronbach\'s alpha: a reliability coefficient'],
[/\\omega/,'\\omega','McDonald\'s omega: reliability based on the loadings'],
[/(?<![A-Za-z\\])k(?![A-Za-z])/,'k','k: the number of items'],
[/\\bar\{r\}/,'\\bar{r}','r-bar: the average correlation between pairs of items'],
[/(?<![A-Za-z\\])X(?![A-Za-z])/,'X','X: the total scale score (sum of the items)'],
[/\\varepsilon/,'\\varepsilon_i','epsilon: item-specific error'],
],
terms:[['Latent construct','Something not measured directly, like stigma, inferred from several items.'],['Factor loading','How strongly an item reflects the construct.'],['Reliability','How consistently a scale measures (alpha, omega).'],['Validity','Whether a scale measures what it claims to measure.'],['CFA','Confirmatory factor analysis: testing a specified measurement model.'],['Measurement invariance','Whether a scale works the same way across groups.']],
r2:{title:'Measuring stigma well, then modeling the CRMHL pathway', data:'school_survey.csv', pkgs:['dplyr','lavaan','ggplot2'],
intro:`<p>The post-program stigma score is the mean of four items. You'll check how reliable it is (Cronbach's α and McDonald's ω), fit a confirmatory factor model, test whether the items work the same way for English-speaking and multilingual students (measurement invariance), and finally fit a structural equation model in which CRMHL lowers latent stigma, which in turn raises help-seeking intention.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
suppressPackageStartupMessages(library(lavaan))
survey <- read.csv("school_survey.csv") |>
  mutate(crmhl = as.integer(condition == "CRMHL"),
         language = ifelse(home_language == "English", "English", "Other language"))
items <- survey |> select(stig1:stig4) |> na.omit()

# 1. Item correlations and Cronbach's alpha by hand
round(cor(items), 2)
k <- ncol(items)
alpha <- k / (k - 1) * (1 - sum(apply(items, 2, var)) / var(rowSums(items)))
round(alpha, 3)

# 2. A one-factor CFA
cfa_fit <- cfa("stig =~ stig1 + stig2 + stig3 + stig4", data = survey, std.lv = TRUE)
round(fitMeasures(cfa_fit, c("chisq", "df", "pvalue", "cfi", "rmsea", "srmr")), 3)
std <- standardizedSolution(cfa_fit)
std[std$op == "=~", c("rhs", "est.std", "se")] |> mutate(across(where(is.numeric), ~ round(.x, 3)))

# McDonald's omega from the standardized loadings
lam <- std$est.std[std$op == "=~"]
round(sum(lam)^2 / (sum(lam)^2 + sum(1 - lam^2)), 3)

# 3. Measurement invariance across language groups
configural <- cfa("stig =~ stig1 + stig2 + stig3 + stig4", data = survey, group = "language")
metric     <- cfa("stig =~ stig1 + stig2 + stig3 + stig4", data = survey, group = "language",
                  group.equal = "loadings")
scalar     <- cfa("stig =~ stig1 + stig2 + stig3 + stig4", data = survey, group = "language",
                  group.equal = c("loadings", "intercepts"))
lavTestLRT(configural, metric, scalar)

# 4. A structural equation model: CRMHL -> stigma (latent) -> help-seeking intention
model <- "
  stig =~ stig1 + stig2 + stig3 + stig4
  stig ~ a * crmhl
  help_intent ~ b * stig + c * crmhl
  indirect := a * b
  total    := c + a * b
"
sem_fit <- sem(model, data = survey, missing = "fiml")
round(fitMeasures(sem_fit, c("chisq", "df", "cfi", "rmsea", "srmr")), 3)
pe <- parameterEstimates(sem_fit)
pe[pe$label != "", c("label", "est", "se", "pvalue", "ci.lower", "ci.upper")] |>
  mutate(across(where(is.numeric), ~ round(.x, 3)))


# Standardized loadings with 95% CIs
library(ggplot2)
std[std$op == "=~", ] |>
  ggplot(aes(x = est.std, y = rhs)) +
  geom_pointrange(aes(xmin = ci.lower, xmax = ci.upper), colour = "#c2185b") +
  xlim(0, 1) +
  labs(x = "Standardized loading on latent stigma", y = NULL,
       title = "Each item reflects the stigma factor about equally") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'Add literacy to the pathway: <code>mhl_post ~ crmhl</code> and <code>help_intent ~ mhl_post</code>, with labels, and define a second indirect effect through literacy. Which pathway carries more of the program\'s effect on help-seeking intention?'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const k=R.pick([4,5,6,8,10]),rb=+(R.int(15,50)/100).toFixed(2),a=k*rb/(1+(k-1)*rb);return{q:`<p>A scale has ${k} items with an average inter-item correlation of ${rb}. What is the standardized Cronbach's α? Give three decimals.</p>`,a:+a.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${a.toFixed(3)}.</b> \\(\\alpha = \\dfrac{k\\bar{r}}{1 + (k-1)\\bar{r}} = \\dfrac{${k} \\times ${rb}}{1 + ${k-1} \\times ${rb}} = ${a.toFixed(3)}\\). More items or more strongly related items raise α.`}}
 if(t===1){const l=+(R.int(40,90)/100).toFixed(2);return{q:`<p>An item has a standardized loading of ${l} on its factor. What proportion of the item's variance is explained by the factor? Give three decimals.</p>`,a:+(l*l).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${(l*l).toFixed(3)}.</b> The squared standardized loading, ${l}² = ${(l*l).toFixed(3)}, is the item's communality; the remaining ${(1-l*l).toFixed(3)} is unique variance (specific factors plus measurement error).`}}
 if(t===2){const a=+(R.pick([-1,1])*R.int(20,60)/100).toFixed(2),b=+(R.pick([-1,1])*R.int(20,90)/100).toFixed(2),c=+(R.int(-20,30)/100).toFixed(2),w=R.int(0,1);return{q:`<p>In a mediation model, path a (program → mediator) = ${a}, path b (mediator → outcome) = ${b}, and the direct effect c′ = ${c}. What is the <b>${w?'total':'indirect'}</b> effect? Give three decimals.</p>`,a:+(w?c+a*b:a*b).toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${(w?c+a*b:a*b).toFixed(3)}.</b> Indirect = a × b = ${a} × ${b} = ${(a*b).toFixed(3)}. ${w?`Total = direct + indirect = ${c} + ${(a*b).toFixed(3)} = ${(c+a*b).toFixed(3)}.`:'Test it with a bootstrap CI, since the product of two estimates is not normally distributed.'}`}}
 const rxy=+(R.int(20,50)/100).toFixed(2),rx=+(R.int(60,90)/100).toFixed(2),ry=+(R.int(60,90)/100).toFixed(2),c=rxy/Math.sqrt(rx*ry);return{q:`<p>Two scales correlate r = ${rxy}. Their reliabilities are ${rx} and ${ry}. What is the correlation corrected for attenuation? Give three decimals.</p>`,a:+c.toFixed(3),hint:'three decimals',tol:0.0011,sol:`<b>${c.toFixed(3)}.</b> \\(r_{\\text{true}} = r_{xy}/\\sqrt{r_{xx}r_{yy}} = ${rxy}/\\sqrt{${rx} \\times ${ry}} = ${c.toFixed(3)}\\). Measurement error hides part of the real relationship; latent variable models make this correction automatically.`};
},
chapterTitle:'Measurement and structural equation modeling',
chapter:`<p>Stigma, mental health literacy and help-seeking intention can't be measured with a ruler. They're <b>constructs</b>, inferred from answers to survey items, and every item answer mixes the construct with measurement error and item-specific quirks. How well a scale measures its construct limits everything downstream: unreliable measures weaken correlations, reduce power, and can bias group comparisons. This chapter covers reliability, validity, factor analysis, measurement invariance, and structural equation modeling (SEM), which combines measurement models with regression among the constructs.</p>

<h3>Classical test theory and reliability</h3>
<p><b>Classical test theory</b> models an observed score X as a true score T plus random error E: \\(X = T + E\\). <b>Reliability</b> is the proportion of observed-score variance that is true-score variance:</p>
<p>\\(\\rho_{XX'} = \\dfrac{\\sigma_T^2}{\\sigma_X^2} = \\dfrac{\\sigma_T^2}{\\sigma_T^2 + \\sigma_E^2}\\)</p>
<p>It ranges from 0 to 1. There are several ways to estimate it: <b>test–retest</b> (stability over time), <b>inter-rater</b> (agreement between observers), and <b>internal consistency</b> (agreement among items measuring the same construct). The most widely reported internal-consistency index is <b>Cronbach's α</b>:</p>
<p>\\(\\alpha = \\dfrac{k}{k-1}\\left(1 - \\dfrac{\\sum \\sigma_i^2}{\\sigma_X^2}\\right)\\)</p>
<p>where k is the number of items, \\(\\sigma_i^2\\) the item variances and \\(\\sigma_X^2\\) the variance of the total. If items are strongly related, the total's variance is much larger than the sum of item variances, and α is high. For the four stigma items in the case study, α ≈ .82, generally considered good for research use.</p>
<div class="note"><b>Limits of α</b>Alpha assumes every item measures the construct equally well (tau-equivalence). When loadings differ, it underestimates reliability. It also rises with the number of items, so a long scale can have a high α even if its items are only weakly related, and a high α doesn't show the scale measures one construct. <b>McDonald's ω</b>, computed from a factor model's loadings, relaxes the equal-loading assumption and is increasingly preferred (McNeish, 2018).</div>

<h3>Why reliability matters</h3>
<p>Measurement error in an outcome adds noise, which lowers power. Measurement error in a predictor biases its regression coefficient toward zero. And it <b>attenuates correlations</b>: the observed correlation between two measures is at most the square root of the product of their reliabilities times the true correlation. Spearman's correction for attenuation estimates the true correlation, \\(r_{xy}/\\sqrt{r_{xx}r_{yy}}\\). Latent variable models, below, make this correction as part of the model.</p>

<h3>Validity</h3>
<p>Reliability asks whether a measure is consistent; <b>validity</b> asks whether it measures what it claims to, for the intended purpose and population. Modern testing standards (AERA, APA &amp; NCME, 2014) treat validity as an argument built from several kinds of evidence: <b>content</b> (do the items cover the construct?), <b>internal structure</b> (does the factor structure match theory?), <b>relations with other variables</b> (convergent and discriminant correlations, prediction of help-seeking), <b>response processes</b> (do students interpret items as intended?) and <b>consequences</b> of use. A scale can be reliable and invalid: it can consistently measure the wrong thing.</p>

<h3>Factor analysis</h3>
<p>Factor analysis models items as indicators of one or more <b>latent variables</b> (factors). Each item is a weighted function of the factor plus a unique part:</p>
<p>\\(x_{ij} = \\tau_j + \\lambda_j\\,\\eta_i + \\varepsilon_{ij}\\)</p>
<p>Here \\(\\eta_i\\) (eta) is student i's level on the latent construct, \\(\\lambda_j\\) (lambda) is item j's <b>loading</b> (how strongly it reflects the construct), \\(\\tau_j\\) (tau) is its <b>intercept</b>, and \\(\\varepsilon_{ij}\\) is its unique variance. A squared standardized loading is the proportion of an item's variance explained by the factor. <b>Exploratory factor analysis</b> (EFA) discovers how many factors there are and which items load on which. <b>Confirmatory factor analysis</b> (CFA) tests a structure specified in advance.</p>
<p>CFA fit is judged with several indices. The chi-square test compares the model's implied covariances with the observed ones, but it's very sensitive to sample size. Common rules of thumb (Hu &amp; Bentler, 1999) treat CFI ≥ .95, RMSEA ≤ .06 and SRMR ≤ .08 as good fit, though they're guidelines, not laws. The stigma items fit a one-factor model essentially perfectly (CFI = 1.00, RMSEA = .00), with standardized loadings between .71 and .76; ω ≈ .82.</p>

<h3>Measurement invariance</h3>
<p>Comparing groups on a scale score assumes the scale measures the same construct in the same way in each group. <b>Measurement invariance</b> tests this with a sequence of increasingly constrained multi-group CFAs:</p>
<ul class="steps">
<li><b>Configural:</b> the same items load on the same factor in each group.</li>
<li><b>Metric (weak):</b> the loadings are equal. Required to compare relationships (correlations, regression slopes) across groups.</li>
<li><b>Scalar (strong):</b> the intercepts are also equal. Required to compare means. Without it, a group difference in scale scores might reflect items working differently (for example, a translated item that sounds harsher), not a real difference in stigma.</li>
</ul>
<p>Each step is compared with the previous one, by a chi-square difference test or a change in CFI of no more than about .01. In the case study, the stigma items show scalar invariance across English-speaking and multilingual students: adding equal loadings and intercepts doesn't worsen fit, so comparing their stigma means is defensible.</p>

<h3>Structural equation modeling</h3>
<p><b>SEM</b> combines a <b>measurement model</b> (how items reflect latent variables) with a <b>structural model</b> (regressions among latent and observed variables). Because the constructs are latent, the structural paths are estimated free of measurement error. SEM is especially suited to testing theories with several linked processes, such as the CRMHL framework's chain from program to literacy and stigma to help-seeking.</p>
<p>A common use is <b>mediation</b>: does the program affect help-seeking intention <i>through</i> stigma? Path a is the program's effect on the mediator, path b the mediator's effect on the outcome holding the program constant, and c′ the direct effect. The <b>indirect effect</b> is the product ab, and the total effect is c′ + ab. Because a product of two estimates isn't normally distributed, test the indirect effect with a bootstrap confidence interval (Chapter 11.6).</p>
<div class="example"><b>Worked example</b>In the case-study SEM, CRMHL lowers latent stigma (a = −0.43), and lower stigma predicts higher help-seeking intention (b = −0.91 per unit of latent stigma). The indirect effect is (−0.43)(−0.91) ≈ 0.39 points, and the direct effect is 0.22, for a total of about 0.61. On this model, roughly two-thirds of the program's effect on intentions runs through reduced stigma. Because the stigma items and intentions were measured at the same time, this is a model consistent with the theory, not proof of the causal ordering.</div>
<div class="warn"><b>Common mistake</b>Treating a well-fitting SEM as proof of a causal model. Many different causal structures fit the same data equally well (equivalent models), and mediation claims need the mediator measured before the outcome and assumptions of no unmeasured confounding of the mediator–outcome relationship (Chapter 12.4). Good fit shows the model is consistent with the data, not that it's true.</div>

<div class="research"><b>In research</b>For a CRMHL study across language groups, measurement work comes first: translate and back-translate items, check response processes with cognitive interviews, report α and ω, and test measurement invariance before comparing groups. A program evaluation that compares stigma across language groups without invariance evidence invites the question of whether the scale means the same thing for everyone, which is itself an equity issue. SEM can then test the theorized pathway, with bootstrap CIs for indirect effects.</div>

<div class="summary"><b>Summary</b><ul>
<li>Observed score = true score + error; reliability is the true-score share of variance.</li>
<li>Cronbach's α assumes equal loadings; McDonald's ω, from a factor model, is often better.</li>
<li>Unreliability lowers power, attenuates correlations and biases regression slopes.</li>
<li>Validity is an argument from content, structure, relations with other variables, response processes and consequences.</li>
<li>CFA tests a specified factor structure; judge fit with CFI, RMSEA and SRMR together.</li>
<li>Configural, metric and scalar invariance are needed to compare structures, relationships and means across groups.</li>
<li>SEM combines measurement and structural models; indirect effects need bootstrap CIs and strong causal assumptions.</li></ul></div>`,
//@@story
story:{title:'Episode 42: Do four questions measure one thing?', panels:[
 {bg:'class', board:'stig1 + stig2 + stig3 + stig4', chars:[{who:'amara', x:85, mood:'think', say:'We average four stigma questions into one score. Is that okay?'},{who:'linh', x:240, mood:'think', flip:true, pose:'clipboard'}]},
 {bg:'class', board:'do they hang together?', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'If the items measure the same thing, they should correlate.'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Reliability first. Then a factor model to test the structure.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Unreliable measures shrink real relationships toward zero.'}]}
]},
pictures:[
 {at:'Classical test theory and reliability</h3>', tip:'Observed score = true score + error. Reliability is the share of observed variance that is true-score variance.'}
],
challenges:[
 {title:'How do the items correlate?', who:'linh', mood:'excited', ask:'Look at the correlations among the four stigma items.',
  task:'<p><code>cor()</code> on several columns gives a correlation matrix.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
items <- survey[, c("stig1", "stig2", "stig3", "___")]
round(cor(items, use = "complete.obs"), 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
items <- survey[, c("stig1", "stig2", "stig3", "stig4")]
round(cor(items, use = "complete.obs"), 2)
`, check:String.raw`
if (!exists("items") || ncol(items) != 4 || !("stig4" %in% names(items))) "The fourth item is stig4." else TRUE
`, hint:'The items are numbered 1 to 4.', win:'All positive: the items move together.'},
 {title:'Cronbach\'s alpha by hand', who:'rivera', mood:'smile', ask:'Compute alpha for the stigma scale.',
  task:'<p>α = k/(k − 1) × (1 − sum of item variances / variance of the total).</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
items <- na.omit(survey[, c("stig1", "stig2", "stig3", "stig4")])
k <- ncol(items)
total <- rowSums(items)
alpha <- k / (k - 1) * (1 - sum(apply(items, 2, var)) / ___(total))
round(alpha, 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
items <- na.omit(survey[, c("stig1", "stig2", "stig3", "stig4")])
k <- ncol(items)
total <- rowSums(items)
alpha <- k / (k - 1) * (1 - sum(apply(items, 2, var)) / var(total))
round(alpha, 3)
`, check:String.raw`
if (!exists("alpha") || !exists("total") || abs(alpha - (4/3) * (1 - sum(apply(items, 2, var)) / var(total))) > 1e-9) "Divide by the variance of the total: var(total)." else TRUE
`, hint:'The variance function is <code>var</code>.', win:'Alpha summarizes how consistently the four items measure one thing.'},
 {title:'Item-total correlations', who:'mateo', mood:'think', ask:'Is any item the odd one out?',
  task:'<p>Correlate each item with the total of the OTHER three items.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
items <- na.omit(survey[, c("stig1", "stig2", "stig3", "stig4")])
r_it <- sapply(1:4, function(j) cor(items[, j], rowSums(items[, -___])))
names(r_it) <- names(items)
round(r_it, 2)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
items <- na.omit(survey[, c("stig1", "stig2", "stig3", "stig4")])
r_it <- sapply(1:4, function(j) cor(items[, j], rowSums(items[, -j])))
names(r_it) <- names(items)
round(r_it, 2)
`, check:String.raw`
if (!exists("r_it") || length(r_it) != 4 || any(is.na(r_it))) "Drop item j from the total: items[, -j]." else TRUE
`, hint:'Inside the function, the current item is <code>j</code>.', win:'An item with a much lower correlation than the others would be a candidate for revision.'}
],
//@@end
//@@comic
comic:[{"cap": "You can't measure stigma with a ruler.", "bg": "class", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "So how do four survey items \"measure\" stigma?", "x": 85}, {"who": "linh", "mood": "smile", "say": "Each answer is part construct, part noise. Measurement models separate them.", "x": 240, "flip": true}]}, {"cap": "Classical test theory.", "w": 2, "board": "<div class=\"math-box\">$$X = T + E \\qquad \\rho_{XX'} = \\frac{\\sigma_T^2}{\\sigma_T^2 + \\sigma_E^2}$$</div>\nReliability: the share of observed variance that's true-score variance. Test–retest, inter-rater, or internal consistency.", "bg": "#ffffff"}, {"cap": "Cronbach's α.", "w": 2, "board": "<div class=\"math-box\">$$\\alpha = \\frac{k}{k-1}\\left(1 - \\frac{\\sum \\sigma_i^2}{\\sigma_X^2}\\right) \\qquad \\text{standardized: } \\frac{k\\,\\bar{r}}{1 + (k-1)\\,\\bar{r}}$$</div>\nOur 4 stigma items: α ≈ .82. Good for research.", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Limits of α.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "It assumes every item is equally good. Unequal loadings? It underestimates. Long scales inflate it, and it doesn't prove one construct.", "x": 160}]}, {"cap": "McDonald's ω, from the loadings.", "w": 2, "board": "<div class=\"math-box\">$$\\omega = \\frac{\\left(\\sum \\lambda_i\\right)^2}{\\left(\\sum \\lambda_i\\right)^2 + \\sum (1 - \\lambda_i^2)}$$</div>\nOurs ≈ .82. Increasingly preferred.", "bg": "#ffffff"}, {"cap": "Why reliability matters.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Noisy outcomes cost power. Noisy predictors bias slopes toward zero. And correlations shrink. Spearman's correction: r<sub>xy</sub>/√(r<sub>xx</sub>r<sub>yy</sub>).", "x": 160}]}, {"cap": "Validity.", "bg": "class", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Does it measure what it claims, for this purpose and population? Evidence from content, internal structure, relations with other variables, response processes and consequences.", "x": 85}, {"who": "mateo", "mood": "surprised", "say": "So a scale can be consistent and still measure the wrong thing!", "x": 240, "flip": true}]}, {"cap": "Factor analysis.", "w": 2, "board": "<div class=\"math-box\">$$x_{ij} = \\tau_j + \\lambda_j\\,\\eta_i + \\varepsilon_{ij}$$</div>\nη: latent construct. λ: loading. τ: intercept. ε: unique variance. Standardized items correlate at λ<sub>i</sub>λ<sub>j</sub>. EFA discovers structure; CFA tests one specified in advance.", "bg": "#ffffff"}, {"bg": "class", "boardText": "CFI ≥ .95  RMSEA ≤ .06  SRMR ≤ .08", "w": 2, "chars": [{"who": "amara", "mood": "excited", "say": "Our stigma items: one factor, CFI = 1.00, RMSEA = .00, loadings .71 to .76!", "x": 160}]}, {"cap": "Measurement invariance: does the scale work the same in each group?", "w": 2, "board": "<ol><li><b>Configural</b>: same items on the same factor</li><li><b>Metric</b>: equal loadings → compare slopes and correlations</li><li><b>Scalar</b>: equal intercepts → compare MEANS</li></ol>\nEach step: ΔCFI ≤ about .01.", "bg": "#ffffff"}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "A translated item that sounds harsher could fake a group difference?", "x": 85}, {"who": "rivera", "mood": "smile", "say": "Exactly. Ours hold scalar invariance across English-speaking and multilingual students, so comparing their means is defensible.", "x": 240, "flip": true}]}, {"cap": "SEM and mediation.", "w": 2, "board": "<p>Measurement model + regressions among latent variables, free of measurement error. Program → stigma (a) → intention (b); direct c′. Indirect = ab; total = c′ + ab. Test ab with a bootstrap CI.</p>", "bg": "#ffffff"}, {"cap": "Our SEM.", "bg": "class", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "a = −0.43, b = −0.91. Indirect (−0.43)(−0.91) ≈ 0.39; direct 0.22; total about 0.61.", "x": 85}, {"who": "amara", "mood": "think", "say": "About two-thirds through stigma. But both measured at once, so it's consistent with the theory, not proof. Equivalent models fit just as well!", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Reliable isn't valid, and good fit isn't causal proof!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'With 4 items and an average inter-item correlation of 0.5, standardized α is:',o:['0.50','0.80','0.95'],a:1,w:'α = 4(0.5) / (1 + 3 × 0.5) = 2 / 2.5 = 0.80.'},
 {q:'An item has a standardized loading of 0.15. The best action is usually to:',o:['Keep it, since more items raise reliability','Review whether it measures the construct, and consider revising or dropping it','Double its weight'],a:1,w:'A low loading means the item mostly reflects something else.'},
 {q:'Measurement invariance testing asks whether:',o:['Scores are normally distributed','A scale measures the construct the same way across groups','Items have equal means'],a:1,w:'Without invariance, comparing group means can mislead.'}],
derive:`<p><b>Deriving McDonald's omega.</b> Each standardized item is \\(x_i = \\lambda_i\\eta + \\varepsilon_i\\), with \\(\\text{Var}(\\eta) = 1\\), \\(\\text{Var}(x_i) = 1\\), and independent errors, so \\(\\text{Var}(\\varepsilon_i) = 1 - \\lambda_i^2\\). The total score \\(X = \\sum x_i\\) is</p>
<div class="math-box" data-say="The total score equals the sum of loadings times the construct, plus the sum of the errors.">$$X = \\Big(\\sum \\lambda_i\\Big)\\eta + \\sum \\varepsilon_i$$</div>
<p>Its variance splits into a true-score part and an error part:</p>
<div class="math-box" data-say="The total score's variance splits into a true-score part (squared sum of loadings) and an error part.">$$\\text{Var}(X) = \\Big(\\sum \\lambda_i\\Big)^2 + \\sum (1 - \\lambda_i^2)$$</div>
<p>Reliability is the share of total-score variance due to the construct:</p>
<div class="math-box" data-say="Omega is the true-score part divided by the total variance.">$$\\omega = \\frac{\\big(\\sum \\lambda_i\\big)^2}{\\big(\\sum \\lambda_i\\big)^2 + \\sum (1 - \\lambda_i^2)}$$</div>
<p><b>How alpha relates.</b> Under this model the correlation between items \\(i\\) and \\(j\\) is \\(\\lambda_i\\lambda_j\\). If all loadings are equal (\\(\\lambda_i = \\lambda\\), called tau-equivalence), then \\(\\bar{r} = \\lambda^2\\) and</p>
<div class="math-box" data-say="When every loading is equal, the alpha formula simplifies to exactly omega.">$$\\alpha = \\frac{k\\lambda^2}{1 + (k-1)\\lambda^2} = \\frac{k^2\\lambda^2}{k^2\\lambda^2 + k(1 - \\lambda^2)} = \\omega$$</div>
<p>When loadings differ, alpha is a lower bound on reliability (with uncorrelated errors), so omega is preferred for scales whose items aren't equally good.</p>`,
defend:[
{q:`Why did you report omega rather than (or as well as) Cronbach's alpha?`,a:`Alpha equals reliability only when all items load equally on the construct (tau-equivalence), which is rarely true. Omega uses each item's loading, so it estimates reliability under the more realistic congeneric model. I report alpha too for comparability with earlier studies.`},
{q:`Why did you run a CFA instead of just computing scale scores?`,a:`A CFA tests whether the items actually reflect a single construct, shows how strongly each item does so, and evaluates model fit. A sum score assumes that structure without checking it, and assumes equal weights.`},
{q:`Why test measurement invariance before comparing groups?`,a:`Group differences in scale scores are only interpretable if the scale measures the construct the same way in each group. Configural, metric and scalar invariance establish that the structure, loadings and intercepts are equivalent. Without scalar invariance, a mean difference may reflect item functioning (translation, cultural meaning) rather than true differences, a key concern for culturally relevant research.`}],
read:'Rosseel, <a href="https://lavaan.ugent.be/tutorial/">the lavaan tutorial</a>, especially the CFA and SEM examples.',
next:['12.4 Causal inference','12-4-causal.html']
});
