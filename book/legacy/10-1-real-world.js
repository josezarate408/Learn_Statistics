Lesson({
id:'10.1', level:10, topic:'Statistics in the real world', title:'Doing statistics for real',
question:'How do I use statistics well when the data are messy, the deadline is close and people want a particular answer?',
intro:`<p>A program evaluation found that 52% of program students sought help when they needed it, compared with 48% of comparison students (200 students per group). The first draft of the report includes the chart below.</p>`,
predict:{q:'the chart\'s y-axis starts at 46%. How does the gap look?', options:['About right','Exaggerated'], answer:1,
 go:'Fix the chart: start the axis at 0 and add 95% confidence intervals. Then choose the best sentence to describe the result.',
 reveal:'With the axis at 46%, a 4-point gap looks like the program doubled help-seeking. Starting at 0 shows the real proportion, and the error bars show the intervals overlap heavily: the data are compatible with no difference or a modest one.'},
lab(el,A){
 const st=A.state; st.zero=!!st.zero; st.err=!!st.err; st.s=st.s??null;
 const p1=0.52,p2=0.48,n=200,ci=p=>1.96*Math.sqrt(p*(1-p)/n);
 const svg=A.svg(el,230,'Bar chart of help-seeking rates');
 const draw=w=>{const lo=st.zero?0:0.46,hi=st.zero?0.7:0.56,y=A.D.scale(lo,hi,200,14),bw=Math.min(110,(w-120)/3);let h='';
  const ticks=st.zero?[0,.1,.2,.3,.4,.5,.6,.7]:[.46,.48,.5,.52,.54,.56];ticks.forEach(t=>{h+=`<line x1="50" y1="${y(t)}" x2="${w-10}" y2="${y(t)}" stroke="var(--line)"/><text x="44" y="${y(t)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${Math.round(t*100)}%</text>`});
  [[p1,'Program','var(--b)'],[p2,'Comparison','var(--mute)']].forEach(([p,l,c],i)=>{const x0=70+i*(bw+40);h+=`<rect x="${x0}" y="${y(p)}" width="${bw}" height="${200-y(p)}" fill="${c}" rx="3"/><text x="${x0+bw/2}" y="220" text-anchor="middle" font-size="13" fill="var(--ink)">${l}</text>`;
   if(st.err){const e=ci(p),cx=x0+bw/2;h+=`<line x1="${cx}" y1="${y(Math.min(hi,p+e))}" x2="${cx}" y2="${y(Math.max(lo,p-e))}" stroke="var(--ink)" stroke-width="2"/><line x1="${cx-8}" y1="${y(Math.min(hi,p+e))}" x2="${cx+8}" y2="${y(Math.min(hi,p+e))}" stroke="var(--ink)" stroke-width="2"/><line x1="${cx-8}" y1="${y(Math.max(lo,p-e))}" x2="${cx+8}" y2="${y(Math.max(lo,p-e))}" stroke="var(--ink)" stroke-width="2"/>`}});
  svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const b=A.div(el,'btns');
 const z=A.button(b,'Start axis at 0',()=>{st.zero=!st.zero;z.setAttribute('aria-pressed',st.zero);A.save();re();chk()});z.setAttribute('aria-pressed',st.zero);
 const e=A.button(b,'Show 95% CIs',()=>{st.err=!st.err;e.setAttribute('aria-pressed',st.err);A.save();re();chk()});e.setAttribute('aria-pressed',st.err);
 const opts=['The program dramatically increased help-seeking.','Program students sought help somewhat more often (52% vs. 48%), but the difference was small and not statistically reliable (95% CI for the difference: −6 to 14 points).','The program had no effect on help-seeking.'];
 el.insertAdjacentHTML('beforeend','<p style="font-weight:500;margin:14px 0 6px">Which sentence describes the result best?</p>');
 const box=A.div(el,'opts');
 const rs=()=>{box.innerHTML=opts.map((o,i)=>`<button data-i="${i}" class="${st.s===null?'':i===1?'right':st.s===i?'wrong':''}">${o}</button>`).join('')};
 box.addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t)return;st.s=+t.dataset.i;A.save();rs();chk()});rs();
 function chk(){if(st.zero&&st.err&&st.s!==null)A.done(st.s===1?'':'The middle sentence is the most accurate: it gives the size, the uncertainty, and avoids claiming "no effect."');}
},
mathTitle:'Reporting uncertainty in plain language',
math:`<p>For a difference between two proportions, the standard error and a 95% CI are:</p>
<div class="math-box" data-say="The standard error of a difference in proportions combines each group's p times 1 minus p, divided by its n, under one square root.">$$SE = \\sqrt{\\frac{p_1(1-p_1)}{n_1} + \\frac{p_2(1-p_2)}{n_2}} = \\sqrt{\\frac{.52 \\times .48}{200} + \\frac{.48 \\times .52}{200}} \\approx 0.050$$</div>
<div class="math-box" data-say="The 95% interval is the difference plus or minus 1.96 standard errors: from about −6 to +14 percentage points.">$$(0.52 - 0.48) \\pm 1.96 \\times 0.050 = 0.04 \\pm 0.098 \\;\\Rightarrow\\; [-0.06,\\ 0.14]$$</div>
<p>(Why 1.96, a z value, and not a t value? For a proportion the standard error is computed from the proportions themselves, with no separate SD to estimate, so this standard large-sample interval uses the normal distribution. For means, always use t.)</p>
<p>That interval includes 0 and also effects as large as 14 points. The honest summary: the study can't tell a modest benefit from none.</p>
<h3>Principles</h3>
<ul class="steps"><li><b>Lead with the finding</b>, in a sentence a principal or parent can act on.</li>
<li><b>Report size and uncertainty together:</b> estimate, CI, then p-value if needed.</li>
<li><b>Bars start at zero.</b> Bar length encodes quantity, so a cut axis distorts it. Dot plots can use a narrower axis.</li>
<li><b>Show the data</b> when you can: individual points, not just means.</li>
<li><b>Match words to evidence:</b> "associated with" for observational data, "caused" only with a design that supports it, and never "proved."</li>
<li><b>Know your audience:</b> community partners may need different framing and language than a journal, but the same numbers.</li></ul>`,
r:{code:String.raw`
# 104 of 200 program students vs. 96 of 200 comparison students
test <- prop.test(x = c(104, 96), n = c(200, 200), correct = FALSE)
round(test$estimate, 2)
round(test$conf.int, 3)
round(test$p.value, 2)

# Turn the result into a plain-language sentence
ci <- round(100 * test$conf.int)
sprintf("Program students sought help more often (52%% vs. 48%%), but the difference was uncertain (95%% CI: %d to %d points).",
        ci[1], ci[2])
`, expected:""},
task:'In RStudio, make the honest version of the chart: <code>barplot(c(52, 48), ylim = c(0, 100), names.arg = c("Program", "Comparison"))</code>.',
symbols:[
[/(?<![A-Za-z\\])p(?![A-Za-z])|p_1|p_2/,'p','p: a proportion (here, the share who sought help); subscripts give the group'],
[/\\hat\{p\}/,'\\hat{p}','p-hat: the proportion observed in the sample'],
[/(?<![A-Za-z\\])X(?![A-Za-z])/,'X','X: a 0/1 variable (1 = sought help)'],
],
terms:[['Proportion','A share of a group, from 0 to 1.'],['Effect size','How big a difference or relationship is.'],['Uncertainty','How precisely an effect is estimated, shown by a CI.'],['Truncated axis','An axis that doesn\'t start at zero, which can exaggerate differences.'],['Causal language','Words like "caused" or "led to" that imply cause and effect.']],
r2:{title:'Communicating the CRMHL results: a figure, a table and plain language', data:'school_survey.csv', pkgs:['dplyr','tidyr','ggplot2'],
intro:`<p>Results only matter if people understand them. You'll produce three things a paper or a school-board briefing needs: a publication-quality figure of pre/post stigma by condition with confidence intervals, an APA-style results table, and plain-language statements of the help-seeking effect in absolute terms, relative terms and as a "number needed to treat".</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(tidyr)
library(ggplot2)
survey <- read.csv("school_survey.csv") |>
  mutate(condition = factor(condition, levels = c("control", "CRMHL")))

# 1. A figure: means and 95% CIs at pre and post, by condition
long <- survey |>
  filter(!is.na(stigma_post)) |>
  pivot_longer(c(stigma_pre, stigma_post), names_to = "time", values_to = "stigma") |>
  mutate(time = factor(time, labels = c("Pre", "Post")))
fig <- long |> group_by(condition, time) |>
  summarise(n = n(), M = mean(stigma), se = sd(stigma) / sqrt(n), .groups = "drop") |>
  mutate(lo = M - qt(.975, n - 1) * se, hi = M + qt(.975, n - 1) * se)   # t, not 1.96
ggplot(fig, aes(x = time, y = M, colour = condition, group = condition)) +
  geom_line(linewidth = 1, position = position_dodge(0.1)) +
  geom_pointrange(aes(ymin = lo, ymax = hi), position = position_dodge(0.1)) +
  scale_colour_manual(values = c(control = "grey45", CRMHL = "#c2185b")) +
  coord_cartesian(ylim = c(2, 3.5)) +
  labs(x = NULL, y = "Mental health stigma (1-5, higher = more stigma)", colour = NULL,
       title = "Stigma fell more in CRMHL schools",
       caption = "Means with 95% confidence intervals; n = 564 students in 20 schools.") +
  theme_minimal(base_size = 13) + theme(legend.position = "top")

# 2. An APA-style descriptive table
survey |>
  group_by(condition) |>
  summarise(across(c(stigma_pre, stigma_post, mhl_post, help_intent),
                   ~ sprintf("%.2f (%.2f)", mean(.x, na.rm = TRUE), sd(.x, na.rm = TRUE)))) |>
  pivot_longer(-condition, names_to = "Measure") |>
  pivot_wider(names_from = condition, values_from = value)

# 3. Help-seeking: absolute difference, relative risk, NNT
h <- survey |> filter(!is.na(sought_help)) |> group_by(condition) |>
  summarise(n = n(), p = mean(sought_help))
p_c <- h$p[h$condition == "control"]; p_t <- h$p[h$condition == "CRMHL"]
round(c(control = p_c, CRMHL = p_t,
        risk_difference = p_t - p_c, relative_risk = p_t / p_c,
        NNT = 1 / (p_t - p_c)), 2)

# 4. Plain-language sentences generated from the numbers
sprintf("In CRMHL schools, %.0f of every 100 students sought help, compared with %.0f of every 100 in comparison schools.",
        100 * p_t, 100 * p_c)
sprintf("For about every %.0f students who took part, one more student sought help than would have otherwise.",
        1 / (p_t - p_c))
`, expected2:"", plots:[],
task:'Change the figure so it shows <code>mhl_post</code> and <code>mhl_pre</code> instead of stigma, with a y-axis label and title that a school principal would understand without reading the paper.'},
practice(R,S){
 const t=R.int(0,3);
 if(t===0){const pc=R.int(10,40),pt=pc+R.int(3,20);return{q:`<p>${pt}% of program students and ${pc}% of comparison students sought help. What is the <b>relative risk</b> (program ÷ comparison)? Give two decimals.</p>`,a:+(pt/pc).toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${(pt/pc).toFixed(2)}.</b> ${pt}/${pc} = ${(pt/pc).toFixed(2)}: program students were ${(pt/pc).toFixed(2)} times as likely to seek help, a ${Math.round(100*(pt/pc-1))}% relative increase. The absolute difference is only ${pt-pc} percentage points; report both.`}}
 if(t===1){const pc=R.int(10,40),pt=pc+R.int(3,20),nnt=100/(pt-pc);return{q:`<p>${pt}% of program students and ${pc}% of comparison students sought help. What is the <b>number needed to treat</b> (NNT)? Give one decimal.</p>`,a:+nnt.toFixed(1),hint:'one decimal',tol:0.051,sol:`<b>${nnt.toFixed(1)}.</b> NNT = 1/(risk difference) = 1/(${(pt/100).toFixed(2)} − ${(pc/100).toFixed(2)}) = 1/${((pt-pc)/100).toFixed(2)} = ${nnt.toFixed(1)}. About ${Math.ceil(nnt)} students need the program for one additional student to seek help.`}}
 if(t===2){const a=R.int(2,30),b=a+R.pick([1,2,3,4,5]);return{q:`<p>A rate rises from ${a}% to ${b}%. By how many <b>percent</b> (relative change) did it rise? Give one decimal.</p>`,a:+(100*(b-a)/a).toFixed(1),hint:'one decimal',tol:0.051,sol:`<b>${(100*(b-a)/a).toFixed(1)}%.</b> (${b} − ${a})/${a} × 100 = ${(100*(b-a)/a).toFixed(1)}%. The rise is ${b-a} percentage <i>points</i>, but ${(100*(b-a)/a).toFixed(1)} <i>percent</i>. Mixing these up is one of the most common errors in reporting.`}}
 const sc=R.int(0,2),txt=['"The program had no effect on help-seeking (p = .12)."','"The program cut stigma by 40%!" (stigma fell from 2.5 to 2.4 on a 1–5 scale)','"Students in CRMHL schools reported stigma 0.42 points lower, 95% CI [0.31, 0.54], on a 1–5 scale."'],ans=[1,1,0];return{q:`<p>Is this a fair way to report the result?</p><p>${txt[sc]}</p>`,choices:['Fair','Misleading'],a:ans[sc],sol:`<b>${['Misleading','Misleading','Fair'][sc]}.</b> ${['p = .12 means the data are inconclusive, not that there is no effect. Report the estimate and its CI.','A 0.1-point drop on a 1–5 scale is a 4% change, and an invented-looking percentage on an interval scale misleads. Report the change in scale points with context.','It gives the estimate, its uncertainty and the scale, so readers can judge the size themselves.'][sc]}`};
},
chapterTitle:'Statistics in the real world: communicating, collaborating and staying honest',
chapter:`<p>Textbook problems arrive with a clean dataset and a clear question. Real ones don't. A principal asks "Is the new program working?" on a Thursday and needs an answer for Monday's board meeting. The data are a spreadsheet exported from three systems, with a column nobody can explain. This last chapter of the core modules is about doing statistics in that world.</p>

<h3>What real statistical work looks like</h3>
<p>Most of the time goes into steps that never appear in a results section: clarifying what the question really is, finding and cleaning the data (Module 0), checking that the data can answer it (Module 2), and explaining the answer to people who won't read a single formula. The analysis itself, the t-test or regression, is often the shortest step. Expect it, plan for it, and keep a script (Chapter 0.5) so every step can be rerun when the data change, because they will.</p>

<h3>Skills next to statistics</h3>
<ul><li><b>Programming and data wrangling.</b> R (or Python) plus enough SQL to pull data from databases. Cleaning and reshaping are daily tasks.</li>
<li><b>Visualization.</b> A good figure often does more than a table of coefficients; a misleading one does real harm (see below).</li>
<li><b>Domain knowledge.</b> Knowing how schools, clinics or businesses actually work tells you which variables matter, which numbers are impossible, and which confounders lurk.</li>
<li><b>Machine learning literacy.</b> Enough to know when a predictive model is appropriate, how to validate it (Chapter 8.2) and when a simple statistical model is the better tool.</li>
<li><b>Communication.</b> Turning an estimate and its uncertainty into a decision someone can make.</li></ul>

<h3>Putting the cart before the horse</h3>
<p>A common failure is starting from the data or the tool instead of the question: "We have all this data, what can AI find in it?" or "Let's build a dashboard" before anyone knows what decision it should inform. Start by asking what decision will be made, what evidence would change it, and what data could provide that evidence. Then collect or analyze accordingly. This is the "analysis driven, not data driven" idea from Chapter 2.1: data are clues, and you need a question to know which clues matter.</p>

<h3>Communicating results honestly</h3>
<p>The lab above shows how easily a graph misleads. A bar chart whose axis starts at 46% made a 4-point difference look like a doubling. A few principles:</p>
<ul><li><b>Lead with estimates and intervals, not verdicts.</b> "Help-seeking was 14 points higher in CRMHL schools (95% CI 7 to 22)" says more than "significant, p &lt; .001."</li>
<li><b>Give absolute as well as relative effects.</b> "A 58% relative increase" sounds bigger than "from 25% to 39%"; readers need both.</li>
<li><b>Show uncertainty.</b> Error bars, intervals and honest words like "compatible with" for inconclusive results.</li>
<li><b>Match your verbs to your design.</b> Randomized comparisons can say "caused" or "increased"; observational ones say "was associated with."</li>
<li><b>Know your audience.</b> A board needs the decision-relevant number and its uncertainty; a journal needs every detail needed to reproduce the analysis.</li></ul>

<h3>Incentives, politics and ethics</h3>
<p>Chapter 1.2 warned that incentives shape results. On the job you'll feel them directly: a funder hoping for good news, a supervisor who has already announced success, a deadline that rewards the first analysis that "works." Some habits help you stay honest without becoming the office scold:</p>
<ul><li>Write down the question and analysis plan before you look at the outcome, and share it.</li>
<li>Present what the data can't tell you as clearly as what they can.</li>
<li>Offer alternatives instead of a flat no: "The data can't show the program raised attendance, but here's what they do show, and here's a design that could answer the attendance question next year."</li>
<li>Keep a record of everything you ran (Chapter 9.3). If you're ever asked to report only the convenient part, that record and a calm explanation of the consequences are your strongest tools.</li></ul>
<div class="example"><b>Worked example</b>A district wants a one-line summary of the CRMHL evaluation for parents. A misleading version: "The program doubled help-seeking!" An honest version: "In schools that used the program, about 39 of every 100 students sought help during the year, compared with about 25 of every 100 in other schools. Because schools were assigned at random, this difference is likely due to the program, though the exact size is uncertain: somewhere between 7 and 22 more students per 100."</div>
<div class="summary"><b>Key points</b><ul><li>Real statistical work is mostly framing, data preparation and communication.</li><li>Start from the decision and the question, not the data or the tool.</li><li>Report estimates, intervals, absolute and relative effects, and honest graphs.</li><li>Expect pressure toward convenient answers; plan in advance, keep records and explain what the data can and can't show.</li></ul></div>`,
//@@story
story:{title:'Episode 32: The board meeting', panels:[
 {bg:'meeting', board:'CRMHL results', chars:[{who:'santos', x:85, mood:'excited', pose:'point', say:'Can I tell parents the program DOUBLED help-seeking?'},{who:'rivera', x:240, mood:'think', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Let\'s say it honestly: 39 of every 100 students versus 25 of every 100.'},{who:'santos', x:240, mood:'think', flip:true, say:'That\'s still a great story.'}]},
 {bg:'class', board:'axis starts at 0!', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'And our chart starts at zero, so the bars don\'t lie.'},{who:'amara', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'happy', pose:'wave', say:'Estimate, uncertainty, honest picture. That\'s how statistics earns trust.'}]}
]},
pictures:[
 {at:'Communicating results honestly</h3>', svg:'<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two bar charts of the same data: a truncated axis that exaggerates the gap, and a zero-based axis that shows it honestly."><rect width="320" height="170" fill="#f3f7ff"/><text x="80" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#b3261e">axis starts at 46%</text><rect x="40" y="120" width="30" height="20" fill="#2f6fe0"/><rect x="90" y="40" width="30" height="100" fill="#e8643c"/><line x1="30" y1="140" x2="130" y2="140" stroke="#333"/><text x="240" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1d7a4c">axis starts at 0</text><rect x="200" y="54" width="30" height="86" fill="#2f6fe0"/><rect x="250" y="47" width="30" height="93" fill="#e8643c"/><line x1="190" y1="140" x2="290" y2="140" stroke="#333"/><text x="80" y="158" text-anchor="middle" font-size="10">looks like 5×</text><text x="240" y="158" text-anchor="middle" font-size="10">really +4 points</text></svg>', caption:'Same numbers, two pictures. A truncated axis can turn a small gap into a dramatic one.'},
 {at:'Incentives, politics and ethics</h3>', tip:'Offer alternatives, not just "no": "The data can\'t show X, but here\'s what they do show, and how we could find out about X."'}
],
challenges:[
 {title:'Absolute and relative effects', who:'santos', mood:'think', ask:'Give me both ways of saying the help-seeking result.',
  task:'<p>Compute the difference in percentage points and the ratio of the two rates.</p>',
  starter:String.raw`
p_crmhl <- 110 / 283
p_ctrl  <- 69 / 281
absolute <- (p_crmhl - p_ctrl) * 100
relative <- p_crmhl / ___
round(c(points_higher = absolute, times_as_likely = relative), 2)
`, solution:String.raw`
p_crmhl <- 110 / 283
p_ctrl  <- 69 / 281
absolute <- (p_crmhl - p_ctrl) * 100
relative <- p_crmhl / p_ctrl
round(c(points_higher = absolute, times_as_likely = relative), 2)
`, check:String.raw`
if (!exists("relative") || abs(relative - (110/283) / (69/281)) > 1e-9) "Divide the CRMHL rate by the control rate." else TRUE
`, hint:'Divide by <code>p_ctrl</code>.', win:'14.3 points higher, or 1.58 times as likely. Report both.'},
 {title:'An honest bar chart', who:'linh', mood:'excited', ask:'Draw the help-seeking rates with error bars and a zero baseline.',
  task:'<p>Bars plus 95% Wilson intervals. Make sure the y-axis starts at 0.</p>',
  starter:String.raw`
rates <- c(CRMHL = 110 / 283, control = 69 / 281)
ci <- rbind(prop.test(110, 283, correct = FALSE)$conf.int, prop.test(69, 281, correct = FALSE)$conf.int)
mid <- barplot(rates, ylim = c(___, 0.5), col = c("#e8643c", "#2f6fe0"),
               ylab = "Share who sought help", main = "Help-seeking by condition")
arrows(mid, ci[, 1], mid, ci[, 2], angle = 90, code = 3, length = 0.08, lwd = 2)
`, solution:String.raw`
rates <- c(CRMHL = 110 / 283, control = 69 / 281)
ci <- rbind(prop.test(110, 283, correct = FALSE)$conf.int, prop.test(69, 281, correct = FALSE)$conf.int)
mid <- barplot(rates, ylim = c(0, 0.5), col = c("#e8643c", "#2f6fe0"),
               ylab = "Share who sought help", main = "Help-seeking by condition")
arrows(mid, ci[, 1], mid, ci[, 2], angle = 90, code = 3, length = 0.08, lwd = 2)
`, check:String.raw`
if (!exists("mid") || !exists("ci")) "Run the whole block with ylim starting at 0." else TRUE
`, hint:'The y-axis should start at 0.', win:'An honest picture: the gap is real, and the error bars show how sure we are.'},
 {title:'Write the sentence', who:'rivera', mood:'smile', ask:'Have R write the result sentence for the report.',
  task:'<p><code>sprintf()</code> fills numbers into a template. <code>%.1f</code> means one decimal place.</p>',
  starter:String.raw`
res <- prop.test(c(110, 69), c(283, 281), correct = FALSE)
gap <- (110/283 - 69/281) * 100
ci <- res$conf.int * 100
sentence <- sprintf("Help-seeking was %.1f points higher in CRMHL schools (95%% CI %.1f to %.1f, p = %.4f).",
                    gap, ci[1], ci[2], res$___)
sentence
`, solution:String.raw`
res <- prop.test(c(110, 69), c(283, 281), correct = FALSE)
gap <- (110/283 - 69/281) * 100
ci <- res$conf.int * 100
sentence <- sprintf("Help-seeking was %.1f points higher in CRMHL schools (95%% CI %.1f to %.1f, p = %.4f).",
                    gap, ci[1], ci[2], res$p.value)
sentence
`, check:String.raw`
if (!exists("sentence") || !grepl("14.3 points", sentence) || !grepl("p = 0.000", sentence)) "Fill in p.value." else TRUE
`, hint:'The p-value lives in <code>res$p.value</code>.', win:'A reproducible results sentence: rerun the analysis and the numbers update themselves.'}
],
//@@end
//@@comic
comic:[{"cap": "Thursday afternoon.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "worried", "pose": "phone", "say": "Is the new program working? I need an answer for Monday's board meeting!", "x": 85}, {"who": "linh", "mood": "worried", "pose": "clipboard", "say": "And the data are exported from three systems, with a column nobody can explain...", "x": 240, "flip": true}]}, {"cap": "Real statistical work.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Mostly it's clarifying the question, cleaning data, checking the data CAN answer it, and explaining the answer. The t-test is the shortest step. Keep a script: the data will change.", "x": 160}]}, {"cap": "Skills next to statistics.", "w": 2, "board": "<ul><li>Programming and data wrangling (R, some SQL)</li><li>Visualization</li><li>Domain knowledge</li><li>Machine-learning literacy</li><li>Communication</li></ul>", "bg": "#ffffff"}, {"pic": 0, "w": 2}, {"cap": "Cart before the horse.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "\"We have all this data, what can AI find?\" \"Let's build a dashboard!\"", "x": 85}, {"who": "amara", "mood": "smile", "say": "First: what decision will be made, what evidence would change it, what data could provide it?", "x": 240, "flip": true}]}, {"cap": "A real comparison.", "bg": "class", "boardText": "52% vs 48%, n = 200 each", "w": 2, "chars": [{"who": "linh", "mood": "think", "say": "Program 52%, comparison 48%. Is that a win?", "x": 160}]}, {"cap": "The SE of a difference in proportions.", "w": 2, "board": "<div class=\"math-box\">$$SE = \\sqrt{\\frac{p_1(1-p_1)}{n_1} + \\frac{p_2(1-p_2)}{n_2}} = \\sqrt{\\frac{.52 \\times .48}{200} + \\frac{.48 \\times .52}{200}} \\approx 0.050$$</div>\n<div class=\"math-box\">$$0.04 \\pm 1.96 \\times 0.050 \\Rightarrow [-0.06,\\ 0.14]$$</div>\nz, not t: the SE comes from the proportions. Variance p(1 − p) peaks at 0.5.", "bg": "#ffffff"}, {"bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Includes 0 and also effects up to 14 points. The study can't tell a modest benefit from none.", "x": 160}]}, {"bg": "class", "boardText": "axis starts at 46%", "w": 2, "sfx": "DOUBLED?!", "chars": [{"who": "mateo", "mood": "surprised", "say": "This bar chart makes 4 points look like a doubling!", "x": 160}]}, {"cap": "Communicating honestly.", "w": 2, "board": "<ul><li>Lead with the finding, in a sentence people can act on</li><li>Estimates and intervals, not verdicts</li><li>Absolute AND relative: \"25% to 39%\" beside \"58% higher\"</li><li>Bars start at zero; show the data</li><li>\"Associated with\" for observational; \"caused\" only with a design that supports it; never \"proved\"</li></ul>", "bg": "#ffffff"}, {"pic": 1, "w": 2}, {"cap": "Incentives and ethics.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "A funder hoping for good news, a deadline. Write the plan before looking, keep a record, say clearly what the data CAN'T show, and offer alternatives instead of a flat no.", "x": 160}]}, {"cap": "The one-line summary for parents.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "smile", "say": "Not \"doubled help-seeking!\"", "x": 85}, {"who": "linh", "mood": "happy", "say": "\"About 39 of every 100 students sought help in program schools vs 25 of 100 elsewhere. Schools were assigned at random, so likely due to the program: somewhere between 7 and 22 more per 100.\"", "x": 240, "flip": true}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Same numbers for every audience; different words for each.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Why should bar charts usually start at zero?',o:['It looks cleaner','Bar length represents quantity, so a cut axis distorts comparisons','Software requires it'],a:1,w:'Readers judge bars by length. Starting at 46% makes 52 look twice as large as 48.'},
 {q:'A non-significant result with a wide CI should be described as:',o:['Proof of no effect','Inconclusive: compatible with no effect and with meaningful effects','A failed study'],a:1,w:'Say what the interval includes. Absence of evidence isn\'t evidence of absence.'},
 {q:'For a correlational survey finding, which verb fits?',o:['Caused','Associated with','Proved'],a:1,w:'Observational data support association. Causal language needs a causal design (Chapter 12.4).'}],
derive:`<p><b>Where the standard error of a proportion comes from.</b> Code each student 1 if they sought help and 0 if not. A 0/1 variable with \\(P(1) = p\\) has mean \\(p\\) and variance</p>
<div class="math-box" data-say="A 0/1 variable has variance p minus p-squared, which is p times 1 minus p.">$$E[X^2] - (E[X])^2 = p - p^2 = p(1 - p)$$</div>
<p>since \\(X^2 = X\\) for 0/1 values. The sample proportion \\(\\hat{p}\\) is just the mean of these values, so by Chapter 4.3,</p>
<div class="math-box" data-say="The variance of a sample proportion is p times 1 minus p, divided by n.">$$\\text{Var}(\\hat{p}) = \\frac{p(1-p)}{n}$$</div>
<p>For a difference between two independent groups, variances add (Chapter 6.4), giving the SE in the math section. Notice the variance is largest at \\(p = 0.5\\): proportions near 50% are the hardest to pin down, which is why the 52% vs. 48% comparison is so uncertain with 200 per group.</p>`,
defend:[
{q:`Why didn't you conclude that the program has no effect?`,a:`A non-significant result means the data are compatible with no effect, not that they demonstrate it. The 95% CI for the difference ran from about −6 to 14 points, which includes meaningful benefits. The accurate conclusion is that the study is inconclusive at this sample size.`},
{q:`How did you decide how to present your results to school partners?`,a:`I led with the main finding in plain language, gave the effect size with its uncertainty, used charts that don't distort (bars starting at zero, raw data shown where possible), and matched causal language to the design. The numbers are the same for every audience; only the framing and level of detail change.`}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 10: "Statistics in the real world," "Adjacent skills to learn," "Putting the cart before the horse," "Thriving against the economics and politics" and "Be analysis driven, not data driven."',
next:['11.1 Chi-square tests for categorical data','11-1-chi-square.html']
});
