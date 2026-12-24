A = [
("Cleaning has an order", """
Cleaning data is like doing laundry. You sort before you wash, wash before you dry, and dry before you fold. Fold first and you'll fold wet clothes. In the same way, you can't find duplicate students until their IDs are written the same way.

**Remember:** clean in order: import, keep the right people, protect privacy, fix text, fix types, fix missing and impossible values, build variables, check and save.
"""),
("Step 1: Import and look", """
Reading everything as text first is like unpacking a moving box onto the floor before putting things away. You see exactly what arrived, including the packing slips (the extra header rows), before deciding where each thing goes.

**Remember:** read it as text, look at it, then convert.
"""),
("Test runs and consent", """
Preview responses are like rehearsal photos on a wedding photographer's camera: useful for testing the lights, but they don't belong in the wedding album. Students who said no to consent asked not to be in the album at all.

**Remember:** remove test runs and non-consenters before anything else.
"""),
("Making IDs match", """
"ID007," "id007" and "ID7" are like one person writing their name as "Jo," "JO" and "Josephine" on three sign-in sheets. A human knows it's the same person; a computer sees three strangers. Rewriting every ID in one format is giving everyone the same name tag.

**Remember:** standardize IDs before you look for duplicates.
"""),
("Duplicates need a rule", """
Think of a student who hands in an essay twice. The teacher needs a rule ("grade the final version") written down **before** reading either one, or the choice could be swayed by which version scores better.

**Remember:** decide the duplicate rule first, write it down, then apply it.
"""),
("Step 3: Protect privacy", """
It's like blacking out names on a document before passing it around the office. The information you need for the analysis stays; anything that could point to a real person goes.

**Remember:** the analysis file should never be able to identify anyone.
"""),
("Step 4: Make text consistent", """
Free-typed answers are like a stack of mail addressed to "St.," "Street" and "street" for the same road. The post office has to recognize they're all one place. Recoding to one spelling is that sorting step.

**Remember:** one category, one spelling.
"""),
("Step 5: Fix types", """
"8.7 hrs" is like a price tag still stuck to a can: you can't add up prices while the tags have dollar signs and words on them. Peel off the letters and what's left is a number R can do math with.

**Remember:** strip the words, then convert to numbers.
"""),
("Missing-value codes", """
−99 is like writing "0" on a test for a student who was absent. Averaged in, it makes the class look worse than it is. The honest record is "absent" (`NA`), not a fake score.

**Remember:** turn missing codes into `NA` before you calculate anything.
"""),
("Range checks", """
It's the "does this make sense?" check a pharmacist does: a dose ten times larger than normal gets a phone call, even if the handwriting is perfect. A student reporting 25 hours of sleep gets the same treatment.

**Remember:** compare every min and max with what's possible.
"""),
("Reverse-coding", """
Imagine a survey where most questions ask "How hot is it?" and one asks "How cold is it?" A 5 on the cold question means the **opposite** of a 5 on the others. Flipping it (6 − score) makes all the questions point the same way before you add them up.

**Remember:** flip the odd-one-out items so high always means the same thing.
"""),
("Scale scores with a missing-item rule", """
Think of grading a student who missed one of four quizzes. Averaging the three they took is fair. Averaging one quiz would be a guess. The "at least 3 of 4" rule draws that line in advance.

**Remember:** average the answered items, but only if enough were answered.
"""),
("Flagging careless responses", """
An attention check is like a "please press the red button" sign on a factory line: if someone presses green, they weren't reading. A survey finished in a third of the typical time is like reading a novel in ten minutes.

**Remember:** flag careless responders, then decide and report what you did.
"""),
("Step 8: Check and save", """
`stopifnot()` is a smoke detector for your script. It stays silent while everything is fine and goes off the moment a rule is broken, so problems can't slip through quietly.

**Remember:** write your rules as checks that stop the script.
"""),
("Screening the clean data", """
Three different visitors can set off the same motion sensor: a burglar (a data error), the cat (a real but unusual value) and a neighbor who wandered into the wrong yard (someone outside your population). They need very different responses.

**Remember:** find out **why** a value is unusual before deciding what to do.
"""),
("Flagging outliers with z-scores", """
It's like judging how loud someone is by comparing them with the room's average noise, when that person is the one making the room noisy. The loud voice raises the average and the spread, so it doesn't look as loud as it is.

**Remember:** extreme values inflate the SD and can hide from the z-score rule.
"""),
("Tukey's fences", """
Fences are built from the quartiles, the middle of the crowd, which a few extreme values barely move. It's like marking a playground boundary from where most kids actually play, not from where one kid wandered off.

**Remember:** flag anything more than 1.5 IQRs beyond the box.
"""),
("What to do with flagged values", """
A sensitivity analysis is like checking a recipe with and without the questionable ingredient. If the cake turns out the same either way, the ingredient didn't matter. If it changes, you tell people.

**Remember:** run it both ways and report whether the conclusion changes.
"""),
("Missing data: why it matters", """
Imagine judging a restaurant only by the customers who answered a survey. If the unhappy ones walked out without answering, the restaurant looks better than it is. Missing data are dangerous when the missing people differ from the rest.

**Remember:** the worry isn't how much is missing, but **who** is missing.
"""),
("Listwise deletion adds up", """
It's like planning a group trip where anyone missing even one form is left behind. Each form is only missing for a few people, but different people miss different forms, so the bus leaves half empty.

**Remember:** small amounts of missingness per variable can add up to a big loss of rows.
"""),
]
