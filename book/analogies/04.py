A = [
("Scripts: write it down", """
The console is like talking out loud: once you've said it, it's gone. A script is like writing a recipe down: anyone, including future you, can follow the same steps and get the same dish.

**Remember:** if it matters, write it in the script.
"""),
("Projects and file paths", """
The working directory is the room R is standing in. A file path is directions from that room: "go into the `data` drawer and take out `survey.csv`." Directions from your own house ("C:/Users/JZ/…") don't work for anyone else, but directions from inside the project room work on any computer.

**Remember:** give directions from the project room, not from your house.
"""),
("Loading data", """
A CSV is like a recipe written on plain paper with commas between ingredients: any kitchen (Excel, R, Google Sheets) can read it. `read.csv()` reads that paper and lays it out as a table in R.

**Remember:** CSV = a plain-text table any program can read.
"""),
("Look before you analyze", """
It's like checking a grocery delivery before you start cooking. Is everything there (rows)? Did they send the right items (columns)? Is anything squashed or mislabeled (types, strange values)? Thirty seconds of checking saves a ruined dinner.

**Remember:** `dim()`, `head()`, `str()`, `summary()`: unpack the groceries before you cook.
"""),
("Data frames", """
A data frame is a spreadsheet, or a class roster: each **row** is one student, and each **column** is one fact about every student (name, grade, sleep). Every column is a vector, and they all have the same length because every student has a row.

**Remember:** rows are people, columns are variables.
"""),
("Getting at columns and rows", """
Think of a seating chart. `survey$sleep_hrs` asks for the whole "sleep" column. `survey[2, ]` asks for everything about the student in seat 2. `survey[rows, columns]` is "row first, then column," like saying "row 2, seat 4" in a theater.

**Remember:** `[row, column]`, always in that order; a blank side means "all."
"""),
("Factors: R's categories", """
A factor is like the size options on a clothing tag. There's a fixed set of choices (S, M, L) in a set order, rather than any text someone might type. Telling R the options and their order lets it count, sort and graph them correctly.

**Remember:** a factor is a fixed menu of categories, in an order you choose.
"""),
("Lists", """
A list is a backpack. It can hold a notebook, a lunch box and a phone: very different things in one bag. A t-test result is a backpack, and `$` reaches in for one item: `result$p.value`.

**Remember:** a list holds different kinds of things; `$` takes one out.
"""),
("Long and wide data", """
Think of a teacher's gradebook. **Wide** is one row per student, with quiz 1, quiz 2 and quiz 3 in separate columns. **Long** is the same grades written as a list of entries: "Ana, quiz 1, 8"; "Ana, quiz 2, 9"; and so on. Same information, different layout.

**Remember:** wide = one row per person; long = one row per measurement.
"""),
("Joining two tables", """
It's like matching name tags to a seating chart. One table has students, the other has schools, and the **key** (`school_id`) is the name tag that tells you which school each student belongs to. If a tag is spelled differently ("S1" versus "S01"), the match fails.

**Remember:** a join matches rows on a shared key, so the key must be spelled exactly the same in both tables.
"""),
("Saving your work", """
Treat the raw data like the original photo on your phone: you edit a **copy**, never the original. If an edit goes wrong, you can always go back and start again.

**Remember:** never overwrite the raw file; save the cleaned version as a new file.
"""),
("Random numbers that repeat", """
A seed is like the shuffle number on a deck of cards in an online game. Start from the same shuffle number and you get the same deal every time, so someone else can replay exactly your game.

**Remember:** same seed, same "random" numbers.
"""),
("Reports that update themselves", """
It's the difference between a printed photo and a live webcam. Copying numbers into Word is a photo: when the data change, it's out of date. A Quarto or R Markdown report is a webcam: re-render and every number shows the latest data.

**Remember:** let the code write the numbers into your report.
"""),
]
