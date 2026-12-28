// Made by build.mjs from content/
export const MEANS = {
 "py-first": [
  [
   "Asha has 221 marks",
   "`{name}` and `{total}` stand inside an f-string, so Python puts the values there. 221 is 72 + 85 + 64."
  ],
  [
   "Average: 73.67",
   "221 / 3 is 73.666…, and `:.2f` rounds it to two places. The variable itself keeps all its digits."
  ],
  [
   "Passed",
   "The average is not below 40, so the part before `if` was taken."
  ]
 ],
 "py-loops": [
  [
   "Even: [12, 30, 18]",
   "`n % 2` is the rest after dividing by 2. Only the numbers with rest 0 were added to the list."
  ],
  [
   "Largest: 30",
   "The loop remembers the best number so far and changes it only when a larger one comes."
  ],
  [
   "111 steps",
   "An even number is halved, an odd one becomes 3n + 1. Nobody knows in advance how many rounds this takes, so it needs `while` and not `for`."
  ]
 ],
 "py-functions": [
  [
   "6.0",
   "The mean of 4, 8 and 6. A division with `/` always gives a decimal number, so it is 6.0 and not 6."
  ],
  [
   "fail pass",
   "The same 38 marks twice. The first call uses the default limit 40, the second one its own limit 35."
  ],
  [
   "120",
   "5 × 4 × 3 × 2 × 1. The function calls itself with a smaller number until it reaches 1."
  ]
 ],
 "py-lists": [
  [
   "[31, 33, 35]",
   "`[:3]` takes the places 0, 1 and 2. The end isn't included."
  ],
  [
   "Last two: [28, 34]",
   "A negative place counts from the end."
  ],
  [
   "Every second: [31, 35, 29, 34]",
   "The third number of a slice is the step."
  ],
  [
   "[87.8,",
   "One line made a new list in Fahrenheit out of the old one. This is a list comprehension."
  ],
  [
   "Hot days: 3",
   "The same short form with an `if` keeps only 33, 35 and 34."
  ],
  [
   "('Mon', 31)",
   "`zip` ties two lists together and stops at the end of the shorter one, so only three days are left."
  ]
 ],
 "py-dict": [
  [
   "the   4 ****",
   "The dictionary holds one number for each word. `get(word, 0)` gives 0 when the word is new."
  ],
  [
   "and   1 *",
   "The list is sorted by the count. `-p[1]` puts the largest first."
  ],
  [
   "Different words: 5",
   "A set keeps every word only once."
  ]
 ],
 "py-files": [
  [
   "Rows: 40",
   "40 students. The first line of the file holds the names of the columns and isn't counted."
  ],
  [
   "{'hours': '6.1', 'marks': '67'}",
   "Each row is a dictionary. The quotes around 6.1 show that everything in a CSV file is text at first, so `float()` and `int()` are needed."
  ],
  [
   "Average marks: 58.775",
   "Possible only after the text was turned into numbers."
  ],
  [
   "11 rows with 75 or more",
   "The program has written a second file, opened it again and counted its lines without the header."
  ]
 ],
 "py-class": [
  [
   "It has learned: 65.0",
   "`fit` has stored one number, the average of 50, 60, 70 and 80. That is all this model knows."
  ],
  [
   "[65.0, 65.0, 65.0]",
   "So it gives everybody the same answer."
  ],
  [
   "Average error on new rows: 17.5",
   "It is wrong by 10 for the student with 55 and by 25 for the one with 90. Every real model has to beat this number."
  ]
 ],
 "py-errors": [
  [
   "invalid literal for int()",
   "This is Python's own message. \"absent\" isn't a number, so `int()` failed and the program jumped to `except` instead of stopping."
  ],
  [
   "Good values: [72, 85, 64]",
   "The loop went on with the next rows."
  ],
  [
   "Bad rows: [2, 3]",
   "Counting starts at 0, so these are the third and the fourth value. Note them, never throw them away silently."
  ]
 ],
 "np-basics": [
  [
   "shape (2, 3)",
   "2 rows and 3 columns, so 6 numbers."
  ],
  [
   "column sums [5 7 9]",
   "`axis=0` goes down the rows: 1 + 4, 2 + 5, 3 + 6."
  ],
  [
   "row means   [2. 5.]",
   "`axis=1` goes along each row."
  ],
  [
   "[[1 2]",
   "`reshape` keeps the order of the numbers and only breaks the lines at other places."
  ],
  [
   "[[1 4]",
   "The transpose turns rows into columns. It holds other pairs than the reshape above, although both are 3 × 2."
  ],
  [
   "[[14 32]",
   "The matrix product: 1·1 + 2·2 + 3·3 = 14. A 2 × 3 times a 3 × 2 matrix gives 2 × 2."
  ],
  [
   "values above 2: [3 4 5 6]",
   "A condition in the brackets picks the numbers for which it is true."
  ]
 ],
 "np-broadcast": [
  [
   "means [ 20. 300.]",
   "One mean and one spread for each column."
  ],
  [
   "[[-1.22 -1.22]",
   "NumPy used the two means for all three rows without a loop. Now both columns have mean 0 and spread 1, although one was ten times larger."
  ],
  [
   "[[2 3 4]",
   "A row plus a column became a whole table. That can be what you want. If you only wanted to add 1 + 1, 2 + 2, 3 + 3, it is a silent mistake, so look at the shapes."
  ]
 ],
 "np-linalg": [
  [
   "[1.4 3.4]",
   "Check it: 4 · 1.4 + 1 · 3.4 = 9 and 2 · 1.4 + 3 · 3.4 = 13."
  ],
  [
   "determinant: 10.0",
   "It isn't 0, so there is exactly one solution and an inverse."
  ],
  [
   "eigenvalues: [2. 5.]",
   "Along two special directions the matrix only stretches, by 2 and by 5. Their product is the determinant."
  ],
  [
   "singular values: [5.117 1.954]",
   "The longest and the shortest stretch in any direction."
  ],
  [
   "[[4. 1.]",
   "The three parts of the SVD multiplied give the old matrix again. Nothing was lost."
  ]
 ],
 "pd-first": [
  [
   "roll_no      branch",
   "`head()` shows the first 5 rows, so you see what a row means."
  ],
  [
   "(160, 6)",
   "160 students, 6 columns."
  ],
  [
   "attendance     8",
   "8 students have no attendance in the table. These gaps must be dealt with before a model can learn."
  ],
  [
   "CSE             57",
   "The branches aren't equally large. With only 14 civil students every statement about them is unsure."
  ]
 ],
 "pd-select": [
  [
   "Cheap with 2 or more bedrooms: 21",
   "Both conditions had to be true. `&` joins them, and each needs its own brackets."
  ],
  [
   "55   712         2",
   "The cheapest of these houses. The numbers on the left are the old row numbers, they stay with the row."
  ],
  [
   "per_sqft    7737.0",
   "The new column was calculated for all rows at once. This small house is the most expensive one for each square foot."
  ],
  [
   "middle    137",
   "`cut` turned the area into three groups. Most houses lie between 800 and 1400 square feet."
  ]
 ],
 "pd-group": [
  [
   "Indore      5662745",
   "All sales with the same city were put together and added. Indore sells the most."
  ],
  [
   "Laptop    198  114733.0",
   "For each product: how many were sold, and the average amount of one bill. Headsets are sold most often, laptops bring the most money."
  ],
  [
   "Bhopal    14.4  23.6",
   "The pivot table has one more question in its columns, the year. Bhopal grew strongly, Indore fell."
  ]
 ],
 "plot-basic": [
  [
   "4 charts",
   "The answer is in the pictures. Scatter: do two columns belong together? Line: how does something change? Bars: which group has more? Histogram: how are the values spread?"
  ]
 ],
 "plot-box": [
  [
   "area        0.93",
   "Close to 1: large houses are expensive. In the heat map this is a dark red field."
  ],
  [
   "age        -0.27",
   "Slightly negative: older houses cost a little less."
  ],
  [
   "distance   -0.07",
   "Almost 0. Alone the distance seems to say nothing, yet in the program \"House prices from several columns\" it counts. Correlation looks at one column only."
  ],
  [
   "",
   "In the box plot the box holds the middle half of the prices, the line in it is the median, and single dots are outliers."
  ]
 ],
 "stat-centre": [
  [
   "mean 89.77, median 87",
   "The mean is higher than the median, because the 111 and the 103 pull it up. The median only looks at the middle place."
  ],
  [
   "mode 86",
   "The value that occurs most often. Here three times."
  ],
  [
   "variance 85.72, standard deviation 9.26",
   "The standard deviation is the root of the variance and has the unit of the data: a typical car is about 9 away from the mean."
  ],
  [
   "library:",
   "Your own formula and Python's `statistics` agree."
  ]
 ],
 "stat-predict": [
  [
   "slower than 94.0",
   "The 75th percentile. About three of four cars are at or below this speed."
  ],
  [
   "speed = 103.1 -1.75 * age",
   "The best straight line. Each year of age takes about 1.75 km/h."
  ],
  [
   "correlation -0.76",
   "Negative because speed falls with age. It isn't −1, since the points don't lie exactly on a line."
  ],
  [
   "about 86 km/h",
   "103.1 − 1.75 · 10. Trust such a guess only inside the ages that were measured, 2 to 17 years."
  ]
 ],
 "stat-distributions": [
  [
   "within 1 standard deviation(s): 0.683",
   "About 68 % of a normal distribution lie within one spread around the mean."
  ],
  [
   "within 2 standard deviation(s): 0.954",
   "About 95 %. This is why \"mean ± 2 spreads\" is used so often."
  ],
  [
   "within 3 standard deviation(s): 0.997",
   "Only 3 of 1000 values lie further out."
  ],
  [
   "",
   "In the pictures: uniform data is flat, normal data is a bell, and two normal columns together make a cloud that is densest in the middle."
  ]
 ],
 "stat-clt": [
  [
   " 1 dice: mean 3.49, spread 1.712",
   "One dice: all six numbers are equally likely, the picture is flat."
  ],
  [
   "30 dice: mean 3.50, spread 0.308",
   "The average of 30 dice is almost always near 3.5, and the picture is a bell, although no single dice is."
  ],
  [
   "expected 0.312",
   "The spread falls with the root of the number: 1.708 / √30. Four times as much data halves the error."
  ]
 ],
 "stat-bayes": [
  [
   "P(absent | Friday) = 0.03 / 0.2 = 0.15",
   "The bar means \"if we know that\". We look only at Fridays, so we divide by the share of Fridays."
  ],
  [
   "Of 200 Fridays",
   "The same in whole days. With counts it is easier to see: 30 of 200."
  ]
 ],
 "stat-bayes-test": [
  [
   "means ill with 1.9%",
   "If only 1 of 1000 is ill, almost all alarms come from the many healthy people. 5 % of 999 are far more than 99 % of 1."
  ],
  [
   "means ill with 16.7%",
   "The test is the same, only the illness is more common. So the same alarm is worth more."
  ],
  [
   "second positive test",
   "79.8 %. The answer of the first test became the starting point of the second. This assumes that both tests fail independently of each other."
  ]
 ],
 "stat-corr": [
  [
   "covariance 2.000",
   "Positive: when x is above its mean, y usually is too. The size of the number depends on the units, so it can't be judged alone."
  ],
  [
   "correlation 0.853",
   "Covariance divided by both spreads. Now it always lies between −1 and 1, and 0.853 is strong."
  ],
  [
   "numpy: 2.0 0.853",
   "The library gives the same."
  ]
 ],
 "stat-ttest": [
  [
   "difference 6.9 marks",
   "The new group is better by 6.9 marks. But each group has only 10 students, so it could be luck."
  ],
  [
   "t = 3.45",
   "The difference is 3.45 times as large as the usual error of such a difference."
  ],
  [
   "p = 0.0029",
   "If both methods were equally good, such a difference would happen in 3 of 1000 cases."
  ],
  [
   "0.18%",
   "The same idea without a formula: the 20 marks were mixed 5000 times and dealt out again. Hardly ever did chance reach 6.9 marks."
  ]
 ],
 "stat-mle": [
  [
   "MLE: 0.7",
   "The value of p for which 7 heads in 10 throws are most likely. It is simply 7 / 10."
  ],
  [
   "0.61",
   "The belief in a fair coin counts like 4 heads and 4 tails seen before, so the answer moves from 0.7 towards 0.5. With many throws the belief would hardly matter."
  ]
 ],
 "prep-missing": [
  [
   "'internal': 11",
   "`isna()` counts the gaps in each column."
  ],
  [
   "139 of 160",
   "Deleting costs 21 whole rows, although only 25 single values are missing."
  ],
  [
   "missing after filling: 0",
   "Every gap got the median of its column. The new column `internal_missing` remembers where that happened, because a missing mark can itself be a hint."
  ]
 ],
 "prep-scale": [
  [
   "min-max  [0.    0.125",
   "The smallest value becomes 0, the largest 1. One extreme value would press all others together."
  ],
  [
   "z-score  [-1.061",
   "How many spreads is a value away from the mean? Below the mean it is negative."
  ],
  [
   "decimal  [0.02",
   "Only the decimal point was moved, here by 4 places."
  ],
  [
   "robust   [-0.667",
   "Uses the median and the middle half. The median 400 becomes 0, and the outlier 1000 disturbs the others the least."
  ]
 ],
 "prep-encode": [
  [
   "0  Jabalpur   small            0",
   "The size became one number, because small < middle < large is a real order."
  ],
  [
   "city_Bhopal  city_Indore  city_Jabalpur",
   "Each city got its own column with a single 1 in it. This is one-hot encoding."
  ],
  [
   "Sizes have an order",
   "If Bhopal were 1 and Indore 2, a model would believe that Indore is twice Bhopal."
  ]
 ],
 "prep-outliers": [
  [
   "fences 42.0 and 60.0",
   "The box holds the middle half. The fences stand 1.5 box lengths outside of it."
  ],
  [
   "[120]",
   "Only this value lies outside the fences."
  ],
  [
   "largest z-score: 3.29",
   "Just above the usual limit 3. The 120 has made the spread larger and so nearly hides itself."
  ],
  [
   "mean with it 56.3 - without 50.5 - median 51.0",
   "A single wrong value moves the mean by 6. The median doesn't care."
  ]
 ],
 "prep-bins": [
  [
   "[4, 8, 15]",
   "The sorted values were cut into groups of three. All bins have the same number of values."
  ],
  [
   "[9, 9, 9]",
   "Smoothing by means: every value is replaced by the average of its bin."
  ],
  [
   "[4, 4, 15]",
   "Smoothing by boundaries: every value goes to the nearer end of its bin. 8 is nearer to 4 than to 15."
  ]
 ],
 "prep-pipeline": [
  [
   "0.88",
   "88 % of the students that the model had never seen were sorted rightly."
  ],
  [
   "",
   "The number is honest because the median, the scaling and the list of branches were learned from the training rows only. The tab \"Honest?\" confirms it. If you prepare the whole table first, the test rows have already helped."
  ]
 ],
 "prep-augment": [
  [
   "A flipped or turned 2 is no 2 any more",
   "One picture became six, and the network has more to learn from. But look at the pictures: shifting and a little noise are fine, a flipped 2 would get the wrong label."
  ]
 ],
 "reg-simple": [
  [
   "marks = 23.69 + 7.41 * hours",
   "Without studying the line starts at about 24 marks, and each hour adds about 7.4."
  ],
  [
   "R2 = 0.947",
   "The line explains 94.7 % of the differences between the students. 1 would be perfect, 0 is no better than the average. It was measured on the same students from which the line was made."
  ],
  [
   "about 68 marks",
   "23.69 + 7.41 · 6."
  ]
 ],
 "reg-sklearn": [
  [
   "marks = 22.9 + 7.52 * hours",
   "A little different from the program by hand, because only three quarters of the students were used for learning."
  ],
  [
   "average error on new students: 5.0 marks",
   "This is the number to tell people: a guess is off by about 5 marks."
  ],
  [
   "R2 = 0.63",
   "Much lower than 0.947 on the known rows. The test has only 10 students, so this number jumps a lot with another split."
  ]
 ],
 "reg-ols": [
  [
   "area         0.047",
   "One more square foot adds 0.047 lakh, if everything else stays the same."
  ],
  [
   "age         -0.447",
   "Each year of age takes 0.447 lakh."
  ],
  [
   "sum of the errors: 0.0",
   "It is always 0 when the model has a starting value: the errors above and below the line cancel out."
  ],
  [
   "typical error: 4.32",
   "A single guess is still off by about 4 lakh."
  ]
 ],
 "reg-gd": [
  [
   "marks = 23.69 + 7.41 * hours",
   "The same line as with the formula. It was found by 1500 small steps downhill."
  ],
  [
   "3868.7 39.3 21.8",
   "The loss falls quickly at first and very slowly at the end. The curve shows the same. It can't reach 0, because the points don't lie on a line."
  ]
 ],
 "reg-multiple": [
  [
   "area      changes the price by +0.048 lakh",
   "What changes if only this one column grows by 1."
  ],
  [
   "distance  changes the price by -1.000 lakh",
   "Each kilometre away from the centre costs one lakh. Its simple correlation with the price was almost 0. Together with the area its effect becomes visible."
  ],
  [
   "0.940",
   "94 % of the price differences of new houses are explained."
  ]
 ],
 "reg-poly": [
  [
   "degree  1",
   "Too simple. The error is large on both kinds of points: underfitting."
  ],
  [
   "degree  4",
   "Small on both. This is the right one."
  ],
  [
   "degree 14",
   "The smallest error on the training points and a gigantic one on new points (999 is only the limit of the print). It has learned the noise: overfitting. Look at the wild red line."
  ]
 ],
 "reg-ridge": [
  [
   "LinearRegression R2 train 0.97, new rows 0.91",
   "It uses all 25 columns, although only 2 matter. It fits the noise a little."
  ],
  [
   "Ridge            R2 train 0.95, new rows 0.86",
   "All weights were made smaller, the two important ones too. Here that was too much."
  ],
  [
   "weights that are 0: 19",
   "Lasso has thrown out 19 columns by itself and is the best one on new rows."
  ]
 ],
 "reg-select": [
  [
   "+ area      R2 0.861",
   "The best single column."
  ],
  [
   "+ age       R2 0.909",
   "The column that helps most when the area is already known, and so on."
  ],
  [
   "+ bedrooms  R2 0.943",
   "Only 0.002 better. A large house has more bedrooms anyway, so this column hardly tells anything new."
  ]
 ],
 "reg-pls": [
  [
   "1 new columns: PCA regression -0.12",
   "PCA keeps the direction in which the columns spread most. Here that direction has nothing to do with the answer. Below 0 is worse than guessing the average."
  ],
  [
   "PLS  0.77",
   "PLS looks at the answer while it builds the new columns, so two are nearly enough."
  ],
  [
   "3 new columns: PCA regression  0.94",
   "With the third direction PCA has caught the hidden cause as well."
  ]
 ],
 "reg-forest": [
  [
   "one tree with 3 questions: R2 0.77",
   "A tree with depth 3 can give only 8 different prices."
  ],
  [
   "60 trees: R2 0.89",
   "Each tree saw other rows, and their average is smoother and better. The straight line reached 0.94 here, so the more complicated model isn't always the better one."
  ]
 ],
 "knn-hand": [
  [
   "is virginica - guessed versicolor",
   "These flowers lie where both kinds mix. Most of their 5 nearest neighbours belong to the other kind."
  ],
  [
   "38 of 40 right",
   "95 % on flowers that weren't in the training list."
  ]
 ],
 "knn-iris": [
  [
   "Accuracy: 0.978",
   "44 of 45 new flowers are right."
  ],
  [
   "New flower: versicolor",
   "The model measured the distance to all training flowers and let the 5 nearest vote."
  ],
  [
   "",
   "Open the tab \"Wrong ones\" and press the one mistake: you see its neighbours."
  ]
 ],
 "log-hand": [
  [
   "'income': -1.15",
   "Negative: a higher income makes a failed loan less likely."
  ],
  [
   "'loan': 3.28",
   "Positive and largest: a large loan is the strongest warning. The columns were scaled, so the weights can be compared."
  ],
  [
   "accuracy on new rows 0.850",
   "Measured on 80 rows that weren't used for learning. The loss 0.200 comes from the training rows."
  ]
 ],
 "log-sklearn": [
  [
   "1       0.79      0.65",
   "Class 1 are the people who don't pay back. Precision 0.79: of the people the model warns about, 79 % really fail. Recall 0.65: it finds only 65 % of those who fail."
  ],
  [
   "accuracy                           0.88",
   "It looks good, but 58 of the 75 people pay back anyway. Always saying \"pays\" would already reach 0.77."
  ],
  [
   "",
   "For a bank the recall of class 1 matters most, because each missed one costs a whole loan."
  ]
 ],
 "nb-hand": [
  [
   "P(Yes) = 9/14",
   "Before looking at the weather, \"Yes\" is more likely."
  ],
  [
   "P(High | No) = 4/5",
   "On 4 of the 5 days without a game the humidity was high. On \"Yes\" days it was only 3 of 9."
  ],
  [
   "product = 0.0206",
   "All fractions multiplied. \"No\" gets the larger product."
  ],
  [
   "{'Yes': 0.205, 'No': 0.795}",
   "Both products divided by their sum give real probabilities: 79.5 % for \"No\"."
  ],
  [
   "",
   "\"Naive\" means that it treats the four columns as if they had nothing to do with each other."
  ]
 ],
 "nb-gauss": [
  [
   "by hand : 0.933",
   "93 % of the new rows are right. For each class the program only stored a mean and a spread for every column."
  ],
  [
   "same answers: True",
   "Every single guess of your formula equals the one of scikit-learn, not only the score."
  ]
 ],
 "id3-hand": [
  [
   "ask Outlook, gain 0.247",
   "Of all four columns Outlook makes the answers purest, so it is the first question."
  ],
  [
   "  ask Wind, gain 0.971",
   "On rainy days the wind decides everything. No doubt is left after it."
  ],
  [
   "'Overcast': 'Yes'",
   "On overcast days they always played, so no further question is needed."
  ],
  [
   "-> No",
   "Sunny leads to Humidity, and High leads to \"No\"."
  ]
 ],
 "tree-iris": [
  [
   "petal width (cm) <= 0.75",
   "The first question already separates class 0 (setosa) completely."
  ],
  [
   "petal width (cm) <= 1.55",
   "The second one separates classes 1 and 2 as far as possible."
  ],
  [
   "Accuracy: 0.895",
   "34 of 38 new flowers. Two of the lowest branches give the same class. That happens because the tree only wanted purer groups there."
  ]
 ],
 "rules-prism": [
  [
   "IF Outlook = Overcast THEN Yes (4 rows)",
   "One condition is enough here, and it covers 4 days."
  ],
  [
   "IF Outlook = Rain and Wind = Weak",
   "A condition was added until no wrong day was left in the rule."
  ],
  [
   "",
   "The five rules say the same as the ID3 tree, but each rule can be read alone."
  ]
 ],
 "svm-linear": [
  [
   "line: 0.393 x1 + 0.328 x2 -2.607 = 0",
   "The middle of the street. Points with a negative result belong to class −1."
  ],
  [
   "[[2.0, 2.5], [5.0, 5.0]]",
   "Only these two points hold the street. You could move all others a little and nothing would change."
  ],
  [
   "width of the street: 3.905",
   "2 divided by the length of the weights. No other line leaves more room."
  ],
  [
   "point (3, 4): -1",
   "It lies on the side of the lower group."
  ]
 ],
 "svm-kernel": [
  [
   "linear 81 support vectors, accuracy 0.787",
   "A straight line can't separate two moons."
  ],
  [
   "rbf    56 support vectors, accuracy 0.973",
   "With this kernel the border may bend, and it needs fewer points to hold it."
  ]
 ],
 "digits-svm": [
  [
   "accuracy 0.987",
   "6 of 450 digits are wrong. The model has learned nothing in the usual sense: it compares each new picture with all stored ones and lets the 3 most similar vote."
  ],
  [
   "",
   "Look at the tab \"Wrong ones\". Many of them are hard for people too."
  ]
 ],
 "cancer-lr": [
  [
   "[[50  3]",
   "The first row are the malignant ones: 50 were found and 3 were missed. This is the dangerous mistake."
  ],
  [
   "[ 3 87]]",
   "The second row are the benign ones: 3 people would be frightened without a reason."
  ],
  [
   "accuracy 0.958",
   "Both mistakes count the same here, although they aren't."
  ],
  [
   "0.943",
   "50 of 53 ill people were found. For a real test this number would have to be higher."
  ]
 ],
 "perceptron-hand": [
  [
   "AND learned in round 6",
   "After six rounds one line separates the cases. The weights show where it lies."
  ],
  [
   "XOR still 4 errors",
   "No straight line can separate XOR, so the weights go in circles for ever. This needs a second layer."
  ]
 ],
 "ens-vote": [
  [
   "svm   0.893",
   "The best single model."
  ],
  [
   "vote  0.882",
   "Better than two of the three, but not better than the best. Voting helps when the models are about equally good and make different mistakes."
  ]
 ],
 "ens-bagging": [
  [
   "first tree: 0.845",
   "One tree that has learned its rows by heart."
  ],
  [
   "rows not seen: 37%",
   "Rows are drawn with repetition, so about a third is never drawn."
  ],
  [
   "60 trees  : 0.891",
   "The vote of 60 different trees is better than one."
  ],
  [
   "out-of-bag estimate 0.882",
   "Measured only with the rows that a tree hadn't seen. It comes close to the real test without needing any test rows."
  ]
 ],
 "ens-forest": [
  [
   "extra trees  : 1.000",
   "All 45 test wines are right. That is lucky and not perfect: the test is small."
  ],
  [
   "out-of-bag 0.955",
   "A more careful estimate, from the training rows that each tree hadn't seen."
  ],
  [
   "proline          0.20",
   "How much this column helped in all trees together. All shares add up to 1."
  ]
 ],
 "ens-adaboost": [
  [
   "round  1: error 0.167, say 0.805",
   "The first small tree asks a single question and is wrong for 1 of 6 rows. \"Say\" is the weight of its vote."
  ],
  [
   "round 10: error 0.373, say 0.260",
   "Later trees look mostly at the hard rows. They are weaker, so they have less to say."
  ],
  [
   "right so far 0.987",
   "Together 40 weak trees are strong. This is measured on the rows they have learned from."
  ]
 ],
 "ens-gradient": [
  [
   "only the average: error 14.29",
   "The starting point: the same price for every house."
  ],
  [
   "  5 trees: error 7.46",
   "Each tree has corrected a part of the errors that were left."
  ],
  [
   "100 trees: error 4.73",
   "Worse than with 20 trees. From here on it learns the noise, so one should have stopped earlier."
  ]
 ],
 "ens-stack": [
  [
   "knn     0.979",
   "The first model alone."
  ],
  [
   "stacked 0.972",
   "The last model learned whom to trust, and yet it isn't better than kNN: the difference is a single row of 143. Stacking costs a lot of computing, so check whether it pays."
  ]
 ],
 "eval-confusion": [
  [
   "TP 2  FN 2",
   "4 people are really ill: 2 were found, 2 were missed."
  ],
  [
   "FP 1  TN 7",
   "8 are healthy: 1 false alarm, 7 rightly left alone."
  ],
  [
   "accuracy  0.75",
   "9 of 12 are right. It hides that half of the ill were missed."
  ],
  [
   "recall    0.50",
   "2 of 4 real cases found."
  ],
  [
   "F1        0.57",
   "One number out of precision and recall. It is low when either of them is low."
  ]
 ],
 "eval-roc": [
  [
   "limit 0.95: false alarms 0.0, hits 0.2",
   "A strict limit gives no false alarm, but only 1 of 5 real cases is found."
  ],
  [
   "limit 0.40: false alarms 0.6, hits 1.0",
   "To find all of them you have to accept many false alarms."
  ],
  [
   "AUC = 0.80",
   "Take one real and one false case by chance: in 80 % of such pairs the real one has the higher score. 0.5 would be guessing, the dashed line in the picture."
  ]
 ],
 "eval-kfold": [
  [
   "round 1: 120 rows to learn, 30 to test, 0.933",
   "The table was cut into 5 parts, and each part is the test once."
  ],
  [
   "average 0.960, spread 0.025",
   "One split alone would have said anything from 0.933 to 1.000. The average is more honest, and the spread shows how unsure it is."
  ]
 ],
 "eval-grid": [
  [
   "{'svc__C': 10, 'svc__gamma': 0.01}",
   "The best of 9 combinations. Each one was tested 5 times on the training rows."
  ],
  [
   "cross-validation 0.981, new rows 0.972",
   "The new rows weren't touched during the search. Their score is a little lower, because the best of 9 has also had some luck."
  ]
 ],
 "eval-bootstrap": [
  [
   "accuracy 0.850 on 40 rows",
   "34 of 40 are right."
  ],
  [
   "between 0.725 and 0.950",
   "With so few rows the true accuracy may well be 75 % or 93 %. Never compare two models by such a small difference."
  ]
 ],
 "eval-compare": [
  [
   "only A right: 40, only B right: 4",
   "Rows where both are right or both are wrong say nothing about the difference. Only these 44 count."
  ],
  [
   "p = 0.00000",
   "If both were equally good, 40 to 4 would practically never happen."
  ],
  [
   "t = 5.84",
   "The second test looks at the 10 folds and agrees."
  ]
 ],
 "eval-friedman": [
  [
   "iris           [0.973 0.96  0.953]",
   "One row for each data set, one column for each algorithm."
  ],
  [
   "average ranks: {'kNN': 1.75",
   "On each data set the best one gets rank 1. No algorithm wins everywhere."
  ],
  [
   "p = 0.47",
   "Far above 0.05: with four data sets there is no proof that one is better."
  ]
 ],
 "churn-forest": [
  [
   "stays       0.89      0.85",
   "The common class works well."
  ],
  [
   "leaves       0.36      0.45",
   "Of 20 customers who leave, 9 are found, and only 36 % of the warnings are right."
  ],
  [
   "accuracy                           0.78",
   "Always saying \"stays\" would reach 0.84 and be useless. This is why accuracy is the wrong number here."
  ]
 ],
 "km-points": [
  [
   "groups: [0 1 1 0 0 0 2 1 2]",
   "The group of each of the 9 points. After 2 rounds nothing moved any more."
  ],
  [
   "group 0: centre [1.351 1.254], classes [0, 0, 1, 0]",
   "k-means never saw the classes. This group still holds mostly class 0."
  ],
  [
   "is nearest to centre 2",
   "The new point gets the class that most points of its group have: class 1."
  ]
 ],
 "km-sklearn": [
  [
   "1        27.0      80.0",
   "Read a group like a type of customer: little income, high spending."
  ],
  [
   "2        87.0      20.0",
   "The opposite: much income, little spending. The numbers 0 to 4 of the groups have no meaning."
  ],
  [
   "{0: 59,",
   "How many customers are in each group."
  ]
 ],
 "km-elbow": [
  [
   "k = 5: inside distance   32.1",
   "More groups always make the distances smaller. Up to 5 it falls fast, then hardly any more. This bend is the elbow."
  ],
  [
   "best silhouette: 5",
   "The silhouette compares the distance to the own group with that to the next one. It has a real peak, so both ways say 5."
  ]
 ],
 "hier-hand": [
  [
   "D      and F        joined at distance 0.50",
   "The two nearest points are joined first."
  ],
  [
   "D+F    and E        joined at distance 1.00",
   "From now on a group counts like a point. Single link takes its nearest member."
  ],
  [
   "joined at distance 2.50",
   "The last jump is much larger than the ones before. So the data has two natural groups: A, B and C, D, E, F."
  ]
 ],
 "hier-dendro": [
  [
   "single   last join at 2.18",
   "It measures between the two nearest points of the groups, so its distances are small."
  ],
  [
   "ward     last join at 12.48",
   "Ward measures how much the spread inside the groups grows. The heights of different links can't be compared."
  ],
  [
   "sizes of 3 groups",
   "All four find groups of 8, 8 and 6 points. Only the numbers of the groups differ. In the picture, cut the tree where the vertical lines are longest."
  ]
 ],
 "dbscan-hand": [
  [
   "A 4 points within 0.6: core",
   "It has at least 3 points nearby (itself included), so it is in the middle of a group."
  ],
  [
   "I 2 points within 0.6: border",
   "Too few neighbours of its own, but it lies next to a core point. So it belongs to group 1."
  ],
  [
   "H 1 points within 0.6: noise",
   "Only itself. k-means would have put it into some group, DBSCAN says that it belongs to none."
  ]
 ],
 "dbscan-moons": [
  [
   "k-means 0.23",
   "It cuts both moons in half, because it only knows round groups. 0 would be chance."
  ],
  [
   "DBSCAN 1.00",
   "It follows the dense points along each moon and finds both exactly."
  ]
 ],
 "birch": [
  [
   "CF of a: 2 [3. 5.] 18.0",
   "Number of points, their sum, and the sum of their squares. BIRCH keeps nothing else."
  ],
  [
   "3 [11. 13.] 146.0",
   "Two groups are joined by adding these numbers. The points themselves aren't needed any more."
  ],
  [
   "centre [3.67 4.33] - radius 4.06",
   "Both can be worked out from the three numbers."
  ],
  [
   "5000 rows are kept as 40 small groups",
   "So a table that is too large for the memory can be read once from start to end."
  ]
 ],
 "cure": [
  [
   "40 points, represented by",
   "The long group along the line. Four points spread over its length stand for it, not a single centre."
  ],
  [
   "20 points, represented by",
   "The round group above it. k-means would have cut the long one."
  ]
 ],
 "gmm-em": [
  [
   "round   1:",
   "After one round the means are already near 150 and 172, the values with which the data was made."
  ],
  [
   "round 100: weights [0.37 0.63]",
   "37 % belong to the first bell and 63 % to the second. The data was made with 40 % and 60 %."
  ],
  [
   "log-likelihood -1144.1",
   "It rises in every round. When it stops rising, EM is finished."
  ]
 ],
 "gmm-sklearn": [
  [
   "5 940.6",
   "The lowest value wins. More groups always fit better, but BIC adds a price for every extra number that the model needs."
  ],
  [
   "6 969.0",
   "From here on the price is higher than the gain."
  ],
  [
   "[0. 0. 1. 0. 0.]",
   "The probability of each group for the first customer. It clearly belongs to one."
  ]
 ],
 "fcm": [
  [
   "centres: [[1.97, 2.27], [8.38, 7.77]]",
   "Every point pulls at both centres, only with different strength."
  ],
  [
   "[5. 4.] belongs [0.68 0.32]",
   "The point between the groups: 68 % to the first and 32 % to the second. k-means would hide this doubt."
  ]
 ],
 "pca-hand": [
  [
   "[[0.6166 0.6154]",
   "0.6154 is the covariance of the two columns. It is almost as large as the variances, so they say nearly the same."
  ],
  [
   "eigenvalues: [1.284  0.0491]",
   "The spread along the two new directions. The second one is almost nothing."
  ],
  [
   "keeps 96.3%",
   "One number instead of two keeps 96.3 % of the spread."
  ],
  [
   "new values:",
   "The position of each point on the new axis."
  ]
 ],
 "pca-digits": [
  [
   " 2 numbers keep 28.5%",
   "Enough to draw a map, but the 0 made from it is only a blur."
  ],
  [
   "30 numbers keep 95.9%",
   "Less than half of the 64 pixels, and the digit looks right again."
  ]
 ],
 "svd-image": [
  [
   " 4 directions:   7.3% of the numbers, 95.75% of the picture",
   "With 7 % of the data the picture can be recognised."
  ],
  [
   "96 directions: 175.8%",
   "All directions need more numbers than the picture itself. SVD saves something only if you leave directions out."
  ]
 ],
 "lda": [
  [
   "PCA to 2 columns, then kNN: 0.966",
   "PCA looks for the largest spread and doesn't know the classes."
  ],
  [
   "LDA to 2 columns, then kNN: 0.989",
   "LDA looks for the directions in which the classes lie far apart. It needs the answers for that, so inside the cross-validation it learns from the training rows only."
  ]
 ],
 "manifold": [
  [
   "|r| = 0.22",
   "PCA presses the roll flat, so layers that were far apart lie on top of each other."
  ],
  [
   "|r| = 0.87",
   "Isomap measures the way along the sheet and unrolls it. In its picture the colours run evenly from one end to the other."
  ]
 ],
 "curse": [
  [
   "   1 columns: farthest / nearest =    220.2",
   "On a line there are near and far points."
  ],
  [
   "1000 columns: farthest / nearest =      1.1",
   "With 1000 columns the farthest point is only 10 % farther than the nearest. \"Nearest neighbour\" then means almost nothing, so kNN and k-means need few, good columns."
  ]
 ],
 "apriori": [
  [
   "size 1: 4 candidates",
   "Jam is in only 1 of 5 bills (0.2) and is thrown out. No larger set with jam has to be counted."
  ],
  [
   "size 3: 1 candidates, {}",
   "Milk, bread and butter are together in 2 of 5 bills (0.4). That is below 0.6."
  ],
  [
   "confidence 0.75, lift 0.94",
   "75 % of the people with bread also buy butter. But 80 % of all people buy butter, so bread even makes it a little less likely. A lift below 1 means: this rule is worth nothing."
  ]
 ],
 "baskets": [
  [
   "rice     -> dal      support 0.21  confidence 0.80  lift 2.28",
   "Both are in 21 % of the bills. Of the people with rice 80 % take dal, 2.28 times as many as among all customers."
  ],
  [
   "dal      -> rice",
   "The other direction has the same lift, but a lower confidence, because dal is bought more often."
  ],
  [
   "bread    -> jam      support 0.08  confidence 0.24",
   "A high lift, but only 24 % of the bread buyers take jam. Look at all three numbers."
  ]
 ],
 "fpgrowth": [
  [
   "order: c:4 f:4 a:3 b:3 m:3 p:3",
   "Only the items that occur at least 3 times, the most common first."
  ],
  [
   "c:4",
   "Four bills begin with c in this order. They share this branch, so the tree is smaller than the list."
  ],
  [
   "18 frequent sets",
   "They were found by walking through the tree. No candidates had to be made and counted."
  ],
  [
   "('a', 'c', 'f', 'm') 3",
   "These four are together in 3 of the 5 bills."
  ]
 ],
 "apriori-parallel": [
  [
   "computer 1: 50 bills, bread+butter 13",
   "Each part was counted alone (map)."
  ],
  [
   "added: 42 - one computer alone: 42",
   "The partial counts were added (reduce). The result is the same, only the work is shared."
  ]
 ],
 "olap": [
  [
   "118 filled cells",
   "One cell for each combination of quarter, city and product that was really sold."
  ],
  [
   "roll up to the state:",
   "Fewer details: all cities of a state were added."
  ],
  [
   "drill down to the city:",
   "More details again. Bhopal, Indore and Jabalpur together are Madhya Pradesh."
  ],
  [
   "slice, only Phone:",
   "One value of one dimension is fixed."
  ],
  [
   "dice:",
   "Several dimensions are limited at once: two cities, two quarters, one year."
  ]
 ],
 "star-schema": [
  [
   "fact_sales: 420 rows",
   "The large table in the middle holds only numbers and keys."
  ],
  [
   "dim_city: 4 rows",
   "The names stand once in small tables around it. Change a name there and all sales follow."
  ],
  [
   "0  2025  Accessory     7",
   "The SQL query joined the tables again and added the amounts in lakh."
  ]
 ],
 "similarity": [
  [
   "Euclid    1.732",
   "The straight way, √(1 + 1 + 1 + 0)."
  ],
  [
   "Manhattan 3",
   "The way along the streets: the differences added."
  ],
  [
   "cosine    0.897",
   "It compares only the direction. Good for texts, where one may be longer than the other."
  ],
  [
   "simple matching 0.667 - Jaccard 0.5",
   "Jaccard doesn't count places where both have 0. That two customers both didn't buy something says little."
  ]
 ],
 "fuzzy": [
  [
   "cool 0.00, warm 0.62, hot 0.30",
   "31 degrees is quite warm and a little hot at the same time. These aren't probabilities, so they needn't add up to 1."
  ],
  [
   "min = 0.30",
   "AND can't be truer than its weaker part."
  ],
  [
   "fan speed 63 %",
   "The average of 50 % and 90 %, weighted with 0.62 and 0.30. A little hotter, a little faster, without a jump."
  ]
 ],
 "ga": [
  [
   "generation  0: best x = 1.6510",
   "The best of 40 random guesses."
  ],
  [
   "generation 10: best x = 1.8476",
   "Parents with a high f have more children, and mutation finds new places."
  ],
  [
   "generation 40:",
   "No change since generation 20. The highest point between −1 and 2 is found, and no slope was needed for it."
  ]
 ],
 "ga-features": [
  [
   "columns: [0, 2, 3, 4, 6, 8, 9, 10, 12]",
   "The columns that the best creature may see."
  ],
  [
   "chosen 9 columns 0.989",
   "Better than with all 13, because some columns only disturbed the model."
  ],
  [
   "a little too good",
   "The choice was made with the same rows on which it is measured. An honest test needs rows that took no part in the choice."
  ]
 ],
 "rl-bandit": [
  [
   "epsilon 0: 0.289 per game",
   "It never tries anything new and stays with the first machine for 2000 games. It never learns that machine 2 pays more."
  ],
  [
   "epsilon 0.1: 0.523",
   "One game in ten is a try. It soon finds the best machine and plays it 1775 times."
  ],
  [
   "epsilon 1: 0.429",
   "It always plays by chance. It knows all three machines well and makes no use of it."
  ]
 ],
 "rl-value": [
  [
   "[ 0.51  0.65  0.8   1.  ]",
   "What a field is worth: the reward you may expect from there. It falls with the distance to the goal."
  ],
  [
   "> > > G",
   "The best move on each field. X is the pit and # the wall."
  ],
  [
   "^ > ^ <",
   "On the last field below the pit it turns left instead of going up, because moves slip sometimes."
  ]
 ],
 "rl-policy": [
  [
   "round 1: plan [0 0 0], values [-10. -10. -10.   0.]",
   "Always going left never reaches the goal. Each step costs 1, and with the discount 0.9 this adds up to −10."
  ],
  [
   "round 2: plan [0 0 1]",
   "Next to the goal \"right\" is better, so the plan changes there first. The better plan spreads backwards."
  ],
  [
   "round 4: plan [1 1 1]",
   "The next improvement would change nothing, so this plan is the best."
  ]
 ],
 "rl-qlearning": [
  [
   "steps in the first games: [48, 12, 19, 21, 17]",
   "At the start it only stumbles around."
  ],
  [
   "in the last: [5, 6, 6, 5, 5]",
   "The shortest way has 5 steps. Now and then it needs one more, because 15 % of its moves are still by chance."
  ],
  [
   "> > v #",
   "The best move on each field after learning. Follow the arrows from the top left corner to G."
  ]
 ],
 "rl-sarsa": [
  [
   "way ^^^>>>>>>>vvv",
   "SARSA goes far away from the cliff. It knows that it sometimes slips, and counts that in."
  ],
  [
   "way ^>>>>>>>v",
   "Q-learning learns the shortest way, right along the edge."
  ],
  [
   "-28.8",
   "While learning it falls down more often, so it earns less than SARSA with −18.5. Without the random moves its way would be the better one."
  ]
 ],
 "rl-actor": [
  [
   "first 10 games 13.3",
   "At first the actor goes left as often as right."
  ],
  [
   "last 10 games 5.0",
   "The shortest way from field 0 to field 5."
  ],
  [
   "[-4. -3. -2. -1. -0.]",
   "The critic has learned how many steps are still to come from each field."
  ]
 ],
 "ts-parts": [
  [
   "strongest month: Jul with 1.22 times the trend",
   "In July 22 % more people fly than the trend says."
  ],
  [
   "",
   "The four pictures from top to bottom: the data, the slow growth, the pattern that repeats every year, and what is left. The rest should look like noise around 1."
  ]
 ],
 "ts-acf": [
  [
   "  1     0.95     0.20",
   "Neighbouring months are almost the same, because the whole series grows. Without the trend little of this is left."
  ],
  [
   " 12     0.76     0.84",
   "Each month is like the same month one year before. This is the season."
  ],
  [
   "The trend disappears",
   "The logarithm makes the swings equally large, and the difference takes the growth away. ARIMA needs this form."
  ]
 ],
 "ts-ar": [
  [
   "found [0.62 0.27]",
   "The data was made with 0.6 and 0.3. From 300 values these weights come back almost exactly."
  ],
  [
   "error of the model 0.74",
   "Better than the simple rule \"same as last time\" with 0.81. The rest is pure chance, which nobody can predict."
  ]
 ],
 "ts-arima": [
  [
   "average error 36.3 thousand passengers",
   "For two years that the model hasn't seen."
  ],
  [
   "'same as last year': 71.2",
   "The simplest rule. A model is worth something only if it beats this number, and it halves it."
  ]
 ],
 "ts-fourier": [
  [
   "period  12.0  strength 69%",
   "The strongest wave repeats after 12 steps. The signal was made with exactly this one."
  ],
  [
   "period  30.0  strength 16%",
   "The second hidden wave. It is half as high, so it has a quarter of the power."
  ],
  [
   "period   7.7  strength 1%",
   "Only noise. There is a clear gap between the real waves and this one."
  ]
 ],
 "ts-kalman": [
  [
   "error of the sensor 1.59, after the filter 0.42",
   "The filter is almost four times as exact as the sensor that feeds it."
  ],
  [
   "14%",
   "It trusts its own guess with 86 % and the new measurement with 14 %. With a better sensor this share would be larger."
  ]
 ],
 "nl-regex": [
  [
   "dates  ['12-05-2026']",
   "`\\d{2}` means two digits, `-` is a real dash. `\\b` stands for the edge of a word, so a longer number isn't cut."
  ],
  [
   "mails  ['office@college.ac.in']",
   "`[\\w.]+` is one or more letters, digits or dots. The last `\\w` makes sure that a full stop at the end isn't taken along."
  ],
  [
   "money  ['1,500']",
   "The round brackets mark the part you want back. So \"Rs\" is needed to find it, but isn't in the answer."
  ],
  [
   "Exam on ##-##-####",
   "`sub` replaces every single digit by #. This is how private numbers are hidden."
  ],
  [
   "",
   "Below you see each pattern taken apart. Change the text or a pattern in the program and run it again."
  ]
 ],
 "nl-tokens": [
  [
   "'lakh!'",
   "`split()` only cuts at spaces, so the signs stay stuck to the words."
  ],
  [
   "\"Dr. Rao didn't come.\"",
   "The pattern cuts after a full stop, but not after \"Dr.\" and \"Rs.\"."
  ],
  [
   "'did', \"n't\"",
   "\"didn't\" was cut into two words, so that \"not\" can be found. 3.5 stays one number."
  ]
 ],
 "nl-clean": [
  [
   "words   14",
   "All different words in small letters."
  ],
  [
   "content 8",
   "Without words such as \"the\" and \"and\", which say little about the topic."
  ],
  [
   "stems   4",
   "The stemmer cuts endings by rule. \"quickli\" and \"studi\" aren't real words, but all forms end up at the same place."
  ],
  [
   "lemmas  4",
   "A lemma is the word in the dictionary. That is nicer to read, but needs a list or a grammar."
  ]
 ],
 "nl-morph": [
  [
   "cities   ->  city  plural",
   "The rule \"ies → y\" fits, and \"city\" is in the list of roots."
  ],
  [
   "blorks   ->  blorks  unknown",
   "Without a known root the program doesn't guess."
  ],
  [
   "लड़के  ->  लड़का  masculine, plural",
   "In Hindi the ending tells the gender as well as the number."
  ]
 ],
 "nl-bow": [
  [
   "0      1    0    1    1       0    2",
   "One row for each sentence. \"the\" occurs twice."
  ],
  [
   "sentences 1 and 2 look the same: True",
   "Who bites whom is lost, because only the words are counted."
  ],
  [
   "['bites the' 'dog bites'",
   "Pairs of words keep a little of the order. \"man bites\" and \"dog bites\" are now different."
  ]
 ],
 "nl-tfidf": [
  [
   "d2 {'deep': 0.275",
   "A word gets much weight if it is common in this text and rare in the others."
  ],
  [
   "'data': 0.081",
   "It occurs in two of the three texts, so it says less."
  ],
  [
   "{'d1': 0.156, 'd2': 0.77, 'd3': 0.0}",
   "The search puts d2 first. d3 shares no word with the question."
  ]
 ],
 "nl-ngram": [
  [
   "P(i | <s>) = 0.667",
   "Two of the three sentences begin with \"i\"."
  ],
  [
   "<s> i am sam </s>: without smoothing 0.1111",
   "The probabilities of all pairs multiplied: 2/3 · 2/3 · 1/2 · 1/2."
  ],
  [
   "<s> sam am green </s>: without smoothing 0.0000",
   "The pair \"sam am\" was never seen, and a single 0 makes the whole sentence impossible. Laplace adds 1 to every count and so avoids it."
  ],
  [
   "perplexity 10.9",
   "As unsure as if the model had to choose between about 11 words each time. Lower is better."
  ]
 ],
 "nn-mcculloch": [
  [
   "AND  [0, 0, 0, 1]",
   "The answers for the inputs 00, 01, 10 and 11. With the limit 2 both inputs must be 1."
  ],
  [
   "OR   [0, 1, 1, 1]",
   "The same weights, only the limit is 1. So one input is enough."
  ],
  [
   "NAND [1, 1, 1, 0]",
   "Negative weights turn the answer round."
  ],
  [
   "XOR  [0, 1, 1, 0]",
   "No single neuron can do this. Here OR and NAND are calculated first, and a second layer joins them with AND."
  ]
 ],
 "nn-activation": [
  [
   "sigmoid    largest slope 0.25",
   "In every layer the slope is multiplied by at most 0.25. After ten layers almost nothing is left."
  ],
  [
   "slope at x = 5: 0.0002",
   "Far away from 0 tanh is flat, so such a neuron hardly learns any more."
  ],
  [
   "ReLU       largest slope 1.00, slope at x = 5: 1.0000",
   "It stays 1 for every positive number. This is why deep networks use it."
  ],
  [
   "[0.659 0.242 0.099]",
   "Softmax turns any three numbers into probabilities that add up to 1. The order stays the same."
  ]
 ],
 "nn-xor": [
  [
   "epoch    0: error 0.2927",
   "With random weights the network guesses."
  ],
  [
   "epoch 5000: error 0.0002",
   "The chain rule has moved all weights a little in each round, and the error is almost gone."
  ],
  [
   "[0.01 0.99 0.98 0.02]",
   "The answers for 00, 01, 10 and 11. Rounded they are 0, 1, 1, 0, so XOR is learned."
  ]
 ],
 "nn-iris": [
  [
   "epoch 0: loss 1.546",
   "Worse than pure guessing among three classes, which is 1.099."
  ],
  [
   "epoch 400: loss 0.055",
   "Almost unchanged since epoch 200, so more rounds would hardly help."
  ],
  [
   "accuracy on new flowers: 1.000",
   "All 38 test flowers are right. With another split it is usually one or two less."
  ]
 ],
 "nn-gradcheck": [
  [
   "formula:",
   "The slopes from your chain rule."
  ],
  [
   "numbers:",
   "The slopes measured: each weight was moved a tiny step to both sides, and the loss was compared."
  ],
  [
   "largest difference below 1e-8: True",
   "They agree in at least 8 places, so the formula is right. If they differ, there is a mistake in the backward pass."
  ]
 ],
 "nn-optimisers": [
  [
   "GD        after 60 steps",
   "All six started at (−8, 2) and should arrive at (0, 0). The height shows how close they are."
  ],
  [
   "AdaGrad   after 60 steps",
   "Among the lowest here. It gives each direction its own step size, which helps in a long narrow valley."
  ],
  [
   "Adam      after 60 steps",
   "Still on its way. This isn't a ranking: with other learning rates the order changes."
  ]
 ],
 "nn-init": [
  [
   "tanh start 0.01  : spread in layer 1 0.0987, in layer 20 8.83e-21",
   "The weights are too small. After 20 layers nothing of the input is left, so nothing can be learned."
  ],
  [
   "ReLU start 1     : spread in layer 1 5.8, in layer 20 5.06e+16",
   "The weights are too large, and the numbers explode."
  ],
  [
   "tanh start Xavier:",
   "Made for tanh: the signal gets weaker, but survives."
  ],
  [
   "ReLU start He    : spread in layer 1 0.82, in layer 20 1",
   "Made for ReLU: the signal is as strong in layer 20 as in layer 1."
  ]
 ],
 "nn-conv": [
  [
   "(8, 8) without padding",
   "A 3 × 3 window can't stand on the edge, so one row is lost on each side."
  ],
  [
   "(10, 10) with",
   "A border of zeros keeps the size."
  ],
  [
   "(4, 4) with stride 2",
   "The window jumps two pixels, so the picture becomes about half as large."
  ],
  [
   "",
   "In the picture the left edge of the block is positive and the right edge negative. Inside the block the result is 0, because nothing changes there."
  ]
 ],
 "nn-dropout": [
  [
   "training: [1.  0.  0.  0.  1.8 3. ]",
   "Half of the numbers are switched off by chance. The others are doubled, so that the sum stays about the same."
  ],
  [
   "in use  :",
   "When the network is used, nothing is switched off. In PyTorch `eval()` does this. Forget it and the answers change from call to call."
  ],
  [
   "batch norm: mean [34.2 41.3] -> [0. 0.]",
   "Each column of the batch gets mean 0 and spread 1."
  ]
 ],
 "pt-autograd": [
  [
   "y = 16.0 - dy/dx = 8.0",
   "3² + 2 · 3 + 1 = 16, and the slope 2x + 2 at x = 3 is 8. PyTorch remembered every step and went back through them."
  ],
  [
   "tensor([[-2.,  2.],",
   "One slope for each weight. It says how the loss changes if this weight grows a little."
  ]
 ],
 "pt-line": [
  [
   "y = 3.1 x + 2.0",
   "The points were made with 3x + 2 and a little noise. The network, a single neuron, has found this line again."
  ],
  [
   "",
   "Look at the loss in the tab Network: it falls steeply and then stays flat at the size of the noise."
  ]
 ],
 "pt-moons": [
  [
   "loss 0.01",
   "On the 300 points it has learned from."
  ],
  [
   "accuracy on new points",
   "Measured on 100 other points. `eval()` and `no_grad()` stand before it, as they should."
  ]
 ],
 "pt-cnn-digits": [
  [
   "1898 weights",
   "Few, because each small filter is used at all places of the picture."
  ],
  [
   "accuracy on 360 new digits",
   "Measured on digits that weren't used for learning. In the tab Network you see what the filters look for."
  ]
 ],
 "pt-regularise": [
  [
   "nothing        300 rounds, training 1.00, new points 0.83, loss on new points 4.23",
   "It has learned the 60 points by heart. The loss on new points is high, because it is very sure even where it is wrong."
  ],
  [
   "weight decay   300 rounds",
   "Hardly more right answers, but a loss ten times lower: it knows when it is unsure."
  ],
  [
   "early stopping  34 rounds",
   "The best loss after a ninth of the time. It stopped when the 140 control points got no better for 30 rounds."
  ]
 ],
 "pt-vanish": [
  [
   "in the first layer",
   "On its way back through six sigmoid layers the slope was multiplied by at most 0.25 each time, and by small weights."
  ],
  [
   "The last layer gets",
   "So the last layer learns and the first one stands still. In a network every layer should get a gradient of a similar size."
  ],
  [
   "(0.69 is guessing)",
   "After 100 rounds nothing has been learned. Replace `nn.Sigmoid()` by `nn.ReLU()` and compare all three lines."
  ]
 ],
 "pt-rnn-sine": [
  [
   "on 60 new ones",
   "The network saw 20 values of the wave and gave the next one. The error on the unseen part is as small as on the known one."
  ],
  [
   "if it always said 0",
   "A rule without any learning, to see how good the network really is."
  ]
 ],
 "pt-lstm-air": [
  [
   "average error of the LSTM",
   "For each of the last 24 months it saw the 12 real months before and guessed the next one."
  ],
  [
   "'same as last month'",
   "The simplest rule. The network has to beat it, otherwise it has learned nothing."
  ],
  [
   "",
   "It guesses only one month ahead. Two years ahead without the real values would be much harder."
  ]
 ],
 "pt-gates": [
  [
   "    5",
   "The numbers are the slope from the last output back to the first word. After 5 steps it is still there everywhere."
  ],
  [
   "   60   9.6e-16",
   "After 60 steps nothing reaches the first word in an RNN, so it can't learn what stood there."
  ],
  [
   "6.7e-02",
   "With an open forget gate the slope survives 60 steps. The gate decides, not the name LSTM: with a normal start it forgets too."
  ]
 ],
 "pt-attention": [
  [
   "animal  looks at",
   "92 % of the attention goes to itself, because its query and its key point in the same direction."
  ],
  [
   "tired   looks at",
   "The word \"tired\" looks almost only at \"animal\". So it knows who is tired."
  ],
  [
   "tensor([[3.4814, 0.9907],",
   "Each word gets a mixture of all values, weighted with its row above."
  ],
  [
   "same as the library: True",
   "Your formula gives the same as PyTorch's own function."
  ]
 ],
 "pt-transformer": [
  [
   "1 1 3 5 7",
   "It writes one number after the other and looks back at everything that came before, as ChatGPT does with words. Nobody told it a rule for sorting."
  ]
 ],
 "pt-transfer": [
  [
   "40 pictures",
   "Only 8 examples of each new digit."
  ],
  [
   "right (0.20 is guessing)",
   "Much better than chance, but not good. The lower layers have learned from the digits 0 to 4 which strokes matter, and only the last layer is new. This helps when there is little data."
  ]
 ],
 "pt-bugs": [
  [
   "It runs. But is it right?",
   "No error message, and still three mistakes: softmax in front of `CrossEntropyLoss`, no `zero_grad()`, and no `eval()` before use. The tab \"Honest?\" shows each one with its line."
  ]
 ],
 "ke-first": [
  [
   "dense (Dense)",
   "16 neurons with 4 weights and one bias each: 16 · 5 = 80."
  ],
  [
   "Total params: 131",
   "80 + 51. `None` stands for the number of rows, which is open."
  ],
  [
   "accuracy on new flowers",
   "Measured with `evaluate` on the 38 test flowers."
  ]
 ],
 "ke-diabetes": [
  [
   "sequential 73 weights",
   "With the usual limit 0.5 it finds only 6 % of the ill people, although it is \"trained\". Few are ill, so saying \"healthy\" is almost always right."
  ],
  [
   "with the limit 0.2: 0.41",
   "A lower limit finds more of them and gives more false alarms. Where to set it is a decision of the doctor, not of the network."
  ],
  [
   "functional 77 weights",
   "Here the 4 inputs also go directly to the last neuron, so there are 4 more weights."
  ]
 ],
 "ke-churn": [
  [
   "stopped after",
   "`EarlyStopping` watched a part of the training rows and stopped when it got no better for 8 rounds."
  ],
  [
   "[[105   0]",
   "With the limit 0.5 nobody is said to leave: 105 right, and all 20 leaving customers are missed. The accuracy is 84 % all the same."
  ],
  [
   "[11  9]]",
   "With the limit 0.25 it finds 9 of the 20 and disturbs 20 others for nothing."
  ]
 ],
 "ke-wine": [
  [
   "[0 1 1] -> [[1, 0, 0], [0, 1, 0], [0, 1, 0]]",
   "One column for each class with a single 1. `categorical_crossentropy` needs this form."
  ],
  [
   "accuracy on new wines",
   "The test has only 45 wines, so one mistake is already 2 %."
  ]
 ],
 "ke-cnn": [
  [
   "2276 weights",
   "A dense layer from 256 pixels to as many neurons as the CNN has places would need far more."
  ],
  [
   "accuracy on 150 new pictures",
   "Circles, squares, triangles and crosses at places and sizes that it hasn't seen."
  ]
 ],
 "ke-lstm": [
  [
   "SimpleRNN average error",
   "One month ahead, for the last two years."
  ],
  [
   "same as last month:",
   "The rule without learning. Both networks are clearly better, and the simple RNN isn't worse than the LSTM: 12 steps are short enough for it."
  ]
 ],
 "ke-face": [
  [
   "places tried",
   "The small window of 12 × 12 pixels stood on every place of the picture once, and the network gave a number each time."
  ],
  [
   "found at row",
   "The place with the highest number. The red frame in the picture shows it."
  ]
 ],
 "cv-face": [
  [
   "2 faces found",
   "The program has drawn two simple faces, and the detector finds both."
  ],
  [
   "size 161",
   "The width of the frame in pixels. The detector tries larger and larger windows, 5 % more each time."
  ],
  [
   "",
   "It is made for faces from the front with even light. Try your own photo: press \"Add a file\" (JPG or PNG) and write its name into the program."
  ]
 ],
 "ke-music": [
  [
   "accuracy on 60 new songs",
   "The network never hears sound. It sees the spectrum as a picture: time to the right, pitch upwards."
  ],
  [
   "",
   "In the pictures: the lullaby has one soft line, rock has many overtones, and the march goes on and off. These tones were made by the program, real music is much harder."
  ]
 ],
 "ae-compress": [
  [
   "error of the autoencoder",
   "The average squared error of each pixel. In the picture the upper row is real, the lower one was made from 8 numbers."
  ],
  [
   "PCA with 8 numbers",
   "The older method is almost as good here. Large networks and large pictures show the difference more clearly."
  ]
 ],
 "ae-denoise": [
  [
   "error of the noisy digits",
   "How far the disturbed pictures are from the clean ones, for digits it hasn't seen."
  ],
  [
   "after the network",
   "Less than half is left. The network has learned what digits look like and removes everything else."
  ]
 ],
 "vae": [
  [
   "loss at the start",
   "Two parts added: how well the digit was rebuilt, and how far the hidden numbers are from a normal distribution."
  ],
  [
   "",
   "The digits in the picture don't exist in the data. They were made from 4 random numbers each. This works because the second part of the loss leaves no empty places."
  ]
 ],
 "gan": [
  [
   "real numbers: mean 4.00, spread 1.25",
   "What the forger should learn to imitate. It never sees these numbers itself."
  ],
  [
   "forged numbers:",
   "It learned only from the answers of the detective. The mean is close, the spread is a little off. A GAN is never quite calm."
  ]
 ],
 "rbm": [
  [
   "[[1. 0.]",
   "Nobody named the groups. One hidden unit stands for \"ones on the left\", the other for \"ones on the right\"."
  ],
  [
   "[0.9 0.9 0.4 0.1 0.1 0.1]",
   "The missing 1 at the second place was filled in with 90 %. The network remembers whole patterns."
  ]
 ],
 "markov": [
  [
   "day  1: {'sun': 0.7",
   "After one sunny day: exactly the first row of the table."
  ],
  [
   "day 30: {'sun': 0.462",
   "After many days the start is forgotten. It would be the same after a rainy first day."
  ],
  [
   "[0.462 0.308 0.231]",
   "The eigenvector for the eigenvalue 1 gives the same without waiting 30 days."
  ]
 ],
 "ar-model": [
  [
   "dark pixels in real zeros: 21.2 - in new ones: 18.8",
   "The new pictures have a similar amount of ink, so the model has understood the shape roughly."
  ],
  [
   "",
   "Each of the 64 pixels has its own small model that looks at the pixels before it. GPT does the same with words."
  ]
 ],
 "nl-backoff": [
  [
   "['mat', 'rug', 'saw']",
   "Words that were seen only once. One of them, \"rug\", was replaced by <unk>, so that the model knows how to treat unknown words."
  ],
  [
   "P(cat | the): backoff 0.333",
   "The pair was seen, so its real share is used: \"cat\" came 2 times after 6 times \"the\"."
  ],
  [
   "P(dog | cat): backoff 0.047",
   "This pair was never seen. The model falls back to how common \"dog\" is alone, times 0.4."
  ],
  [
   "(unknown word)",
   "\"tiger\" isn't in the list, so <unk> takes its place. No sentence gets the probability 0 any more."
  ]
 ],
 "nl-generate": [
  [
   "i liked the music",
   "Each word was drawn from those that came after the last two words somewhere in the reviews."
  ],
  [
   "the ending and the battery",
   "Every three words in a row are right, and the whole makes no sense. The model has no plan, only a very short memory. Run it with another seed."
  ]
 ],
 "nl-entropy": [
  [
   "one letter only  0.000",
   "Nothing surprises you, so no bit is needed."
  ],
  [
   "fair coin        1.000",
   "Two equally likely results need exactly one bit."
  ],
  [
   "letter after a known letter 1.43 bits",
   "If you know the letter before, the next one is easier to guess. So a text can be packed smaller. This text is very short, a long one gives a higher number."
  ]
 ],
 "nl-bpe": [
  [
   "1. t + _  (9 times)",
   "\"t\" at the end of a word is one of the most common pairs, so both became one piece."
  ],
  [
   "4. o + w  (7 times)",
   "From \"low\" and \"lower\" together."
  ],
  [
   "['low', 'est_']",
   "\"lowest\" was never in the text, but it can be written with two known pieces. This is how GPT reads words it has never seen."
  ]
 ],
 "nl-edit": [
  [
   "distance 5: i->e, n->x, t->e, e->c, n->u",
   "Five letters are replaced, one after the other. No shorter way exists."
  ],
  [
   "kitten -> sitting: 3",
   "k becomes s, e becomes i, and g is added."
  ]
 ],
 "nl-spell": [
  [
   "studnet  -> student",
   "Two letters were swapped. That counts as one change."
  ],
  [
   "speling  -> spelling",
   "One letter was missing. Among all known words one change away the most common one wins."
  ],
  [
   "zebra    -> zebra",
   "No known word is near, so it stays as it is. The program doesn't say that it might be right or wrong."
  ]
 ],
 "nl-tag-rule": [
  [
   "race/VERB(was NOUN)",
   "The list says \"race\" is a noun. After \"to\" the second rule makes it a verb."
  ],
  [
   "can/NOUN(was VERB)",
   "After \"the\" there can't be a verb, so the \"can\" is a tin."
  ],
  [
   "race/NOUN",
   "In the last sentence \"the\" stands before it, so it stays a noun."
  ]
 ],
 "nl-viterbi": [
  [
   "fish  {'NOUN': 0.15, 'VERB': 0.0081",
   "\"fish\" can be both. After \"the\" the way through NOUN is almost 20 times more likely."
  ],
  [
   "can   {'NOUN': 0.0029",
   "Each number is the best way up to this word, not the word alone."
  ],
  [
   "the/DET fish/NOUN can/VERB swim/VERB",
   "At the end the best way is followed back to the start."
  ]
 ],
 "nl-baumwelch": [
  [
   "round 30: log-likelihood -23.70",
   "It rises and then stays: the model can't explain the list any better."
  ],
  [
   "hot days : HHHHHHccccccccccccHHHHHHH",
   "Nobody told it the weather. It found out from the ice creams alone that there were two warm times and a cold one between them."
  ],
  [
   "when hot [0.   0.45 0.55]",
   "On hot days 2 or 3 ice creams, on cold days mostly 1. The names \"hot\" and \"cold\" are ours."
  ]
 ],
 "nl-ner": [
  [
   "PERSON  Dr. Anil Verma",
   "Several words with a capital letter in a row were taken as one name."
  ],
  [
   "ORG     Kendriya Vidyalaya",
   "The word \"Vidyalaya\" gives it away."
  ],
  [
   "DATE    5 March 2026",
   "A number, a word with a capital letter and a number."
  ],
  [
   "PLACE   Pune.",
   "Right, because \"in\" stands before it. The full stop was taken along: rules like these always need one more repair."
  ]
 ],
 "nl-cfg": [
  [
   "2 trees",
   "The grammar allows two readings of one sentence."
  ],
  [
   "    (VP (V saw) (NP (Det the) (N man)))",
   "First tree: \"with a telescope\" belongs to \"saw\". I look through the telescope."
  ],
  [
   "      (NP (Det the) (N man))",
   "Second tree: it belongs to \"the man\". He has the telescope. Only the meaning can decide."
  ]
 ],
 "nl-cyk": [
  [
   "a fish                         ['NP']",
   "The shortest pieces come first: an article and a noun make a noun phrase."
  ],
  [
   "eats a fish with a fork        ['VP']",
   "Longer pieces are put together from shorter ones that were already found."
  ],
  [
   "a sentence: True",
   "An S covers all words, so the grammar accepts the sentence."
  ]
 ],
 "nl-pcfg": [
  [
   "(p=0.0045)",
   "All probabilities of the rules used, multiplied. The other tree has a smaller product."
  ],
  [
   "belongs to: eats",
   "So she eats with a fork. The probabilities decide here, the program knows nothing about fish."
  ]
 ],
 "nl-lesk": [
  [
   "bank (money) ['account', 'loans', 'pay']",
   "Three words of the sentence also stand in the dictionary text about the money bank."
  ],
  [
   "bank (river) ['boats', 'grass']",
   "Here two words point to the river."
  ],
  [
   "",
   "If no word is shared, the method can only guess. Today word vectors do this better."
  ]
 ],
 "nl-similar": [
  [
   "king   is like [('queen', 1.0)",
   "Both words have exactly the same neighbours in this small text, so they can't be told apart."
  ],
  [
   "('crown', 0.81)",
   "\"crown\" stands near the king. Neighbours find words that belong together as well as words that mean the same."
  ],
  [
   "cat    is like [('dog', 0.51)",
   "Cat and dog drink, eat and chase."
  ]
 ],
 "nl-coref": [
  [
   "He[Ravi]",
   "The nearest person before that can be \"he\"."
  ],
  [
   "her[Asha]",
   "Ravi is nearer, but doesn't fit."
  ],
  [
   "saw it[bag]",
   "The rule takes the nearest thing. Perhaps the book was meant."
  ]
 ],
 "nl-spam": [
  [
   "[[34  3]",
   "34 good messages were let through, 3 were wrongly thrown out. For a user this is the worse mistake."
  ],
  [
   "[ 0 28]]",
   "No spam message got through."
  ],
  [
   "['spam' 'ham']",
   "Two sentences written just now. \"win\", \"free\" and \"now\" pull to spam."
  ],
  [
   "",
   "Press a wrong message in the tab \"Wrong ones\" to see which words misled the model."
  ]
 ],
 "nl-sentiment": [
  [
   "single words accuracy 0.745, 'the film was not bad' is neg",
   "The word \"bad\" counts as bad, wherever it stands."
  ],
  [
   "with pairs   accuracy 0.989, 'the film was not bad' is pos",
   "Now \"not bad\" is a word of its own and counts as good."
  ]
 ],
 "nl-word2vec": [
  [
   "cat is nearest to ['cow', 'dog', 'goat']",
   "Nobody said that these are animals. They stand at the same places in the sentences, so they got similar vectors."
  ],
  [
   "tea is nearest to ['juice', 'milk', 'water']",
   "The same for drinks."
  ]
 ],
 "nl-lstm-text": [
  [
   "accuracy on new reviews",
   "The network reads word by word and gives its answer after the last one."
  ],
  [
   "'the film was not bad' is pos",
   "It keeps \"not\" in mind until \"bad\" comes. Single words can't do that. The reviews were made from patterns, real ones are harder."
  ]
 ],
 "nl-charrnn": [
  [
   "",
   "The network writes one letter after the other. After about three letters it knows that \"pur\" often comes at the end."
  ],
  [
   "(known)",
   "This name was in the list, so it was learned by heart."
  ],
  [
   "(new)",
   "Made up by the network. With only 20 names it can't do much more. Train it for fewer rounds and it invents more."
  ]
 ],
 "nl-translate": [
  [
   "घर = house (1.00)",
   "\"घर\" stands alone once and also occurs with \"my\" and \"big\", but \"house\" is always there."
  ],
  [
   "मेरा = my (0.96)",
   "What is left for this word after \"घर\" has been explained. No dictionary was used, only six pairs of sentences."
  ]
 ],
 "nl-beam": [
  [
   "width 1: a dog, probability 0.200",
   "It took the most likely first word \"a\" (0.5) and is then stuck with 0.4."
  ],
  [
   "width 2: the dog, probability 0.360",
   "Two beginnings were kept. \"the\" (0.4) goes on with 0.9 and wins."
  ],
  [
   "width 3:",
   "More width costs time and changes nothing here."
  ]
 ],
 "nl-bleu": [
  [
   "1 word(s): 6/7",
   "6 of the 7 words also occur in one of the right translations."
  ],
  [
   "4 word(s): 2/4",
   "Long pieces in the right order are harder to hit."
  ],
  [
   "BLEU 0.680",
   "All four shares together. 1 would be the same sentence."
  ],
  [
   "1 word(s): 2/6",
   "\"the\" six times. It counts only as often as it occurs in the right answer, so cheating doesn't pay."
  ]
 ],
 "nl-chatbot": [
  [
   "Indore? -> 125",
   "The words \"many\", \"phones\" and \"Indore\" were found in the question."
  ],
  [
   "SELECT SUM(quantity)",
   "The database question that was made from them. The number comes from the table, so it can't be invented."
  ],
  [
   "Indore 32.8",
   "\"Which city\" leads to a `GROUP BY`, sorted by the amount in lakh."
  ],
  [
   "",
   "It understands only questions of this kind. Ask it something else and it answers wrongly without noticing."
  ]
 ],
 "nl-soundex": [
  [
   "'Sharma': 'S650', 'Sarma': 'S650'",
   "All three spellings get the same code, so a search finds them together. Vowels and h don't count."
  ],
  [
   "'Singh': 'S520', 'Sinha': 'S500'",
   "The g makes the difference. The rules were made for English names and don't fit all Indian ones."
  ]
 ]
};
