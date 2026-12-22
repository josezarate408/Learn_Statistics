Lesson({
id:'9.1', level:9, topic:'Statistics done wrong', title:'Confounding variables',
question:'Two things move together. Does one cause the other, or is something else driving both?',
intro:`<p>A <b>confounding variable</b> influences both the supposed cause and the outcome, creating a relationship between them even when there is no direct effect. In this simulation, sleep has <i>no</i> effect on help-seeking intention, but family support raises both. You'll see how much fake "effect" the confounder creates, and how adjusting for it recovers the truth.</p>`,
predict:{q:'sleep has no direct effect on help-seeking intention, but family support increases both. A simple regression of intention on sleep will show:',options:['A slope near zero','A positive slope'],answer:1,
 go:'Look at the naive and adjusted slopes with the default settings. Then set the confounder\'s effects to zero, and finally give sleep a real effect.',
 reveal:'Family support links sleep and intention, so students who sleep more also tend to intend to seek help, a positive slope with no causal effect behind it. Holding family support constant (adjusting) brings the slope back to the true value. Adjustment only works for confounders you measured, though.'},
lab(el,A){
 const st=A.state; st.zx=st.zx??0.6; st.zy=st.zy??0.6; st.b=st.b??0; const r0=A.S.rng(19), base=Array.from({length:300},()=>[A.S.rnorm(r0),A.S.rnorm(r0),A.S.rnorm(r0)]);
 const svg=A.svg(el,260,'Scatter plot of intention against sleep, colored by family support, with naive and adjusted slopes');
 const set=A.stats(el,[{id:'nv',label:'Naive slope (sleep only)',color:'var(--bad)'},{id:'ad',label:'Adjusted for family support',color:'var(--g)'},{id:'tr',label:'True causal effect'}]);
 const gen=()=>base.map(([z,e1,e2])=>{const x=st.zx*z+Math.sqrt(1-st.zx*st.zx)*e1;return{z,x,y:st.b*x+st.zy*z+Math.sqrt(Math.max(0.1,1-st.zy*st.zy))*e2}});
 const fit=d=>{const X=d.map(p=>p.x),Y=d.map(p=>p.y),Z=d.map(p=>p.z),naive=A.S.lm(X,Y).b;
  const rx=A.S.lm(Z,X),ry=A.S.lm(Z,Y),ex=X.map((v,i)=>v-rx.a-rx.b*Z[i]),ey=Y.map((v,i)=>v-ry.a-ry.b*Z[i]);return{naive,adj:A.S.lm(ex,ey).b}};
 const draw=w=>{const d=gen(),{naive,adj}=fit(d),x=A.D.scale(-3,3,24,w-14),y=v=>130-v*38;let h=A.D.axis(x,-3,3,1,240,w,'Sleep (standardized)');
  d.forEach(p=>{const c=p.z>0.43?'#1d7a4c':p.z<-0.43?'#c27400':'var(--mute)';h+=`<circle cx="${x(Math.max(-3,Math.min(3,p.x)))}" cy="${Math.max(8,Math.min(232,y(p.y)))}" r="3" fill="${c}" opacity=".6"/>`});
  const my=A.S.mean(d.map(p=>p.y));h+=`<line x1="${x(-3)}" y1="${y(my-3*naive)}" x2="${x(3)}" y2="${y(my+3*naive)}" stroke="var(--bad)" stroke-width="3"/><line x1="${x(-3)}" y1="${y(my-3*adj)}" x2="${x(3)}" y2="${y(my+3*adj)}" stroke="var(--g)" stroke-width="3" stroke-dasharray="7 4"/>`;
  h+=`<text x="26" y="16" font-size="11" fill="#1d7a4c">● high family support</text><text x="160" y="16" font-size="11" fill="#c27400">● low</text>`;svg.innerHTML=h;
  set('nv',naive.toFixed(2));set('ad',adj.toFixed(2));set('tr',st.b.toFixed(2));};
 const re=A.resize(svg,draw);
 const upd=()=>{re();st.moves=(st.moves||0)+1;if(st.zx===0||st.zy===0)st.zero=1;if(st.b!==0)st.real=1;A.save();if(st.zero&&st.real)A.done();};
 A.slider(el,{id:'zx',label:'Family support → sleep',min:0,max:0.9,step:0.05,value:st.zx,fmt:v=>v.toFixed(2),on:v=>{st.zx=v;upd()}});
 A.slider(el,{id:'zy',label:'Family support → intention',min:0,max:0.9,step:0.05,value:st.zy,fmt:v=>v.toFixed(2),on:v=>{st.zy=v;upd()}});
 A.slider(el,{id:'b',label:'True effect of sleep on intention',min:-0.5,max:0.5,step:0.05,value:st.b,fmt:v=>v.toFixed(2),on:v=>{st.b=v;upd()}});
 re();
},
mathTitle:'How a confounder biases a slope',
math:`<p>Suppose the truth is \\(Y = \\beta X + \\gamma Z + \\varepsilon\\): \\(X\\) has effect \\(\\beta\\), and the confounder \\(Z\\) affects \\(Y\\) with strength \\(\\gamma\\). If you regress \\(Y\\) on \\(X\\) alone, the slope you get, on average, is</p>
<div class="math-box" data-say="The naive slope equals the true effect beta plus gamma times delta, where delta is the slope of Z on X. The second term is omitted-variable bias.">$$b_{\\text{naive}} \\approx \\beta + \\gamma\\,\\delta, \\qquad \\delta = \\text{slope of } Z \\text{ on } X$$</div>
<p>The extra term \\(\\gamma\\delta\\) is <b>omitted-variable bias</b>. It vanishes only if the confounder doesn't affect the outcome (\\(\\gamma = 0\\)) or isn't related to \\(X\\) (\\(\\delta = 0\\)). Its sign tells you the direction of the bias: if \\(Z\\) pushes both \\(X\\) and \\(Y\\) up, the naive slope is too large.</p>
<p>Including \\(Z\\) in the regression, \\(Y \\sim X + Z\\), estimates \\(\\beta\\) by comparing students with the same \\(Z\\): the <b>adjusted</b> slope. In R: <code>lm(y ~ x + z)</code>.</p>
<p>Randomization breaks the link between \\(X\\) and every possible \\(Z\\), measured or not, so \\(\\delta = 0\\) for all of them. That's why randomized experiments, like the school-level assignment in the CRMHL trial, can support causal claims that observational comparisons can't.</p>`,
derive:`<p><b>Deriving omitted-variable bias.</b> The least-squares slope of \\(Y\\) on \\(X\\) is \\(b = \\text{Cov}(X, Y)/\\text{Var}(X)\\). Substitute the true model \\(Y = \\beta X + \\gamma Z + \\varepsilon\\), with \\(\\varepsilon\\) unrelated to \\(X\\):</p>
<div class="math-box" data-say="The covariance of X and Y splits into beta times the variance of X plus gamma times the covariance of X and Z.">$$\\text{Cov}(X, Y) = \\beta\\,\\text{Var}(X) + \\gamma\\,\\text{Cov}(X, Z)$$</div>
<p>Divide by \\(\\text{Var}(X)\\):</p>
<div class="math-box" data-say="So the naive slope equals beta plus gamma times the covariance of X and Z over the variance of X, which is the slope of Z on X.">$$b = \\beta + \\gamma\\,\\frac{\\text{Cov}(X, Z)}{\\text{Var}(X)} = \\beta + \\gamma\\,\\delta$$</div>
<p>In the simulation's defaults, \\(\\beta = 0\\) and \\(Z\\) has effects of 0.6 on both standardized variables, so \\(\\delta = 0.6\\) and the naive slope is about \\(0.6 \\times 0.6 = 0.36\\): a sizable "effect" of sleep that doesn't exist.</p>`,
r:{code:String.raw`
set.seed(91)
n <- 500
support <- rnorm(n)                                # the confounder
sleep   <- 0.6 * support + rnorm(n, sd = 0.8)      # support -> sleep
intent  <- 0 * sleep + 0.6 * support + rnorm(n, sd = 0.8)   # sleep has NO effect

round(coef(lm(intent ~ sleep))["sleep"], 3)              # naive: biased
round(coef(lm(intent ~ sleep + support))["sleep"], 3)    # adjusted: near 0

# Omitted-variable bias formula: gamma * delta
delta <- coef(lm(support ~ sleep))["sleep"]
round(0.6 * delta, 3)
`, expected:""},
task:'Make sleep truly matter: change <code>0 * sleep</code> to <code>0.3 * sleep</code>. Which estimate recovers 0.3?',
terms:[['Confounding variable','A variable that affects both the supposed cause and the outcome.'],['Spurious association','A relationship produced by a confounder rather than a causal link.'],['Adjustment','Comparing cases with the same confounder value, for example by adding it to a regression.'],['Omitted-variable bias','The distortion in a slope caused by leaving out a confounder.'],['Randomization','Assigning the cause by chance, which breaks its link with all confounders.']],
r2:{title:'Confounding by condition in the CRMHL survey', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>The program raised both post-test mental health literacy and help-seeking intention. So in the pooled sample, part of the literacy–intention relationship is really the program working through both. You'll compare the naive slope with one that adjusts for condition and baseline literacy, and look at the relationship within each condition.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(help_intent))

# 1. Condition is related to both variables
d |> group_by(condition) |> summarise(mhl_post = mean(mhl_post), help_intent = mean(help_intent)) |>
  mutate(across(where(is.numeric), ~ round(.x, 2)))

# 2. Naive vs adjusted slopes
naive    <- lm(help_intent ~ mhl_post, data = d)
adjusted <- lm(help_intent ~ mhl_post + condition + mhl_pre, data = d)
round(c(naive = coef(naive)[["mhl_post"]], adjusted = coef(adjusted)[["mhl_post"]]), 3)

# 3. Within each condition
d |> group_by(condition) |>
  summarise(slope = coef(lm(help_intent ~ mhl_post))[2]) |> mutate(slope = round(slope, 3))

ggplot(d, aes(mhl_post, help_intent, colour = condition)) +
  geom_jitter(width = 0.2, height = 0.15, alpha = 0.35) +
  geom_smooth(method = "lm", se = FALSE, formula = y ~ x) +
  geom_smooth(aes(group = 1), method = "lm", se = FALSE, formula = y ~ x, colour = "black", linetype = 2) +
  labs(x = "Mental health literacy after the program", y = "Help-seeking intention", colour = NULL,
       title = "Pooled slope (dashed) vs. slopes within each condition") +
  theme_minimal()
`, expected2:"", plots:[],
task:'Try the same comparison for <code>stigma_post</code>. Does adjusting for condition change its slope much? Why might confounding matter more for one variable than another?'},
practice(R,S){
 const t=R.int(0,2);
 if(t===0){const b=+(R.int(-3,3)/10).toFixed(1),g=+(R.int(2,8)/10).toFixed(1),dl=+(R.int(2,8)/10).toFixed(1),v=b+g*dl;return{q:`<p>The true effect of X is ${b}. A confounder Z affects Y with γ = ${g}, and the slope of Z on X is δ = ${dl}. What slope will a regression of Y on X alone find, on average? Two decimals.</p>`,a:+v.toFixed(2),tol:0.006,hint:'two decimals',sol:`<b>${v.toFixed(2)}.</b> β + γδ = ${b} + ${g} × ${dl}.`}}
 if(t===1){const items=[['Students who use the school\'s wellness app report less stress.','Stress-prone students may avoid apps; motivation or family support could drive both.'],['Schools with more counselors have more students seeking help.','Larger or better-funded schools may have both more counselors and more students.'],['Students who sleep more get higher grades.','Family routines and support may raise both sleep and grades.']];const [c,w]=R.pick(items);return{q:`<p>"${c}" Could a confounder explain this association without any causal effect?</p>`,choices:['Yes','No, the association proves causation'],a:0,sol:`<b>Yes.</b> ${w} Without randomization or adjustment for such variables, the association isn't evidence of cause.`}}
 const v=R.pick([['randomly assigned to the program','Randomization breaks the link with every confounder, measured or not.',0],['chose whether to join the program','Students who chose may differ in motivation, support and need: confounders.',1]]);return{q:`<p>Students ${v[0]}. Is confounding a major concern for the program\'s estimated effect?</p>`,choices:['Little concern','Major concern'],a:v[2],sol:`<b>${v[2]?'Major concern':'Little concern'}.</b> ${v[1]}`};
},
chapterTitle:'Confounding: reading past the headline',
chapter:`<p>"Students who sleep more are more likely to seek help when they need it." A headline like that invites a causal reading: get students to sleep more and they'll reach out more. Before believing it, ask what else might drive both. Supportive families may encourage healthy sleep routines <i>and</i> make it easier to talk about problems. If so, sleep and help-seeking would move together even if sleep itself changed nothing.</p>

<h3>What a confounder is</h3>
<p>A <b>confounding variable</b> influences both the supposed cause and the outcome. It creates an association between them that isn't causal, or distorts the size of a real effect. Classic examples: ice cream sales and drownings both rise in summer (heat is the confounder); a company's new pricing system "boosted revenue by $70 million" in the same year a competitor left the market. The statistical result can be completely correct and still answer the wrong question.</p>

<h3>How much damage can it do?</h3>
<p>In the simulation, sleep has no effect on intention. With moderate confounding, the naive slope was still clearly positive, a fake effect produced entirely by family support. The formula behind it is simple: the bias equals the confounder's effect on the outcome times its association with the cause. Strong confounders that are closely tied to the cause produce large biases; weak or unrelated ones don't matter much.</p>

<h3>Defenses against confounding</h3>
<ul><li><b>Randomize.</b> When a coin flip decides who gets the program, the program can't be linked to family support, motivation or anything else. This is why the CRMHL trial assigned schools to conditions at random, and why its estimated program effects can be read causally.</li>
<li><b>Adjust.</b> In observational data, include measured confounders in the model, or compare students with similar confounder values. Adjusting for family support in the simulation recovered the true zero effect. The catch: you can only adjust for confounders you thought of and measured well.</li>
<li><b>Think about the mechanism.</b> Draw the possible causal arrows before analyzing. Chapter 12.4 formalizes this with causal diagrams, and shows that adjusting for the wrong variable (a consequence of the outcome, or a mediator) can create bias instead of removing it.</li></ul>
<div class="example"><b>Worked example</b>In the CRMHL sample, post-test literacy predicts help-seeking intention with a slope of 0.154 points per literacy point. But the program raised both: CRMHL students averaged higher literacy and higher intention. Adjusting for condition and baseline literacy lowers the slope to 0.124, about 20% smaller. Part of the pooled relationship was the program acting on both variables at once.</div>
<p>Notice what made this possible: condition was measured. A confounder nobody recorded leaves no trace in the data. That's why careful analysts state their causal claims modestly and describe the confounders they couldn't rule out.</p>
<div class="summary"><b>Key points</b><ul><li>A confounder affects both the supposed cause and the outcome, creating or distorting an association.</li><li>Naive slope ≈ true effect + (confounder → outcome) × (confounder ↔ cause).</li><li>Randomization removes confounding; adjustment removes only measured confounding.</li><li>Ask "what else could drive both?" before reading any association as cause.</li></ul></div>`,
//@@story
story:{title:'Episode 29: The sleep headline', panels:[
 {bg:'hall', chars:[{who:'amara', x:85, mood:'excited', pose:'phone', say:'News: "Kids who sleep more seek help more!" Let\'s make everyone sleep more!'},{who:'mateo', x:240, mood:'happy', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', pose:'chin', say:'What if supportive families cause BOTH more sleep and more help-seeking?'},{who:'amara', x:240, mood:'surprised', flip:true}]},
 {bg:'class', board:'support → sleep, support → help', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'That\'s a confounder! It fakes a link between the other two.'},{who:'mateo', x:240, mood:'think', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Randomize if you can. Adjust if you can\'t. Stay humble about what you didn\'t measure.'}]}
]},
pictures:[
 {at:'What a confounder is</h3>', svg:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A causal diagram: family support points to sleep and to help-seeking; a dashed line between sleep and help-seeking is marked as a fake link."><rect width="320" height="170" fill="#f3f7ff"/><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#c27400"/></marker></defs><rect x="105" y="14" width="110" height="34" rx="17" fill="#c27400"/><text x="160" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">family support</text><rect x="20" y="116" width="90" height="34" rx="17" fill="#2f6fe0"/><text x="65" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">sleep</text><rect x="200" y="116" width="100" height="34" rx="17" fill="#1d7a4c"/><text x="250" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">help-seeking</text><line x1="140" y1="48" x2="80" y2="114" stroke="#c27400" stroke-width="3" marker-end="url(#ah)"/><line x1="180" y1="48" x2="240" y2="114" stroke="#c27400" stroke-width="3" marker-end="url(#ah)"/><line x1="112" y1="133" x2="198" y2="133" stroke="#b3261e" stroke-width="2.5" stroke-dasharray="6 4"/><text x="155" y="160" text-anchor="middle" font-size="11" fill="#b3261e">fake link?</text></svg>', caption:'A confounder points to both variables. Their correlation can appear without any arrow between them.'},
 {at:'Defenses against confounding</h3>', tip:'The bias is roughly (confounder → outcome) × (confounder ↔ cause). Both have to be sizable to do much damage.'}
],
challenges:[
 {title:'Manufacture a fake effect', who:'linh', mood:'excited', ask:'Let\'s build a world where sleep does NOTHING, and watch a fake effect appear.',
  task:'<p>Support drives both sleep and intention. Fit the naive model with sleep only.</p>',
  starter:String.raw`
set.seed(91)
support <- rnorm(500)
sleep  <- 0.6 * support + rnorm(500, sd = 0.8)
intent <- 0 * sleep + 0.6 * support + rnorm(500, sd = 0.8)
naive <- coef(lm(intent ~ ___))["sleep"]
round(naive, 3)
`, solution:String.raw`
set.seed(91)
support <- rnorm(500)
sleep  <- 0.6 * support + rnorm(500, sd = 0.8)
intent <- 0 * sleep + 0.6 * support + rnorm(500, sd = 0.8)
naive <- coef(lm(intent ~ sleep))["sleep"]
round(naive, 3)
`, check:String.raw`
if (!exists("naive") || is.na(naive) || naive < 0.2) "Regress intent on sleep alone." else TRUE
`, hint:'Only one predictor: <code>sleep</code>.', win:'A clear positive "effect" of sleep, which we know is zero!'},
 {title:'Adjust for the confounder', who:'rivera', mood:'smile', ask:'Now hold family support constant.',
  task:'<p>Add <code>support</code> to the model. Does the sleep coefficient go back to zero?</p>',
  starter:String.raw`
set.seed(91)
support <- rnorm(500)
sleep  <- 0.6 * support + rnorm(500, sd = 0.8)
intent <- 0 * sleep + 0.6 * support + rnorm(500, sd = 0.8)
adjusted <- coef(lm(intent ~ sleep + ___))["sleep"]
round(adjusted, 3)
`, solution:String.raw`
set.seed(91)
support <- rnorm(500)
sleep  <- 0.6 * support + rnorm(500, sd = 0.8)
intent <- 0 * sleep + 0.6 * support + rnorm(500, sd = 0.8)
adjusted <- coef(lm(intent ~ sleep + support))["sleep"]
round(adjusted, 3)
`, check:String.raw`
if (!exists("adjusted") || is.na(adjusted) || abs(adjusted) > 0.12) "Add support as a second predictor." else TRUE
`, hint:'Add <code>support</code>.', win:'Back near zero: the fake effect disappears once the confounder is held constant.'},
 {title:'Confounding in the real survey', who:'mateo', mood:'think', ask:'Does the program confound the link between literacy and intention?',
  task:'<p>Compare the literacy slope without and with <code>condition</code> and baseline literacy.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
b_naive <- coef(lm(help_intent ~ mhl_post, data = survey))["mhl_post"]
b_adj   <- coef(lm(help_intent ~ mhl_post + ___ + mhl_pre, data = survey))["mhl_post"]
round(c(naive = b_naive, adjusted = b_adj), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
b_naive <- coef(lm(help_intent ~ mhl_post, data = survey))["mhl_post"]
b_adj   <- coef(lm(help_intent ~ mhl_post + condition + mhl_pre, data = survey))["mhl_post"]
round(c(naive = b_naive, adjusted = b_adj), 3)
`, check:String.raw`
if (!exists("b_adj") || is.na(b_adj) || abs(b_adj - 0.124) > 0.002) "Add condition to the model." else TRUE
`, hint:'The program variable is <code>condition</code>.', win:'0.154 shrinks to 0.124: part of the link was the program boosting both.'}
],
//@@end
//@@comic
comic:[{"cap": "A headline goes around school.", "bg": "hall", "w": 2, "chars": [{"who": "mateo", "pose": "phone", "mood": "excited", "say": "\"Students who sleep more seek help more!\" So we should make everyone sleep more?", "x": 85}, {"who": "amara", "mood": "think", "say": "Wait. What else could drive BOTH?", "x": 240, "flip": true}]}, {"bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Supportive families might encourage good sleep AND make it easier to talk about problems. Then sleep and help-seeking move together even if sleep changes nothing.", "x": 160}]}, {"cap": "A confounder...", "w": 2, "board": "<p>...influences both the supposed cause and the outcome, creating a fake association or distorting a real one. Ice cream sales and drownings both rise in summer: heat is the confounder.</p>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "How big is the bias?", "w": 2, "board": "<p>True model: Y = βX + γZ + ε. Regress Y on X alone:\n<div class=\"math-box\">$$b_{\\text{naive}} = \\frac{\\text{Cov}(X, Y)}{\\text{Var}(X)} = \\beta + \\gamma\\,\\frac{\\text{Cov}(X, Z)}{\\text{Var}(X)} = \\beta + \\gamma\\,\\delta$$</div>\nγδ is <b>omitted-variable bias</b>: the confounder's effect on Y times its slope on X.</p>", "bg": "#ffffff"}, {"bg": "class", "boardText": "β = 0, γ = δ = 0.6", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Sleep truly does nothing, but the naive slope is about 0.6 × 0.6 = 0.36. A sizable effect that doesn't exist!", "x": 85}, {"who": "mateo", "mood": "surprised", "say": "The math was right and the answer was wrong?", "x": 240, "flip": true}]}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "It's zero only if the confounder doesn't affect Y (γ = 0) or isn't related to X (δ = 0). If Z pushes both up, the naive slope is too big.", "x": 160}]}, {"cap": "Defense 1: randomize.", "w": 2, "board": "<p>A coin flip can't be linked to family support, motivation, or ANYTHING, measured or not: δ = 0 for all of them. That's why the CRMHL trial randomized schools.</p>", "bg": "#ffffff"}, {"cap": "Defense 2: adjust.", "w": 2, "board": "<p>lm(y ~ x + z) compares students with the same Z. In the simulation it recovered the true zero. Catch: only for confounders you thought of and measured well.</p>", "bg": "#ffffff"}, {"cap": "Defense 3: think about mechanisms.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "Draw the causal arrows first. Adjusting for the wrong variable, like a mediator, can CREATE bias (Chapter 12.4).", "x": 160}]}, {"pic": 1, "w": 2}, {"cap": "Our data.", "bg": "class", "boardText": "0.154 → 0.124", "w": 2, "chars": [{"who": "linh", "mood": "excited", "pose": "point", "say": "Literacy predicts intention at 0.154 per point. Adjust for condition and baseline literacy: 0.124, about 20% smaller.", "x": 85}, {"who": "amara", "mood": "smile", "say": "The program raised both at once. Part of the link was the program!", "x": 240, "flip": true}]}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "And a confounder nobody recorded leaves no trace.", "x": 85}, {"who": "rivera", "mood": "smile", "say": "So state causal claims modestly and name what you couldn't rule out.", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Before reading any association as a cause, ask: what else could drive both?", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Ice cream sales and drownings rise together. The confounder is most likely:',o:['Ice cream causes drowning','Hot weather','Lifeguard shortages'],a:1,w:'Heat increases both swimming and ice cream eating.'},
 {q:'Why can randomized trials support causal claims?',o:['They have large samples','Random assignment breaks links between treatment and all confounders','They use p-values'],a:1,w:'Chance, not the confounder, decides who is treated.'},
 {q:'Adjusting for family support in a regression controls:',o:['All confounders','Only family support (and only as well as it was measured)','Nothing'],a:1,w:'Unmeasured confounders remain.'}],
defend:[
{q:'You found students who sleep more report stronger help-seeking intentions. Can you recommend sleep programs to raise help-seeking?',a:'Not from this association alone. Family support, routines or overall wellbeing could raise both. I\'d adjust for the confounders I measured, state which ones I couldn\'t, and say a randomized trial would be needed for a causal claim.'},
{q:'Why can you interpret the CRMHL program effect causally but not the literacy–intention slope?',a:'Schools were randomly assigned to the program, so condition is unrelated to confounders. Post-test literacy wasn\'t assigned; students chose, learned or arrived with different literacy for many reasons, some of which also affect intention.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 9: "The importance of reading past headlines" and "Confounding variables."',
next:['9.2 Data bias and the operating domain','9-2-data-bias.html']
});
