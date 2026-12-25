## Page: What are assumptions?

:::: {.qpage}
::: {.qstep}
An **assumption** is a condition a test needs in order to give you the right answer.

- **What this means:** a t-test's p-value is worked out from a formula, and the formula only works if certain things are true about the data.
- **Why it matters:** if an assumption is badly broken, the p-value and confidence interval can be wrong, even though R prints them just the same.
:::

::: {.qstep}
Think of a recipe that says "bake at 180°C." It **assumes** your oven's thermostat is accurate. If the oven actually runs at 230°C, following the recipe perfectly still burns the cake.

- **What this means:** the test (the recipe) can be done perfectly and still mislead you if its assumptions (the oven) are off.
- **Why it helps:** checking assumptions is checking the oven before you bake.
:::

::: {.qnote}
**Remember:** an assumption being "a little off" usually doesn't matter, especially with large samples. What matters is **how badly** it's broken, which is why pictures and sizes beat yes/no tests.
:::
::::

<details class="check"><summary>R printed a p-value without any warning. Does that mean the test's assumptions hold?</summary><div>No. R runs the formula regardless; it's up to you to check the assumptions.</div></details>

