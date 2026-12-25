

Imagine your friend asks, "How did the class do on the quiz?" You could read out all 28 scores. Your friend would stop listening by the fourth one. What they actually want is a short answer: "Most people got around 40 out of 50, scores ranged from about 25 to 49, and a couple of people bombed it."

That short answer is **descriptive statistics**: a handful of numbers (and pictures) that summarize a pile of data so a human can understand it. This chapter teaches the most important ones. They're also the building blocks for everything later in the book, so it's worth taking your time here.

We'll answer four questions about any set of numbers:

1. **Where is the middle?** (central tendency: mean, median, mode)
2. **How spread out are the numbers?** (variability: range, IQR, variance, standard deviation)
3. **What shape do they make?** (skew and kurtosis)
4. **How do two variables move together?** (correlation)

::: {.box .remember}
A **statistic** is just a number calculated from data. "Descriptive" statistics describe the data you have. Later chapters use "inferential" statistics to guess about people you *didn't* measure.
:::

Throughout this chapter we'll use small made-up examples you can check with a calculator, and the CRMHL practice survey: 600 middle school students from 20 schools, with questions about sleep, counselor visits, mental health knowledge and more. Here's how to load it in R:



```{.r}
survey <- read.csv("school_survey.csv")
nrow(survey)
```



```{.output}
[1] 600
```



::: {.box .code}
`read.csv()` opens the survey file as a table called `survey`; `nrow()` counts its rows (students).
:::


## Measures of central tendency

"Central tendency" is a fancy name for a simple idea: **what's a typical value?** There are three common answers: the mean, the median and the mode.

::: {.box .analogy}
Imagine describing a new town to a friend in one sentence: "a typical house costs about…" Central tendency is that one-sentence summary. The **mean**, **median** and **mode** are three different ways to pick the "typical" house.

**Remember:** central tendency answers "what's a typical value?"
:::

### The mean

The **mean** is what most people call "the average." Add up all the values, then divide by how many there are.

Let's start tiny. Five friends report how many hours they slept last night:

| Friend | Ana | Ben | Cris | Dee | Eli |
|---|---|---|---|---|---|
| Hours | 6 | 7 | 8 | 5 | 9 |

Add them up: $6 + 7 + 8 + 5 + 9 = 35$. There are 5 friends, so the mean is $35 \div 5 = 7$ hours.

That's it. That's the mean. Now let's write the same thing the way statisticians do, because you'll see this notation everywhere.

$$\bar{X} = \frac{1}{N}\sum_{i=1}^{N} X_i$$

::: {.box .formula}
Read it piece by piece:

- $X$ is the variable (hours of sleep). $X_1$ is the first person's value (Ana's 6), $X_2$ is the second (Ben's 7), and so on.
- $N$ is how many values there are (5).
- $\sum$ is the Greek capital letter **sigma**. It just means **"add up."** The little $i = 1$ underneath and $N$ on top mean "add up $X_i$ for every $i$ from 1 to $N$": $X_1 + X_2 + X_3 + X_4 + X_5$.
- $\frac{1}{N}$ means "then divide by $N$."
- $\bar{X}$ (say "X-bar") is the mean.

So the formula says exactly what we did by hand: **add them all up, divide by how many.**
:::

::: {.box .analogy}
Think of the mean as the **balance point of a seesaw**. Put a weight on the seesaw at each value: 5, 6, 7, 8 and 9. The mean is where you'd put the pivot so the seesaw balances perfectly. Keep this picture; it explains almost everything about how the mean behaves.
:::



![The mean is the balance point. Each block is one friend's hours of sleep; the triangle sits at the mean, 7.](figures/ch05-seesaw-1.png)



::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Find the mean.

1. Add them: $2 + 3 + 3 + 4 + 5 + 6 + 12 = 35$.
2. Count them: $N = 7$.
3. Divide: $\bar{X} = 35 / 7 = 5$.

**Answer:** The mean is 5 hours.
:::

### Calculating the mean in R

R can do the adding and dividing for you. First we store the five values in a **vector** (a list of numbers) using `c()`, which stands for "combine":



```{.r}
sleep <- c(6, 7, 8, 5, 9)
sum(sleep)
```



```{.output}
[1] 35
```



```{.r}
length(sleep)
```



```{.output}
[1] 5
```



```{.r}
sum(sleep) / length(sleep)
```



```{.output}
[1] 7
```



::: {.box .code}
Here's what each part does:

- `sleep <- c(...)` stores the five values.
- `sum()` adds them (35) and `length()` counts them (5).
- The last line divides one by the other: the mean, worked out the long way.
:::


That works, but R has a shortcut that does all three steps at once:



```{.r}
mean(sleep)
```



```{.output}
[1] 7
```



::: {.box .code}
`mean()` does the adding and dividing in one step.
:::


With the real survey, you pick a column with `$`. Here's the mean hours of sleep for all 600 students:



```{.r}
mean(survey$sleep_hrs)
```



```{.output}
[1] 7.913833
```



::: {.box .code}
`survey$sleep_hrs` picks the sleep column from the survey table, and `mean()` averages all 600 values.
:::


::: {.box .mistake}
If even one value is missing (R writes missing values as `NA`), `mean()` returns `NA`. That's R being honest: you can't know the average if you don't know one of the numbers. Tell R to skip missing values with `na.rm = TRUE` ("NA remove"). The survey's help-seeking intention has some missing answers:



```{.r}
mean(survey$help_intent)
```



```{.output}
[1] NA
```



```{.r}
mean(survey$help_intent, na.rm = TRUE)
```



```{.output}
[1] 4.762617
```



::: {.box .code}
Here's what each part does:

- Line 1 returns `NA`, because some students left this question blank.
- `na.rm = TRUE` ("NA remove") tells R to skip the blanks and average the rest.
:::

:::

::: {.box .worked}
**Problem.** Check the hand calculation in R, both the long way and with `mean()`.



```{.r}
screen <- c(2, 3, 3, 4, 5, 6, 12)
sum(screen) / length(screen)
```



```{.output}
[1] 5
```



```{.r}
mean(screen)
```



```{.output}
[1] 5
```



**The code:**

The long way (total ÷ count) and the shortcut `mean()` should give the same answer.


**Answer:** Both give 5.
:::

### The median

The **median** is the middle value once you line the numbers up from smallest to largest. Half the values are below it and half are above it.

::: {.box .analogy}
Line everyone up by height. The **median** is the person standing exactly in the middle of the line: half the people are shorter, half are taller. It doesn't matter how tall the tallest person is; the middle person stays the middle person.

**Remember:** median = the middle of the line.
:::

With our five sleepers, sort first: 5, 6, **7**, 8, 9. The middle one is 7, so the median is 7.

What if there's an even number of values? Then there are two middle values, and the median is halfway between them. Add a sixth friend who slept 10 hours: 5, 6, **7, 8**, 9, 10. The median is $(7 + 8) / 2 = 7.5$.

::: {.box .plain}
To find the median: sort the numbers, then take the middle one. If there are two middle ones, take the average of those two.
:::



```{.r}
median(sleep)
```



```{.output}
[1] 7
```



```{.r}
median(c(sleep, 10))
```



```{.output}
[1] 7.5
```



::: {.box .code}
Here's what each part does:

- `median()` finds the middle value once the values are sorted.
- `c(sleep, 10)` adds a sixth value (10) to the five, so the median becomes the average of the two middle values.
:::


<details class="check"><summary>Seven students scored 12, 15, 9, 20, 15, 11 and 18 on a quiz. What's the median?</summary>

Sort them: 9, 11, 12, **15**, 15, 18, 20. There are 7 values, so the middle one is the 4th: **15**.

</details>

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Find the median. Then add an eighth student with 1 hour and find it again.

1. The values are already sorted. With 7 values, the middle one is the 4th: **4**.
2. Add 1 hour: 1, 2, 3, 3, 4, 5, 6, 12. Now there are 8 values, so there are two middle ones (4th and 5th): 3 and 4.
3. Average them: $(3 + 4)/2 = 3.5$.

**Answer:** 4 hours, then 3.5 hours with eight students.
:::

### Mean or median? What's the difference?

Usually the mean and median are close. They split apart when the data have a few values far away from the rest. Watch what happens when Eli, instead of sleeping 9 hours, says he slept 20 (maybe he had the flu, maybe he typed it wrong):

::: {.box .analogy}
Back to the seesaw, now with five kids on it. The **mean** is the balance point. If one kid scoots to the very end, the balance point moves a lot toward them. The **median** is simply the kid in the middle seat, and they don't move at all when someone at the end scoots further out.

**Remember:** one extreme value drags the mean but barely nudges the median.
:::



```{.r}
sleep_flu <- c(6, 7, 8, 5, 20)
mean(sleep_flu)
```



```{.output}
[1] 9.2
```



```{.r}
median(sleep_flu)
```



```{.output}
[1] 7
```



::: {.box .code}
One extreme value (20) is stored with four ordinary ones; compare how far `mean()` moves with how little `median()` does.
:::


The median didn't move at all: it's still 7. But the mean jumped from 7 to 9.2, a number that describes **nobody** in the group. Remember the seesaw: one heavy weight far out on the end drags the balance point toward it. The median only cares about who's in the middle, so it ignores how far away the extreme values are.



![Counselor visits in the CRMHL survey. Most students never visited, but a few visited many times. Those few pull the mean (orange) to the right of the median (blue).](figures/ch05-meanmedian-1.png)



So which should you use? It depends on your data and on your question:

| Situation | Use | Why |
|---|---|---|
| Numbers bunched in a hump with no extreme values (sleep hours, heights) | **Mean** | It uses every value, so it's the most precise. |
| A few extreme values, or a long tail (income, house prices, counselor visits) | **Median** (and often the mean too) | It describes the typical person and isn't dragged around. |
| You care about totals (budgets, total visits) | **Mean** | Mean × number of people = the total. |
| Categories (favorite lunch, home language) | **Mode** | You can't average categories (see below). |

::: {.box .fun}
The average family has about 2 kids, but news stories love lines like "the average family has 1.9 children," and no family has 1.9 children. A mean describes a group, not any one person in it.
:::

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Mean is 5 and median is 4. Which describes a "typical" student better? What happens if the 12 is a typo for 2?

1. Six of seven students are at 6 hours or below; the 12 pulls the mean up. The median ignores how extreme the 12 is.
2. Fix the typo: 2, 2, 3, 3, 4, 5, 6. Mean $= 25/7 = 3.57$ (dropped by 1.43). Median = 3 (dropped by 1, just because the order shifted).

**Answer:** The median (4) is more typical here. The mean reacts strongly to one extreme value; the median barely does.
:::

### A real-life example

Here's where the choice really matters. Imagine a small town with 9 households. Eight earn between \$40,000 and \$70,000 a year, and one belongs to a tech billionaire:



```{.r}
income <- c(42, 45, 51, 55, 58, 60, 64, 70, 950000) # in thousands of dollars
mean(income)
```



```{.output}
[1] 105605
```



```{.r}
median(income)
```



```{.output}
[1] 58
```



::: {.box .code}
The ninth household's income (950,000 thousand) is so large that the mean jumps, while the median stays at a typical household's income. Text after `#` is a note for you; R ignores it.
:::


The mean says the "average household" earns over \$105 million a year. The median says \$58,000. If a news story or a real estate ad reports the mean, the town sounds incredibly rich; the median tells you what life is like for a typical family. This is why governments report **median** household income, not mean income.

The same thing happens at school. In the CRMHL survey, counselor visits have a mean of 1.37 but a median of 0:



```{.r}
mean(survey$counselor_visits)
```



```{.output}
[1] 1.366667
```



```{.r}
median(survey$counselor_visits)
```



```{.output}
[1] 0
```



::: {.box .code}
The mean and median of counselor visits, for comparison. Most students made few visits and a handful made many, so the mean is pulled higher than the median.
:::


Both numbers are true. The median says the typical student never visited the counselor. The mean says that, across the whole school, there were well over one visit per student, because a small group of students visited a lot. If you're the counselor planning your schedule, you need the mean (1.37 visits × 600 students ≈ 820 visits a year). If you want to describe a typical student, you need the median. Reporting both tells the whole story.

::: {.box .worked}
**Problem.** Five households on a street earn \$40k, \$45k, \$50k, \$55k and \$60k. A new family earning \$1,000k moves in. What happens to the mean and median income?

1. Before: mean $= 250/5 = 50$k; median = 50k.
2. After: mean $= 1250/6 \approx 208$k; median = average of 50k and 55k = 52.5k.

**Answer:** The mean jumps fourfold while the median barely moves. That's why reports of typical income use the median.
:::

### Trimmed mean

A **trimmed mean** is a compromise: chop off a small percentage of the lowest and highest values, then take the mean of what's left. Olympic judging works like this: the highest and lowest judges' scores are thrown out before averaging, so one strangely generous or strangely harsh judge can't decide the medal.

::: {.box .analogy}
The Olympic judges example above **is** the analogy: throw out the highest and lowest scores, then average the rest. One extreme judge can't decide the medal.

**Remember:** a trimmed mean drops the extremes from both ends before averaging.
:::

::: {.box .example}
Ten students report hours of homework last week: 2, 3, 3, 4, 4, 5, 5, 6, 7, 31.

- Mean: $70 \div 10 = 7.0$ hours (pulled up by the 31).
- Median: average of the 5th and 6th values, $(4 + 5) \div 2 = 4.5$ hours.
- 10% trimmed mean: drop 10% from each end (one value at each end: the 2 and the 31), then average the remaining eight: $37 \div 8 = 4.625$ hours.
:::



```{.r}
homework <- c(2, 3, 3, 4, 4, 5, 5, 6, 7, 31)
mean(homework)
```



```{.output}
[1] 7
```



```{.r}
mean(homework, trim = 0.1)
```



```{.output}
[1] 4.625
```



```{.r}
median(homework)
```



```{.output}
[1] 4.5
```



::: {.box .code}
Here's what each part does:

- `trim = 0.1` drops the lowest 10% and highest 10% of values (here one from each end) before averaging: a **trimmed mean**.
- Compare it with the ordinary mean and the median.
:::


A 0% trimmed mean is the ordinary mean. A 50% trimmed mean throws away everything except the middle, which gives you the median. Trimmed means sit somewhere in between.

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Compute a trimmed mean that drops the single lowest and highest value.

1. Drop the 2 and the 12: 3, 3, 4, 5, 6.
2. Average the rest: $(3 + 3 + 4 + 5 + 6)/5 = 21/5 = 4.2$.



```{.r}
mean(c(2, 3, 3, 4, 5, 6, 12), trim = 1/7)
```



```{.output}
[1] 4.2
```



**The code:**

`trim = 1/7` drops 1 of the 7 values from each end before averaging.


**Answer:** 4.2, between the median (4) and mean (5): resistant to the outlier but still using most of the data.
:::

### Mode

The **mode** is the value that appears most often. It's the only measure of central tendency that works for **categories**, like favorite lunch or home language, where "adding up and dividing" makes no sense.

::: {.box .analogy}
The mode is the most popular item on a cafeteria menu: whatever the most students ordered. You can't average "pizza" and "tacos," but you can see which one was picked most.

**Remember:** mode = the most common answer, and it works for categories.
:::

R doesn't have a built-in mode function (it has a function called `mode()`, but it does something completely different, which is a classic beginner trap). Instead, count how often each value appears with `table()` and look for the biggest count:



```{.r}
table(survey$home_language)
```



```{.output}

   English      Other    Spanish    Tagalog Vietnamese 
       210         64        195         66         65 
```



::: {.box .code}
`table()` counts how many students gave each home language. The biggest count is the mode.
:::


English is the most common home language, so it's the mode. To sort the counts from most to least common:



```{.r}
sort(table(survey$home_language), decreasing = TRUE)
```



```{.output}

   English    Spanish    Tagalog Vietnamese      Other 
       210        195         66         65         64 
```



::: {.box .code}
Inside out: `table()` counts each language, then `sort(..., decreasing = TRUE)` lists the counts from largest to smallest.
:::


The mode can also be useful for numbers when the most common value matters more than the average. A shoe store doesn't care about the mean shoe size (size 8.73 doesn't exist); it cares about which size sells most.

<details class="check"><summary>A teacher records each student's favorite subject: math, art, art, science, music, art, math. Which measure of central tendency can she use, and what is it?</summary>

Only the **mode**, because subjects are categories, not numbers. Art appears 3 times, more than any other, so the mode is **art**. A mean or median of "subjects" makes no sense.

</details>

::: {.box .worked}
**Problem.** Find the mode of (a) screen time 2, 3, 3, 4, 5, 6, 12 and (b) favorite subjects: math, art, math, science, art, math.

1. (a) Count each value: only 3 appears twice. Mode = **3 hours**.
2. (b) Math 3, art 2, science 1. Mode = **math**.



```{.r}
table(c("math", "art", "math", "science", "art", "math"))
```



```{.output}

    art    math science 
      2       3       1 
```



**The code:**

`table()` counts each subject; the largest count is the mode.


**Answer:** 3 hours and math. The mode is the only "average" that works for categories like subjects.
:::

## Measures of variability

Knowing the middle isn't enough. Look at two classes that both averaged 70 on a test:

::: {.box .analogy}
Two pizza places both deliver in 30 minutes **on average**. One always takes 28 to 32 minutes. The other takes anywhere from 10 to 50. The averages match, but you'd trust only one of them before a party. Variability measures that difference: how spread out the values are around the middle.

**Remember:** the center tells you what's typical; the spread tells you how much to trust "typical."
:::



![Two classes with the same mean (70) but very different spread. In Class A almost everyone scored near 70; in Class B scores ran from the 40s to the 90s.](figures/ch05-twoclasses-1.png)



The means are identical, but these classes are very different. In Class A, everyone understood about the same amount. In Class B, some students are acing it and some are lost. A teacher would want to know that! **Variability** (also called spread or dispersion) measures how far the values are from each other. There are several ways to measure it.

### Range

The **range** is the biggest value minus the smallest. For our five sleepers (5 to 9 hours) the range is $9 - 5 = 4$ hours.

::: {.box .analogy}
The range is the distance between the shortest and the tallest kid in class. It's easy to measure, but one unusually tall kid changes it completely.

**Remember:** range = biggest minus smallest, and it's at the mercy of the extremes.
:::



```{.r}
range(sleep)               # gives the smallest and largest
```



```{.output}
[1] 5 9
```



```{.r}
max(sleep) - min(sleep)    # the range as one number
```



```{.output}
[1] 4
```



::: {.box .code}
Here's what each part does:

- `range()` returns two numbers: the smallest and the largest.
- `max(sleep) - min(sleep)` subtracts them to give the range as one number.
:::


The range is easy to understand, but it only uses the two most extreme values, so one weird value changes it completely. With Eli's 20 hours of "flu sleep," the range jumps from 4 to 15. It's useful for spotting impossible values (a sleep time of 30 hours means a typo), but it's a poor summary of how spread out most of the data are.

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Find the range. What if the 12 weren't there?

1. Range = largest − smallest = $12 - 2 = 10$ hours.
2. Without the 12, the largest is 6: range $= 6 - 2 = 4$.

**Answer:** 10 hours, but only 4 without one student. The range depends entirely on the two most extreme values.
:::

### Interquartile range

The **interquartile range (IQR)** fixes the range's problem by ignoring the extremes. Line up the data and cut it into four equal parts:

::: {.box .analogy}
Think of a line of 100 runners at the finish. Ignore the 25 fastest and the 25 slowest. The **IQR** is the time gap between the first and last of the middle 50 runners: how spread out the "regular" runners are, without the record-breakers or the walkers.

**Remember:** IQR = the spread of the middle half.
:::

- the **first quartile** (Q1) is the value 25% of the way up the line,
- the **median** is 50% of the way up,
- the **third quartile** (Q3) is 75% of the way up.

The IQR is $Q3 - Q1$: the width of the **middle half** of the data.

::: {.box .plain}
The IQR answers: "If I ignore the lowest quarter and the highest quarter of people, how spread out is everyone else?"
:::



```{.r}
quantile(survey$sleep_hrs)
```



```{.output}
  0%  25%  50%  75% 100% 
 4.5  7.1  7.9  8.8 12.0 
```



```{.r}
IQR(survey$sleep_hrs)
```



```{.output}
[1] 1.7
```



::: {.box .code}
Here's what each part does:

- `quantile()` gives the 0%, 25%, 50%, 75% and 100% points: minimum, Q1, median, Q3, maximum.
- `IQR()` is Q3 − Q1, the spread of the middle half.
:::


`quantile()` shows the minimum (0%), Q1 (25%), median (50%), Q3 (75%) and maximum (100%). The middle half of students sleep between 7.1 and 8.8 hours, so the IQR is 1.7 hours.

A **box plot** is a picture of exactly these numbers. The box runs from Q1 to Q3 (so its length is the IQR), the line inside is the median, and the "whiskers" reach out to the most extreme values that aren't unusually far away. Dots beyond the whiskers are possible outliers.



![A box plot of hours of sleep. The box holds the middle half of students; the thick line is the median.](figures/ch05-boxplot-1.png)



::: {.box .mistake}
Different programs calculate quartiles in slightly different ways (R alone has nine methods!), so your hand calculation, R and Excel can disagree a little with small data sets. That's normal and the differences shrink as you get more data.
:::

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Find the interquartile range (IQR).

1. Q1 is the 25th percentile and Q3 the 75th. R's default method gives Q1 = 3 and Q3 = 5.5 (5.5 sits halfway between 5 and 6).
2. IQR = $Q3 - Q1 = 5.5 - 3 = 2.5$.



```{.r}
screen <- c(2, 3, 3, 4, 5, 6, 12)
quantile(screen, c(0.25, 0.75))
```



```{.output}
25% 75% 
3.0 5.5 
```



```{.r}
IQR(screen)
```



```{.output}
[1] 2.5
```



**The code:**

`quantile(x, c(0.25, 0.75))` asks for just Q1 and Q3; `IQR()` subtracts them. R's quartile method can differ slightly from hand methods.


**Answer:** The middle half of students spans 2.5 hours. The 12 doesn't affect it at all.
:::

### Mean absolute deviation

Now let's build a measure of spread that uses **every** value. The natural idea: measure how far each value is from the mean, then take the average of those distances.

::: {.box .analogy}
Imagine everyone in class standing on a number line, with a flag at the mean. Measure how many steps each person is from the flag, ignoring which side they're on, then average those step counts. That's the mean absolute deviation: the typical distance from the middle.

**Remember:** MAD = the average number of steps from the flag.
:::

Back to our five sleepers (mean = 7). Each value's **deviation** is how far it is from the mean:

| Friend | Hours $X$ | Deviation $X - \bar{X}$ | Distance $\lvert X - \bar{X} \rvert$ |
|---|---|---|---|
| Ana | 6 | −1 | 1 |
| Ben | 7 | 0 | 0 |
| Cris | 8 | +1 | 1 |
| Dee | 5 | −2 | 2 |
| Eli | 9 | +2 | 2 |
| **Total** | | **0** | **6** |

Notice the deviations add up to **zero**. That always happens: the mean is the balance point, so the pushes below it exactly cancel the pushes above it. To stop them canceling, we take the **absolute value** (ignore the minus sign, written $\lvert \ \rvert$). The distances add to 6, so the **mean absolute deviation** is $6 \div 5 = 1.2$ hours: on average, a friend's sleep is 1.2 hours away from the mean.

$$\text{mean absolute deviation} = \frac{1}{N}\sum_{i=1}^{N} \lvert X_i - \bar{X} \rvert$$



```{.r}
mean(abs(sleep - mean(sleep)))
```



```{.output}
[1] 1.2
```



::: {.box .code}
Inside out: `sleep - mean(sleep)` gives each value's distance from the mean, `abs()` removes the minus signs, and the outer `mean()` averages those distances.
:::


This is a perfectly sensible measure and very easy to explain. Statisticians mostly use a different one, though, for mathematical reasons you'll see next.

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Find the mean absolute deviation from the mean (5).

1. Distances from 5: 3, 2, 2, 1, 0, 1, 7.
2. Add them: $3 + 2 + 2 + 1 + 0 + 1 + 7 = 16$.
3. Average: $16/7 = 2.29$.

**Answer:** On average, students are about 2.3 hours away from the mean.
:::

### Variance

The **variance** gets rid of the minus signs a different way: instead of ignoring them, it **squares** each deviation (a negative number times itself is positive). Then it averages the squared deviations.

::: {.box .analogy}
Variance is like a penalty system where being far from the mean costs extra. One step away costs 1 point; two steps cost 4; three steps cost 9 (each distance is **squared**). Average the penalties and you have the variance. Big misses count much more than small ones.

**Remember:** variance = the average **squared** distance from the mean.
:::

| Friend | Deviation | Squared deviation |
|---|---|---|
| Ana | −1 | 1 |
| Ben | 0 | 0 |
| Cris | +1 | 1 |
| Dee | −2 | 4 |
| Eli | +2 | 4 |
| **Total** | | **10** |

There's one twist. When we calculate the variance from a **sample** (which is almost always), we divide by $N - 1$ instead of $N$:

$$s^2 = \frac{1}{N - 1}\sum_{i=1}^{N} (X_i - \bar{X})^2 = \frac{10}{5 - 1} = 2.5$$



```{.r}
var(sleep)
```



```{.output}
[1] 2.5
```



::: {.box .code}
`var()` computes the variance using N − 1, just like the formula above.
:::


::: {.box .plain}
**Why $N - 1$?** Your data hug their own mean more tightly than they hug the true average of everyone in the world (the mean was calculated from those same data, after all). So distances from the sample mean are a bit too small, on average. Dividing by a slightly smaller number, $N - 1$, nudges the answer up to fix that. You'll see the full reason in Chapter 9. For now: **R's `var()` and `sd()` divide by $N - 1$, and that's what you want.**
:::

The variance has an annoying problem: its units are **squared**. Our sleep variance is 2.5 "squared hours." What's a squared hour? Nobody knows. That's why we usually take one more step.

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Find the sample variance.

| $X$ | $X - \bar{X}$ | $(X - \bar{X})^2$ |
|---|---|---|
| 2 | −3 | 9 |
| 3 | −2 | 4 |
| 3 | −2 | 4 |
| 4 | −1 | 1 |
| 5 | 0 | 0 |
| 6 | 1 | 1 |
| 12 | 7 | 49 |
| | sum = 0 | sum = 68 |

1. The deviations always add to 0, which is why we square them.
2. Divide the sum of squares by $N - 1 = 6$: $68/6 = 11.33$.



```{.r}
var(c(2, 3, 3, 4, 5, 6, 12))
```



```{.output}
[1] 11.33333
```



**The code:**

`var()` gives the sample variance (dividing by N − 1).


**Answer:** 11.33 hours² (squared units, which is hard to interpret; hence the SD).
:::

### Standard deviation

The **standard deviation (SD)** is the square root of the variance. Taking the square root undoes the squaring and puts us back in the original units:

::: {.box .analogy}
Variance is measured in "squared hours," which nobody can picture. The SD is the square root, which converts back to plain hours. Think of the SD as the **typical distance** between a student and the average: "most students sleep within about an hour of 7.9."

**Remember:** SD = the typical distance from the mean, in the original units.
:::

$$s = \sqrt{s^2} = \sqrt{2.5} \approx 1.58 \text{ hours}$$



```{.r}
sd(sleep)
```



```{.output}
[1] 1.581139
```



```{.r}
sd(survey$sleep_hrs)
```



```{.output}
[1] 1.185271
```



::: {.box .code}
`sd()` gives the standard deviation (the square root of the variance), first for the five sleepers, then for all 600 students.
:::


::: {.box .plain}
The standard deviation is roughly **"the typical distance of a value from the mean."** A small SD means most values are close to the mean; a large SD means they're spread out.
:::

The SD is the most important measure of spread in statistics, and here's a rule of thumb that makes it useful immediately: for data shaped like a hump (a "bell curve"), about **68%** of values fall within 1 SD of the mean, and about **95%** fall within 2 SDs.



![Sleep hours of 600 students. The shaded band is the mean plus or minus one standard deviation; it holds about two-thirds of students.](figures/ch05-sdrule-1.png)



For our survey, the mean is 7.91 hours and the SD is 1.19 hours, so about two-thirds of students sleep between 6.7 and 9.1 hours a night. One number, the SD, just told you a lot about 600 people.

<details class="check"><summary>Two basketball players both average 15 points a game. Player A's SD is 2 points; Player B's SD is 9 points. Which player would you trust to score about 15 in the next game?</summary>

**Player A.** A small SD means their games are all close to their average. Player B is streaky: some nights 30 points, some nights 5. Same mean, very different consistency.

</details>

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Find the standard deviation and say what it means.

1. Take the square root of the variance: $\sqrt{11.33} = 3.37$.
2. Back in hours: a typical student is roughly 3.4 hours from the mean of 5.



```{.r}
sd(c(2, 3, 3, 4, 5, 6, 12))
```



```{.output}
[1] 3.366502
```



**The code:**

`sd()` is the square root of the variance.


**Answer:** SD ≈ 3.37 hours. Notice that 49 of the 68 in the sum of squares came from the 12, so one student inflates the SD a lot.
:::

### Median absolute deviation

The standard deviation squares the distances, so it's even more sensitive to extreme values than the mean. If you're using the median because your data have outliers, pair it with a robust measure of spread: the IQR, or the **median absolute deviation (MAD)**. The MAD is the median of the distances from the median.

::: {.box .analogy}
If the median is the middle kid in the line, the MAD is the **typical** distance from that middle kid, chosen in a way that one kid far away can't distort. It's the outlier-proof partner of the median, the way the SD partners the mean.

**Remember:** mean goes with SD; median goes with IQR or MAD.
:::

For our five sleepers: the median is 7, the distances are 1, 0, 1, 2, 2, and the median of those distances is 1.



```{.r}
mad(sleep, constant = 1)
```



```{.output}
[1] 1
```



```{.r}
mad(sleep)
```



```{.output}
[1] 1.4826
```



::: {.box .code}
Here's what each part does:

- `mad(sleep, constant = 1)` is the plain median absolute deviation.
- `mad(sleep)` multiplies it by 1.4826 (R's default) so it's on the same scale as the SD for normal data.
:::


By default, R's `mad()` multiplies the answer by about 1.48. That scaling makes it comparable to the SD when the data are bell-shaped, so you can read it as "a standard deviation that isn't fooled by outliers." Use `constant = 1` if you want the raw median distance.

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Find the median absolute deviation (MAD) from the median (4).

1. Distances from 4: 2, 1, 1, 0, 1, 2, 8.
2. Sort them: 0, 1, 1, 1, 2, 2, 8. The middle (4th) value is **1**.
3. R multiplies by 1.4826 so it matches the SD for normal data: $1 \times 1.4826 = 1.48$.



```{.r}
mad(c(2, 3, 3, 4, 5, 6, 12))
```



```{.output}
[1] 1.4826
```



**The code:**

`mad()` includes the 1.4826 scaling by default.


**Answer:** Raw MAD = 1; R's scaled MAD = 1.48. Compare with the SD of 3.37, which the outlier inflates.
:::

### Which measure to use?

| Measure | What it tells you | Good for | Watch out |
|---|---|---|---|
| Range | Distance from smallest to largest | Spotting impossible values | One extreme value changes it |
| IQR | Width of the middle half | Skewed data; goes with the median | Ignores half the data |
| Mean absolute deviation | Average distance from the mean | Explaining spread to anyone | Rarely used in formulas |
| Variance | Average squared distance | The math behind most tests | Squared units: hard to interpret |
| Standard deviation | Typical distance from the mean | Most reporting; goes with the mean | Sensitive to outliers |
| MAD | Median distance from the median | Data with outliers | Less familiar to readers |

::: {.box .remember}
Report the **mean with the SD** for hump-shaped data, and the **median with the IQR** for skewed data or data with outliers.
:::

::: {.box .worked}
**Problem.** Pick a center and a spread for each: (a) test scores, roughly symmetric, no outliers; (b) family income, with a few very rich families; (c) favorite lunch option.

1. (a) Symmetric, no outliers → **mean and SD**.
2. (b) Skewed with outliers → **median and IQR** (or MAD).
3. (c) Categories → **mode**, plus a count or percentage table.

**Answer:** mean/SD; median/IQR; mode.
:::

## Skew and kurtosis

Two more numbers describe the **shape** of the data.

::: {.box .analogy}
Think of a slide in a playground. **Skew** is which way the long, gentle slope runs: a long tail to the right (a few very large values) is positive skew, like income. **Kurtosis** is about how heavy the tails are: how often you get values far out on the slope compared with a normal curve.

**Remember:** skew = which way the tail stretches; kurtosis = how heavy the tails are.
:::

**Skewness** measures how lopsided the data are. If the values bunch up on the left and trail off in a long tail to the right, the data are **positively** (right) skewed. Income, house prices and counselor visits are like this. A long tail to the left is **negative** (left) skew, like scores on an easy test, where most people score high and a few score low. Symmetric data have a skew near zero.



![Left skew, no skew and right skew. The tail points in the direction of the skew.](figures/ch05-skew-1.png)



::: {.box .plain}
A quick clue for skew without any calculation: **compare the mean and the median.** If the mean is well above the median, the data are skewed right (the tail is pulling the mean). If it's well below, they're skewed left.
:::

**Kurtosis** measures how "heavy" the tails are: how often you get values far from the middle, compared with a bell curve. High kurtosis means more extreme values than a bell curve would give; low kurtosis means fewer. In practice, kurtosis is reported much less often than skew.



```{.r}
library(psych)
```



```{.output .msg}

Attaching package: 'psych'
```



```{.output .msg}
The following objects are masked from 'package:ggplot2':

    %+%, alpha
```



```{.r}
skew(survey$sleep_hrs)
```



```{.output}
[1] 0.1830474
```



```{.r}
skew(survey$counselor_visits)
```



```{.output}
[1] 3.130206
```



```{.r}
kurtosi(survey$counselor_visits)
```



```{.output}
[1] 13.20687
```



::: {.box .code}
Here's what each part does:

- `library(psych)` switches on the psych package (install it once with `install.packages("psych")`).
- `skew()` measures lopsidedness: near 0 is symmetric, positive means a long right tail.
- `kurtosi()` (spelled without the final s) measures how heavy the tails are.
:::


Sleep is close to symmetric (skew near 0). Counselor visits are strongly right-skewed and have very heavy tails: most students are at zero and a few are far out. A rough guide: a skew between −1 and 1 is mild; beyond ±2 is strong.

::: {.box .worked}
Seven students report daily screen time (hours): **2, 3, 3, 4, 5, 6, 12**.

**Problem.** Is the screen-time distribution skewed? In which direction?

1. Compare mean and median: mean (5) > median (4). A mean dragged above the median suggests a long **right** tail.
2. Look at the values: most are 2–6, with one far out at 12, on the high side.
3. R's skewness:



```{.r}
psych::skew(c(2, 3, 3, 4, 5, 6, 12))
```



```{.output}
[1] 1.123277
```



**The code:**

`psych::skew()` uses `skew()` from the psych package without switching the whole package on.


**Answer:** Skew ≈ 1.12, positive: the distribution is **right-skewed** (positively skewed).
:::

## Getting an overall summary of a variable

Calculating every statistic one at a time gets tedious. R has functions that summarize everything at once.

::: {.box .analogy}
`summary()` and `describe()` are like a car's dashboard: instead of checking the speed, fuel and temperature one at a time, you see all the important readings at a glance.

**Remember:** one function, the whole dashboard.
:::

### "Describing" a variable

`summary()` gives the minimum, quartiles, median, mean and maximum in one go:



```{.r}
summary(survey$sleep_hrs)
```



```{.output}
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  4.500   7.100   7.900   7.914   8.800  12.000 
```



::: {.box .code}
Six numbers in one go: minimum, Q1, median, mean, Q3, maximum.
:::


It's smart about the type of variable. For a TRUE/FALSE variable it counts each answer, and for a variable with missing values it tells you how many are missing:



```{.r}
summary(survey$first_gen)
```



```{.output}
   Mode   FALSE    TRUE 
logical     272     328 
```



```{.r}
summary(survey$help_intent)
```



```{.output}
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max.    NA's 
  1.000   4.000   5.000   4.763   6.000   7.000      65 
```



::: {.box .code}
For a TRUE/FALSE column, `summary()` counts each answer; for a number column with blanks, it adds a count of `NA`s.
:::


For categories, turn the variable into a **factor** first (R's name for a categorical variable) and `summary()` counts each category:



```{.r}
summary(factor(survey$condition))
```



```{.output}
  CRMHL control 
    300     300 
```



::: {.box .code}
`factor()` turns the text into categories, and `summary()` of a factor counts each category.
:::


::: {.box .worked}
**Problem.** Get all the main statistics for the screen-time data in one line, and check two of them against the hand calculations above.



```{.r}
psych::describe(c(2, 3, 3, 4, 5, 6, 12))
```



```{.output}
   vars n mean   sd median trimmed  mad min max range
X1    1 7    5 3.37      4       5 1.48   2  12    10
   skew kurtosis   se
X1 1.12     -0.2 1.27
```



**The code:**

`describe()` prints n, mean, SD, median and more in one row.


1. `mean` = 5 and `sd` = 3.37, matching the worked examples.
2. `median` = 4, `trimmed` (R's default trims 10%, which here drops nothing, so it equals 5), `mad` = 1.48, `skew` = 1.12.

**Answer:** `describe()` reproduces every hand calculation at once.
:::

### "Describing" a data frame

`summary()` also works on a whole data frame, summarizing every column. Here are a few columns:



```{.r}
summary(survey[, c("grade", "sleep_hrs", "counselor_visits", "help_intent")])
```



```{.output}
     grade         sleep_hrs      counselor_visits
 Min.   :6.000   Min.   : 4.500   Min.   : 0.000  
 1st Qu.:6.000   1st Qu.: 7.100   1st Qu.: 0.000  
 Median :7.000   Median : 7.900   Median : 0.000  
 Mean   :7.068   Mean   : 7.914   Mean   : 1.367  
 3rd Qu.:8.000   3rd Qu.: 8.800   3rd Qu.: 2.000  
 Max.   :8.000   Max.   :12.000   Max.   :20.000  
                                                  
  help_intent   
 Min.   :1.000  
 1st Qu.:4.000  
 Median :5.000  
 Mean   :4.763  
 3rd Qu.:6.000  
 Max.   :7.000  
 NA's   :65     
```



::: {.box .code}
`survey[, c(...)]` keeps four columns; `summary()` summarizes each one.
:::


The `psych` package's `describe()` gives a fuller table, including the SD, skew and kurtosis:



```{.r}
describe(survey[, c("sleep_hrs", "counselor_visits", "mhl_post")])
```



```{.output}
                 vars   n  mean   sd median trimmed  mad
sleep_hrs           1 600  7.91 1.19    7.9    7.89 1.19
counselor_visits    2 600  1.37 2.44    0.0    0.81 0.00
mhl_post            3 564 11.28 3.67   11.0   11.30 2.97
                 min max range  skew kurtosis   se
sleep_hrs        4.5  12   7.5  0.18    -0.13 0.05
counselor_visits 0.0  20  20.0  3.13    13.21 0.10
mhl_post         0.0  20  20.0 -0.08    -0.04 0.15
```



::: {.box .code}
`describe()` (from psych, switched on earlier) gives one row per variable: n, mean, SD, median, trimmed mean, MAD, min, max, range, skew, kurtosis and standard error.
:::


And `describeBy()` does the same thing separately for each group, which is how you'd compare the two conditions in the study:



```{.r}
describeBy(survey$stigma_post, group = survey$condition)
```



```{.output}

 Descriptive statistics by group 
group: CRMHL
   vars   n mean   sd median trimmed  mad min max range
X1    1 283 2.44 0.69    2.5    2.44 0.74   1 4.5   3.5
   skew kurtosis   se
X1  0.1    -0.55 0.04
------------------------------------------- 
group: control
   vars   n mean   sd median trimmed  mad min max range
X1    1 281 2.86 0.69   2.75    2.86 0.74   1   5     4
    skew kurtosis   se
X1 -0.01    -0.15 0.04
```



::: {.box .code}
`describeBy(variable, group = ...)` runs `describe()` separately for each group: here, control and CRMHL.
:::


::: {.box .remember}
Always look at a summary of your data **before** running any analysis. Check that the minimums and maximums are possible, see how many values are missing, and compare means with medians to spot skew. It takes one line and catches most data problems.
:::

::: {.box .worked}
**Problem.** Describe sleep and family support for the survey, and say which variable is more spread out relative to its scale.



```{.r}
svy <- read.csv("school_survey.csv")
psych::describe(svy[, c("sleep_hrs", "family_support")])[, c("n", "mean", "sd", "median", "min", "max")]
```



```{.output}
                 n mean   sd median min max
sleep_hrs      600 7.91 1.19    7.9 4.5  12
family_support 600 3.53 0.71    3.5 1.3   5
```



**The code:**

`describe()` makes the full table; `[, c("n", "mean", ...)]` then keeps only the columns we want to read.


**Answer:** Each row summarizes one variable. Compare each SD with its own range: they're on different scales (hours vs a 1–5 rating), so compare spreads only in context, or use z-scores (next section).
:::

## Standard scores

Mateo scored 78 on his math test and 85 on his reading test. Was he better at reading? Not necessarily: maybe the reading test was much easier. To compare scores from different tests, we ask a better question: **how far above or below average was he, compared with how spread out everyone's scores were?**

::: {.box .analogy}
Comparing a 78 in math with an 85 in reading is like comparing prices in dollars and pesos: you need a common currency. The **z-score** is that common currency. It turns any score into "how many SDs above or below average," so scores from different tests can be compared fairly.

**Remember:** a z-score converts any score into "SDs from the mean."
:::

That's a **standard score**, also called a **z-score**:

$$z = \frac{X - \bar{X}}{s}$$

::: {.box .formula}
Subtract the mean (so 0 means "exactly average"), then divide by the standard deviation (so the answer is in "number of SDs"). A z-score of +1 means one SD above average; −2 means two SDs below average.
:::

::: {.box .example}
Math: class mean 70, SD 5. Mateo's z = $(78 - 70) \div 5 = +1.6$.

Reading: class mean 82, SD 6. Mateo's z = $(85 - 82) \div 6 = +0.5$.

Relative to his classmates, Mateo did much better in **math** (1.6 SDs above average) than in reading (only half an SD above), even though his reading score is the higher number.
:::



```{.r}
(78 - 70) / 5
```



```{.output}
[1] 1.6
```



```{.r}
(85 - 82) / 6
```



```{.output}
[1] 0.5
```



::: {.box .code}
Each line is the z-score formula, (score − mean) ÷ SD, typed as plain arithmetic.
:::


`scale()` converts a whole column to z-scores. After converting, the mean is 0 and the SD is 1:



```{.r}
z_sleep <- scale(survey$sleep_hrs)
round(mean(z_sleep), 3)
```



```{.output}
[1] 0
```



```{.r}
sd(z_sleep)
```



```{.output}
[1] 1
```



::: {.box .code}
Here's what each part does:

- `scale()` turns every value into a z-score and stores them as `z_sleep`.
- The next two lines check the result: the mean is 0 (rounded to 3 decimals) and the SD is 1.
:::


For hump-shaped data, z-scores connect to the 68/95 rule: about 68% of z-scores are between −1 and +1, and about 95% are between −2 and +2. So a z-score beyond ±2 is unusual, and beyond ±3 is very rare.

::: {.box .mistake}
Converting to z-scores changes the **units**, not the **shape**. Skewed data stay skewed after you standardize them; they just have mean 0 and SD 1. And the "68/95" percentages only work for hump-shaped data.
:::

<details class="check"><summary>The class mean on a quiz was 40 with an SD of 4. What is the z-score for a student who scored 34, and what does it mean?</summary>

$z = (34 - 40) \div 4 = -1.5$. The student scored **one and a half standard deviations below** the class average.

</details>

::: {.box .worked}
**Problem.** Mia scored 85 on a math test (class mean 75, SD 5) and 70 on a reading test (mean 60, SD 10). On which test did she do better compared with her classmates?

1. Math: $z = (85 - 75)/5 = 10/5 = 2.0$.
2. Reading: $z = (70 - 60)/10 = 10/10 = 1.0$.
3. Both are 10 points above the mean, but the math class is less spread out, so 10 points is more impressive there.

**Answer:** Math: she's 2 SDs above average (roughly top 2–3%), versus 1 SD in reading (roughly top 16%).
:::

## Correlations

So far we've described one variable at a time. Often the interesting question is how **two** variables relate. Do students who study more get better grades? Do people who scroll on their phones later sleep less?

### The data

Let's make a small example: 40 students report how many hours they studied for an exam and what score they got. (These are simulated numbers, so you can see a clear pattern.)



```{.r}
set.seed(11)
study <- round(runif(40, 0, 10), 1)
score <- round(55 + 3.5 * study + rnorm(40, 0, 7))
head(data.frame(study, score))
```



```{.output}
  study score
1   2.8    60
2   0.0    55
3   5.1    70
4   0.1    58
5   0.6    58
6   9.5    88
```



::: {.box .code}
Here's what each part does:

- `set.seed(11)` makes the random numbers repeatable.
- `runif(40, 0, 10)` makes 40 random study times between 0 and 10 hours, rounded to 1 decimal.
- `score` is built as 55 + 3.5 points per hour studied + random noise (`rnorm(40, 0, 7)`), rounded to whole points.
- `head(data.frame(study, score))` shows the first 6 students.
:::


The best first step with two numeric variables is always a **scatterplot**: one dot per student, with one variable on each axis.



```{.r}
ggplot(data.frame(study, score), aes(study, score)) +
  geom_point(colour = blue, size = 2.6) +
  labs(x = "Hours studied", y = "Exam score")
```



![Hours of study and exam scores for 40 students. The dots rise from left to right: students who studied more tended to score higher.](figures/ch05-scatter-1.png)



::: {.box .code}
Here's what each part does:

- `ggplot(data, aes(x, y))` sets up the plot: study on the x-axis, score on the y-axis.
- `+ geom_point()` draws one dot per student (`colour` and `size` style the dots).
- `+ labs()` labels the axes. Chapter 6 covers ggplot2 in detail.
:::


::: {.box .worked}
**Problem.** Before computing a correlation, you have hours studied and quiz scores for five students: (1, 2), (2, 4), (3, 5), (4, 4), (5, 5). What should you do first?

1. Pair the values correctly: each student is one point.
2. **Plot** them: as hours rise, scores mostly rise, but level off.
3. Check for anything strange (outliers, a curve, two groups).

**Answer:** Plot first. Here the pattern is mostly upward with no outliers, so a correlation is a reasonable summary.
:::

### The strength and direction of a relationship

Two things describe the pattern in a scatterplot:

::: {.box .analogy}
Think of two dancers. **Direction** is whether they move the same way (positive: one steps up, the other steps up) or opposite ways (negative: one steps up, the other steps down). **Strength** is how closely they stay in sync: tightly together or barely related.

**Remember:** direction = same way or opposite; strength = how tightly in step.
:::

- **Direction.** If the dots rise from left to right, the relationship is **positive**: more of one goes with more of the other (studying and scores). If they fall, it's **negative**: more of one goes with less of the other (late-night phone use and sleep).
- **Strength.** If the dots hug a straight line tightly, the relationship is **strong**. If they're a loose cloud, it's **weak**.



![Six relationships, from strong negative to strong positive. The number above each plot is the correlation, r.](figures/ch05-corgrid-1.png)



::: {.box .worked}
**Problem.** Describe the direction and strength of each relationship: (a) the more students practice, the fewer mistakes they make, very consistently; (b) shoe size and reading score among same-age students; (c) height and weight, with lots of scatter.

1. (a) More of one, less of the other, tightly → **strong negative**.
2. (b) No reason for a link → **about zero**.
3. (c) Taller people tend to weigh more, loosely → **moderate positive**.

**Answer:** strong negative; none; moderate positive.
:::

### The correlation coefficient

The **correlation coefficient**, written $r$ (also called Pearson's correlation), turns that pattern into one number between −1 and +1:

::: {.box .analogy}
r is a tightness meter for a straight line. At +1 the dots sit perfectly on a rising line; at −1 they sit perfectly on a falling line; at 0 they're a shapeless cloud. Halfway values mean a fuzzy line you can still see.

**Remember:** the sign is the direction; the size (closer to ±1) is how tight the line is.
:::

- $r = +1$: a perfect rising straight line.
- $r = -1$: a perfect falling straight line.
- $r = 0$: no straight-line relationship at all.
- The closer $r$ is to −1 or +1, the stronger the relationship.

Here's the idea behind the formula, built from things you already know. Turn both variables into z-scores. For each student, multiply their two z-scores together:

- A student above average on **both** (studied a lot, scored high): positive × positive = **positive**.
- A student below average on **both**: negative × negative = **positive**.
- A student above on one and below on the other: **negative**.

If most students get positive products, the variables rise together. The correlation is (almost) the average of those products:

$$r = \frac{1}{N - 1}\sum_{i=1}^{N} z_{X_i}\, z_{Y_i}$$

::: {.box .plain}
Correlation asks: **"When one variable is above its average, is the other one usually above its average too?"** If yes, r is positive. If it's usually below, r is negative. If there's no pattern, r is near zero.
:::

You'll also see the formula written with the **covariance**, the average product of the raw deviations, divided by both SDs: $r = \dfrac{\text{cov}(X, Y)}{s_X\, s_Y}$. It's the same number; dividing by the SDs is what makes $r$ unit-free, so it doesn't matter whether you measure study time in hours or minutes.

::: {.box .worked}
**Problem.** Compute Pearson's $r$ for hours studied $X$ = 1, 2, 3, 4, 5 and quiz score $Y$ = 2, 4, 5, 4, 5.

1. Means: $\bar{X} = 3$, $\bar{Y} = 20/5 = 4$.
2. Deviations: $X - \bar{X}$ = −2, −1, 0, 1, 2; $Y - \bar{Y}$ = −2, 0, 1, 0, 1.
3. Products: 4, 0, 0, 0, 2. Sum = 6. Covariance $= 6/(N-1) = 6/4 = 1.5$.
4. SDs: $s_X = \sqrt{10/4} = 1.58$; $s_Y = \sqrt{6/4} = 1.22$.
5. $r = 1.5 / (1.58 \times 1.22) = 1.5 / 1.94 = 0.77$.

**Answer:** $r \approx 0.77$, a strong positive relationship.
:::

### Calculating correlations in R



```{.r}
cor(study, score)
```



```{.output}
[1] 0.8373605
```



::: {.box .code}
`cor(x, y)` computes Pearson's correlation between the two variables.
:::


We can check that this really is the average product of z-scores:



```{.r}
sum(scale(study) * scale(score)) / (length(study) - 1)
```



```{.output}
[1] 0.8373605
```



::: {.box .code}
`scale()` turns each variable into z-scores, `*` multiplies them pair by pair, `sum()` adds the products, and dividing by N − 1 gives r.
:::


With the survey, `cor()` works the same way. Because some students are missing help-seeking intention, tell R to use only the students with both answers:



```{.r}
cor(survey$mhl_post, survey$help_intent, use = "complete.obs")
```



```{.output}
[1] 0.4324532
```



::: {.box .code}
`use = "complete.obs"` tells `cor()` to use only students who answered both questions.
:::


Give `cor()` several columns and it returns a **correlation matrix**: every pair at once.



```{.r}
round(cor(survey[, c("mhl_post", "stigma_post", "help_intent", "family_support")], use = "complete.obs"), 2)
```



```{.output}
               mhl_post stigma_post help_intent
mhl_post           1.00       -0.08        0.43
stigma_post       -0.08        1.00       -0.44
help_intent        0.43       -0.44        1.00
family_support     0.01       -0.15        0.12
               family_support
mhl_post                 0.01
stigma_post             -0.15
help_intent              0.12
family_support           1.00
```



::: {.box .code}
Give `cor()` a table of several columns and it correlates every pair; `round(..., 2)` keeps 2 decimals so the matrix is easy to read.
:::


Read it like a mileage chart on a road map: find a row and a column, and the number where they meet is their correlation. The diagonal is all 1s because every variable correlates perfectly with itself.

::: {.box .worked}
**Problem.** Check the hand calculation, then find the correlation between stigma and willingness to seek help in the survey.



```{.r}
cor(c(1, 2, 3, 4, 5), c(2, 4, 5, 4, 5))
```



```{.output}
[1] 0.7745967
```



```{.r}
svy <- read.csv("school_survey.csv")
cor(svy$stigma_post, svy$help_intent, use = "complete.obs")
```



```{.output}
[1] -0.4377007
```



**The code:**

Line 1 checks the hand calculation; the last line correlates stigma with willingness to seek help, using students who answered both.


**Answer:** 0.77 for the small example. In the survey, $r$ is about −0.44: students with more stigma are less willing to seek help.
:::

### Interpreting a correlation

How big is "big"? These rough labels are common in psychology and education, but always compare with what's typical in your area:

::: {.box .analogy}
Ice cream sales and sunburns are strongly correlated. Ice cream doesn't cause sunburn: hot sunny days cause both. A correlation tells you two things move together, not why.

**Remember:** correlation is not causation; look for a third thing driving both.
:::

| Correlation (ignoring the sign) | Rough label |
|---|---|
| 0.0 to 0.1 | Negligible |
| 0.1 to 0.3 | Small |
| 0.3 to 0.5 | Moderate |
| 0.5 to 0.7 | Strong |
| 0.7 to 1.0 | Very strong |

Squaring $r$ gives a handy interpretation: $r^2$ is the share of the differences in one variable that line up with the other. Mental health knowledge and help-seeking intention correlate at about 0.43, so $r^2 \approx$ 0.19: knowledge lines up with about a fifth of the differences between students' intentions. The other four-fifths depend on other things.

Two big warnings come with every correlation.

**1. Always plot your data.** A correlation only measures **straight-line** relationships, and very different pictures can have the same $r$. R comes with a famous example called Anscombe's quartet: four data sets with the same correlation (about 0.82) that look nothing alike.



![Anscombe's quartet: four data sets, each with a correlation of about 0.82. Only the first is a good straight-line relationship. The second is a curve, and in the last two a single point creates or distorts the pattern.](figures/ch05-anscombe-1.png)





```{.r}
sapply(1:4, function(k) cor(anscombe[[paste0("x", k)]], anscombe[[paste0("y", k)]]))
```



```{.output}
[1] 0.8164205 0.8162365 0.8162867 0.8165214
```



::: {.box .code}
Here's what each part does:

- `anscombe` is a small data set built into R, with columns x1–x4 and y1–y4.
- `paste0("x", k)` builds a column name like "x1", and `anscombe[[...]]` pulls out that column.
- `sapply(1:4, function(k) ...)` repeats the correlation for k = 1, 2, 3, 4, giving four r's (all about 0.82).
:::


**2. Correlation is not causation.** Ice cream sales and drownings both rise in the summer. Ice cream doesn't cause drowning; hot weather causes both. Whenever two things are correlated, ask: could a third thing cause both? Could the cause run the other way? Chapter 17 is all about this.

::: {.box .fun}
Across countries, chocolate consumption correlates with the number of Nobel Prize winners. Before you buy a candy bar for your thesis: richer countries have both more chocolate and more research funding.
:::

::: {.box .worked}
**Problem.** A study finds $r = 0.30$ between hours of sleep and GPA. Interpret it in three ways.

1. **Direction**: positive; more sleep goes with higher GPA.
2. **Strength**: moderate by common rules of thumb (about .1 small, .3 medium, .5 large).
3. **Shared variance**: $r^2 = 0.30^2 = 0.09$, so sleep "accounts for" 9% of the variation in GPA.
4. **Not causation**: students who sleep more may also differ in many other ways.

**Answer:** A moderate positive association that explains 9% of the variation, and not proof that sleep raises GPA.
:::

### Spearman's rank correlation

Pearson's $r$ looks for straight lines and can be thrown off by one extreme point. **Spearman's correlation** asks a looser question: "as one variable goes up, does the other **tend** to go up, even if not in a straight line?" It works by replacing each value with its rank (1st, 2nd, 3rd...) and then calculating the ordinary correlation of the ranks. It's a good choice for ranked data, Likert items, and data with outliers.

::: {.box .analogy}
Spearman cares about the **order of finish**, not the exact times. If the students who studied most also finished highest in the class, the ranks line up perfectly, even if the score gains weren't a neat straight line.

**Remember:** Spearman = correlation of ranks, so it's for "goes up together" rather than "straight line."
:::



```{.r}
cor(study, score, method = "spearman")
```



```{.output}
[1] 0.7932348
```



```{.r}
cor(survey$counselor_visits, survey$stigma_post, method = "spearman", use = "complete.obs")
```



```{.output}
[1] -0.0643433
```



::: {.box .code}
`method = "spearman"` computes Spearman's correlation, which uses ranks instead of raw values. The second line adds `use = "complete.obs"` because of missing answers.
:::


<details class="check"><summary>A study finds r = −0.62 between hours of phone use after 10 p.m. and hours of sleep. Describe this in plain English. Does it prove phones cause less sleep?</summary>

It's a fairly **strong negative** relationship: students who use their phones more late at night tend to sleep less. It does **not** prove causation. Students who are already struggling to sleep (because of stress, for example) might pick up their phones more, or a third thing could cause both.

</details>

::: {.box .worked}
**Problem.** Compute Spearman's $\rho$ for the hours/score data: $X$ = 1, 2, 3, 4, 5 and $Y$ = 2, 4, 5, 4, 5.

1. Rank $X$: 1, 2, 3, 4, 5.
2. Rank $Y$, giving ties the average rank: 2 → 1; the two 4s share ranks 2 and 3 → 2.5 each; the two 5s share ranks 4 and 5 → 4.5 each. So ranks are 1, 2.5, 4.5, 2.5, 4.5.
3. Compute Pearson's $r$ on the ranks.



```{.r}
cor(rank(c(2, 4, 5, 4, 5)), 1:5)
```



```{.output}
[1] 0.7378648
```



```{.r}
cor(1:5, c(2, 4, 5, 4, 5), method = "spearman")
```



```{.output}
[1] 0.7378648
```



**The code:**

`rank()` replaces values with their ranks (ties share the average rank). Pearson's r on ranks equals Spearman's correlation, which line 2 confirms.


**Answer:** $\rho \approx 0.74$, close to Pearson's 0.77 because there are no outliers here.
:::

## Handling missing values

Real data almost always have gaps: a student skipped a question, was absent on survey day, or the answer got lost. R marks these as `NA` (not available). Most summary functions return `NA` if any value is missing, so you need to decide what to do.

::: {.box .analogy}
Missing values are like blank answers on a test. You can't grade a blank as right or wrong, so you need a rule: skip it (`na.rm = TRUE`) and say how many you skipped, or deal with it more carefully (Chapter 21). Pretending the blanks aren't there is the one wrong choice.

**Remember:** count the blanks first, then decide what to do with them.
:::



```{.r}
scores <- c(12, 15, NA, 18, 20)
mean(scores)
```



```{.output}
[1] NA
```



```{.r}
mean(scores, na.rm = TRUE)
```



```{.output}
[1] 16.25
```



```{.r}
sum(is.na(scores))   # how many are missing?
```



```{.output}
[1] 1
```



::: {.box .code}
Here's what each part does:

- `NA` marks a missing value, so plain `mean()` returns `NA`.
- `na.rm = TRUE` averages the four known values.
- `is.na()` marks the missing values TRUE, and `sum()` counts them.
:::


`is.na()` returns TRUE for each missing value, and `sum()` counts the TRUEs. To see how many values are missing in every column of the survey:



```{.r}
colSums(is.na(survey))
```



```{.output}
      student_id        school_id        condition 
               0                0                0 
           grade           gender    home_language 
               0                0                0 
       first_gen   family_support       stigma_pre 
               0                0                0 
         mhl_pre            stig1            stig2 
               0               36               36 
           stig3            stig4      stigma_post 
              36               36               36 
        mhl_post      help_intent      sought_help 
              36               65               36 
       sleep_hrs counselor_visits 
               0                0 
```



::: {.box .code}
`is.na(survey)` marks every missing cell TRUE; `colSums()` adds each column, giving the number missing per variable.
:::


For correlations, you choose between two ways of skipping missing values:

- `use = "complete.obs"`: only use students with **no** missing values in any of the columns. Every correlation uses the same students.
- `use = "pairwise.complete.obs"`: for each pair of columns, use every student who has both of those two. More data per correlation, but different correlations may use different students.

::: {.box .mistake}
Skipping missing values is only safe if the people with missing answers are similar to everyone else. If students with high stress tend to skip the stress questions, the average of the remaining answers will look calmer than reality. Always report how many values were missing. Chapter 21 covers better ways to handle missing data.
:::

::: {.box .worked}
**Problem.** Sleep: 7, 8, NA, 6, 9. Mood: 3, NA, 4, 2, 5. Compute the mean sleep and the sleep–mood correlation.

1. Mean sleep without the missing value: $(7 + 8 + 6 + 9)/4 = 7.5$.
2. For the correlation, only students with **both** values count: students 1, 4 and 5 → (7, 3), (6, 2), (9, 5).



```{.r}
sleep_ex <- c(7, 8, NA, 6, 9); mood <- c(3, NA, 4, 2, 5)
mean(sleep_ex, na.rm = TRUE)
```



```{.output}
[1] 7.5
```



```{.r}
cor(sleep_ex, mood, use = "complete.obs")
```



```{.output}
[1] 1
```



**The code:**

`na.rm = TRUE` skips the blank for the mean; `use = "complete.obs"` keeps only students with both values for the correlation.


**Answer:** Mean sleep 7.5; the correlation uses only 3 students (here $r$ = 1, a perfect line, which shows how unstable correlations from tiny samples are).
:::

## Reading the output and writing it in APA 7

Every analysis ends with two jobs: **reading** what R printed, and **writing** it up so a reader can check it. Psychology and education journals use **APA Style**, the rules in the *Publication Manual of the American Psychological Association*, 7th edition (APA, 2020). This section covers the rules for numbers, then walks through descriptive output line by line. Each later chapter ends with a section like this one for its own analyses.



::: {.box .analogy}
APA Style is like the rules of the road. Everyone drives on the same side and reads the same signs, so a reader from any university can pick up your paper and know exactly where to look for the mean, the test and the effect size.

**Remember:** APA 7 is a shared format so readers can find and check your numbers fast.
:::

### The APA 7 number rules you'll use most

| Rule | Right | Wrong |
|---|---|---|
| Statistical symbols are *italic* | *M*, *SD*, *n*, *N*, *t*, *F*, *p*, *r*, *d*, *b*, *SE* | M, SD, p |
| Greek letters are **not** italic | χ², η², β, α | *χ*², *η*² |
| Put a space on both sides of =, < and > | *M* = 4.76 | *M*=4.76 |
| Use a zero before the decimal **only** if the value can be bigger than 1 | *M* = 0.45, *d* = 0.47 | *M* = .45 |
| No zero before the decimal if the value **can't** go above 1 | *r* = .32, *p* = .041, α = .82 | *r* = 0.32, *p* = 0.041 |
| Round most statistics to 2 decimals | *t*(533) = 5.45 | *t*(533) = 5.4521 |
| Give exact *p* values to 2 or 3 decimals | *p* = .034 | *p* < .05 (when you know it) |
| Very small *p* values | *p* < .001 | *p* = .000 or *p* = 2.2e-16 |
| Degrees of freedom go in parentheses | *t*(45), *F*(3, 87) | *t* = 2.1 (45 *df*) |
| Confidence intervals go in square brackets | 95% CI [0.38, 0.81] | 95% CI (0.38, 0.81) |
| *N* for the whole sample, *n* for a subgroup | *N* = 600, *n* = 283 | |
| Don't repeat the same numbers in a table and in the text | Point to the table | Copy every number twice |

Two finer points. APA's guide suggests **one** decimal for means and SDs of whole-number survey items (rated 1, 2, 3…) and **two** decimals for most other statistics (APA, 2022). Many papers use two decimals for scale scores that average several items, like ours; whichever you choose, be consistent. And write the **word** in a sentence without a number ("the means were higher") but the **symbol** next to a number ("*M* = 4.76").

::: {.box .remember}
The leading-zero test: **can this statistic ever be bigger than 1?** Means, SDs, *t*, *F* and *d* can, so they keep the zero (0.47). Correlations, proportions, *p* values and α can't, so they drop it (.47).
:::

### Reading `describe()` output

Here's the output you'll see most often for descriptive statistics:



```{.r}
psych::describe(survey[, c("sleep_hrs", "stigma_post", "help_intent", "family_support")])
```



```{.output}
               vars   n mean   sd median trimmed  mad min
sleep_hrs         1 600 7.91 1.19   7.90    7.89 1.19 4.5
stigma_post       2 564 2.65 0.72   2.75    2.65 0.74 1.0
help_intent       3 535 4.76 1.29   5.00    4.76 1.48 1.0
family_support    4 600 3.53 0.71   3.50    3.54 0.74 1.3
               max range  skew kurtosis   se
sleep_hrs       12   7.5  0.18    -0.13 0.05
stigma_post      5   4.0  0.04    -0.36 0.03
help_intent      7   6.0 -0.12    -0.41 0.06
family_support   5   3.7 -0.09    -0.36 0.03
```



What each column means, and whether it usually goes in a paper:

| Column | What it means | In an APA write-up? |
|---|---|---|
| `vars` | Just a row number | No |
| `n` | How many students had a value (missing values are left out) | Yes: report *n* when it differs from the full sample |
| `mean` | The average | Yes: *M* |
| `sd` | Standard deviation | Yes: *SD* |
| `median`, `trimmed`, `mad` | Middle value, trimmed mean, median absolute deviation | Only for skewed data (then report *Mdn*) |
| `min`, `max`, `range` | Smallest, largest, and the gap between them | Often, as the observed range |
| `skew`, `kurtosis` | Shape: lopsidedness and tail heaviness | When you need to show the data are roughly normal |
| `se` | Standard error of the mean (*SD* ÷ √*n*) | Sometimes, or as a 95% CI instead |

Notice the `n` column: `help_intent` has only 535 values, not 600, because some students skipped those items. Always check `n` before you write anything.

### Writing descriptives in a sentence

::: {.box .apa}
On a school night, students slept an average of 7.91 hours (*SD* = 1.19, range = 4.5–12.0). Willingness to seek help (rated 1–7) averaged *M* = 4.76 (*SD* = 1.29, *n* = 535).
:::

Notice the parts: the plain-language meaning comes first, the numbers follow in parentheses, the scale is named so readers know what "4.76" means, and *n* is given because it differs from the full sample. A range is written with an **en dash** (4.5–12.0), not a hyphen.

### Reading `cor.test()` output



```{.r}
cor.test(survey$stigma_post, survey$help_intent)
```



```{.output}

	Pearson's product-moment correlation

data:  survey$stigma_post and survey$help_intent
t = -11.239, df = 533, p-value < 2.2e-16
alternative hypothesis: true correlation is not equal to 0
95 percent confidence interval:
 -0.5037795 -0.3665293
sample estimates:
       cor 
-0.4377007 
```





| What R prints | What it means | How it appears in APA |
|---|---|---|
| `t = -11.239, df = 533` | The test of whether *r* differs from 0; df = *n* − 2 | The df goes in parentheses: *r*(533) |
| `p-value < 2.2e-16` | R's way of saying "smaller than the smallest number it shows" | *p* < .001 |
| `95 percent confidence interval: -0.50 -0.37` | Plausible range for the true correlation | 95% CI [−.50, −.37] |
| `cor -0.4377` | The correlation itself | *r* = −.44 (no leading zero) |

::: {.box .apa}
Students who reported more stigma were less willing to seek help, *r*(533) = −.44, 95% CI [−.50, −.37], *p* < .001.
:::

::: {.box .mistake}
`2.2e-16` is **scientific notation**: 2.2 × 10⁻¹⁶, a decimal point followed by fifteen zeros. It is **not** 2.2. Any *p* value printed with `e-` is far below .001, so write *p* < .001.
:::

### An APA 7 descriptives table

When you have several variables, put the descriptives and correlations in a table instead of a long sentence. An APA table has a **bold** number, an *italic* title in title case, and a note that explains abbreviations and asterisks (APA, n.d.).

**Table 1**

*Descriptive Statistics and Correlations for Study Variables*

| Variable | *n* | *M* | *SD* | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|
| 1. Sleep (hours) | 600 | 7.91 | 1.19 | — |  |  |  |
| 2. Stigma | 564 | 2.65 | 0.72 | −.03 | — |  |  |
| 3. Willingness to seek help | 535 | 4.76 | 1.29 | −.04 | −.44*** | — |  |
| 4. Family support | 600 | 3.53 | 0.71 | .06 | −.17*** | .12** | — |

*Note.* Correlations use all students with both values (pairwise deletion). Stigma and family support were rated 1–5; willingness to seek help was rated 1–7.
\* *p* < .05. \*\* *p* < .01. \*\*\* *p* < .001.


Read the table the way a reviewer would: first the *n* column (any missing data?), then *M* and *SD* (do the values make sense for the scale?), then the correlations below the diagonal.

::: {.box .papers}
Published papers don't always follow APA to the letter, because each journal has its own style. Comparing them with APA 7 is good practice:

- A school study in an environmental health journal reported internal consistency as "α = 0.77" (Doan et al., 2020). Because α can't exceed 1, APA 7 would write α = .77.
- The same study reported an odds ratio as "aOR = 1.76, 95% CI = 1.65, 1.87." APA 7 puts the limits in brackets: aOR = 1.76, 95% CI [1.65, 1.87].
- A meta-analysis of school mental-health literacy programs wrote "*d* = 0.48, 95% CI = (0.34, 0.62)" (Freţian et al., 2021). The *d* follows APA (it can exceed 1, so it keeps the zero), but APA would use brackets: 95% CI [0.34, 0.62].

When you write for an APA journal, follow APA 7, even if the papers you're reading don't.
:::

### What the numbers mean in plain words

::: {.box .analogy}
A correlation is a **compass**, not a ruler. It tells you which way two variables point together (the sign) and how consistently (the size), but it has no units, so it can't tell you "how many points per point." That's the regression slope's job (Chapter 14).

**Remember:** *r* gives direction and strength; it doesn't give "per 1-point" amounts.
:::

::: {.box .meaning}
Here's each number from the correlation output, decoded:

| Number | Plain-English meaning |
|---|---|
| *r* = −.44 | Students with **higher** stigma **tended** to report **lower** willingness to seek help, and vice versa. "Tended" matters: plenty of individual students don't fit the pattern. |
| The minus sign | Opposite directions: as one goes up, the other tends to go down. A plus sign would mean both tend to rise together. |
| Size .44 | Moderate by the usual rough labels (about .1 small, .3 medium, .5 large). |
| *r*² = .19 | Stigma and willingness share about 19% of their variation; the other 81% is unrelated to stigma. |
| 95% CI [−.50, −.37] | The true correlation is plausibly anywhere in this range. All of it is negative, so the direction is clear. |
| *M* = 4.76, *SD* = 1.29 (willingness) | A typical student scored around 4.76 on the 1–7 scale. If scores are roughly bell-shaped, about two-thirds of students fall within 1.29 points of that (Chapter 8's 68% rule). |
:::

::: {.box .mistake}
Don't write "a 1-point increase in stigma lowers willingness by .44." *r* isn't measured in points, and a correlation doesn't show that one variable causes the other.
:::

::: {.box .readmore}
[Schober et al. (2018)](https://doi.org/10.1213/ANE.0000000000002864) is a short, free tutorial on reading correlation output. It explains:

- why *r* has no units and runs from −1 to +1;
- when to use Spearman instead of Pearson (ordinal data or outliers);
- one set of labels for strength, from negligible to very strong.

**Use it to read:** the `cor` line of `cor.test()` and the correlation table.
:::

### Sources for this section

American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7th ed.). https://doi.org/10.1037/0000165-000

American Psychological Association. (2022). *APA Style numbers and statistics guide*. https://apastyle.apa.org/instructional-aids/numbers-statistics-guide.pdf

American Psychological Association. (n.d.). *Sample tables*. APA Style. https://apastyle.apa.org/style-grammar-guidelines/tables-figures/sample-tables

Appelbaum, M., Cooper, H., Kline, R. B., Mayo-Wilson, E., Nezu, A. M., & Rao, S. M. (2018). Journal article reporting standards for quantitative research in psychology: The APA Publications and Communications Board task force report. *American Psychologist, 73*(1), 3–25. https://doi.org/10.1037/amp0000191

Doan, N., Patte, K. A., Ferro, M. A., & Leatherdale, S. T. (2020). Reluctancy towards help-seeking for mental health concerns at secondary school among students in the COMPASS study. *International Journal of Environmental Research and Public Health, 17*(19), Article 7128. https://doi.org/10.3390/ijerph17197128

Freţian, A. M., Graf, P., Kirchhoff, S., Glinphratum, G., Bollweg, T. M., Sauzet, O., & Bauer, U. (2021). The long-term effectiveness of interventions addressing mental health literacy and stigma of mental illness in children and adolescents: Systematic review and meta-analysis. *International Journal of Public Health, 66*, Article 1604072. https://doi.org/10.3389/ijph.2021.1604072

Schober, P., Boer, C., & Schwarte, L. A. (2018). Correlation coefficients: Appropriate use and interpretation. *Anesthesia & Analgesia, 126*(5), 1763–1768. https://doi.org/10.1213/ANE.0000000000002864

## Summary

- **Descriptive statistics** summarize the data you have.
- **Central tendency** (what's typical): the **mean** (balance point, uses every value), the **median** (middle value, resists outliers), the **trimmed mean** (a compromise) and the **mode** (most common, works for categories).
- **Variability** (how spread out): the **range**, the **IQR** (middle half), the **mean absolute deviation**, the **variance** (average squared deviation, divide by $N - 1$), the **standard deviation** (square root of the variance, in the original units) and the **MAD** (robust).
- Pair the **mean with the SD** for hump-shaped data and the **median with the IQR** for skewed data.
- **Skew** describes lopsidedness (the tail points to the skew); **kurtosis** describes heavy tails.
- `summary()`, `describe()` and `describeBy()` summarize everything at once.
- **z-scores** tell you how many SDs a value is from the mean, so you can compare different scales.
- **Correlation** ($r$, from −1 to +1) measures the direction and strength of a straight-line relationship. Always plot first, and remember that correlation is not causation.
- Missing values (`NA`) need a decision: `na.rm = TRUE` or `use = "complete.obs"`, and a note on how many were missing.
