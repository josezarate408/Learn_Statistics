Lesson({
id:'0.6', level:0, topic:'Cleaning data in R', title:'Cleaning data in R',
question:'What has to happen before the first analysis?',
intro:`<p>A counselor exports a wellbeing survey from a spreadsheet. It has nine rows, two survey items on a 1–5 scale, and hours of sleep. Before cleaning, R reports an average sleep of <b>−5.9 hours</b>.</p>`,
predict:{q:'why would the average sleep come out negative?', options:['A missing-value code (−99) is being counted as a real number','Some students reported sleeping less than zero hours','The sample is too small to trust'], answer:0,
 go:'Apply each cleaning step below, in any order, and watch the table and the summary numbers change.',
 reveal:'The survey software stored "no answer" as −99, and R averaged it like any other number. Cleaning isn\'t cosmetic: every step here changed what the data say. The cleaned mean is about 6.7 hours.'},
sample:false,
lab(el,A){
 const raw=[[1,'Spanish','7',4,2],[2,'english','6.5',3,3],[3,' SPANISH ','7 hrs',5,1],[4,'Tagalog','-99',2,4],[5,'English','25',4,2],[6,'english','8',-99,5],[3,' SPANISH ','7 hrs',5,1],[7,'Tagalog','6',3,3],[8,'Spanish ','5.5',1,5]];
 const steps=[['dup','Remove duplicate rows'],['na','Recode −99 as missing'],['txt','Tidy text categories'],['num','Convert text to numbers'],['range','Flag impossible values'],['rev','Reverse-code item 2']];
 const st=A.state; st.done=st.done||{};
 const box=A.div(el);box.style.overflowX='auto';
 const set=A.stats(el,[{id:'n',label:'Rows'},{id:'m',label:'Mean sleep (hours)',color:'var(--c)'},{id:'na',label:'Missing values'}]);
 const bs=A.div(el,'btns');
 const clean=()=>{const d=st.done;let rows=raw.map(r=>r.map(v=>({v,ch:false})));
  const mark=(c,v)=>{if(c.v!==v){c.v=v;c.ch=true}};
  if(d.dup){const seen=new Set();rows=rows.filter(r=>{const k=JSON.stringify(r.map(c=>c.v));if(seen.has(k))return false;seen.add(k);return true})}
  rows.forEach(r=>{
   if(d.na)[2,3,4].forEach(j=>{if(String(r[j].v)==='-99')mark(r[j],'NA')});
   if(d.txt){const t=String(r[1].v).trim().toLowerCase();mark(r[1],t)}
   if(d.num&&r[2].v!=='NA'){const n=parseFloat(String(r[2].v));if(String(n)!==String(r[2].v))mark(r[2],String(n))}
   if(d.range&&r[2].v!=='NA'&&(+r[2].v>24||+r[2].v<0))mark(r[2],'NA');
   if(d.rev&&r[4].v!=='NA')mark(r[4],6-r[4].v);});
  return rows};
 const draw=()=>{const rows=clean();
  box.innerHTML=`<table style="width:100%;border-collapse:collapse;font:14px/1.4 'JetBrains Mono',monospace;margin:6px 0"><thead><tr>${['id','language','sleep','item1','item2'+(st.done.rev?' (rev)':'')].map(h=>`<th style="text-align:left;padding:6px;border-bottom:1.5px solid var(--line);font-family:Inter,sans-serif;font-size:13px;color:var(--mute)">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td style="padding:5px 6px;border-bottom:1px solid var(--line);white-space:pre;${c.ch?'background:color-mix(in srgb,var(--c) 16%,transparent);':''}${c.v==='NA'?'color:var(--mute);font-style:italic':''}">${A.S.esc(typeof c.v==='string'&&!st.done.txt&&/^\s|\s$/.test(c.v)?'"'+c.v+'"':c.v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const sl=rows.map(r=>r[2].v==="NA"?NaN:Number(r[2].v)).filter(v=>!isNaN(v));
  set('n',rows.length);set('m',sl.length?A.S.mean(sl).toFixed(2):'–');set('na',rows.reduce((s,r)=>s+r.filter(c=>c.v==='NA').length,0));
  const k=Object.keys(st.done).length;if(k===steps.length)A.done();else if(k)A.say(`${k} of ${steps.length} steps applied. Highlighted cells changed.`);};
 steps.forEach(([k,l])=>{const b=A.button(bs,l,()=>{if(st.done[k])delete st.done[k];else st.done[k]=1;b.setAttribute('aria-pressed',!!st.done[k]);A.save();draw()});b.setAttribute('aria-pressed',!!st.done[k])});
 el.insertAdjacentHTML('beforeend','<p class="small mute">Tap a step again to undo it. Text that R can\'t read as a number counts as missing in the mean until you convert it.</p>');
 draw();
},
mathTitle:'The cleaning checklist, and the few formulas it uses',
math:`<p>Cleaning has an order. Each stage depends on the one before it: you can't find duplicate students until their IDs are standardized, and you can't convert a column to numbers until the text in it has been normalized. Work through the stages in a script, never by hand.</p>
<ol class="steps">
<li><b>Import and review.</b> Read the raw file as text, remove export artifacts (extra header rows), and compare rows and columns with your tracking records and data dictionary.</li>
<li><b>Adjust the sample.</b> Remove test responses and people who aren't participants (no consent), then resolve duplicates with a written rule.</li>
<li><b>De-identify.</b> Replace names with study IDs and drop direct identifiers, including names inside open-text answers.</li>
<li><b>Normalize and standardize.</b> Clean names, IDs, spaces, capitalization and category labels so the same thing is always written the same way.</li>
<li><b>Fix types.</b> Extract numbers from text and parse dates, only after normalizing.</li>
<li><b>Missing values and validity.</b> Turn missing-value codes into NA, set impossible values to NA and flag them, and check logical consistency between variables.</li>
<li><b>Recode and construct.</b> Reverse-code items, score scales with a pre-set rule for missing items, and add data-quality flags.</li>
<li><b>Join and reshape.</b> Merge other files by a key, check that no rows were gained or lost, and pivot between wide and long formats as needed.</li>
<li><b>Validate, save and document.</b> Check the whole file against written rules, save it under a new name, and write the codebook and cleaning log.</li>
</ol>
<h3>Reverse coding</h3>
<p>For an item on a scale from min to max:</p>
<div class="math-box" data-say="The reversed value equals the scale maximum plus the scale minimum, minus the original value. On a 1 to 5 scale that is 6 minus x.">$$x_{\\text{reversed}} = (\\text{max} + \\text{min}) - x = 6 - x \\quad\\text{for a 1–5 scale}$$</div>
<h3>Scale scores with a missing-item rule</h3>
<p>With k items, of which \\(k_i\\) were answered by person i, score the mean of the answered items only if enough were answered (here, at least 75%):</p>
<div class="math-box" data-say="The scale score is the mean of the items the person answered, but only when they answered at least 75 percent of the items; otherwise it is missing.">$$\\text{score}_i = \\begin{cases} \\dfrac{1}{k_i}\\displaystyle\\sum_{j \\text{ answered}} x_{ij} & \\text{if } k_i/k \\ge 0.75 \\\\ \\text{NA} & \\text{otherwise} \\end{cases}$$</div>
<h3>Screening for careless responding</h3>
<p>The <b>longstring</b> index is the length of the longest run of identical consecutive answers. A <b>speeding</b> flag compares completion time with the sample median, for example \\(t_i \\lt \\tfrac{1}{3}\\,\\text{median}(t)\\). For multivariate outliers, the <b>Mahalanobis distance</b> measures how far a person's pattern of answers is from the sample's average pattern, taking the correlations between items into account:</p>
<div class="math-box" data-say="Mahalanobis distance squared equals the person's vector of answers minus the sample mean vector, times the inverse of the sample covariance matrix, times the same difference vector.">$$D_i^2 = (\\mathbf{x}_i - \\bar{\\mathbf{x}})^{\\top}\\, \\mathbf{S}^{-1}\\, (\\mathbf{x}_i - \\bar{\\mathbf{x}})$$</div>
<p>Here \\(\\bar{\\mathbf{x}}\\) and \\(\\mathbf{S}\\) are the sample mean vector and covariance matrix. For p roughly normal items, \\(D^2\\) is compared with a chi-square distribution with p degrees of freedom. Use these indices to <b>flag</b> responses, decide the rule before seeing results, and report analyses with and without flagged cases.</p>
<h3>Checking a join</h3>
<p>When you add school information to student rows, every student should match exactly one school:</p>
<div class="math-box" data-say="The number of rows after a left join should equal the number of rows before it, and the number of students with no matching school should be zero.">$$n_{\\text{after left join}} = n_{\\text{before}}, \\qquad n_{\\text{unmatched}} = 0$$</div>`,
rTitle:'Clean a messy survey in R',
rIntro:'The code reads the same messy survey from text (in practice you\'d use <code>read.csv("file.csv")</code>), then cleans it step by step.',
r:{code:String.raw`
raw <- read.csv(text = "id,language,sleep,item1,item2
1,Spanish,7,4,2
2,english,6.5,3,3
3, SPANISH ,7 hrs,5,1
4,Tagalog,-99,2,4
5,English,25,4,2
6,english,8,-99,5
3, SPANISH ,7 hrs,5,1
7,Tagalog,6,3,3
8,Spanish ,5.5,1,5", strip.white = FALSE)

str(raw)                                   # sleep is chr: a warning sign
mean(suppressWarnings(as.numeric(raw$sleep)), na.rm = TRUE)   # the -5.9 problem

dat <- raw
dat <- dat[!duplicated(dat), ]             # 1. remove duplicate rows
dat[dat == -99] <- NA                      # 2. missing-value code
dat$language <- factor(tolower(trimws(dat$language)))   # 3. tidy categories
dat$sleep <- as.numeric(gsub("[^0-9.]", "", dat$sleep)) # 4. text to numbers
dat$sleep[dat$sleep > 24 | dat$sleep < 0] <- NA        # 5. impossible values
dat$item2 <- 6 - dat$item2                 # 6. reverse-code item 2

dat$stigma <- rowMeans(dat[, c("item1", "item2")], na.rm = TRUE)  # scale score
dat
table(dat$language)
round(mean(dat$sleep, na.rm = TRUE), 2)
colSums(is.na(dat))                        # missing values per column
`, expected:""},
task:'Add a check that stops the script if any 1–5 item falls outside that range: <code>stopifnot(all(dat$item1 %in% c(1:5, NA)))</code>. Then set one value to 7 and rerun to see it catch the error.',
terms:[['Raw data','The file exactly as exported or entered. Never edited; every change happens in code.'],['Data dictionary (codebook)','A table describing every variable: name, label, type, allowed values, missing-value codes and how it was computed.'],['Technically correct data','Data that R reads with the right types: numbers as numbers, dates as dates, categories with consistent labels.'],['Consistent data','Data that also satisfy your rules: values in range and no contradictions between variables.'],['Primary key','A variable (or set of variables) that identifies each row uniquely, such as student_id.'],['Join','Combining two tables by matching a key, such as adding school information to each student.'],['Careless responding','Answering without attention to the questions, seen as speeding, identical answers or failed attention checks.'],['De-identification','Removing or replacing information that could identify a participant, including names in open-text answers.'],['Cleaning log','A record of every cleaning decision and how many rows or values it affected.']],
r2:{title:'Cleaning a realistic survey export, start to finish', data:'school_survey_raw.csv', extra:['school_info_raw.csv'], pkgs:['dplyr','tidyr','stringr','lubridate','ggplot2'],
intro:`<p>This is a full, realistic cleaning job on the CRMHL survey as it might come out of Qualtrics: 618 rows for a 600-student study, two extra header rows, survey previews and students who declined consent, IDs written four different ways, exact and partial duplicate submissions, student names, missing-value codes, six spellings of gender, text in numeric columns, impossible values, a reverse-worded item, two date formats, careless responders, and a separate school file to merge. The 14 steps follow the checklist in this chapter. Read each step's comments, run it, and check the output before moving on. A cleaning log at the end shows how the 618 rows became 600 students.</p>`,
code2:String.raw`
library(dplyr, warn.conflicts = FALSE)
library(tidyr)
library(stringr)
library(lubridate, warn.conflicts = FALSE)

# =========================================================
# STEP 1. Import: never edit the raw file; read everything as text
# =========================================================
raw <- read.csv("school_survey_raw.csv", colClasses = "character",
                check.names = FALSE, na.strings = character(0))
raw[1:2, c("Q12_1", "Q12_3")]          # Qualtrics adds 2 label rows under the header
item_wording <- unlist(raw[1, ])        # keep the question text for the codebook
raw <- raw[-(1:2), ]
dim(raw)                                # 618 rows for a 600-student study: why?

# =========================================================
# STEP 2. Review: names, types, and what's in each column
# =========================================================
names(raw) <- names(raw) |> tolower() |> str_replace_all("[^a-z0-9]+", "_")
names(raw)
raw |> count(status)
raw |> count(consent)
raw |> count(finished)

# =========================================================
# STEP 3. Adjust the sample: previews and non-consent are not participants
# =========================================================
log <- data.frame(step = "raw export", rows = nrow(raw))
s <- raw |> filter(status != "Survey Preview")
log <- rbind(log, data.frame(step = "drop survey previews", rows = nrow(s)))
s <- s |> filter(consent == "Yes")
log <- rbind(log, data.frame(step = "drop declined consent", rows = nrow(s)))

# =========================================================
# STEP 4. Standardize IDs, then find duplicates
# =========================================================
table(str_replace_all(s$student_id, "[0-9]", "9"))   # ID formats (9 = any digit): ID001, id001, ID1, ID-001 are one student
s <- s |>
  mutate(student_id = sprintf("ID%03d", as.integer(str_extract(student_id, "[0-9]+"))),
         school_id  = sprintf("S%02d",  as.integer(str_extract(school_id,  "[0-9]+"))))

sum(duplicated(s))                      # exact copies (double export)
s <- s |> distinct()
log <- rbind(log, data.frame(step = "drop exact duplicates", rows = nrow(s)))

s |> count(student_id) |> filter(n > 1)  # same student, different submissions
s |> filter(student_id %in% (s |> count(student_id) |> filter(n > 1) |> pull(student_id))) |>
  select(student_id, startdate, finished, q12_1, helpintent) |> arrange(student_id)
# Documented rule: keep the finished submission; if several, the latest
s <- s |>
  arrange(student_id, desc(finished == "True"), desc(ymd_hms(startdate))) |>
  distinct(student_id, .keep_all = TRUE)
log <- rbind(log, data.frame(step = "keep one submission per student", rows = nrow(s)))

# =========================================================
# STEP 5. De-identify: drop direct identifiers, redact names in open text
# =========================================================
s <- s |>
  select(-first_name, -responseid, -status, -consent) |>
  mutate(comments = str_replace_all(comments, "(Ms|Mr|Mrs|Dr)\\. [A-Z][a-z]+", "[NAME]"))
s |> filter(str_detect(comments, "NAME")) |> count(comments)

# =========================================================
# STEP 6. Missing-value codes: -99, blank and "N/A" all mean missing
# =========================================================
s <- s |> mutate(across(everything(), ~ na_if(na_if(na_if(str_trim(.x), "-99"), ""), "N/A")))

# =========================================================
# STEP 7. Normalize and standardize categories
# =========================================================
s |> count(gender)
s <- s |>
  mutate(gender = case_when(str_to_lower(gender) %in% c("girl", "f", "female") ~ "girl",
                            str_to_lower(gender) %in% c("boy", "m", "male")     ~ "boy",
                            str_to_lower(gender) %in% c("nonbinary", "non-binary") ~ "nonbinary"),
         home_language = str_to_title(str_squish(home_language)),
         condition = case_when(str_to_lower(condition) == "crmhl" ~ "CRMHL",
                               str_to_lower(condition) == "control" ~ "control"))
s |> count(gender)
s |> count(home_language)

# =========================================================
# STEP 8. Fix types (only after normalizing, so nothing is lost)
# =========================================================
s <- s |>
  mutate(sleep = str_extract(sleep, "[0-9.]+"),
         across(c(duration_seconds, grade, famsupport, stigma_pre, mhl_pre,
                  q12_1:q13_attn, mhl_post, helpintent, sleep, counselor_visits), as.numeric),
         first_gen   = first_gen == "Yes",
         sought_help = as.integer(soughthelp == "Yes"),
         post_date   = as_date(ymd_hms(startdate)),
         pre_date    = as_date(parse_date_time(predate, orders = c("mdy", "ymd"))))

# =========================================================
# STEP 9. Validity checks: set impossible values to NA, and flag them
# =========================================================
s <- s |>
  mutate(flag_sleep  = !is.na(sleep) & (sleep < 3 | sleep > 14),
         sleep       = if_else(flag_sleep, NA_real_, sleep),
         flag_famsup = !is.na(famsupport) & (famsupport < 1 | famsupport > 5),
         famsupport  = if_else(flag_famsup, NA_real_, famsupport),
         across(q12_1:q12_4, ~ if_else(.x %in% 1:5, .x, NA_real_)),
         flag_dates  = !is.na(pre_date) & pre_date >= post_date,
         straightline = q12_1 == q12_2 & q12_2 == q12_3 & q12_3 == q12_4)  # identical raw answers
s |> summarise(impossible_sleep = sum(flag_sleep), impossible_support = sum(flag_famsup),
               post_before_pre = sum(flag_dates))

# =========================================================
# STEP 10. Recode and construct: reverse item 3, score the scale
# =========================================================
s <- s |>
  mutate(q12_3 = 6 - q12_3,                                  # reverse-worded item
         n_items = rowSums(!is.na(across(q12_1:q12_4))),
         stigma_post = if_else(n_items >= 3,                 # rule: at least 3 of 4 items
                               rowMeans(across(q12_1:q12_4), na.rm = TRUE), NA_real_))

# =========================================================
# STEP 11. Data-quality flags for careless responding (flag, don't delete)
# =========================================================
s <- s |>
  mutate(speeder     = duration_seconds < median(duration_seconds) / 3,
         attn_fail   = !is.na(q13_attn) & q13_attn != 4,
         careless    = speeder & (attn_fail | straightline %in% TRUE))
s |> summarise(speeders = sum(speeder), attention_fails = sum(attn_fail),
               flagged_careless = sum(careless))

# =========================================================
# STEP 12. Join the school-level file, and check the join
# =========================================================
schools <- read.csv("school_info_raw.csv") |>
  mutate(school_id = sprintf("S%02d", as.integer(str_extract(school, "[0-9]+")))) |>
  select(-school)
anti_join(s, schools, by = "school_id") |> nrow()        # students with no school match: 0?
anti_join(schools, s, by = "school_id")                   # schools with no students
n_before <- nrow(s)
s <- left_join(s, schools, by = "school_id")
stopifnot(nrow(s) == n_before)                            # a join must not add rows

# =========================================================
# STEP 13. Validate against rules (the whole file must pass)
# =========================================================
rules <- s |> summarise(
  one_row_per_student = !any(duplicated(student_id)),
  ids_well_formed     = all(str_detect(student_id, "^ID[0-9]{3}$")),
  conditions_valid    = all(condition %in% c("CRMHL", "control")),
  grades_valid        = all(grade %in% 6:8),
  items_in_range      = all(is.na(c(q12_1, q12_2, q12_3, q12_4)) | c(q12_1, q12_2, q12_3, q12_4) %in% 1:5),
  sleep_in_range      = all(is.na(sleep) | between(sleep, 3, 14)),
  twenty_schools      = n_distinct(school_id) == 20)
t(rules)

# =========================================================
# STEP 14. Final variables, names, order; save; write a codebook
# =========================================================
final <- s |>
  transmute(student_id, school_id, condition, grade, gender, home_language, first_gen,
            family_support = famsupport, stigma_pre, mhl_pre,
            stig1 = q12_1, stig2 = q12_2, stig3 = q12_3, stig4 = q12_4, stigma_post,
            mhl_post, help_intent = helpintent, sought_help, sleep_hrs = sleep,
            counselor_visits, counselor_on_site, enrollment, pre_date, post_date,
            careless, comments) |>
  arrange(student_id)
write.csv(final, "school_survey_clean.csv", row.names = FALSE)

codebook <- data.frame(variable = names(final),
                       type = sapply(final, function(x) class(x)[1]),
                       n_missing = sapply(final, function(x) sum(is.na(x))),
                       values = sapply(final, function(x)
                         if (is.numeric(x)) paste(range(x, na.rm = TRUE), collapse = " to ")
                         else paste(head(sort(unique(na.omit(as.character(x)))), 3), collapse = ", ")),
                       row.names = NULL)
codebook
log <- rbind(log, data.frame(step = "final analytic file", rows = nrow(final)))
log


# Picture one cleaning decision: completion times, with flagged careless responders
library(ggplot2)
ggplot(final |> mutate(duration = s$duration_seconds[match(student_id, s$student_id)]),
       aes(x = duration / 60, fill = careless)) +
  geom_histogram(bins = 40, colour = "white") +
  scale_fill_manual(values = c("FALSE" = "grey70", "TRUE" = "#e8643c"),
                    labels = c("kept", "flagged as careless")) +
  labs(x = "Minutes to complete the survey", y = "Students", fill = NULL,
       title = "Speeders who also failed checks are flagged, not deleted") +
  theme_minimal(base_size = 14)
`, expected2:"", plots:[],
task:'Add a check to Step 13 that every <code>help_intent</code> value is missing or between 1 and 7, and one that every student\'s <code>post_date</code> is in 2026. Then find the 3 students whose pre-test date falls after their post-test date with <code>s |&gt; filter(flag_dates) |&gt; select(student_id, pre_date, post_date)</code>. What would you do with them, and how would you document it?'},
practice(R,S){
 const t=R.int(0,6);
 if(t===0){const v=R.ints(6,1,5),k=R.int(1,3);for(let i=0;i<k;i++)v[R.int(0,5)]=-99;const s=v.filter(x=>x!==-99),m=S.mean(s);return{q:`<p>What does R print? Give two decimals.</p><pre class="out">x &lt;- c(${v.join(', ')})\nx[x == -99] &lt;- NA\nmean(x, na.rm = TRUE)</pre>`,a:+m.toFixed(2),hint:'two decimals',tol:0.011,sol:`<b>${m.toFixed(2)}.</b> The −99 codes become NA and are dropped, leaving ${s.join(', ')}: ${S.sum(s)}/${s.length} = ${m.toFixed(2)}. Without recoding, R would average the −99s and give ${S.mean(v).toFixed(2)}.`}}
 if(t===1){const sc=R.pick([5,7]),x=R.int(1,sc);return{q:`<p>An item on a 1–${sc} scale is reverse-coded with <code>${sc+1} - x</code>. A student answered ${x}. What is the reverse-coded value?</p>`,a:sc+1-x,hint:'a number',sol:`<b>${sc+1-x}.</b> Reverse coding maps 1 ↔ ${sc}, 2 ↔ ${sc-1} and so on, using (max + min) − x = ${sc+1} − ${x} = ${sc+1-x}.`}}
 if(t===2){const forms=[n=>'ID'+String(n).padStart(3,'0'),n=>'id'+String(n).padStart(3,'0'),n=>'ID'+n,n=>'ID-'+String(n).padStart(3,'0'),n=>'id '+n];const ids=[R.int(1,40),R.int(1,40),R.int(1,40)];const v=[];for(let i=0;i<6;i++){const id=R.pick(ids);v.push(R.pick(forms)(id))}const u=new Set(v.map(x=>+x.match(/\d+/)[0])).size;return{q:`<p>How many distinct students are there after standardizing these IDs with <code>sprintf("ID%03d", as.integer(str_extract(id, "[0-9]+")))</code>?</p><pre class="out">${v.map(x=>'"'+x+'"').join(', ')}</pre>`,a:u,hint:'a whole number',sol:`<b>${u}.</b> Extracting the digits and padding them gives ${[...new Set(v.map(x=>'ID'+String(+x.match(/\d+/)[0]).padStart(3,'0')))].join(', ')}. Before standardizing, R would see ${new Set(v).size} different IDs and miss the duplicates.`}}
 if(t===3){const n=R.int(300,600),pv=R.int(1,4),nc=R.int(2,8),ex=R.int(1,6),pa=R.int(1,5);return{q:`<p>A raw export has ${n} rows. It contains ${pv} survey previews, ${nc} people who declined consent, ${ex} exact duplicate rows, and ${pa} students who submitted twice (one partial, one complete). How many students remain after applying all four rules?</p>`,a:n-pv-nc-ex-pa,hint:'a whole number',sol:`<b>${n-pv-nc-ex-pa}.</b> ${n} − ${pv} previews − ${nc} non-consent − ${ex} exact duplicates − ${pa} extra partial submissions = ${n-pv-nc-ex-pa}. Record each step's row count in your cleaning log so readers can follow the numbers.`}}
 if(t===4){const k=4,ans=R.int(1,4),vals=R.ints(ans,1,5);const ok=ans/k>=0.75,m=S.mean(vals);return{q:`<p>A 4-item scale is scored as the mean of answered items if at least 75% of items were answered. A student answered ${ans} item${ans>1?'s':''}: ${vals.join(', ')}. What is the score? (Type −1 if the score is missing.)</p>`,a:ok?+m.toFixed(2):-1,hint:'two decimals, or −1 for missing',tol:0.011,sol:ok?`<b>${m.toFixed(2)}.</b> ${ans}/4 = ${ans/4*100}% answered, which meets the rule, so the score is the mean of the answered items: ${S.sum(vals)}/${ans} = ${m.toFixed(2)}.`:`<b>Missing (−1).</b> Only ${ans}/4 = ${ans/4*100}% of items were answered, below the 75% rule, so the score is set to NA rather than estimated from too little information.`}}
 if(t===5){const n=R.int(200,500),un=R.int(0,6),dup=R.int(0,1);const after=dup?n+R.int(3,20):n;return{q:`<p>You <code>left_join()</code> ${n} student rows to a school file. ${dup?`The school file accidentally lists one school twice, and the result has ${after} rows.`:`The result has ${after} rows, and <code>anti_join()</code> finds ${un} students with no matching school.`} Is the join correct?</p>`,choices:['Yes, the join is fine','No, something needs fixing'],a:(dup||un>0)?1:0,sol:dup?`<b>No.</b> A left join should keep exactly ${n} rows. ${after-n} extra rows means a key is duplicated in the school file, so those students were copied. Fix the school file (one row per school) and rerun.`:(un>0?`<b>No.</b> The row count is right, but ${un} students got no school information (their school variables are NA). Their school IDs are probably written differently in the two files; standardize the key and rerun.`:`<b>Yes.</b> The row count is unchanged and every student matched a school, the two checks to run after every join.`)}}
 const tm=R.int(500,900),dur=R.int(80,700),thr=tm/3;return{q:`<p>The median completion time is ${tm} seconds. The rule flags speeders as anyone faster than one-third of the median. A student took ${dur} seconds. Is this student flagged?</p>`,choices:['Flagged','Not flagged'],a:dur<thr?0:1,sol:`<b>${dur<thr?'Flagged':'Not flagged'}.</b> The cutoff is ${tm}/3 = ${thr.toFixed(0)} seconds, and ${dur} is ${dur<thr?'below':'above'} it. A flag isn't automatic deletion: combine it with other evidence (failed attention checks, identical answers) and report results with and without flagged cases.`};
},
chapterTitle:'Cleaning data: from raw export to analysis-ready file',
chapter:`<p>Data cleaning is where a dataset is either made trustworthy or quietly broken. A missing-value code averaged as a real number, a student counted twice because their ID was typed two ways, a reverse-worded item left unreversed, a merge that silently duplicated rows: each of these can change a study's conclusions, and none of them produces an error message. Cleaning is also where many of a study's most consequential decisions are made, which is why reviewers increasingly ask to see the cleaning code. This chapter treats cleaning as a structured, documented process, following a standard checklist used in education research (Lewis, 2024) and the statistical data-cleaning framework of van der Loo and de Jonge (2018).</p>

<h3>From raw to technically correct to consistent</h3>
<p>Van der Loo and de Jonge describe cleaning as moving data through three states. <b>Raw data</b> are whatever arrived: an export, a hand-entered spreadsheet, a merged file. <b>Technically correct data</b> can be read by R with each variable stored as the right type (numbers as numbers, dates as dates, categories with consistent labels) and named consistently. <b>Consistent data</b> also satisfy everything you know must be true: values within their possible ranges, no contradictions between variables, one row per participant. Only consistent data are ready for analysis. Thinking in these states keeps you from trying to check ranges before the numbers are even numbers.</p>

<h3>Before you start: plan and document</h3>
<p>Good cleaning starts before the data arrive. Three documents make it possible:</p>
<ul class="steps">
<li><b>A data dictionary (codebook)</b> lists every variable with its name, label, type, allowed values, missing-value codes and, for derived variables, how it's computed. It's the standard against which you clean: "stig3 is reverse-worded; valid values 1–5; −99 means skipped."</li>
<li><b>A cleaning plan</b> lists, in order, every transformation you intend to make and the rules for judgment calls (which duplicate to keep, what counts as an impossible value, how many items a scale score needs). Writing it before seeing outcomes keeps those decisions from being influenced by results.</li>
<li><b>Participant tracking</b> records who was enrolled, consented and completed each wave. Comparing the data with it is how you discover missing or extra cases.</li>
</ul>
<p>Keep the raw file read-only, in its own folder, and never edit it. Every change happens in a script that starts from the raw file, so the whole process can be rerun and checked.</p>

<h3>Stage 1: Import and review</h3>
<p>Import is where the first silent errors happen. Survey platforms add artifacts: a Qualtrics CSV has two extra rows below the column names, holding question text and internal IDs, which turn every column into text. Read the file with all columns as text (<code>colClasses = "character"</code>), remove the artifact rows, and convert types later, on purpose. The alternatives are reading an SPSS export with <code>haven::read_sav()</code>, which keeps question wording and value labels, or the qualtRics package, which reads exports directly.</p>
<p>Then review before changing anything. Does the number of rows match your tracking records? In the case study, 618 rows for 600 enrolled students is the first clue that something needs explaining. Do the columns match the data dictionary? Look at each variable's values with <code>count()</code>, <code>summary()</code> and <code>glimpse()</code>, and clean the variable names so they're consistent and easy to type: lower case, words separated by underscores. The janitor package's <code>clean_names()</code> does this in one step.</p>

<h3>Stage 2: Adjust the sample</h3>
<p>Remove rows that aren't participants: survey previews and tests, people who declined consent, and anyone outside the study's eligibility rules. Then deal with duplicates, which come in two kinds:</p>
<ul class="steps">
<li><b>Exact duplicates</b> are identical rows, typically from double exports or merging the same file twice. <code>distinct()</code> removes them.</li>
<li><b>Partial duplicates</b> are the same participant with different submissions: a student who started, quit and restarted. These need a documented rule, such as "keep the completed submission; if several, keep the latest." Never let R pick arbitrarily.</li>
</ul>
<p>You can only find duplicates once identifiers are standardized. If one student appears as "ID007", "id007", "ID7" and "ID-007", R sees four people. Extract the digits and rebuild the ID in one format, <code>sprintf("ID%03d", as.integer(str_extract(id, "[0-9]+")))</code>, before counting duplicates.</p>

<h3>Stage 3: De-identify</h3>
<p>Analysis files shouldn't contain information that identifies participants. Replace names with study IDs (using a separate, secured roster that links them), and drop direct identifiers: names, emails, IP addresses, platform response IDs. Watch for indirect identifiers too. Open-text answers often contain names ("I talked to Ms. Lopez"), so redact them; a pattern such as <code>"(Ms|Mr|Mrs|Dr)\\\\. [A-Z][a-z]+"</code> catches titled names but not all names, so read open-text answers before sharing. Extreme values and small groups (the only nonbinary student in one grade at one school) can also identify people in shared data.</p>

<h3>Stage 4: Normalize and standardize</h3>
<p>Text values arrive in many forms. <b>Normalizing</b> returns each value to its expected form: trimming spaces with <code>str_trim()</code> or <code>str_squish()</code>, fixing capitalization with <code>str_to_lower()</code> or <code>str_to_title()</code>. <b>Standardizing</b> makes categories consistent, mapping every variant to one label. <code>case_when()</code> is the clearest tool: "Girl", "F" and "female" all become "girl". After recoding, count again and check that no category disappeared or appeared unexpectedly. Turn categorical variables into factors with deliberately ordered levels, so control is the reference group in later models.</p>
<p>The tools for working with text belong to the stringr package, and most of them use <b>regular expressions</b>, a compact language for text patterns. A few patterns cover most cleaning: <code>"[0-9]+"</code> (one or more digits), <code>"[^0-9.]"</code> (anything that isn't a digit or a decimal point), <code>"^ID"</code> (text starting with ID), <code>"\\\\s+"</code> (spaces).</p>

<h3>Stage 5: Fix types</h3>
<p>Convert types only after normalizing, because conversion destroys information it can't parse. <code>as.numeric("8.9 hrs")</code> silently becomes NA; extracting the number first, with <code>str_extract(x, "[0-9.]+")</code>, keeps it. Always compare the number of NAs before and after a conversion: any increase is values you've lost.</p>
<p>Dates need special care because the same day can be written "03/09/2026", "2026-03-09" or "9 March 2026", and "03/09" means March 9 in the United States and 3 September elsewhere. The lubridate package parses dates when you tell it the order of the parts: <code>mdy()</code>, <code>ymd()</code>, or <code>parse_date_time(x, orders = c("mdy", "ymd"))</code> for a column with mixed formats. Once parsed, dates can be compared and subtracted.</p>

<h3>Stage 6: Missing values and validity</h3>
<p>Convert every missing-value code to NA: −99, 999, blank cells and text such as "N/A". If the codebook distinguishes reasons (−98 "don't know", −99 "skipped"), consider keeping the reason in a separate variable before converting, since it may matter for missing-data analysis (Chapter 12.2).</p>
<p>Then check <b>validity</b> with rules from the codebook. Some are about single values: an item on a 1–5 scale can't be 6; sleep can't exceed 24 hours. Others are about <b>consistency between variables</b>: a post-test date can't come before the pre-test date, a student who reports zero counselor visits can't have "sought help from a counselor" coded yes, a grade-6 student shouldn't be 16. Set impossible values to NA, and create a flag variable recording that you did, so you can check later whether those cases matter. Values that are unusual but possible (3 hours of sleep) are not errors; they're handled as outliers (Chapter 0.7), not deleted.</p>
<div class="warn"><b>Common mistake</b>Fixing an impossible value by guessing what was meant. A sleep value of 71 might be a typo for 7.1, but it might not. Unless you can check the original record, set it to missing and flag it. A guess presented as data is worse than an honest NA.</div>

<h3>Stage 7: Recode and construct</h3>
<p>Reverse-code negatively worded items before scoring, with (max + min) − x. Forgetting this is one of the most common errors in survey research, and it shows up as an item that correlates negatively with the others and a scale reliability that's lower than it should be. Then compute scale scores with a rule for missing items, decided in advance: a common choice is to average the answered items if at least 75–80% were answered, and to set the score to missing otherwise. Code yes/no answers as 0/1 or logical values, and give every constructed variable a clear name.</p>
<p>This is also the stage to add <b>data-quality flags</b>. In online and school surveys, some respondents answer without paying attention. Estimates of how common this <b>careless responding</b> is vary widely, from a few percent to more than 10% in many studies (Meade &amp; Craig, 2012; Curran, 2016). Common indicators:</p>
<ul class="steps">
<li><b>Response time:</b> finishing implausibly fast compared with others (speeding).</li>
<li><b>Attention checks:</b> instructed items ("select Agree for this item") or bogus items ("I have never used a phone").</li>
<li><b>Invariant responding:</b> long strings of identical answers (the longstring index) or very low variability across items.</li>
<li><b>Inconsistency:</b> very different answers to near-synonymous items, or unusual patterns measured by Mahalanobis distance.</li>
</ul>
<p>No single indicator is decisive: a short scale on which an attentive student genuinely answers "3" to every item looks like straight-lining. Combine indicators, set the rule before looking at outcomes, flag rather than delete, and report results with and without flagged cases. With children and adolescents, consider reading ability and survey length before labeling responses careless.</p>

<h3>Stage 8: Join and reshape</h3>
<p>Research data rarely live in one file. Student surveys, school characteristics, attendance records and the randomization list are joined by a <b>key</b>, a variable that identifies each row, such as <code>student_id</code> or <code>school_id</code>. The dplyr joins differ in which rows they keep:</p>
<ul class="steps">
<li><code>left_join(students, schools)</code> keeps every student and adds school information, the usual choice.</li>
<li><code>inner_join()</code> keeps only rows that match in both files, which can silently drop participants.</li>
<li><code>anti_join(students, schools)</code> returns the students with <i>no</i> match, the essential diagnostic.</li>
</ul>
<p>Two checks belong after every join. First, the number of rows: a left join should never add rows; if it does, a key is duplicated in the second file and students have been copied. Second, unmatched cases: <code>anti_join()</code> should return nothing, and if it doesn't, the keys are probably written differently in the two files. In the case study, school IDs appear as "S1", "s03" and "S-04" in the school file, so the key must be standardized before the join works.</p>
<p>Finally, <b>reshape</b> data into the form the analysis needs. Pre/post data stored as <code>stigma_pre</code> and <code>stigma_post</code> columns are in <b>wide</b> format; a multilevel growth model needs <b>long</b> format, one row per student per time point. <code>pivot_longer()</code> and <code>pivot_wider()</code> convert between them.</p>

<h3>Stage 9: Validate, save and document</h3>
<p><b>Validation</b> means checking the finished file against explicit rules, and it should pass completely: one row per student, IDs in the expected format, every value in range, the expected number of schools. Writing the rules as code means they can be rerun whenever the data change, for example when the next wave arrives. The validate package (van der Loo &amp; de Jonge, 2021) and the pointblank package formalize this, storing rules in a file and reporting which records fail which rules. Many errors are best caught here and traced back to their source: a documentation error, a cleaning-code error or a data-capture error, each fixed where it arose.</p>
<p>Save the clean file under a new name, as CSV for portability and also as <code>.rds</code> (which keeps R types and factor levels) or as an SPSS file with variable and value labels via haven. Then complete the documentation:</p>
<ul class="steps">
<li><b>The codebook</b>, updated to describe the clean file: every variable's type, range or levels, number of missing values and derivation.</li>
<li><b>The cleaning log</b>: every decision and how many rows or values it affected. A row-count table (618 raw rows → 615 → 610 → 604 → 600) is the backbone of the participant-flow description in your method section.</li>
<li><b>Version control</b> (such as Git) for the cleaning script, so every change to it is recorded.</li>
</ul>

<div class="example"><b>Worked example</b>In the R lab, the 618-row export becomes 600 students in five documented steps: 3 survey previews and 5 non-consenting students are removed, IDs written four ways are standardized, 6 exact duplicates are dropped, and 4 students with an earlier partial submission keep only their completed one. Along the way, 3 impossible sleep values, 2 impossible family-support values and 4 out-of-range item answers become NAs, the reverse-worded item is recoded, 18 students are flagged as likely careless (speeding plus identical answers or a failed attention check), names in open-text comments are redacted, and school information is joined with zero unmatched students. I checked the result against the true data used to create the messy file: every variable matches except the values deliberately made impossible or careless.</div>

<h3>Principles to keep</h3>
<ul class="steps">
<li><b>Never edit raw data.</b> Clean in a script that starts from the raw file.</li>
<li><b>Look before and after every step.</b> Counts, ranges and a few rows. Most cleaning bugs are visible if you look.</li>
<li><b>Flag rather than silently delete.</b> Keep a record of which values and cases each rule touched.</li>
<li><b>Decide judgment calls before seeing outcomes</b>, and apply them blind to condition.</li>
<li><b>Make the script rerunnable.</b> Restart R and run it top to bottom before trusting it.</li>
</ul>

<div class="research"><b>In research</b>For a CRMHL trial across 20 schools, cleaning decisions shape equity findings: whether multilingual students' surveys were excluded as "careless" because of reading difficulty, whether translated items were reverse-coded correctly, whether attrition differs by language. Report the cleaning steps and their row counts in the method section, share the cleaning script with your data, and run your main analysis with and without flagged cases. Reviewers trust a result more when they can see exactly how the analysis file was built.</div>

<div class="summary"><b>Summary</b><ul>
<li>Cleaning moves data from raw, to technically correct (right types), to consistent (rules satisfied).</li>
<li>Plan with a data dictionary, a cleaning plan and participant tracking; keep raw data read-only.</li>
<li>Import as text and remove export artifacts; review counts against tracking records.</li>
<li>Remove non-participants, standardize IDs, then resolve exact and partial duplicates with written rules.</li>
<li>De-identify, including open-text answers.</li>
<li>Normalize and standardize text before converting types; parse dates with explicit formats.</li>
<li>Convert missing-value codes, check single-value and cross-variable rules, and flag impossible values.</li>
<li>Reverse-code, score scales with a missing-item rule, and flag careless responding without silently deleting.</li>
<li>Check every join's row count and unmatched cases; reshape as the analysis requires.</li>
<li>Validate against written rules, save under a new name, and document with a codebook and cleaning log.</li></ul></div>`,
//@@story
story:{title:'Prologue 6: The file from Qualtrics', panels:[
 {bg:'office', chars:[{who:'linh', x:85, mood:'surprised', pose:'clipboard', say:'618 rows for a 600-student study?! And "Girl," "girl," "F" and "female"?'},{who:'rivera', x:240, mood:'smile', flip:true}]},
 {bg:'office', chars:[{who:'rivera', x:85, mood:'smile', say:'Welcome to real data. Previews, duplicates, typos, -99 codes…'},{who:'mateo', x:240, mood:'worried', flip:true, say:'Can we just fix it in Excel?'}]},
 {bg:'class', board:'raw → clean.R → clean.csv', chars:[{who:'linh', x:85, mood:'excited', pose:'point', say:'No! A cleaning script, so every fix is written down and repeatable.'},{who:'amara', x:240, mood:'happy', flip:true}]},
 {bg:'#fff4d6', chars:[{who:'sigma', x:160, mood:'think', say:'Clean in stages, check after every step, and never touch the raw file.'}]}
]},
pictures:[
 {at:'Stage 4: Normalize and standardize</h3>', panel:{bg:'class', board:'Girl  girl  F  female', chars:[{who:'amara', x:85, mood:'think', say:'Four spellings, one category.'},{who:'linh', x:240, mood:'excited', flip:true, pose:'clipboard', say:'Lowercase first, then a lookup table!'}]}, caption:'Normalizing text: make spellings consistent before you count anything.'},
 {at:'Principles to keep</h3>', tip:'After every cleaning step, print a check: how many rows, how many NAs, which values remain. Surprises caught early are cheap.'}
],
challenges:[
 {title:'Drop the extra header rows', who:'linh', mood:'surprised', ask:'Qualtrics added two label rows under the header. Remove them.',
  task:'<p>Negative indexing drops rows: <code>raw[-(1:2), ]</code> removes rows 1 and 2.</p>',
  starter:String.raw`
raw <- read.csv("school_survey_raw.csv", colClasses = "character",
                check.names = FALSE, na.strings = character(0))
raw[1:2, 1:3]
raw <- raw[-(___), ]
nrow(raw)
`, solution:String.raw`
raw <- read.csv("school_survey_raw.csv", colClasses = "character",
                check.names = FALSE, na.strings = character(0))
raw[1:2, 1:3]
raw <- raw[-(1:2), ]
nrow(raw)
`, check:String.raw`
if (!exists("raw") || nrow(raw) != 618) "Remove exactly rows 1 and 2: -(1:2)." else TRUE
`, hint:'Rows 1 through 2: <code>1:2</code>.', win:'618 real responses, still more than 600: previews, non-consents and duplicates are next.', data:'school_survey_raw.csv'},
 {title:'Keep real, consenting responses', who:'rivera', mood:'think', ask:'Drop the survey previews and anyone who didn\'t consent.',
  task:'<p>Keep rows where <code>Status</code> is <code>"IP Address"</code> and <code>Consent</code> is <code>"Yes"</code>.</p>',
  starter:String.raw`
raw <- read.csv("school_survey_raw.csv", colClasses = "character",
                check.names = FALSE, na.strings = character(0))
raw <- raw[-(1:2), ]
kept <- raw[raw$Status == "IP Address" & raw$Consent == "___", ]
nrow(kept)
`, solution:String.raw`
raw <- read.csv("school_survey_raw.csv", colClasses = "character",
                check.names = FALSE, na.strings = character(0))
raw <- raw[-(1:2), ]
kept <- raw[raw$Status == "IP Address" & raw$Consent == "Yes", ]
nrow(kept)
`, check:String.raw`
if (!exists("kept") || nrow(kept) == 0 || any(kept$Consent != "Yes") || any(kept$Status != "IP Address")) "Keep Consent == \"Yes\"." else TRUE
`, hint:'Consent is recorded as <code>"Yes"</code> or <code>"No"</code>.', win:'Previews and non-consents are gone. Duplicated student IDs are the next thing to check.', data:'school_survey_raw.csv'},
 {title:'Normalize gender spellings', who:'amara', mood:'think', ask:'Collapse all the gender spellings into girl, boy and nonbinary.',
  task:'<p>Lowercase and trim first, then map every spelling with a lookup vector.</p>',
  starter:String.raw`
raw <- read.csv("school_survey_raw.csv", colClasses = "character",
                check.names = FALSE, na.strings = character(0))
raw <- raw[-(1:2), ]
g <- trimws(___(raw$Gender))
table(g)
lookup <- c(girl = "girl", f = "girl", female = "girl",
            boy = "boy", m = "boy", male = "boy",
            "non-binary" = "nonbinary", nonbinary = "nonbinary")
gender_clean <- unname(lookup[g])
table(gender_clean, useNA = "ifany")
`, solution:String.raw`
raw <- read.csv("school_survey_raw.csv", colClasses = "character",
                check.names = FALSE, na.strings = character(0))
raw <- raw[-(1:2), ]
g <- trimws(tolower(raw$Gender))
table(g)
lookup <- c(girl = "girl", f = "girl", female = "girl",
            boy = "boy", m = "boy", male = "boy",
            "non-binary" = "nonbinary", nonbinary = "nonbinary")
gender_clean <- unname(lookup[g])
table(gender_clean, useNA = "ifany")
`, check:String.raw`
if (!exists("gender_clean") || sum(gender_clean == "girl", na.rm = TRUE) < 300) "Lowercase with tolower() before the lookup." else TRUE
`, hint:'The function that lowercases text is <code>tolower()</code>.', win:'Three clean categories, plus NA for the blanks. Now counting by gender means something.', data:'school_survey_raw.csv'}
],
//@@end
//@@comic
comic:[{"cap": "The raw survey export lands on Ms. Rivera's desk: 618 rows for 600 enrolled students.", "bg": "office", "w": 2, "chars": [{"who": "mateo", "mood": "surprised", "say": "618? Did 18 extra students appear?", "x": 85}, {"who": "rivera", "mood": "think", "say": "No error message will warn us. Cleaning is where a dataset becomes trustworthy, or quietly breaks.", "x": 240, "flip": true}]}, {"cap": "Three states of data (van der Loo and de Jonge).", "w": 2, "chars": [{"who": "linh", "pose": "point", "say": "Only consistent data are ready to analyze.", "x": 60}], "board": "<ol><li><b>Raw</b>: whatever arrived.</li><li><b>Technically correct</b>: R reads every variable as the right type, with consistent names.</li><li><b>Consistent</b>: values are possible, nothing contradicts, one row per person.</li></ol>", "bg": "#ffffff"}, {"cap": "Plan before the data arrive.", "bg": "office", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "pose": "clipboard", "say": "Three documents: a data dictionary (every variable, its valid values, missing codes), a cleaning plan written in advance, and participant tracking. And the raw file stays read-only!", "x": 160}]}, {"pic": 0, "w": 2}, {"cap": "The stages, in order.", "w": 2, "chars": [{"who": "amara", "mood": "think", "say": "Order matters: you can't find duplicates until IDs are standardized.", "x": 60}], "board": "<ol><li>Import and review (read as text, drop export rows, clean names)</li><li>Adjust the sample (tests, no consent, duplicates)</li><li>De-identify</li><li>Normalize and standardize text</li><li>Fix types</li><li>Missing values and validity</li><li>Recode and construct scales</li><li>Join and reshape</li><li>Validate, save, document</li></ol>", "bg": "#ffffff"}, {"cap": "Four IDs, one student.", "bg": "class", "boardText": "ID007 id007 ID7 ID-007", "w": 2, "chars": [{"who": "mateo", "mood": "surprised", "say": "R thinks that's four people!", "x": 85}, {"who": "linh", "mood": "excited", "pose": "point", "say": "Pull out the digits and rebuild one format: sprintf(\"ID%03d\", as.integer(str_extract(id, \"[0-9]+\"))). Then count duplicates and apply a written rule, like \"keep the latest completed one.\"", "x": 240, "flip": true}]}, {"bg": "class", "w": 1, "chars": [{"who": "amara", "mood": "think", "say": "\"Girl\", \"F\", \"female\"...", "x": 160}]}, {"bg": "class", "w": 1, "chars": [{"who": "linh", "mood": "happy", "say": "case_when() maps every variant to one label: \"girl\".", "x": 160}]}, {"cap": "Reverse coding.", "w": 2, "board": "<div class=\"math-box\">$$x_{\\text{reversed}} = (\\text{max} + \\text{min}) - x = 6 - x$$</div>\nOn a 1–5 scale, a 1 becomes 5 and a 5 becomes 1. Do it for reverse-worded items BEFORE scoring the scale.", "bg": "#ffffff"}, {"cap": "Scale scores with a missing-item rule.", "w": 2, "chars": [{"who": "rivera", "mood": "smile", "say": "Average the items a student answered, but only if they answered at least 75% of them. Decide the rule in advance.", "x": 60}], "board": "<div class=\"math-box\">$$\\text{score}_i = \\frac{1}{k_i}\\sum_{j\\ \\text{answered}} x_{ij} \\quad \\text{if } k_i/k \\ge 0.75, \\text{ else NA}$$</div>", "bg": "#ffffff"}, {"cap": "Spotting careless responders.", "bg": "office", "w": 2, "chars": [{"who": "linh", "mood": "think", "say": "Longstring: the longest run of identical answers. Speeding: finishing in under a third of the median time.", "x": 160}]}, {"cap": "Mahalanobis distance: how unusual is a whole PATTERN of answers?", "w": 2, "board": "<div class=\"math-box\">$$D_i^2 = (\\mathbf{x}_i - \\bar{\\mathbf{x}})^{\\top} \\mathbf{S}^{-1} (\\mathbf{x}_i - \\bar{\\mathbf{x}})$$</div>\nDistance from the average pattern, accounting for how items correlate. Compare with chi-square on p degrees of freedom. Flag, don't auto-delete; report results with and without.", "bg": "#ffffff"}, {"cap": "Joining files.", "bg": "meeting", "w": 2, "chars": [{"who": "amara", "pose": "point", "say": "When school info joins student rows, each student matches exactly one school:", "x": 85}, {"who": "santos", "mood": "think", "say": "Same row count after the left join, and zero unmatched. Check it every time!", "x": 240, "flip": true}]}, {"w": 2, "board": "<div class=\"math-box\">$$n_{\\text{after left join}} = n_{\\text{before}}, \\qquad n_{\\text{unmatched}} = 0$$</div>", "bg": "#ffffff"}, {"bg": "#fff4d6", "w": 2, "chars": [{"who": "sigma", "mood": "happy", "say": "Script every step, save under a new name, and keep a codebook and cleaning log.", "x": 160}]}],
//@@endcomic
quiz:[
 {q:'A Qualtrics CSV reads into R with every column as text. The most likely cause is:',o:['The data have too many missing values','The extra header rows under the column names','R can\'t read Qualtrics files'],a:1,w:'The question-text and ImportId rows sit in the first data rows, so every column contains text. Remove them, then convert types on purpose.'},
 {q:'After a left_join() of 600 students to a school file, the result has 630 rows. What happened?',o:['30 students had no school','A key is duplicated in the school file, so some students were copied','left_join() always adds rows'],a:1,w:'A left join keeps every row of the first table once per match. Extra rows mean a key appears more than once in the second table.'},
 {q:'A student finished the survey in a third of the median time but passed the attention check and gave varied answers. You should:',o:['Delete the response','Flag it, and decide using your pre-set rule that combines indicators','Ignore response times entirely'],a:1,w:'No single indicator is decisive. Combine indicators with a rule set in advance, and report results with and without flagged cases.'},
 {q:'Why convert "8.9 hrs" with str_extract() before as.numeric()?',o:['as.numeric() would turn it into NA and lose the value','as.numeric() would round it','It makes the code run faster'],a:0,w:'Conversion turns anything it can\'t parse into NA. Normalize first, then convert, and compare NA counts before and after.'}],
defend:[
{q:`Why did you recode −99 as missing rather than dropping those students?`,a:`−99 meant "no answer" on that item only. Recoding to NA keeps each student's other valid responses, and lets me decide on a principled missing-data strategy rather than silently losing cases. Treating −99 as a real number would have badly distorted every summary.`},
{q:`How did you handle duplicate submissions?`,a:`I first standardized IDs, because the same student could appear in several formats. Exact duplicates came from double exports and were removed. For students with more than one different submission, I applied a rule written in the cleaning plan before seeing outcomes: keep the completed submission, and if there were several, the most recent. The cleaning log reports how many rows each rule removed.`},
{q:`How did you deal with careless or inattentive responses?`,a:`I preregistered a rule combining indicators: completion time under one-third of the median, plus either a failed attention check or identical answers across the scale. I flagged rather than deleted these responses, ran the primary analysis with and without them, and reported both. With adolescents I also considered reading level, so that students who struggle with the language weren't excluded as "careless."`},
{q:`How can a reviewer verify your data cleaning?`,a:`All cleaning is in a script that starts from the untouched raw file. It documents each step with comments, validates the final file against explicit rules, and writes a cleaning log of how many rows and values each decision affected, plus a codebook. Anyone can rerun it and get the same analysis file.`}],
read:'Lewis, C. (2024). <i>Data Management in Large-Scale Education Research</i>, the data cleaning chapter (free online at datamgmtinedresearch.com). Van der Loo, M., &amp; de Jonge, E. (2018). <i>Statistical Data Cleaning with Applications in R</i>. Wiley. Wickham, H., Çetinkaya-Rundel, M., &amp; Grolemund, G. (2023). <i>R for Data Science</i> (2nd ed.), the chapters on strings, regular expressions, factors, dates and joins. Curran, P. G. (2016). Methods for the detection of carelessly invalid responses in survey data. <i>Journal of Experimental Social Psychology, 66</i>, 4–19.',
next:['0.7 Data quality, outliers and missing data','0-7-data-quality.html']
});
