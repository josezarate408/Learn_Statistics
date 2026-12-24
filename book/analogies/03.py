A = [
("A tour of RStudio", """
Think of a kitchen. The **script** pane is your recipe card: the steps written down so you can follow them again. The **console** is the stove, where things actually get cooked. The **environment** pane is the fridge, showing what you've stored. The **files/plots** pane is the serving counter, where finished dishes appear.

**Remember:** write in the recipe (script), cook at the stove (console), check the fridge (environment).
"""),
("Typing commands at the console", """
The console works like texting a very literal friend. You send exactly one message (press Enter), and they reply right away. They do **exactly** what you typed: no guessing what you meant, no fixing typos.

**Remember:** type, press Enter, read the reply.
"""),
("Your first error", """
An error message is like a GPS saying "route not found." It's not a judgment of you; it's telling you it can't follow the directions as written. Read the message, fix the address, and try again.

**Remember:** an error is a request to fix the directions, not a sign you're bad at this.
"""),
("Storing a number as a variable", """
Think of a labeled jar. `sales <- 350` puts 350 into a jar and sticks the label `sales` on it. Later, whenever you write `sales`, R reaches for that jar and uses what's inside. Storing something new in the same jar replaces what was there.

**Remember:** `<-` means "put this into the jar with this label."
"""),
("Naming rules", """
R's names are like passwords: `Sales`, `sales` and `SALES` are three different things to R, even though they look the same to you.

**Remember:** R is case-sensitive; spell names exactly the same way every time.
"""),
("Using functions", """
A function is like a kitchen appliance. A blender takes ingredients in (the **arguments**, inside the brackets), does one job and hands you something back. `sqrt(225)` puts 225 into the square-root machine and gets 15 back.

**Remember:** function name, brackets, ingredients inside: `machine(ingredients)`.
"""),
("Functions inside functions", """
Think of Russian nesting dolls, or a recipe that says "blend, then pour into a mold." R opens the innermost doll first: in `round(sqrt(10), 2)`, it finds the square root, then rounds that result.

**Remember:** read nested code from the inside out.
"""),
("Storing many numbers as a vector", """
A vector is an egg carton: one container holding several items of the same kind, each in its own numbered slot. `c()` is how you fill the carton.

**Remember:** `c()` packs values into one carton, all the same kind.
"""),
("Getting values out with square brackets", """
Think of numbered lockers in a hallway. `quiz[2]` says "open locker 2." `quiz[2:4]` opens lockers 2 through 4. A minus sign, `quiz[-1]`, says "open every locker **except** number 1."

**Remember:** square brackets pick by position, like locker numbers.
"""),
("Doing math on a whole vector", """
Think of a school bus. Tell the bus to turn left and every passenger turns left with it; you don't have to tell each person separately. Doing math on a vector works the same way: `quiz / 20 * 100` converts every score at once.

**Remember:** one instruction, every value.
"""),
("Storing text", """
Quotes are like a name tag. `"sales"` in quotes is just the word itself, while `sales` without quotes tells R to go find the jar with that label.

**Remember:** quotes mean "this exact text"; no quotes means "look up this name."
"""),
("TRUE or FALSE", """
Think of a bouncer at a door checking IDs. For each person, the answer is simply yes or no: `TRUE` or `FALSE`. `quiz >= 17` asks the bouncer to check every score.

**Remember:** a comparison asks a yes/no question of every value.
"""),
("Picking values with a rule", """
It's a coffee filter: pour all the values through, and only the ones that pass the rule come out. `quiz[quiz >= 17]` keeps the scores where the answer is `TRUE`.

**Remember:** a rule inside square brackets is a filter.
"""),
("Missing values", """
`NA` is an empty seat in a classroom attendance sheet. If you ask "what's the class's average height?" and one seat is empty, the honest answer is "I don't know." `na.rm = TRUE` is you saying "average the people who are here."

**Remember:** one unknown makes the answer unknown, unless you say `na.rm = TRUE`.
"""),
("Errors, warnings and getting help", """
Think of a car dashboard. An **error** is the engine refusing to start: nothing happened. A **warning** is the check-engine light: the car runs, but you should look under the hood. A **message** is the radio: just information.

**Remember:** error = stopped, warning = check it, message = FYI.
"""),
("Quitting R", """
Saving the workspace is like leaving yesterday's dirty dishes on the counter overnight: tomorrow you start cooking in a mess and might use the wrong bowl. Not saving it means starting with a clean kitchen and your recipe card (the script).

**Remember:** keep the recipe (script), not the dirty dishes (workspace).
"""),
]
