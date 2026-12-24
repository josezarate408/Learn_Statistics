A = [
("Three kinds of missingness", """
Think of a teacher collecting homework. **MCAR:** a few pages blew out the window, totally at random. **MAR:** students on the late bus missed collection; that's explained by something you know (bus schedules). **MNAR:** students who didn't finish hid their homework, so whether it's missing depends on the very thing you wanted to measure.

**Remember:** MCAR = pure chance; MAR = explained by what you've measured; MNAR = depends on the missing value itself.
"""),
("Who is missing?", """
It's like a detective checking who skipped a meeting. You can't ask the absent people why, but you can see whether they share something you know about them, such as all working night shifts.

**Remember:** model who is missing from what you **do** know; it can show MAR, but it can never rule out MNAR.
"""),
("What not to do", """
Mean imputation is like filling empty seats in a class photo with cardboard cutouts of the average student. The class looks full, but everyone suddenly looks more alike than they really are, so the spread (and the uncertainty) shrinks.

**Remember:** filling with the mean shrinks the SD and makes results look more certain than they are.
"""),
("Multiple imputation", """
Imagine guessing what an absent student would have answered, but doing it 20 times with slightly different, reasonable guesses. If your conclusion holds across all 20 versions, it doesn't hinge on one particular guess. Pooling the 20 results builds that uncertainty into your final answer.

**Remember:** multiple imputation = many plausible fill-ins, analyze each, pool with Rubin's rules.
"""),
("Measurement reliability: is the measure consistent?", """
Think of four friends rating the same movie. If they mostly agree, their average rating is trustworthy. If they're all over the place, the average is mostly noise. Cronbach's alpha asks how much four items "agree" about the same student's stigma.

**Remember:** alpha = how consistently the items measure the same thing; about .70 or above is usually acceptable.
"""),
("Validity: does it measure the right thing?", """
The darts picture again: reliability is whether your darts land close together; validity is whether they land on the bullseye. A tight cluster in the wrong spot is reliable but not valid.

**Remember:** reliable = consistent; valid = measuring what you intended. You need both.
"""),
("Factor analysis and latent variables", """
A latent variable is like the wind. You can't see it directly, but you see trees bending, flags flying and leaves swirling. Factor analysis looks at the "trees" (the item answers) and works out the "wind" (stigma) that's moving them together.

**Remember:** a latent factor is the hidden cause of the items moving together; loadings show how strongly each item follows it.
"""),
("Structural equation modeling (SEM)", """
SEM is like listening to a song through a filter that removes the static. Relationships between noisy item averages are muffled by measurement error; SEM estimates the relationships between the "clean" latent variables.

**Remember:** SEM = factor analysis + regression, with measurement error accounted for.
"""),
]
