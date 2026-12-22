Lesson({
id:'8.2', level:8, topic:'Logistic regression and classification', title:'Verifying classification models',
question:'My model is 70% accurate at predicting who will seek help. Is that any good?',
intro:`<p>A logistic regression gives each student a probability. Turning probabilities into yes/no predictions requires a <b>threshold</b>, and every threshold trades one kind of mistake for another. In this lab, 300 students have a predicted probability of seeking help; about a third actually did. You'll slide the threshold and watch the confusion matrix, precision, recall and the ROC curve change.</p>`,
predict:{q:'about 68% of students don\'t seek help. A "model" that predicts "no" for everyone is 68% accurate. Is that a useful model?',options:['Yes, 68% is decent accuracy','No, it never finds a single student who seeks help'],answer:1,
 go:'Drag the threshold from 0.9 down to 0.1. Watch which counts in the confusion matrix move, and the point travel along the ROC curve.',
 reveal:'Accuracy hides the two kinds of error. Predicting "no" for everyone has 0% recall: it misses every student it was meant to find. Lowering the threshold catches more true help-seekers (higher recall) at the cost of more false alarms (lower precision). The ROC curve shows the whole trade-off at once.'},
lab(el,A){
 const st=A.state; st.th=st.th??0.5; const r=A.S.rng(88), pts=[];
 for(let i=0;i<300;i++){const y=r()<0.32?1:0,lin=-0.9+(y?1.1:-0.15)+A.S.rnorm(r,0,0.9);pts.push({y,p:1/(1+Math.exp(-lin))})}
 const svg=A.svg(el,480,'Predicted probabilities for students who did and did not seek help, with the threshold, and the ROC curve');
 const set=A.stats(el,[{id:'cm',label:'TP · FP · FN · TN'},{id:'acc',label:'Accuracy'},{id:'pre',label:'Precision',color:'var(--a)'},{id:'rec',label:'Recall (sensitivity)',color:'var(--b)'},{id:'fpr',label:'False-positive rate',color:'var(--bad)'}]);
 const roc=[];for(let t=1;t>=0;t-=0.01){const tp=pts.filter(q=>q.y&&q.p>=t).length,fp=pts.filter(q=>!q.y&&q.p>=t).length,P=pts.filter(q=>q.y).length;roc.push([fp/(300-P),tp/P])}
 let auc=0;const pos=pts.filter(q=>q.y),neg=pts.filter(q=>!q.y);pos.forEach(a=>neg.forEach(b=>{auc+=a.p>b.p?1:a.p===b.p?0.5:0}));auc/=pos.length*neg.length;
 const draw=w=>{const x=A.D.scale(0,1,24,w-14);
  let h=A.D.axis(x,0,1,0.2,212,w,'Predicted probability')+A.D.vline(x(st.th),10,210,'var(--ink)','threshold',false,10);
  const rr=A.S.rng(5);pts.forEach(q=>{const yy=q.y?30+rr()*70:120+rr()*70,pred=q.p>=st.th;h+=`<circle cx="${x(q.p)}" cy="${yy}" r="3.2" fill="${q.y?'var(--b)':'var(--mute)'}" opacity="${pred?1:.35}"/>`});
  h+=`<text x="26" y="24" font-size="11" fill="var(--b)">sought help</text><text x="26" y="204" font-size="11" fill="var(--mute)">did not</text>`;
  const rs=Math.min(170,w-80),R0=(w-rs)/2+10,rx=v=>R0+v*rs,ry=v=>455-v*rs;
  h+=`<rect x="${R0}" y="${455-rs}" width="${rs}" height="${rs}" fill="none" stroke="var(--line)"/><line x1="${rx(0)}" y1="${ry(0)}" x2="${rx(1)}" y2="${ry(1)}" stroke="var(--line)" stroke-dasharray="4 4"/>`;
  h+=`<path d="M${roc.map(q=>rx(q[0])+','+ry(q[1])).join(' L')}" fill="none" stroke="var(--a)" stroke-width="2.5"/>`;
  const tp=pts.filter(q=>q.y&&q.p>=st.th).length,fp=pts.filter(q=>!q.y&&q.p>=st.th).length;h+=`<circle cx="${rx(fp/neg.length)}" cy="${ry(tp/pos.length)}" r="6" fill="var(--ink)"/>`;
  h+=`<text x="${w/2}" y="${455-rs-10}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">ROC curve, AUC = ${auc.toFixed(2)}</text><text x="${R0+rs/2}" y="472" text-anchor="middle" font-size="11" fill="var(--mute)">false-positive rate →</text><text x="${R0-6}" y="${455-rs/2}" text-anchor="end" font-size="11" fill="var(--mute)">recall ↑</text>`;
  svg.innerHTML=h;};
 const re=A.resize(svg,draw);
 const upd=()=>{const tp=pts.filter(q=>q.y&&q.p>=st.th).length,fp=pts.filter(q=>!q.y&&q.p>=st.th).length,fn=pos.length-tp,tn=neg.length-fp;
  set('cm',`${tp} · ${fp} · ${fn} · ${tn}`);set('acc',((tp+tn)/300).toFixed(3));set('pre',tp+fp?(tp/(tp+fp)).toFixed(3):'–');set('rec',(tp/pos.length).toFixed(3));set('fpr',(fp/neg.length).toFixed(3));re();
  st.lo=st.lo||st.th<=0.25;st.hi=st.hi||st.th>=0.7;A.save();if(st.lo&&st.hi)A.done();};
 A.slider(el,{id:'th',label:'Threshold for predicting "will seek help"',min:0.02,max:0.98,step:0.01,value:st.th,fmt:v=>v.toFixed(2),on:v=>{st.th=v;upd()}});
 upd();
},
mathTitle:'The confusion matrix and the metrics built from it',
math:`<p>Each prediction is right or wrong in one of two ways:</p>
<table><tr><th></th><th>Predicted yes</th><th>Predicted no</th></tr><tr><th>Actually yes</th><td>True positive (TP)</td><td>False negative (FN): a missed alarm</td></tr><tr><th>Actually no</th><td>False positive (FP): a false alarm</td><td>True negative (TN)</td></tr></table>
<div class="math-box" data-say="Accuracy is the share of all predictions that are correct.">$$\\text{accuracy} = \\frac{TP + TN}{TP + FP + FN + TN}$$</div>
<div class="math-box" data-say="Precision is the share of predicted yeses that are truly yes. Recall, or sensitivity, is the share of true yeses the model catches.">$$\\text{precision} = \\frac{TP}{TP + FP} \\qquad \\text{recall} = \\frac{TP}{TP + FN}$$</div>
<div class="math-box" data-say="Specificity is the share of true noes correctly predicted no. The false-positive rate is one minus specificity. F1 is the harmonic mean of precision and recall.">$$\\text{specificity} = \\frac{TN}{TN + FP} \\qquad \\text{FPR} = 1 - \\text{specificity} \\qquad F_1 = \\frac{2\\cdot\\text{precision}\\cdot\\text{recall}}{\\text{precision} + \\text{recall}}$$</div>
<p>A false positive is the classification version of a Type I error and a false negative of a Type II error (Chapter 6.5).</p>
<h3>ROC curves and AUC</h3>
<p>Each threshold gives one (FPR, recall) pair. Plotting them for every threshold traces the <b>ROC curve</b>. A useless model follows the diagonal; a perfect one hugs the top-left corner. The <b>area under the curve</b> (AUC) summarizes it: 0.5 is guessing, 1 is perfect. AUC has a neat meaning: the probability that a randomly chosen student who sought help gets a higher predicted probability than a randomly chosen student who didn't.</p>`,
derive:`<p><b>Why AUC is a ranking probability.</b> Sort the \\(n_1\\) positives and \\(n_0\\) negatives by predicted probability. Each step of the ROC curve moves up \\(1/n_1\\) when the threshold passes a positive and right \\(1/n_0\\) when it passes a negative. Each rightward step at height \\(y\\) adds a strip of area \\(y/n_0\\), and \\(y\\) at that moment is the share of positives ranked above that negative. So</p>
<div class="math-box" data-say="AUC equals the average, over all negatives, of the share of positives scored higher than that negative, which is the probability a random positive outranks a random negative.">$$\\text{AUC} = \\frac{1}{n_0}\\sum_{j \\in \\text{neg}} \\frac{\\#\\{i \\in \\text{pos}: \\hat{p}_i > \\hat{p}_j\\}}{n_1} = P(\\hat{p}_{\\text{pos}} > \\hat{p}_{\\text{neg}})$$</div>
<p>(Ties count one half.) This is the same quantity as the Mann–Whitney statistic divided by \\(n_0 n_1\\), which is how the R lab computes it without extra packages.</p>
<p><b>Why accuracy misleads with unequal classes.</b> If a fraction \\(\\pi\\) are positive, the always-"no" model has accuracy \\(1-\\pi\\), recall 0 and an AUC of 0.5. With \\(\\pi = 0.32\\), that's 68% accuracy from a model that knows nothing. Accuracy only means something compared with this baseline.</p>`,
r:{code:String.raw`
# Observed outcomes and a model's predicted probabilities for 12 students
y <- c(1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0)
p <- c(0.71, 0.20, 0.35, 0.55, 0.62, 0.28, 0.15, 0.40, 0.81, 0.33, 0.12, 0.47)

metrics <- function(threshold) {
  pred <- as.integer(p >= threshold)
  TP <- sum(pred == 1 & y == 1); FP <- sum(pred == 1 & y == 0)
  FN <- sum(pred == 0 & y == 1); TN <- sum(pred == 0 & y == 0)
  c(threshold = threshold, TP = TP, FP = FP, FN = FN, TN = TN,
    accuracy = (TP + TN) / length(y), precision = TP / (TP + FP), recall = TP / (TP + FN))
}
round(rbind(metrics(0.5), metrics(0.3)), 3)

# AUC: the share of (yes, no) pairs ranked correctly
pos <- p[y == 1]; neg <- p[y == 0]
mean(outer(pos, neg, ">") + 0.5 * outer(pos, neg, "=="))
`, expected:""},
task:'Add <code>metrics(0.7)</code> to the table. Which threshold would you choose if missing a student who needs help is much worse than a false alarm?',
terms:[['Classification','Predicting a category (yes/no) rather than a number.'],['Threshold','The probability above which the model predicts "yes."'],['Confusion matrix','A table of true positives, false positives, false negatives and true negatives.'],['Precision','Of the students predicted "yes," the share who really are.'],['Recall (sensitivity)','Of the students who really are "yes," the share the model catches.'],['ROC curve and AUC','The recall vs. false-positive trade-off across all thresholds, and the area under it.'],['Train/test split','Fitting on part of the data and evaluating on the held-out rest.']],
r2:{title:'Can baseline data flag who will seek help?', data:'school_survey.csv', pkgs:['dplyr','ggplot2'],
intro:`<p>A school might want to identify, at the start of the year, students likely to seek help. You'll fit a logistic regression on a random two-thirds of the CRMHL sample, evaluate it on the held-out third with a confusion matrix at two thresholds, compute the AUC, draw the ROC curve, and finish with 5-fold cross-validation.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(ggplot2)
survey <- read.csv("school_survey.csv")
d <- survey |> filter(!is.na(sought_help)) |>
  select(sought_help, condition, stigma_pre, mhl_pre, family_support, first_gen, grade)
mean(d$sought_help)          # the base rate: about 32% sought help

# 1. Train/test split
set.seed(21)
train_rows <- sample(nrow(d), round(2 / 3 * nrow(d)))
train <- d[train_rows, ]; test <- d[-train_rows, ]
fit <- glm(sought_help ~ ., family = binomial, data = train)
p_test <- predict(fit, newdata = test, type = "response")

# 2. Confusion matrices on the test set
conf <- function(th) table(observed = test$sought_help, predicted = factor(as.integer(p_test >= th), levels = 0:1))
conf(0.5)
conf(0.3)
rates <- function(th) { m <- conf(th); c(threshold = th,
  accuracy = sum(diag(m)) / sum(m), precision = m[2, 2] / sum(m[, 2]),
  recall = m[2, 2] / sum(m[2, ]), false_pos_rate = m[1, 2] / sum(m[1, ])) }
round(rbind(rates(0.5), rates(0.3), always_no = c(NA, 1 - mean(test$sought_help), NA, 0, 0)), 3)

# 3. AUC by the ranking definition
pos <- p_test[test$sought_help == 1]; neg <- p_test[test$sought_help == 0]
auc <- mean(outer(pos, neg, ">") + 0.5 * outer(pos, neg, "=="))
round(auc, 3)

# 4. ROC curve
ths <- sort(unique(c(0, p_test, 1)), decreasing = TRUE)
roc <- data.frame(fpr = sapply(ths, function(t) mean(neg >= t)),
                  tpr = sapply(ths, function(t) mean(pos >= t)))
ggplot(roc, aes(fpr, tpr)) +
  geom_abline(linetype = 2, colour = "grey50") +
  geom_step(colour = "#5f8a1f", linewidth = 1.2) +
  coord_equal() +
  labs(x = "False-positive rate", y = "Recall (true-positive rate)",
       title = paste0("ROC curve on held-out students, AUC = ", round(auc, 2))) +
  theme_minimal()

# 5. 5-fold cross-validation of the AUC
folds <- sample(rep(1:5, length.out = nrow(d)))
cv_auc <- sapply(1:5, function(k) {
  m <- glm(sought_help ~ ., family = binomial, data = d[folds != k, ])
  pk <- predict(m, newdata = d[folds == k, ], type = "response"); yk <- d$sought_help[folds == k]
  mean(outer(pk[yk == 1], pk[yk == 0], ">"))
})
round(c(cv_auc, mean = mean(cv_auc)), 3)
`, expected2:"", plots:[],
task:'Drop <code>condition</code> from the model (use <code>sought_help ~ . - condition</code>). How much does the AUC fall? What does that say about which variable carries the predictive information?'},
practice(R,S){
 const t=R.int(0,2);const TP=R.int(10,60),FP=R.int(5,50),FN=R.int(5,50),TN=R.int(80,200);
 const tab=`<table><tr><th></th><th>Predicted yes</th><th>Predicted no</th></tr><tr><th>Actually yes</th><td>${TP}</td><td>${FN}</td></tr><tr><th>Actually no</th><td>${FP}</td><td>${TN}</td></tr></table>`;
 if(t===0){const v=TP/(TP+FP);return{q:`${tab}<p>What is the precision? Three decimals.</p>`,a:+v.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> TP/(TP + FP) = ${TP}/${TP+FP}.`}}
 if(t===1){const v=TP/(TP+FN);return{q:`${tab}<p>What is the recall (sensitivity)? Three decimals.</p>`,a:+v.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> TP/(TP + FN) = ${TP}/${TP+FN}.`}}
 const v=(TP+TN)/(TP+FP+FN+TN),base=Math.max(TP+FN,FP+TN)/(TP+FP+FN+TN);return{q:`${tab}<p>What is the accuracy? Three decimals. (Compare it with always predicting the larger class.)</p>`,a:+v.toFixed(3),tol:0.0015,hint:'three decimals',sol:`<b>${v.toFixed(3)}.</b> (TP + TN)/total = ${TP+TN}/${TP+FP+FN+TN}. Always predicting the larger class would score ${base.toFixed(3)}.`};
},
chapterTitle:'Verifying classification models',
chapter:`<p>Chapter 8.1 fit a logistic regression that gives each student a probability of seeking help. If a school wants to use such a model, say to offer early check-ins to students likely to need them, two questions follow: how should probabilities become decisions, and how good are those decisions on students the model hasn't seen?</p>

<h3>Two ways to be wrong</h3>
<p>Imagine a vendor sells a wolf alarm for a sheep field and advertises 98% accuracy. Before buying, ask how it can be wrong. It can sound when there's no wolf: a <b>false positive</b>, a false alarm. Or it can stay silent when a wolf is there: a <b>false negative</b>, a missed alarm. These rarely cost the same. Too many false alarms and you stop listening; one missed wolf costs sheep. Which error you can tolerate shapes how you set the system.</p>
<p>For a help-seeking model, a false positive means a counselor checks in with a student who didn't need it (a small cost). A false negative means a student who will struggle gets no early contact (possibly a big cost). That suggests favoring fewer false negatives.</p>

<h3>The confusion matrix: why accuracy misleads</h3>
<p>Ask the vendor how the 98% was measured. If wolves appeared on only 2 of 100 days, an alarm that <i>never</i> sounds is also 98% accurate. Accuracy is dominated by the common class. In the CRMHL sample, 68% of students didn't seek help, so the "always no" model scores 68% while finding nobody. The <b>confusion matrix</b> breaks accuracy into its four cells so you can see what's really happening. From it come <b>precision</b> (when the model says yes, how often is it right?) and <b>recall</b> (of those who truly are yes, how many does it catch?).</p>

<h3>Thresholds and trade-offs</h3>
<p>The usual threshold of 0.5 is arbitrary. Lowering it to 0.3 flags more students: recall rises (fewer missed alarms) and precision falls (more false alarms). Raising it does the reverse. There's no free lunch; the right threshold depends on the costs of each error. The <b>ROC curve</b> shows every possible trade-off at once, and its <b>AUC</b> summarizes how well the model ranks students regardless of threshold.</p>
<div class="example"><b>Worked example</b>In the R lab, a model using condition and baseline measures is fit on two-thirds of the sample and tested on the other third. At a 0.5 threshold it flags few students and catches under 10% of those who sought help; its accuracy (65%) is actually <i>below</i> the always-"no" baseline (72% in this test set). At 0.3 it catches more than half of the help-seekers, at the cost of flagging over half of the others. Its AUC on the held-out third is only 0.53, and 5-fold cross-validation averages 0.60. Baseline survey data rank students only a little better than chance, an honest and useful finding: these variables can't reliably identify who will seek help.</div>

<h3>Validate on data the model hasn't seen</h3>
<p>Any model can memorize its training data. What matters is performance on new students. That's why the R lab uses a <b>train/test split</b>: fit on one part, evaluate on the rest. <b>Cross-validation</b> repeats this with different held-out folds and averages the results. Machine learning practitioners rely on these checks because they work for any model, however complicated; statisticians use them alongside the coefficient interpretations of Chapter 8.1.</p>
<div class="note"><b>Fairness check.</b> A model can be accurate overall and still miss one group far more often, for example students from a language group underrepresented in the training data. Before using any model for decisions about people, compare recall and false-positive rates across groups.</div>
<div class="summary"><b>Key points</b><ul><li>False positives (false alarms) and false negatives (missed alarms) usually have different costs.</li><li>Accuracy can look high while the model is useless; compare it with the always-majority baseline.</li><li>Precision and recall trade off as the threshold moves; choose it from the costs.</li><li>ROC curves and AUC summarize ranking quality across all thresholds.</li><li>Always evaluate on held-out data: train/test splits or cross-validation.</li></ul></div>`,
//@@story
story:{title:'Episode 28: The early-warning model', panels:[
 {bg:'meeting', board:'Model accuracy: 70%', chars:[{who:'santos', x:85, mood:'excited', pose:'point', say:'Seventy percent accurate! Let\'s use it to flag students.'},{who:'linh', x:240, mood:'think', flip:true}]},
 {bg:'class', board:'always say "no": 68% accurate', chars:[{who:'linh', x:85, mood:'surprised', pose:'point', say:'A model that ALWAYS says "no" gets 68%!'},{who:'mateo', x:240, mood:'surprised', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'think', say:'Missing a struggling student is worse than an extra check-in. Let\'s lower the threshold.'},{who:'amara', x:240, mood:'smile', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Accuracy hides two kinds of mistakes. Look at the whole confusion matrix.'}]}
]},
pictures:[
 {at:'Two ways to be wrong</h3>', panel:{bg:'#eaf4e4', alt:'A sheep field with a wolf alarm that rings when there is no wolf, and stays quiet when there is one.', prop:'<rect x="200" y="60" width="40" height="70" rx="6" fill="#adb5bd"/><circle cx="220" cy="80" r="12" fill="#e63946"/><path d="M200,70 q-14,10 0,20 M240,70 q14,10 0,20" stroke="#e63946" stroke-width="3" fill="none"/><ellipse cx="270" cy="190" rx="22" ry="14" fill="#fff" stroke="#999"/><circle cx="290" cy="182" r="7" fill="#555"/><ellipse cx="200" cy="200" rx="20" ry="13" fill="#fff" stroke="#999"/><circle cx="182" cy="193" r="6" fill="#555"/>', chars:[{who:'mateo', x:70, mood:'surprised', say:'It rang, but there\'s no wolf! A false positive.', bx:110}]}, caption:'False alarms (false positives) and missed alarms (false negatives) rarely cost the same.'},
 {at:'Thresholds and trade-offs</h3>', tip:'Lower the threshold: catch more real cases (recall up), but raise more false alarms (precision down).'}
],
challenges:[
 {title:'Build a confusion matrix', who:'linh', mood:'excited', ask:'Fit the model and cross-tabulate predictions with reality.',
  task:'<p>Predict "yes" when the probability is at least 0.3, then make the table.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- na.omit(survey[, c("sought_help", "condition", "stigma_pre", "family_support")])
fit <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = d)
p <- predict(fit, type = "response")
pred <- as.integer(p >= ___)
cm <- table(observed = d$sought_help, predicted = pred)
cm
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- na.omit(survey[, c("sought_help", "condition", "stigma_pre", "family_support")])
fit <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = d)
p <- predict(fit, type = "response")
pred <- as.integer(p >= 0.3)
cm <- table(observed = d$sought_help, predicted = pred)
cm
`, check:String.raw`
if (!exists("pred") || !exists("p") || !identical(pred, as.integer(p >= 0.3))) "Use a threshold of 0.3." else TRUE
`, hint:'The threshold is 0.3.', win:'Rows are reality, columns are predictions. The off-diagonal cells are the mistakes.'},
 {title:'Precision and recall', who:'rivera', mood:'think', ask:'Of the students we flag, how many really seek help? And how many do we catch?',
  task:'<p>Precision = TP / (TP + FP). Recall = TP / (TP + FN). Fill in the recall denominator.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- na.omit(survey[, c("sought_help", "condition", "stigma_pre", "family_support")])
fit <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = d)
pred <- as.integer(predict(fit, type = "response") >= 0.3)
TP <- sum(pred == 1 & d$sought_help == 1); FP <- sum(pred == 1 & d$sought_help == 0)
FN <- sum(pred == 0 & d$sought_help == 1)
precision <- TP / (TP + FP)
recall <- TP / (TP + ___)
round(c(precision = precision, recall = recall), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- na.omit(survey[, c("sought_help", "condition", "stigma_pre", "family_support")])
fit <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = d)
pred <- as.integer(predict(fit, type = "response") >= 0.3)
TP <- sum(pred == 1 & d$sought_help == 1); FP <- sum(pred == 1 & d$sought_help == 0)
FN <- sum(pred == 0 & d$sought_help == 1)
precision <- TP / (TP + FP)
recall <- TP / (TP + FN)
round(c(precision = precision, recall = recall), 3)
`, check:String.raw`
if (!exists("recall") || length(recall) != 1 || abs(recall - TP / (TP + FN)) > 1e-12) "Recall divides by everyone who truly sought help: TP + FN." else TRUE
`, hint:'Everyone who really sought help: caught (TP) plus missed (FN).', win:'Now you can see both kinds of performance instead of one blurry accuracy number.'},
 {title:'Move the threshold', who:'mateo', mood:'think', ask:'What happens to recall as the threshold drops?',
  task:'<p>Compute recall for thresholds 0.5, 0.4, 0.3 and 0.2 in one go with <code>sapply()</code>.</p>',
  starter:String.raw`
survey <- read.csv("school_survey.csv")
d <- na.omit(survey[, c("sought_help", "condition", "stigma_pre", "family_support")])
fit <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = d)
p <- predict(fit, type = "response")
ths <- c(0.5, 0.4, 0.3, ___)
recalls <- sapply(ths, function(t) mean(p[d$sought_help == 1] >= t))
round(rbind(threshold = ths, recall = recalls), 3)
`, solution:String.raw`
survey <- read.csv("school_survey.csv")
d <- na.omit(survey[, c("sought_help", "condition", "stigma_pre", "family_support")])
fit <- glm(sought_help ~ condition + stigma_pre + family_support, family = binomial, data = d)
p <- predict(fit, type = "response")
ths <- c(0.5, 0.4, 0.3, 0.2)
recalls <- sapply(ths, function(t) mean(p[d$sought_help == 1] >= t))
round(rbind(threshold = ths, recall = recalls), 3)
`, check:String.raw`
if (!exists("recalls") || length(recalls) != 4 || is.unsorted(recalls)) "Add 0.2 as the fourth threshold." else TRUE
`, hint:'The missing threshold is 0.2.', win:'Recall climbs as the threshold drops. The price is more false alarms.'}
],
//@@end
//@@comic
comic:[{"cap": "The district wants to use the model to offer early check-ins.", "bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "How do probabilities become decisions? And are the decisions any good?", "x": 160}]}, {"cap": "A tale: the wolf alarm.", "bg": "hall", "w": 2, "chars": [{"who": "mateo", "mood": "think", "say": "A vendor sells a wolf alarm for a sheep field: \"98% accurate!\"", "x": 85}, {"who": "amara", "mood": "smile", "say": "Ask how it can be wrong. Sounding with no wolf: a false positive. Silent with a wolf: a false negative.", "x": 240, "flip": true}]}, {"pic": 0, "w": 2}, {"cap": "The confusion matrix.", "w": 2, "board": "<table class=\"mtable\"><tr><th></th><th>Predicted yes</th><th>Predicted no</th></tr><tr><th>Actually yes</th><td>TP</td><td>FN (missed alarm)</td></tr><tr><th>Actually no</th><td>FP (false alarm)</td><td>TN</td></tr></table>\nFP is a Type I error; FN is a Type II error.", "bg": "#ffffff"}, {"cap": "The metrics.", "w": 2, "board": "<div class=\"math-box\">$$\\text{accuracy} = \\frac{TP + TN}{\\text{all}} \\qquad \\text{precision} = \\frac{TP}{TP + FP} \\qquad \\text{recall} = \\frac{TP}{TP + FN}$$</div>\n<div class=\"math-box\">$$\\text{specificity} = \\frac{TN}{TN + FP} \\qquad F_1 = \\frac{2\\cdot\\text{precision}\\cdot\\text{recall}}{\\text{precision} + \\text{recall}}$$</div>", "bg": "#ffffff"}, {"bg": "hall", "w": 1, "chars": [{"who": "mateo", "mood": "surprised", "say": "Wolves on 2 days of 100? \"Never sound\" is 98% accurate!", "x": 160}]}, {"bg": "hall", "w": 1, "chars": [{"who": "linh", "mood": "think", "say": "And \"always no\" scores 68% on our help-seeking data while finding nobody.", "x": 160}]}, {"cap": "Costs decide.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "think", "say": "A false positive: a counselor checks in with a student who's fine. Small cost. A false negative: a struggling student gets no contact. Big cost.", "x": 160}]}, {"cap": "Moving the threshold.", "bg": "class", "boardText": "threshold 0.5 → 0.3", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Lower it and recall rises (fewer misses), precision falls (more false alarms). No free lunch.", "x": 160}]}, {"cap": "ROC curve and AUC.", "w": 2, "board": "<p>Plot recall against FPR = 1 − specificity for every threshold. Diagonal = guessing; top-left = perfect. AUC: 0.5 guessing, 1 perfect.\n<div class=\"math-box\">$$\\text{AUC} = P(\\hat{p}_{\\text{pos}} > \\hat{p}_{\\text{neg}})$$</div>\nThe chance a random help-seeker outranks a random non-seeker (the Mann–Whitney statistic ÷ n₀n₁).</p>", "bg": "#ffffff"}, {"cap": "Our model on held-out students.", "bg": "class", "w": 2, "chars": [{"who": "amara", "mood": "worried", "say": "At 0.5 it catches under 10% of help-seekers, and its 65% accuracy is below the always-\"no\" 72%.", "x": 85}, {"who": "linh", "mood": "think", "say": "At 0.3 it catches over half, flagging over half the others. Test AUC 0.53; 5-fold CV 0.60. Barely better than chance.", "x": 240, "flip": true}]}, {"bg": "meeting", "w": 2, "chars": [{"who": "santos", "mood": "think", "say": "So baseline surveys can't reliably tell us who will seek help.", "x": 85}, {"who": "rivera", "mood": "smile", "say": "An honest and useful finding!", "x": 240, "flip": true}]}, {"pic": 1, "w": 2}, {"cap": "Fairness check.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "worried", "say": "A model can be accurate overall and miss one group far more often. Compare recall and false-positive rates across groups before using it on people.", "x": 160}]}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Compare with the baseline, pick thresholds from costs, and always test on unseen data!", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'Lowering the threshold usually:',o:['Raises recall and lowers precision','Raises both','Lowers both'],a:0,w:'More students are flagged: more true and more false positives.'},
 {q:'An AUC of 0.5 means:',o:['Perfect ranking','No better than random ranking','50% accuracy'],a:1,w:'The model is as likely to rank a negative above a positive as the reverse.'},
 {q:'Why test a classifier on held-out data?',o:['To make it run faster','Because training-data performance overstates how it will do on new cases','It is required for AUC'],a:1,w:'Models fit their own sample\'s noise.'}],
defend:[
{q:'Your model is 70% accurate. Is it useful?',a:'Accuracy alone can\'t tell me: 68% of students don\'t seek help, so always predicting "no" scores 68%. I\'d report precision, recall and AUC on held-out data, and compare them with that baseline.'},
{q:'Why did you choose a threshold of 0.3 instead of 0.5?',a:'Missing a student who needs help costs more than an extra check-in, so I prioritized recall. At 0.3 the model catches more than half of help-seekers on the test set; the cost is many false alarms, so I\'d only use it for low-cost actions like a friendly check-in, and I\'d report that its AUC is close to chance.'}],
read:'Nield, <i>Grokking Statistics</i>, Chapter 8: "Verifying classification models," "False positives and false negatives," "Confusion matrices," "Precision and recall" and "Validation in practice."',
next:['9.1 Confounding variables','9-1-confounding.html']
});
