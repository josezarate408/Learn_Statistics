const fs=require('fs');
const need={
'0-1-r-objects':['console','script','assign','<-','numeric','character','logical','function','argument','comment','help','class('],
'0-2-vectors':['c(','index','logical','na.rm','NA','seq(','rep(','length','vectorized','ifelse','factor','pipe'],
'0-3-data-frames':['data frame','read.csv','str(','head(','$','filter','select','mutate','group_by','summari','arrange','long','wide','join'],
'0-4-errors-help-packages':['error','warning','message','install.packages','library(','?','traceback','typo','search'],
'0-5-first-script':['script','comment','seed','project','relative','path','Quarto','reproduc','sessionInfo','raw'],
'0-6-cleaning-in-r':['duplicate','missing','reverse','codebook','type','outlier','join','validate','recode','careless'],
'0-7-data-quality':['range check','outlier','z-score','IQR','MCAR','MAR','MNAR','listwise','attrition','sensitivity'],
'1-1-what-statistics-does':['descriptive','inferential','sample','population','parameter','statistic','model','overfit','variable','observational','experiment'],
'1-2-noise-incentives':['incentive','publication bias','file drawer','winner','machine learning','odds','noise','replication'],
'2-1-data':['nominal','ordinal','interval','ratio','discrete','continuous','categorical','Likert','structured','unstructured'],
'2-2-samples-populations':['population','sample','census','random','bias','self-selection','convenience','stratified','cluster','systematic','sampling frame','nonresponse'],
'2-3-center':['mean','median','mode','weighted','percentile','quartile','outlier','skew','trimmed','robust'],
'2-4-spread':['range','variance','standard deviation','n − 1','degrees of freedom','IQR','MAD','coefficient of variation','skew','kurtosis'],
'2-5-describing-data':['histogram','bin','box plot','bar','scatter','skew','bimodal','summary','violin','table','misleading'],
'3-1-probability':['probability','complement','addition rule','multiplication','conditional','independent','mutually exclusive','Bayes','base rate','odds','sensitivity','specificity'],
'3-2-discrete-distributions':['random variable','Bernoulli','binomial','Poisson','expected value','variance','pmf','cumulative','overdispersion','geometric'],
'3-3-beta-exponential':['density','area','CDF','uniform','beta','exponential','likelihood','memoryless'],
'3-4-monte-carlo':['simulation','seed','replicate','sampling distribution','Monte Carlo','data-generating','bootstrap','permutation'],
'4-1-normal':['normal','bell','mean','standard deviation','pnorm','qnorm','dnorm','Q-Q','standard normal','percentile'],
'4-2-empirical-chebyshev':['68','95','99.7','Chebyshev','skew','outlier'],
'4-3-clt':['sampling distribution','standard error','central limit','law of large numbers','unbiased','finite population','n ≥ 30','√n'],
'4-4-z-scores-log-normal':['z-score','standardiz','linear transformation','log','log-normal','centering','percentile','skew'],
'5-1-ci-means':['confidence interval','margin of error','critical value','coverage','width','sample size','bootstrap','interpret'],
'5-2-t-distribution':['t-distribution','degrees of freedom','heavier tails','Gosset','qt(','normality','robust'],
'5-3-ci-proportions':['proportion','standard error','Wald','Wilson','sample size','margin','exact','Clopper'],
'6-1-p-values':['null hypothesis','alternative','test statistic','p-value','significance level','reject','permutation','misinterpret','statistical significance','practical'],
'6-2-tails':['one-tailed','two-tailed','critical value','one-sample','direction','preregist'],
'6-3-testing-proportions':['one proportion','two proportions','pooled','chi-square','exact','binom.test','fisher'],
'6-4-independent-samples':['independent','paired','Welch','pooled','Cohen','effect size','assumption','Wilcoxon','equal variance'],
'6-5-errors':['Type I','Type II','power','Bonferroni','Holm','false discovery','familywise','trade-off'],
'7-1-correlation':['covariance','Pearson','Spearman','r²','causation','outlier','Fisher','restriction of range','Simpson','scatter'],
'7-2-linear-regression':['least squares','slope','intercept','residual','R²','multiple regression','dummy','interaction','assumption','prediction'],
'7-3-evaluating-regression':['residual plot','leverage','Cook','multicollinearity','VIF','AIC','BIC','cross-validation','overfit','prediction interval','heteroscedastic','transformation'],
'8-1-logistic':['odds','log-odds','logit','odds ratio','maximum likelihood','predicted probabilit','risk ratio','calibration','Poisson'],
'8-2-classification':['confusion matrix','accuracy','precision','recall','specificity','threshold','ROC','AUC','F1','imbalance','cross-validation'],
'9-1-confounding':['confounder','omitted','randomiz','adjust','spurious','reverse causation','mediator','collider'],
'9-2-data-bias':['selection bias','survivorship','recall bias','extrapolat','drift','regression to the mean','measurement'],
'9-3-p-hacking':['p-hacking','forking paths','HARKing','optional stopping','preregist','multiple','replication','Texas'],
'10-1-real-world':['question','communicat','graph','ethic','report','effect size','uncertainty'],
'11-1-chi-square':['goodness of fit','independence','expected','Cramér','residual','Fisher','McNemar','assumption'],
'11-2-normality-rank-tests':['skewness','kurtosis','Q-Q','Shapiro','Wilcoxon','Mann','signed-rank','Kruskal','transform'],
'11-3-anova':['between','within','F ratio','eta','Tukey','post hoc','contrast','assumption','Levene','Welch','Kruskal'],
'11-4-factorial-anova':['main effect','interaction','simple effect','contrast','Type I','Type II','Type III','unbalanced'],
'11-5-repeated-measures':['within-subject','sphericity','Greenhouse','Friedman','mixed','paired'],
'11-6-resampling':['permutation','bootstrap','percentile','BCa','exchangeab','cluster'],
'11-7-power':['power','effect size','sample size','alpha','design effect','ICC','simulation','Type M'],
'12-1-multilevel':['random intercept','random slope','ICC','design effect','shrinkage','fixed effect','centering','lmer'],
'12-2-missing-data':['MCAR','MAR','MNAR','multiple imputation','Rubin','FIML','listwise','sensitivity'],
'12-3-measurement-sem':['reliability','alpha','omega','validity','factor analysis','CFA','invariance','SEM','mediation','fit'],
'12-4-causal':['potential outcome','counterfactual','randomiz','DAG','confounder','collider','propensity','backdoor','difference-in-differences','instrumental','regression discontinuity'],
'12-5-bayesian':['prior','likelihood','posterior','credible','conjugate','Bayes factor','MCMC','sensitivity'],
};
const rows=[];
for(const f of fs.readdirSync('/tmp/src2').sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))){let L;global.Lesson=x=>L=x;global.window={};eval(fs.readFileSync('/tmp/src2/'+f,'utf8'));
 const id=f.replace('.js','');const T=((L.chapter||'')+(L.math||'')+(L.derive||'')+(L.terms||[]).flat().join(' ')).replace(/<[^>]+>/g,' ');
 const w=(L.chapter||'').replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
 const miss=(need[id]||[]).filter(k=>!T.toLowerCase().includes(k.toLowerCase()));
 const ex=((L.chapter||'').match(/class="example"/g)||[]).length;
 const pics=(L.pictures||[]).length, tips=(L.pictures||[]).filter(p=>p.tip).length;
 rows.push(`${L.id.padEnd(5)} ${String(w).padStart(5)}w ex${ex} pics${pics}(tips${tips}) missing: ${miss.join(', ')||'-'}`)}
console.log(rows.join('\n'))
