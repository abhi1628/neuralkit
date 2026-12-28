// Made by build.mjs from content/
// The list of the programs and exercises for the website
export const labs = [
 {
  "id": "py-first",
  "group": "Python",
  "name": "Variables, input values and print",
  "note": "Numbers, text and f-strings. The Steps tab shows every variable after each line.",
  "code": "name = \"Asha\"\nmarks = [72, 85, 64]\ntotal = sum(marks)\naverage = total / len(marks)\nprint(f\"{name} has {total} marks\")\nprint(f\"Average: {average:.2f}\")\nprint(\"Passed\" if average >= 40 else \"Failed\")\n",
  "input": "",
  "out": "Asha has 221 marks\nAverage: 73.67\nPassed"
 },
 {
  "id": "py-loops",
  "group": "Python",
  "name": "Loops and conditions",
  "note": "Counting, filtering and a while loop.",
  "code": "numbers = [12, 7, 30, 5, 18, 9]\neven = []\nfor n in numbers:\n    if n % 2 == 0:\n        even.append(n)\nprint(\"Even:\", even)\nlargest = numbers[0]\nfor n in numbers[1:]:\n    if n > largest:\n        largest = n\nprint(\"Largest:\", largest)\nn, steps = 27, 0\nwhile n != 1:\n    n = n // 2 if n % 2 == 0 else 3 * n + 1\n    steps += 1\nprint(\"27 reaches 1 after\", steps, \"steps\")\n",
  "input": "",
  "out": "Even: [12, 30, 18]\nLargest: 30\n27 reaches 1 after 111 steps"
 },
 {
  "id": "py-functions",
  "group": "Python",
  "name": "Functions, default values and recursion",
  "note": "A function returns a value. It can also call itself.",
  "code": "def mean(values):\n    return sum(values) / len(values)\n\ndef grade(marks, limit=40):\n    return \"pass\" if marks >= limit else \"fail\"\n\ndef factorial(n):\n    return 1 if n <= 1 else n * factorial(n - 1)\n\nprint(mean([4, 8, 6]))\nprint(grade(38), grade(38, limit=35))\nprint(factorial(5))\n",
  "input": "",
  "out": "6.0\nfail pass\n120"
 },
 {
  "id": "py-lists",
  "group": "Python",
  "name": "Lists, slices and comprehensions",
  "note": "The short forms that every data program uses.",
  "code": "temps = [31, 33, 35, 32, 29, 28, 34]\nprint(\"First three:\", temps[:3])\nprint(\"Last two:\", temps[-2:])\nprint(\"Every second:\", temps[::2])\nfahrenheit = [round(t * 9 / 5 + 32, 1) for t in temps]\nhot = [t for t in temps if t > 32]\nprint(fahrenheit)\nprint(\"Hot days:\", len(hot))\npairs = list(zip([\"Mon\", \"Tue\", \"Wed\"], temps))\nprint(pairs)\nprint(sorted(temps, reverse=True))\n",
  "input": "",
  "out": "First three: [31, 33, 35]\nLast two: [28, 34]\nEvery second: [31, 35, 29, 34]\n[87.8, 91.4, 95.0, 89.6, 84.2, 82.4, 93.2]\nHot days: 3\n[('Mon', 31), ('Tue', 33), ('Wed', 35)]\n[35, 34, 33, 32, 31, 29, 28]"
 },
 {
  "id": "py-dict",
  "group": "Python",
  "name": "Dictionaries: count words",
  "note": "Counting is the start of all language processing.",
  "code": "text = \"the cat saw the dog and the dog saw the cat\"\ncount = {}\nfor word in text.split():\n    count[word] = count.get(word, 0) + 1\nfor word, n in sorted(count.items(), key=lambda p: -p[1]):\n    print(f\"{word:5} {n} {'*' * n}\")\nprint(\"Different words:\", len(set(text.split())))\n",
  "input": "",
  "out": "the   4 ****\ncat   2 **\nsaw   2 **\ndog   2 **\nand   1 *\nDifferent words: 5"
 },
 {
  "id": "py-files",
  "group": "Python",
  "name": "Read a CSV file without any library",
  "note": "A table is lines of text with commas. Here the csv module is enough.",
  "code": "import csv\nwith open(\"marks.csv\") as f:\n    rows = list(csv.DictReader(f))\nprint(\"Rows:\", len(rows))\nprint(\"First row:\", rows[0])\nhours = [float(r[\"hours\"]) for r in rows]\nmarks = [int(r[\"marks\"]) for r in rows]\nprint(\"Hours from\", min(hours), \"to\", max(hours))\nprint(\"Average marks:\", sum(marks) / len(marks))\nwith open(\"good.csv\", \"w\", newline=\"\") as f:\n    w = csv.writer(f)\n    w.writerow([\"hours\", \"marks\"])\n    w.writerows([h, m] for h, m in zip(hours, marks) if m >= 75)\nprint(open(\"good.csv\").read().count(\"\\n\") - 1, \"rows with 75 or more\")\n",
  "input": "",
  "out": "Rows: 40\nFirst row: {'hours': '6.1', 'marks': '67'}\nHours from 0.5 to 9.5\nAverage marks: 58.775\n11 rows with 75 or more"
 },
 {
  "id": "py-class",
  "group": "Python",
  "name": "A class: your own small model",
  "note": "fit() learns, predict() guesses. scikit-learn works in the same way.",
  "code": "class MeanModel:\n    \"\"\"Always guesses the average. The simplest model there is.\"\"\"\n    def fit(self, y):\n        self.mean = sum(y) / len(y)\n        return self\n    def predict(self, n):\n        return [self.mean] * n\n    def error(self, y):\n        return sum(abs(a - self.mean) for a in y) / len(y)\n\nmodel = MeanModel().fit([50, 60, 70, 80])\nprint(\"It has learned:\", model.mean)\nprint(\"Guess for 3 students:\", model.predict(3))\nprint(\"Average error on new rows:\", model.error([55, 90]))\n",
  "input": "",
  "out": "It has learned: 65.0\nGuess for 3 students: [65.0, 65.0, 65.0]\nAverage error on new rows: 17.5"
 },
 {
  "id": "py-errors",
  "group": "Python",
  "name": "Errors and try",
  "note": "Real files contain bad values. The program should survive them.",
  "code": "raw = [\"72\", \"85\", \"absent\", \"\", \"64\"]\nmarks, bad = [], []\nfor i, v in enumerate(raw):\n    try:\n        marks.append(int(v))\n    except ValueError as e:\n        bad.append(i)\n        print(\"Row\", i, \"->\", e)\nprint(\"Good values:\", marks)\nprint(\"Bad rows:\", bad)\n",
  "input": "",
  "out": "Row 2 -> invalid literal for int() with base 10: 'absent'\nRow 3 -> invalid literal for int() with base 10: ''\nGood values: [72, 85, 64]\nBad rows: [2, 3]"
 },
 {
  "id": "np-basics",
  "group": "NumPy, pandas and charts",
  "name": "NumPy: arrays and shapes",
  "note": "The shape of each array stands at the right side of its line.",
  "code": "import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\nprint(\"shape\", a.shape, \"- numbers\", a.size, \"- type\", a.dtype)\nprint(\"column sums\", a.sum(axis=0))\nprint(\"row means  \", a.mean(axis=1))\nb = a.reshape(3, 2)\nc = a.T\nprint(\"reshape:\\n\", b)\nprint(\"transpose:\\n\", c)\nprint(\"a @ c:\\n\", a @ c)\nprint(\"last column\", a[:, -1], \"- values above 2:\", a[a > 2])\n",
  "input": "",
  "out": "shape (2, 3) - numbers 6 - type int32\ncolumn sums [5 7 9]\nrow means   [2. 5.]\nreshape:\n [[1 2]\n [3 4]\n [5 6]]\ntranspose:\n [[1 4]\n [2 5]\n [3 6]]\na @ c:\n [[14 32]\n [32 77]]\nlast column [3 6] - values above 2: [3 4 5 6]"
 },
 {
  "id": "np-broadcast",
  "group": "NumPy, pandas and charts",
  "name": "NumPy: broadcasting",
  "note": "Small arrays are stretched. Useful, and the source of silent mistakes.",
  "code": "import numpy as np\ntable = np.array([[10., 200.], [20., 300.], [30., 400.]])\nmean = table.mean(axis=0)\nstd = table.std(axis=0)\nscaled = (table - mean) / std\nprint(\"means\", mean, \"- std\", std.round(2))\nprint(scaled.round(2))\nrow = np.array([1, 2, 3])\ncolumn = row.reshape(3, 1)\nprint(\"row + column gives a table:\\n\", row + column)\n",
  "input": "",
  "out": "means [ 20. 300.] - std [ 8.16 81.65]\n[[-1.22 -1.22]\n [ 0.    0.  ]\n [ 1.22  1.22]]\nrow + column gives a table:\n [[2 3 4]\n [3 4 5]\n [4 5 6]]"
 },
 {
  "id": "np-linalg",
  "group": "NumPy, pandas and charts",
  "name": "Linear algebra: solve, inverse, eigenvalues, SVD",
  "note": "The mathematics under machine learning.",
  "code": "import numpy as np\nA = np.array([[4., 1.], [2., 3.]])\nb = np.array([9., 13.])\nx = np.linalg.solve(A, b)\nprint(\"solution of Ax = b:\", x)\nprint(\"determinant:\", round(np.linalg.det(A), 2))\nprint(\"inverse:\\n\", np.linalg.inv(A).round(2))\nvalues, vectors = np.linalg.eig(A)\nprint(\"eigenvalues:\", np.sort(values).round(2))\nU, S, Vt = np.linalg.svd(A)\nprint(\"singular values:\", S.round(3))\nprint(\"put together again:\\n\", (U * S @ Vt).round(2))\n",
  "input": "",
  "out": "solution of Ax = b: [1.4 3.4]\ndeterminant: 10.0\ninverse:\n [[ 0.3 -0.1]\n [-0.2  0.4]]\neigenvalues: [2. 5.]\nsingular values: [5.117 1.954]\nput together again:\n [[4. 1.]\n [2. 3.]]"
 },
 {
  "id": "pd-first",
  "group": "NumPy, pandas and charts",
  "name": "pandas: load and look",
  "note": "The first five minutes with every new table. See also the Data tab.",
  "code": "import pandas as pd\ndf = pd.read_csv(\"students.csv\")\nprint(df.head())\nprint(df.shape)\nprint(df.isna().sum())\nprint(df.describe().round(1))\nprint(df[\"branch\"].value_counts())\n",
  "input": "",
  "out": "   roll_no      branch  attendance  internal  assignment result\n0        1  Mechanical        74.0      15.2         7.3   fail\n1        2         CSE        58.0       9.3         5.6   fail\n2        3         ECE        63.0      10.1         9.1   fail\n3        4         ECE        90.0      15.8         6.4   pass\n4        5         CSE        65.0      19.5         6.8   pass\n(160, 6)\nroll_no        0\nbranch         0\nattendance     8\ninternal      11\nassignment     6\nresult         0\ndtype: int64\n       roll_no  attendance  internal  assignment\ncount    160.0       152.0     149.0       154.0\nmean      80.5        73.6      16.1         6.6\nstd       46.3        12.7       3.0         1.6\nmin        1.0        48.0       9.1         2.8\n25%       40.8        64.0      14.1         5.7\n50%       80.5        74.0      16.4         6.6\n75%      120.2        82.2      18.8         7.7\nmax      160.0       100.0      20.0        10.0\nbranch\nCSE             57\nECE             34\nData Science    33\nMechanical      22\nCivil           14\nName: count, dtype: int64"
 },
 {
  "id": "pd-select",
  "group": "NumPy, pandas and charts",
  "name": "pandas: select, filter and new columns",
  "note": "Conditions give a column of True and False.",
  "code": "import pandas as pd\ndf = pd.read_csv(\"houses.csv\")\ncheap = df[(df[\"price\"] < 40) & (df[\"bedrooms\"] >= 2)]\nprint(\"Cheap with 2 or more bedrooms:\", len(cheap))\nprint(cheap.sort_values(\"price\").head(3))\ndf[\"per_sqft\"] = (df[\"price\"] * 100000 / df[\"area\"]).round()\nprint(df.loc[df[\"per_sqft\"].idxmax(), [\"area\", \"price\", \"per_sqft\"]])\ndf[\"size\"] = pd.cut(df[\"area\"], [0, 800, 1400, 5000], labels=[\"small\", \"middle\", \"large\"])\nprint(df[\"size\"].value_counts().sort_index())\n",
  "input": "",
  "out": "Cheap with 2 or more bedrooms: 21\n    area  bedrooms  age  distance  price\n55   712         2   27       8.9   21.2\n9    566         2    5      11.1   22.1\n28   620         2   27       4.4   22.2\narea         380.0\nprice         29.4\nper_sqft    7737.0\nName: 117, dtype: float64\nsize\nsmall      37\nmiddle    137\nlarge      46\nName: count, dtype: int64"
 },
 {
  "id": "pd-group",
  "group": "NumPy, pandas and charts",
  "name": "pandas: groups and pivot tables",
  "note": "One line answers \"how much per city and year\".",
  "code": "import pandas as pd\ndf = pd.read_csv(\"sales.csv\", parse_dates=[\"date\"])\nprint(df.groupby(\"city\")[\"amount\"].sum().sort_values(ascending=False))\nprint(df.groupby(\"product\").agg(sold=(\"quantity\", \"sum\"), average=(\"amount\", \"mean\")).round(0))\ndf[\"year\"] = df[\"date\"].dt.year\ntable = df.pivot_table(index=\"city\", columns=\"year\", values=\"amount\", aggfunc=\"sum\")\nprint((table / 100000).round(1))\n",
  "input": "",
  "out": "city\nIndore      5662745\nBhopal      3800305\nNagpur      3109253\nJabalpur    2761492\nName: amount, dtype: int64\n         sold   average\nproduct                \nHeadset   378    4357.0\nLaptop    198  114733.0\nPhone     365   37100.0\nPrinter   116   20869.0\nyear      2025  2026\ncity                \nBhopal    14.4  23.6\nIndore    30.2  26.4\nJabalpur  12.9  14.7\nNagpur    14.7  16.4"
 },
 {
  "id": "plot-basic",
  "group": "NumPy, pandas and charts",
  "name": "Charts: line, scatter, bars, histogram",
  "note": "Four charts that answer four different questions.",
  "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nmarks = pd.read_csv(\"marks.csv\")\nhouses = pd.read_csv(\"houses.csv\")\nair = pd.read_csv(\"airline.csv\")\nfig, ax = plt.subplots(2, 2, figsize=(9, 6))\nax[0, 0].scatter(marks[\"hours\"], marks[\"marks\"])\nax[0, 0].set(title=\"Do they belong together?\", xlabel=\"hours\", ylabel=\"marks\")\nax[0, 1].plot(air[\"passengers\"])\nax[0, 1].set(title=\"How does it change?\", xlabel=\"month\", ylabel=\"passengers\")\nhouses.groupby(\"bedrooms\")[\"price\"].mean().plot.bar(ax=ax[1, 0], title=\"Which group has more?\")\nax[1, 1].hist(houses[\"price\"], bins=20)\nax[1, 1].set(title=\"How are the values spread?\", xlabel=\"price\")\nfig.tight_layout()\nplt.show()\nprint(\"4 charts\")\n",
  "input": "",
  "out": "4 charts"
 },
 {
  "id": "plot-box",
  "group": "NumPy, pandas and charts",
  "name": "Charts: box plot and heat map of correlations",
  "note": "Outliers and connected columns at one look.",
  "code": "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv(\"houses.csv\")\nfig, (a, b) = plt.subplots(1, 2, figsize=(9, 3.6))\na.boxplot([df.loc[df[\"bedrooms\"] == k, \"price\"] for k in (1, 2, 3, 4)], tick_labels=[\"1\", \"2\", \"3\", \"4\"])\na.set(xlabel=\"bedrooms\", ylabel=\"price\")\nc = df.corr()\nm = b.imshow(c, cmap=\"coolwarm\", vmin=-1, vmax=1)\nb.set_xticks(range(len(c)), c.columns, rotation=45)\nb.set_yticks(range(len(c)), c.columns)\nfig.colorbar(m)\nplt.show()\nprint(c[\"price\"].round(2))\n",
  "input": "",
  "out": "area        0.93\nbedrooms    0.78\nage        -0.27\ndistance   -0.07\nprice       1.00\nName: price, dtype: float64"
 },
 {
  "id": "stat-centre",
  "group": "Statistics and probability",
  "name": "Mean, median, mode, variance, standard deviation",
  "note": "By hand and with a library. RGPV list, experiment 1.",
  "code": "import statistics\ndata = [99, 86, 87, 88, 111, 86, 103, 87, 94, 78, 77, 85, 86]\nn = len(data)\nmean = sum(data) / n\ns = sorted(data)\nmedian = s[n // 2] if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2\nmode = max(set(data), key=data.count)\nvariance = sum((x - mean) ** 2 for x in data) / n\nstd = variance ** 0.5\nprint(f\"mean {mean:.2f}, median {median}, mode {mode}\")\nprint(f\"variance {variance:.2f}, standard deviation {std:.2f}\")\nprint(\"library:\", round(statistics.mean(data), 2), statistics.median(data), statistics.mode(data), round(statistics.pstdev(data), 2))\n",
  "input": "",
  "out": "mean 89.77, median 87, mode 86\nvariance 85.72, standard deviation 9.26\nlibrary: 89.77 87 86 9.26"
 },
 {
  "id": "stat-predict",
  "group": "Statistics and probability",
  "name": "A function that predicts from a small data set",
  "note": "Percentile, a line through the points, and a guess. RGPV list, experiment 1.",
  "code": "import numpy as np\nage = np.array([5, 7, 8, 7, 2, 17, 2, 9, 4, 11, 12, 9, 6])\nspeed = np.array([99, 86, 87, 88, 111, 86, 103, 87, 94, 78, 77, 85, 86])\nprint(\"75 % of the cars are slower than\", np.percentile(speed, 75))\nslope, start = np.polyfit(age, speed, 1)\n\ndef predict(x):\n    return slope * x + start\n\nr = np.corrcoef(age, speed)[0, 1]\nprint(f\"speed = {start:.1f} {slope:+.2f} * age\")\nprint(f\"correlation {r:.2f}\")\nprint(f\"A car of 10 years: about {predict(10):.0f} km/h\")\n",
  "input": "",
  "out": "75 % of the cars are slower than 94.0\nspeed = 103.1 -1.75 * age\ncorrelation -0.76\nA car of 10 years: about 86 km/h"
 },
 {
  "id": "stat-distributions",
  "group": "Statistics and probability",
  "name": "Uniform, normal and random data, scatter plot",
  "note": "Big data sets made with random numbers. RGPV list, experiment 2.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(1)\nuniform = rng.uniform(0, 5, 100000)\nnormal = rng.normal(5, 1, 100000)\nfig, ax = plt.subplots(1, 3, figsize=(11, 3))\nax[0].hist(uniform, 60); ax[0].set_title(\"uniform\")\nax[1].hist(normal, 60); ax[1].set_title(\"normal\")\nax[2].scatter(rng.normal(5, 1, 1000), rng.normal(10, 2, 1000), s=5); ax[2].set_title(\"scatter plot\")\nplt.show()\nfor k in (1, 2, 3):\n    print(f\"within {k} standard deviation(s): {np.mean(abs(normal - 5) < k):.3f}\")\n",
  "input": "",
  "out": "within 1 standard deviation(s): 0.683\nwithin 2 standard deviation(s): 0.954\nwithin 3 standard deviation(s): 0.997"
 },
 {
  "id": "stat-clt",
  "group": "Statistics and probability",
  "name": "Central limit theorem",
  "note": "Averages of anything look like a bell.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(3)\ndice = lambda n: rng.integers(1, 7, (20000, n)).mean(axis=1)\nfig, ax = plt.subplots(1, 3, figsize=(10, 2.8))\nfor a, n in zip(ax, (1, 2, 30)):\n    m = dice(n)\n    a.hist(m, bins=np.arange(.9, 6.2, .1 if n > 2 else .5))\n    a.set_title(f\"average of {n}\")\n    print(f\"{n:2} dice: mean {m.mean():.2f}, spread {m.std():.3f}, expected {1.708 / n ** .5:.3f}\")\nplt.show()\n",
  "input": "",
  "out": " 1 dice: mean 3.49, spread 1.712, expected 1.708\n 2 dice: mean 3.50, spread 1.200, expected 1.208\n30 dice: mean 3.50, spread 0.308, expected 0.312"
 },
 {
  "id": "stat-bayes",
  "group": "Statistics and probability",
  "name": "Bayes: absent on a Friday",
  "note": "Friday and absent 3 %, Friday 20 %. How likely is absent, given Friday? RGPV list, experiment 4.",
  "code": "p_friday_and_absent = 0.03\np_friday = 0.20\np_absent_given_friday = p_friday_and_absent / p_friday\nprint(f\"P(absent | Friday) = {p_friday_and_absent} / {p_friday} = {p_absent_given_friday:.2f}\")\nprint(f\"So {p_absent_given_friday:.0%} are absent on a Friday\")\n# the same by counting 1000 school days of one student\nfriday = 1000 * p_friday\nboth = 1000 * p_friday_and_absent\nprint(f\"Of {friday:.0f} Fridays the student is absent on {both:.0f}: {both / friday:.0%}\")\n",
  "input": "",
  "out": "P(absent | Friday) = 0.03 / 0.2 = 0.15\nSo 15% are absent on a Friday\nOf 200 Fridays the student is absent on 30: 15%"
 },
 {
  "id": "stat-bayes-test",
  "group": "Statistics and probability",
  "name": "Bayes: a positive test and a rare illness",
  "note": "A good test and still mostly false alarms.",
  "code": "def posterior(prior, hit, false_alarm):\n    evidence = hit * prior + false_alarm * (1 - prior)\n    return hit * prior / evidence\n\nfor prior in (0.001, 0.01, 0.1, 0.5):\n    p = posterior(prior, hit=0.99, false_alarm=0.05)\n    print(f\"{prior:6.1%} of the people are ill: a positive test means ill with {p:.1%}\")\nsecond = posterior(posterior(0.01, 0.99, 0.05), 0.99, 0.05)\nprint(f\"A second positive test (1 % ill): {second:.1%}\")\n",
  "input": "",
  "out": "  0.1% of the people are ill: a positive test means ill with 1.9%\n  1.0% of the people are ill: a positive test means ill with 16.7%\n 10.0% of the people are ill: a positive test means ill with 68.8%\n 50.0% of the people are ill: a positive test means ill with 95.2%\nA second positive test (1 % ill): 79.8%"
 },
 {
  "id": "stat-corr",
  "group": "Statistics and probability",
  "name": "Covariance and correlation by hand",
  "note": "Correlation is covariance without units.",
  "code": "import numpy as np\nx = np.array([1, 2, 3, 4, 5.])\ny = np.array([2, 4, 5, 4, 6.])\ndx, dy = x - x.mean(), y - y.mean()\ncov = (dx * dy).sum() / (len(x) - 1)\nr = cov / (x.std(ddof=1) * y.std(ddof=1))\nprint(f\"covariance {cov:.3f}, correlation {r:.3f}\")\nprint(\"numpy:\", np.cov(x, y)[0, 1].round(3), np.corrcoef(x, y)[0, 1].round(3))\n",
  "input": "",
  "out": "covariance 2.000, correlation 0.853\nnumpy: 2.0 0.853"
 },
 {
  "id": "stat-ttest",
  "group": "Statistics and probability",
  "name": "Hypothesis test: is the new method better?",
  "note": "t-test by formula and with scipy, and a test by shuffling.",
  "code": "import numpy as np\nfrom scipy import stats\nold = np.array([61, 58, 70, 65, 55, 62, 68, 60, 59, 64])\nnew = np.array([66, 71, 64, 73, 69, 75, 62, 70, 74, 67])\nd = new.mean() - old.mean()\nse = np.sqrt(old.var(ddof=1) / 10 + new.var(ddof=1) / 10)\nt, p = stats.ttest_ind(new, old, equal_var=False)\nprint(f\"difference {d:.1f} marks, t = {d / se:.2f} (scipy {t:.2f}), p = {p:.4f}\")\nrng = np.random.default_rng(0)\nboth = np.concatenate([old, new])\nhits = 0\nfor _ in range(5000):\n    rng.shuffle(both)\n    hits += both[:10].mean() - both[10:].mean() >= d\nprint(f\"shuffled labels reach this difference in {hits / 5000:.2%} of the cases\")\nprint(\"The difference is hardly chance.\" if p < .05 else \"It can be chance.\")\n",
  "input": "",
  "out": "difference 6.9 marks, t = 3.45 (scipy 3.45), p = 0.0029\nshuffled labels reach this difference in 0.18% of the cases\nThe difference is hardly chance."
 },
 {
  "id": "stat-mle",
  "group": "Statistics and probability",
  "name": "Maximum likelihood and MAP for a coin",
  "note": "What do 7 heads in 10 throws say, with and without a belief before?",
  "code": "import numpy as np\np = np.linspace(0, 1, 101)\nheads, tails = 7, 3\nlikelihood = p ** heads * (1 - p) ** tails\nprior = p ** 4 * (1 - p) ** 4\nposterior = likelihood * prior\nprint(\"MLE:\", round(p[likelihood.argmax()], 2), \"- formula:\", heads / (heads + tails))\nprint(\"MAP with a belief in a fair coin:\", round(p[posterior.argmax()], 2), \"- formula:\", round((heads + 4) / (heads + tails + 8), 2))\n",
  "input": "",
  "out": "MLE: 0.7 - formula: 0.7\nMAP with a belief in a fair coin: 0.61 - formula: 0.61"
 },
 {
  "id": "prep-missing",
  "group": "Prepare the data",
  "name": "Missing values",
  "note": "Delete, fill with the median, or keep the fact that it was missing.",
  "code": "import pandas as pd\ndf = pd.read_csv(\"students.csv\")\nprint(\"missing:\", df.isna().sum().to_dict())\ndropped = df.dropna()\nprint(\"rows after deleting:\", len(dropped), \"of\", len(df))\nfilled = df.copy()\nfilled[\"internal_missing\"] = filled[\"internal\"].isna()\nfor c in (\"attendance\", \"internal\", \"assignment\"):\n    filled[c] = filled[c].fillna(filled[c].median())\nprint(\"missing after filling:\", int(filled.isna().sum().sum()))\nprint(filled[filled[\"internal_missing\"]].head(3))\n",
  "input": "",
  "out": "missing: {'roll_no': 0, 'branch': 0, 'attendance': 8, 'internal': 11, 'assignment': 6, 'result': 0}\nrows after deleting: 139 of 160\nmissing after filling: 0\n    roll_no      branch  attendance  ...  assignment  result internal_missing\n8         9         CSE        74.0  ...         4.6    fail             True\n9        10         CSE        88.0  ...         8.8    pass             True\n13       14  Mechanical        64.0  ...         6.3    fail             True\n\n[3 rows x 7 columns]"
 },
 {
  "id": "prep-scale",
  "group": "Prepare the data",
  "name": "Normalise: min-max, z-score, decimal scaling, robust",
  "note": "Four ways to bring columns to a similar size.",
  "code": "import numpy as np\nx = np.array([200, 300, 400, 600, 1000.])\nminmax = (x - x.min()) / (x.max() - x.min())\nz = (x - x.mean()) / x.std()\ndecimal = x / 10 ** len(str(int(abs(x).max())))\nq1, q2, q3 = np.percentile(x, [25, 50, 75])\nrobust = (x - q2) / (q3 - q1)\nfor name, v in [(\"min-max\", minmax), (\"z-score\", z), (\"decimal\", decimal), (\"robust\", robust)]:\n    print(f\"{name:8}\", v.round(3))\n",
  "input": "",
  "out": "min-max  [0.    0.125 0.25  0.5   1.   ]\nz-score  [-1.061 -0.707 -0.354  0.354  1.768]\ndecimal  [0.02 0.03 0.04 0.06 0.1 ]\nrobust   [-0.667 -0.333  0.     0.667  2.   ]"
 },
 {
  "id": "prep-encode",
  "group": "Prepare the data",
  "name": "Text columns to numbers: one-hot and ordinal",
  "note": "A model can only calculate. Which numbers do words get?",
  "code": "import pandas as pd\ndf = pd.DataFrame({\"city\": [\"Jabalpur\", \"Bhopal\", \"Indore\", \"Bhopal\"], \"size\": [\"small\", \"large\", \"middle\", \"small\"]})\norder = {\"small\": 0, \"middle\": 1, \"large\": 2}\ndf[\"size_number\"] = df[\"size\"].map(order)\nonehot = pd.get_dummies(df[\"city\"], prefix=\"city\", dtype=int)\nprint(pd.concat([df, onehot], axis=1))\nprint(\"Sizes have an order, cities have none. A single number for cities would invent one.\")\n",
  "input": "",
  "out": "       city    size  size_number  city_Bhopal  city_Indore  city_Jabalpur\n0  Jabalpur   small            0            0            0              1\n1    Bhopal   large            2            1            0              0\n2    Indore  middle            1            0            1              0\n3    Bhopal   small            0            1            0              0\nSizes have an order, cities have none. A single number for cities would invent one."
 },
 {
  "id": "prep-outliers",
  "group": "Prepare the data",
  "name": "Find outliers with the box rule and the z-score",
  "note": "Is it a mistake or the most interesting row?",
  "code": "import numpy as np\nx = np.array([52, 48, 55, 51, 49, 53, 50, 47, 54, 120, 51, 46])\nq1, q3 = np.percentile(x, [25, 75])\niqr = q3 - q1\nlow, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr\nprint(f\"box: {q1} to {q3}, fences {low} and {high}\")\nprint(\"outliers by the box rule:\", x[(x < low) | (x > high)])\nz = (x - x.mean()) / x.std()\nprint(\"largest z-score:\", z.max().round(2))\nprint(\"mean with it\", x.mean().round(1), \"- without\", x[x <= high].mean().round(1), \"- median\", np.median(x))\n",
  "input": "",
  "out": "box: 48.75 to 53.25, fences 42.0 and 60.0\noutliers by the box rule: [120]\nlargest z-score: 3.29\nmean with it 56.3 - without 50.5 - median 51.0"
 },
 {
  "id": "prep-bins",
  "group": "Prepare the data",
  "name": "Smooth noisy data with bins",
  "note": "Bin means and bin boundaries, a favourite exam question.",
  "code": "data = sorted([4, 8, 15, 21, 21, 24, 25, 28, 34])\nsize = 3\nbins = [data[i:i + size] for i in range(0, len(data), size)]\nprint(\"bins:      \", bins)\nprint(\"means:     \", [[round(sum(b) / len(b))] * len(b) for b in bins])\nprint(\"boundaries:\", [[b[0] if v - b[0] <= b[-1] - v else b[-1] for v in b] for b in bins])\n",
  "input": "",
  "out": "bins:       [[4, 8, 15], [21, 21, 24], [25, 28, 34]]\nmeans:      [[9, 9, 9], [22, 22, 22], [29, 29, 29]]\nboundaries: [[4, 4, 15], [21, 21, 24], [25, 25, 34]]"
 },
 {
  "id": "prep-pipeline",
  "group": "Prepare the data",
  "name": "A pipeline for numbers and text columns",
  "note": "Everything is learned from the training rows only. Compare the report in the tab Honest?",
  "code": "import pandas as pd\nfrom sklearn.compose import make_column_transformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\ndf = pd.read_csv(\"students.csv\")\nX = df[[\"branch\", \"attendance\", \"internal\", \"assignment\"]]\ny = df[\"result\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nprepare = make_column_transformer(\n    (make_pipeline(SimpleImputer(strategy=\"median\"), StandardScaler()), [\"attendance\", \"internal\", \"assignment\"]),\n    (OneHotEncoder(handle_unknown=\"ignore\"), [\"branch\"]))\nmodel = make_pipeline(prepare, LogisticRegression())\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy on new students: {model.score(X_test, y_test):.2f}\")\n",
  "input": "",
  "out": "Accuracy on new students: 0.88"
 },
 {
  "id": "prep-augment",
  "group": "Prepare the data",
  "name": "More pictures from one: data augmentation",
  "note": "Shift, flip, turn and add noise to a digit.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import load_digits\nrng = np.random.default_rng(0)\nimg = load_digits().images[12]\nversions = {\"original\": img, \"shifted\": np.roll(img, 1, axis=1), \"turned\": np.rot90(img), \"flipped\": img[:, ::-1],\n            \"noise\": np.clip(img + rng.normal(0, 2, img.shape), 0, 16), \"hidden part\": np.where(np.arange(64).reshape(8, 8) % 8 > 5, 0, img)}\nfig, ax = plt.subplots(1, 6, figsize=(10, 2))\nfor a, (name, v) in zip(ax, versions.items()):\n    a.imshow(v, cmap=\"gray_r\"); a.set_title(name); a.axis(\"off\")\nplt.show()\nprint(\"A flipped or turned 2 is no 2 any more. Use only changes that keep the answer true.\")\n",
  "input": "",
  "out": "A flipped or turned 2 is no 2 any more. Use only changes that keep the answer true."
 },
 {
  "id": "reg-simple",
  "group": "Regression",
  "name": "Simple linear regression from a CSV file",
  "note": "Slope and intercept by formula. RGPV list, experiment 6.",
  "code": "import csv\nhours, marks = [], []\nwith open(\"marks.csv\") as f:\n    for row in csv.DictReader(f):\n        hours.append(float(row[\"hours\"]))\n        marks.append(float(row[\"marks\"]))\nn = len(hours)\nmx, my = sum(hours) / n, sum(marks) / n\nsxy = sum((x - mx) * (y - my) for x, y in zip(hours, marks))\nsxx = sum((x - mx) ** 2 for x in hours)\nb = sxy / sxx\na = my - b * mx\nerror = sum((y - (a + b * x)) ** 2 for x, y in zip(hours, marks))\ntotal = sum((y - my) ** 2 for y in marks)\nprint(f\"marks = {a:.2f} + {b:.2f} * hours\")\nprint(f\"R2 = {1 - error / total:.3f}\")\nprint(f\"6 hours of study: about {a + b * 6:.0f} marks\")\n",
  "input": "",
  "out": "marks = 23.69 + 7.41 * hours\nR2 = 0.947\n6 hours of study: about 68 marks"
 },
 {
  "id": "reg-sklearn",
  "group": "Regression",
  "name": "Linear regression with scikit-learn",
  "note": "The tab Map draws the line through your points.",
  "code": "import pandas as pd\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\nfrom sklearn.model_selection import train_test_split\ndf = pd.read_csv(\"marks.csv\")\nX_train, X_test, y_train, y_test = train_test_split(df[[\"hours\"]], df[\"marks\"], random_state=0)\nmodel = LinearRegression().fit(X_train, y_train)\nguess = model.predict(X_test)\nprint(f\"marks = {model.intercept_:.1f} + {model.coef_[0]:.2f} * hours\")\nprint(f\"average error on new students: {mean_absolute_error(y_test, guess):.1f} marks\")\nprint(f\"R2 = {model.score(X_test, y_test):.2f}\")\n",
  "input": "",
  "out": "marks = 22.9 + 7.52 * hours\naverage error on new students: 5.0 marks\nR2 = 0.63"
 },
 {
  "id": "reg-ols",
  "group": "Regression",
  "name": "Least squares with matrices",
  "note": "The normal equation (XᵀX)w = Xᵀy.",
  "code": "import numpy as np\nimport pandas as pd\ndf = pd.read_csv(\"houses.csv\")\nX = np.c_[np.ones(len(df)), df[[\"area\", \"bedrooms\", \"age\", \"distance\"]].to_numpy()]\ny = df[\"price\"].to_numpy()\nw = np.linalg.solve(X.T @ X, X.T @ y)\nfor name, v in zip([\"start\", \"area\", \"bedrooms\", \"age\", \"distance\"], w):\n    print(f\"{name:9} {v:8.3f}\")\nresidual = y - X @ w\nprint(\"sum of the errors:\", abs(residual.sum().round(6)), \"- typical error:\", residual.std().round(2))\n",
  "input": "",
  "out": "start        7.497\narea         0.047\nbedrooms     1.460\nage         -0.447\ndistance    -1.048\nsum of the errors: 0.0 - typical error: 4.32"
 },
 {
  "id": "reg-gd",
  "group": "Regression",
  "name": "Gradient descent for a line",
  "note": "Walk downhill in small steps. Try lr = 0.05.",
  "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv(\"marks.csv\")\nx, y = df[\"hours\"].to_numpy(), df[\"marks\"].to_numpy()\na = b = 0.0\nlr = 0.02\nhistory = []\nfor step in range(1500):\n    error = a + b * x - y\n    a -= lr * 2 * error.mean()\n    b -= lr * 2 * (error * x).mean()\n    history.append((error ** 2).mean())\nprint(f\"marks = {a:.2f} + {b:.2f} * hours\")\nprint(\"loss at the start, after 100 steps and at the end:\", *[round(history[i], 1) for i in (0, 100, -1)])\nplt.plot(history); plt.yscale(\"log\"); plt.xlabel(\"step\"); plt.ylabel(\"loss\"); plt.show()\n",
  "input": "",
  "out": "marks = 23.69 + 7.41 * hours\nloss at the start, after 100 steps and at the end: 3868.7 39.3 21.8"
 },
 {
  "id": "reg-multiple",
  "group": "Regression",
  "name": "House prices from several columns",
  "note": "In the tab Wrong ones each column shows how much it adds to a price.",
  "code": "import pandas as pd\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\ndf = pd.read_csv(\"houses.csv\")\nX, y = df.drop(columns=\"price\"), df[\"price\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=1)\nmodel = LinearRegression().fit(X_train, y_train)\nfor name, w in zip(X.columns, model.coef_):\n    print(f\"one more {name:9} changes the price by {w:+.3f} lakh\")\nprint(f\"R2 on new houses: {model.score(X_test, y_test):.3f}\")\n",
  "input": "",
  "out": "one more area      changes the price by +0.048 lakh\none more bedrooms  changes the price by +1.337 lakh\none more age       changes the price by -0.444 lakh\none more distance  changes the price by -1.000 lakh\nR2 on new houses: 0.940"
 },
 {
  "id": "reg-poly",
  "group": "Regression",
  "name": "Polynomials: too simple, right, too wild",
  "note": "Underfitting and overfitting in one picture.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(4)\nx = np.sort(rng.uniform(0, 1, 18)); y = np.sin(2 * np.pi * x) + rng.normal(0, .25, 18)\nxt = np.sort(rng.uniform(0, 1, 200)); yt = np.sin(2 * np.pi * xt) + rng.normal(0, .25, 200)\ngrid = np.linspace(0.02, .98, 200)\nfig, ax = plt.subplots(1, 3, figsize=(11, 3))\nfor a, d in zip(ax, (1, 4, 14)):\n    p = np.polynomial.Polynomial.fit(x, y, d)\n    train, test = np.mean((p(x) - y) ** 2), np.mean((p(xt) - yt) ** 2)\n    print(f\"degree {d:2}: error on training points {train:.3f}, on new points {min(test, 999):.3f}\")\n    a.scatter(x, y); a.plot(grid, p(grid), \"r\"); a.set_ylim(-2, 2); a.set_title(f\"degree {d}\")\nplt.show()\n",
  "input": "",
  "out": "degree  1: error on training points 0.229, on new points 0.328\ndegree  4: error on training points 0.046, on new points 0.081\ndegree 14: error on training points 0.029, on new points 999.000"
 },
 {
  "id": "reg-ridge",
  "group": "Regression",
  "name": "Ridge and Lasso: keep the weights small",
  "note": "Lasso sets useless columns to 0. That is subset selection by itself.",
  "code": "import numpy as np\nfrom sklearn.linear_model import Lasso, LinearRegression, Ridge\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(0)\nX = rng.normal(size=(60, 25))\ny = 3 * X[:, 0] - 2 * X[:, 1] + rng.normal(0, 1, 60)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nfor model in (LinearRegression(), Ridge(alpha=5), Lasso(alpha=.15)):\n    model.fit(X_train, y_train)\n    zero = int((abs(model.coef_) < 1e-9).sum())\n    print(f\"{type(model).__name__:16} R2 train {model.score(X_train, y_train):.2f}, new rows {model.score(X_test, y_test):.2f}, weights that are 0: {zero}\")\n",
  "input": "",
  "out": "LinearRegression R2 train 0.97, new rows 0.91, weights that are 0: 0\nRidge            R2 train 0.95, new rows 0.86, weights that are 0: 0\nLasso            R2 train 0.95, new rows 0.92, weights that are 0: 19"
 },
 {
  "id": "reg-select",
  "group": "Regression",
  "name": "Subset selection: forward steps",
  "note": "Add the column that helps most, again and again.",
  "code": "import pandas as pd\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import cross_val_score\ndf = pd.read_csv(\"houses.csv\")\nleft = [\"area\", \"bedrooms\", \"age\", \"distance\"]\nchosen = []\nwhile left:\n    score = {c: cross_val_score(LinearRegression(), df[chosen + [c]], df[\"price\"], cv=5).mean() for c in left}\n    best = max(score, key=score.get)\n    chosen.append(best); left.remove(best)\n    print(f\"+ {best:9} R2 {score[best]:.3f}\")\n",
  "input": "",
  "out": "+ area      R2 0.861\n+ age       R2 0.909\n+ distance  R2 0.941\n+ bedrooms  R2 0.943"
 },
 {
  "id": "reg-pls",
  "group": "Regression",
  "name": "Partial least squares and PCA regression",
  "note": "Few new columns made from many old ones. PLS looks at the answer while it builds them.",
  "code": "import numpy as np\nfrom sklearn.cross_decomposition import PLSRegression\nfrom sklearn.decomposition import PCA\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nrng = np.random.default_rng(1)\nhidden = rng.normal(size=(120, 3)) * [4, 3, 1]\nX = hidden @ rng.normal(size=(3, 12)) + rng.normal(0, .3, (120, 12))\ny = 5 * hidden[:, 2] + rng.normal(0, .5, 120)\nfor k in (1, 2, 3):\n    pcr = cross_val_score(make_pipeline(PCA(k), LinearRegression()), X, y, cv=5).mean()\n    pls = cross_val_score(PLSRegression(k), X, y, cv=5).mean()\n    print(f\"{k} new columns: PCA regression {pcr:5.2f}, PLS {pls:5.2f}\")\n",
  "input": "",
  "out": "1 new columns: PCA regression -0.12, PLS  0.02\n2 new columns: PCA regression -0.14, PLS  0.77\n3 new columns: PCA regression  0.94, PLS  0.90"
 },
 {
  "id": "reg-forest",
  "group": "Regression",
  "name": "Random forest for a number",
  "note": "A tree guesses averages, a forest the average of many trees.",
  "code": "import pandas as pd\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeRegressor\ndf = pd.read_csv(\"houses.csv\")\nX_train, X_test, y_train, y_test = train_test_split(df.drop(columns=\"price\"), df[\"price\"], random_state=1)\ntree = DecisionTreeRegressor(max_depth=3, random_state=0).fit(X_train, y_train)\nprint(f\"one tree with 3 questions: R2 {tree.score(X_test, y_test):.2f}\")\nforest = RandomForestRegressor(60, random_state=0).fit(X_train, y_train)\nprint(f\"60 trees: R2 {forest.score(X_test, y_test):.2f}\")\n",
  "input": "",
  "out": "one tree with 3 questions: R2 0.77\n60 trees: R2 0.89"
 },
 {
  "id": "knn-hand",
  "group": "Classification",
  "name": "k nearest neighbours by hand, on iris",
  "note": "Distance, sort, vote. RGPV list, experiment 5.",
  "code": "import numpy as np\nfrom collections import Counter\nfrom sklearn.datasets import load_iris\niris = load_iris()\nX, y = iris.data, iris.target\nrng = np.random.default_rng(0)\norder = rng.permutation(len(X))\ntrain, test = order[:110], order[110:]\n\ndef predict(row, k=5):\n    distance = np.sqrt(((X[train] - row) ** 2).sum(axis=1))\n    nearest = train[distance.argsort()[:k]]\n    return Counter(y[nearest].tolist()).most_common(1)[0][0]\n\nright = 0\nfor i in test:\n    p = predict(X[i])\n    right += p == y[i]\n    if p != y[i]:\n        print(\"wrong:\", X[i], \"is\", iris.target_names[y[i]], \"- guessed\", iris.target_names[p])\nprint(f\"{right} of {len(test)} right\")\n",
  "input": "",
  "out": "wrong: [6.  3.  4.8 1.8] is virginica - guessed versicolor\nwrong: [6.7 3.  5.  1.7] is versicolor - guessed virginica\n38 of 40 right"
 },
 {
  "id": "knn-iris",
  "group": "Classification",
  "name": "k nearest neighbours with scikit-learn",
  "note": "Press a wrong flower to see its nearest neighbours. RGPV list, experiment 5.",
  "code": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\niris = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=0.3, random_state=4)\nmodel = KNeighborsClassifier(n_neighbors=5)\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.3f}\")\nnew = [[5.0, 3.0, 4.0, 1.2]]\nprint(\"New flower:\", iris.target_names[model.predict(new)[0]])\n",
  "input": "",
  "out": "Accuracy: 0.978\nNew flower: versicolor"
 },
 {
  "id": "log-hand",
  "group": "Classification",
  "name": "Logistic regression from a CSV file, by gradient descent",
  "note": "Sigmoid, loss and gradient in plain NumPy. RGPV list, experiment 7.",
  "code": "import numpy as np\nimport pandas as pd\ndf = pd.read_csv(\"loans.csv\")\nX = df[[\"income\", \"loan\", \"years\"]].to_numpy()\ny = df[\"default\"].to_numpy()\nX_train, X_test, y_train, y_test = X[:220], X[220:], y[:220], y[220:]\nmean, std = X_train.mean(axis=0), X_train.std(axis=0)\nX_train, X_test = (X_train - mean) / std, (X_test - mean) / std\nw, b = np.zeros(3), 0.0\nsigmoid = lambda z: 1 / (1 + np.exp(-z))\nfor step in range(2000):\n    p = sigmoid(X_train @ w + b)\n    w -= 0.1 * X_train.T @ (p - y_train) / len(y_train)\n    b -= 0.1 * (p - y_train).mean()\nloss = -np.mean(y_train * np.log(p) + (1 - y_train) * np.log(1 - p))\nguess = sigmoid(X_test @ w + b) > 0.5\nprint(\"weights:\", dict(zip([\"income\", \"loan\", \"years\"], w.round(2).tolist())), \"- start\", b.round(2))\nprint(f\"loss {loss:.3f}, accuracy on new rows {np.mean(guess == y_test):.3f}\")\n",
  "input": "",
  "out": "weights: {'income': -1.15, 'loan': 3.28, 'years': -1.95} - start -3.13\nloss 0.200, accuracy on new rows 0.850"
 },
 {
  "id": "log-sklearn",
  "group": "Classification",
  "name": "Logistic regression: who won't pay back?",
  "note": "The tab Wrong ones shows what pushed each guess. RGPV list, experiment 7.",
  "code": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import classification_report\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"loans.csv\")\nX, y = df[[\"income\", \"loan\", \"years\"]], df[\"default\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nmodel.fit(X_train, y_train)\nprint(classification_report(y_test, model.predict(X_test)))\n",
  "input": "",
  "out": "              precision    recall  f1-score   support\n\n           0       0.90      0.95      0.92        58\n           1       0.79      0.65      0.71        17\n\n    accuracy                           0.88        75\n   macro avg       0.84      0.80      0.82        75\nweighted avg       0.88      0.88      0.88        75"
 },
 {
  "id": "nb-hand",
  "group": "Classification",
  "name": "Naive Bayes by hand: will they play?",
  "note": "Count, divide, multiply. With Laplace smoothing. RGPV list, experiment 8.",
  "code": "import csv\nrows = list(csv.DictReader(open(\"play_tennis.csv\")))\nnew = {\"Outlook\": \"Sunny\", \"Temperature\": \"Cool\", \"Humidity\": \"High\", \"Wind\": \"Strong\"}\nscore = {}\nfor answer in (\"Yes\", \"No\"):\n    part = [r for r in rows if r[\"Play\"] == answer]\n    p = len(part) / len(rows)\n    print(f\"P({answer}) = {len(part)}/{len(rows)}\")\n    for column, value in new.items():\n        n = sum(r[column] == value for r in part)\n        print(f\"  P({value} | {answer}) = {n}/{len(part)}\")\n        p *= n / len(part)\n    score[answer] = p\n    print(f\"  product = {p:.4f}\")\ntotal = sum(score.values())\nprint({k: round(v / total, 3) for k, v in score.items()}, \"->\", max(score, key=score.get))\n",
  "input": "",
  "out": "P(Yes) = 9/14\n  P(Sunny | Yes) = 2/9\n  P(Cool | Yes) = 3/9\n  P(High | Yes) = 3/9\n  P(Strong | Yes) = 3/9\n  product = 0.0053\nP(No) = 5/14\n  P(Sunny | No) = 3/5\n  P(Cool | No) = 1/5\n  P(High | No) = 4/5\n  P(Strong | No) = 3/5\n  product = 0.0206\n{'Yes': 0.205, 'No': 0.795} -> No"
 },
 {
  "id": "nb-gauss",
  "group": "Classification",
  "name": "Gaussian naive Bayes from a CSV file",
  "note": "Mean and spread per class, by hand and with the library. RGPV list, experiment 8.",
  "code": "import numpy as np\nimport pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.naive_bayes import GaussianNB\ndf = pd.read_csv(\"loans.csv\")\nX, y = df[[\"income\", \"loan\", \"years\"]].to_numpy(), df[\"default\"].to_numpy()\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=2)\nlogp = []\nfor c in (0, 1):\n    part = X_train[y_train == c]\n    m, v = part.mean(axis=0), part.var(axis=0)\n    logp.append(np.log(len(part) / len(X_train)) - 0.5 * (np.log(2 * np.pi * v) + (X_test - m) ** 2 / v).sum(axis=1))\nby_hand = np.argmax(logp, axis=0)\nmodel = GaussianNB().fit(X_train, y_train)\nguess = model.predict(X_test)\nprint(f\"by hand : {np.mean(by_hand == y_test):.3f}\")\nprint(f\"library : {model.score(X_test, y_test):.3f}\", \"- same answers:\", bool((by_hand == guess).all()))\n",
  "input": "",
  "out": "by hand : 0.933\nlibrary : 0.933 - same answers: True"
 },
 {
  "id": "id3-hand",
  "group": "Classification",
  "name": "ID3 decision tree by hand",
  "note": "Entropy and information gain, and a new day. RGPV list, experiment 9.",
  "code": "import csv, math\nfrom collections import Counter\nrows = list(csv.DictReader(open(\"play_tennis.csv\")))\n\ndef entropy(part):\n    n = len(part)\n    return -sum(c / n * math.log2(c / n) for c in Counter(r[\"Play\"] for r in part).values())\n\ndef gain(part, column):\n    rest = 0\n    for v in set(r[column] for r in part):\n        sub = [r for r in part if r[column] == v]\n        rest += len(sub) / len(part) * entropy(sub)\n    return entropy(part) - rest\n\ndef build(part, columns, depth=0):\n    answers = Counter(r[\"Play\"] for r in part)\n    if len(answers) == 1 or not columns:\n        return answers.most_common(1)[0][0]\n    best = max(columns, key=lambda c: gain(part, c))\n    print(\"  \" * depth + f\"ask {best}, gain {gain(part, best):.3f}\")\n    return {best: {v: build([r for r in part if r[best] == v], [c for c in columns if c != best], depth + 1)\n                   for v in sorted(set(r[best] for r in part))}}\n\ndef classify(tree, row):\n    while isinstance(tree, dict):\n        column = next(iter(tree))\n        tree = tree[column][row[column]]\n    return tree\n\ntree = build(rows, [\"Outlook\", \"Temperature\", \"Humidity\", \"Wind\"])\nprint(tree)\nprint(\"Sunny, Cool, High, Strong ->\", classify(tree, {\"Outlook\": \"Sunny\", \"Temperature\": \"Cool\", \"Humidity\": \"High\", \"Wind\": \"Strong\"}))\n",
  "input": "",
  "out": "ask Outlook, gain 0.247\n  ask Wind, gain 0.971\n  ask Humidity, gain 0.971\n{'Outlook': {'Overcast': 'Yes', 'Rain': {'Wind': {'Strong': 'No', 'Weak': 'Yes'}}, 'Sunny': {'Humidity': {'High': 'No', 'Normal': 'Yes'}}}}\nSunny, Cool, High, Strong -> No"
 },
 {
  "id": "tree-iris",
  "group": "Classification",
  "name": "Decision tree with scikit-learn",
  "note": "The tab Model draws the tree, and the way of one flower through it.",
  "code": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier, export_text\niris = load_iris(as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, stratify=iris.target, random_state=3)\nmodel = DecisionTreeClassifier(criterion=\"entropy\", max_depth=3, random_state=0)\nmodel.fit(X_train, y_train)\nprint(export_text(model, feature_names=list(X_train.columns)))\nprint(f\"Accuracy: {model.score(X_test, y_test):.3f}\")\n",
  "input": "",
  "out": "|--- petal width (cm) <= 0.75\n|   |--- class: 0\n|--- petal width (cm) >  0.75\n|   |--- petal width (cm) <= 1.55\n|   |   |--- petal length (cm) <= 5.00\n|   |   |   |--- class: 1\n|   |   |--- petal length (cm) >  5.00\n|   |   |   |--- class: 2\n|   |--- petal width (cm) >  1.55\n|   |   |--- petal length (cm) <= 4.85\n|   |   |   |--- class: 2\n|   |   |--- petal length (cm) >  4.85\n|   |   |   |--- class: 2\n\nAccuracy: 0.895"
 },
 {
  "id": "rules-prism",
  "group": "Classification",
  "name": "Rules: the PRISM algorithm",
  "note": "IF ... THEN ... rules, found one after the other.",
  "code": "import csv\nrows = list(csv.DictReader(open(\"play_tennis.csv\")))\ncolumns = [\"Outlook\", \"Temperature\", \"Humidity\", \"Wind\"]\nfor answer in (\"Yes\", \"No\"):\n    left = [r for r in rows if r[\"Play\"] == answer]\n    while left:\n        covered, rule = rows, {}\n        while any(r[\"Play\"] != answer for r in covered):\n            best = (0, 0)\n            for c in columns:\n                for v in sorted({r[c] for r in covered}):\n                    part = [r for r in covered if r[c] == v]\n                    right = sum(r in left for r in part)\n                    if c not in rule and (right / len(part), right) > best:\n                        best, column, value = (right / len(part), right), c, v\n            rule[column] = value\n            covered = [r for r in covered if r[column] == value]\n        print(\"IF\", \" and \".join(f\"{c} = {v}\" for c, v in rule.items()), \"THEN\", answer, f\"({len(covered)} rows)\")\n        left = [r for r in left if r not in covered]\n",
  "input": "",
  "out": "IF Outlook = Overcast THEN Yes (4 rows)\nIF Outlook = Rain and Wind = Weak THEN Yes (3 rows)\nIF Outlook = Sunny and Humidity = Normal THEN Yes (2 rows)\nIF Outlook = Sunny and Humidity = High THEN No (3 rows)\nIF Outlook = Rain and Wind = Strong THEN No (2 rows)"
 },
 {
  "id": "svm-linear",
  "group": "Classification",
  "name": "Support vector machine: the widest street",
  "note": "The points on the edge of the street are the support vectors.",
  "code": "import numpy as np\nfrom sklearn.svm import SVC\nX = np.array([[1, 1], [2, 1], [1, 2], [2, 2.5], [5, 5], [6, 5], [5, 6.5], [6.5, 6]])\ny = np.array([-1, -1, -1, -1, 1, 1, 1, 1])\nmodel = SVC(kernel=\"linear\", C=1000).fit(X, y)\nw, b = model.coef_[0], model.intercept_[0]\nprint(f\"line: {w[0]:.3f} x1 + {w[1]:.3f} x2 {b:+.3f} = 0\")\nprint(\"support vectors:\", model.support_vectors_.tolist())\nprint(f\"width of the street: {2 / np.linalg.norm(w):.3f}\")\nprint(\"point (3, 4):\", model.predict([[3, 4]])[0])\n",
  "input": "",
  "out": "line: 0.393 x1 + 0.328 x2 -2.607 = 0\nsupport vectors: [[2.0, 2.5], [5.0, 5.0]]\nwidth of the street: 3.905\npoint (3, 4): -1"
 },
 {
  "id": "svm-kernel",
  "group": "Classification",
  "name": "Kernels: a curved border",
  "note": "Compare the maps: change the kernel in line 7 to \"linear\".",
  "code": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.svm import SVC\nX, y = make_moons(300, noise=.22, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nfor kernel in (\"linear\", \"poly\", \"rbf\"):\n    model = SVC(kernel=kernel, gamma=\"scale\").fit(X_train, y_train)\n    print(f\"{kernel:6} {len(model.support_)} support vectors, accuracy {model.score(X_test, y_test):.3f}\")\n",
  "input": "",
  "out": "linear 81 support vectors, accuracy 0.787\npoly   94 support vectors, accuracy 0.893\nrbf    56 support vectors, accuracy 0.973"
 },
 {
  "id": "digits-svm",
  "group": "Classification",
  "name": "Handwritten digits",
  "note": "8 × 8 pixels. Look at the digits that it gets wrong.",
  "code": "from sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\ndigits = load_digits()\nX_train, X_test, y_train, y_test = train_test_split(digits.data, digits.target, random_state=0)\nmodel = KNeighborsClassifier(3).fit(X_train, y_train)\nprint(f\"{len(X_test)} new digits, accuracy {model.score(X_test, y_test):.3f}\")\n",
  "input": "",
  "out": "450 new digits, accuracy 0.987"
 },
 {
  "id": "cancer-lr",
  "group": "Classification",
  "name": "Breast cancer: which mistake is worse?",
  "note": "30 measurements. Recall counts the ill people who are found. RGPV deep learning list, breast cancer detection.",
  "code": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix, recall_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndata = load_breast_cancer()\nX_train, X_test, y_train, y_test = train_test_split(data.data, data.target, stratify=data.target, random_state=0)\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nmodel.fit(X_train, y_train)\nguess = model.predict(X_test)\nprint(confusion_matrix(y_test, guess))\nprint(f\"accuracy {model.score(X_test, y_test):.3f}\")\nprint(f\"found of the malignant ones: {recall_score(y_test, guess, pos_label=0):.3f}\")\n",
  "input": "",
  "out": "[[50  3]\n [ 3 87]]\naccuracy 0.958\nfound of the malignant ones: 0.943"
 },
 {
  "id": "perceptron-hand",
  "group": "Classification",
  "name": "The perceptron rule",
  "note": "Learns AND, and never XOR.",
  "code": "import numpy as np\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\nfor name, y in ((\"AND\", [0, 0, 0, 1]), (\"OR\", [0, 1, 1, 1]), (\"XOR\", [0, 1, 1, 0])):\n    w, b = np.zeros(2), 0.0\n    for epoch in range(1, 21):\n        errors = 0\n        for x, t in zip(X, y):\n            o = int(w @ x + b > 0)\n            w += 0.1 * (t - o) * x\n            b += 0.1 * (t - o)\n            errors += t != o\n        if errors == 0:\n            break\n    print(f\"{name:3}\", f\"learned in round {epoch}: w = {w.round(1)}, b = {b:.1f}\" if errors == 0 else f\"still {errors} errors after 20 rounds\")\n",
  "input": "",
  "out": "AND learned in round 6: w = [0.2 0.1], b = -0.2\nOR  learned in round 4: w = [0.1 0.1], b = 0.0\nXOR still 4 errors after 20 rounds"
 },
 {
  "id": "ens-vote",
  "group": "Ensembles and honest testing",
  "name": "Voting: three different models",
  "note": "Together they are often better than each one alone.",
  "code": "from sklearn.datasets import make_moons\nfrom sklearn.ensemble import VotingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.svm import SVC\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = make_moons(400, noise=.3, random_state=1)\none = [(\"lr\", LogisticRegression()), (\"tree\", DecisionTreeClassifier(max_depth=5, random_state=0)), (\"svm\", SVC(probability=False))]\nfor name, m in one + [(\"vote\", VotingClassifier(one))]:\n    print(f\"{name:5} {cross_val_score(m, X, y, cv=5).mean():.3f}\")\n",
  "input": "",
  "out": "lr    0.835\ntree  0.875\nsvm   0.893\nvote  0.882"
 },
 {
  "id": "ens-bagging",
  "group": "Ensembles and honest testing",
  "name": "Bagging by hand, with out-of-bag rows",
  "note": "Every tree sees other rows. The rows it hasn't seen test it for free.",
  "code": "import numpy as np\nfrom sklearn.datasets import make_moons\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = make_moons(400, noise=.3, random_state=1)\nXt, yt = make_moons(2000, noise=.3, random_state=2)\nrng = np.random.default_rng(0)\nvotes, oob = np.zeros(len(Xt)), np.zeros((len(X), 2))\nfor i in range(60):\n    pick = rng.integers(0, len(X), len(X))\n    out = np.setdiff1d(np.arange(len(X)), pick)\n    tree = DecisionTreeClassifier(random_state=i).fit(X[pick], y[pick])\n    votes += tree.predict(Xt)\n    oob[out, tree.predict(X[out])] += 1\n    if i == 0:\n        print(f\"first tree: {tree.score(Xt, yt):.3f}, rows not seen: {len(out) / len(X):.0%}\")\nprint(f\"60 trees  : {np.mean((votes > 30) == yt):.3f}, out-of-bag estimate {np.mean(oob.argmax(axis=1) == y):.3f}\")\n",
  "input": "",
  "out": "first tree: 0.845, rows not seen: 37%\n60 trees  : 0.891, out-of-bag estimate 0.882"
 },
 {
  "id": "ens-forest",
  "group": "Ensembles and honest testing",
  "name": "Random forest and extra trees",
  "note": "Which columns matter? The tab Model shows it.",
  "code": "from sklearn.datasets import load_wine\nfrom sklearn.ensemble import ExtraTreesClassifier, RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nwine = load_wine(as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(wine.data, wine.target, stratify=wine.target, random_state=0)\nextra = ExtraTreesClassifier(100, random_state=0).fit(X_train, y_train)\nprint(f\"extra trees  : {extra.score(X_test, y_test):.3f}\")\nforest = RandomForestClassifier(100, oob_score=True, random_state=0).fit(X_train, y_train)\nprint(f\"random forest: {forest.score(X_test, y_test):.3f}, out-of-bag {forest.oob_score_:.3f}\")\nfor v, n in sorted(zip(forest.feature_importances_, wine.data.columns), reverse=True)[:4]:\n    print(f\"  {n:16} {v:.2f}\")\n",
  "input": "",
  "out": "extra trees  : 1.000\nrandom forest: 1.000, out-of-bag 0.955\n  proline          0.20\n  flavanoids       0.17\n  color_intensity  0.16\n  od280/od315_of_diluted_wines 0.10"
 },
 {
  "id": "ens-adaboost",
  "group": "Ensembles and honest testing",
  "name": "AdaBoost by hand",
  "note": "Wrong rows get more weight, so that the next small tree looks at them.",
  "code": "import numpy as np\nfrom sklearn.datasets import make_moons\nfrom sklearn.tree import DecisionTreeClassifier\nX, y01 = make_moons(300, noise=.2, random_state=0)\ny = 2 * y01 - 1\nw = np.full(len(X), 1 / len(X))\ntotal = np.zeros(len(X))\nfor t in range(1, 41):\n    stump = DecisionTreeClassifier(max_depth=1).fit(X, y, sample_weight=w)\n    h = stump.predict(X)\n    e = w[h != y].sum()\n    alpha = 0.5 * np.log((1 - e) / e)\n    w *= np.exp(-alpha * y * h)\n    w /= w.sum()\n    total += alpha * h\n    if t in (1, 2, 3, 10, 40):\n        print(f\"round {t:2}: error {e:.3f}, say {alpha:.3f}, right so far {np.mean(np.sign(total) == y):.3f}\")\n",
  "input": "",
  "out": "round  1: error 0.167, say 0.805, right so far 0.833\nround  2: error 0.242, say 0.571, right so far 0.833\nround  3: error 0.223, say 0.624, right so far 0.907\nround 10: error 0.373, say 0.260, right so far 0.973\nround 40: error 0.380, say 0.245, right so far 0.987"
 },
 {
  "id": "ens-gradient",
  "group": "Ensembles and honest testing",
  "name": "Gradient boosting by hand",
  "note": "Each tree learns the errors that are left.",
  "code": "import numpy as np\nimport pandas as pd\nfrom sklearn.tree import DecisionTreeRegressor\ndf = pd.read_csv(\"houses.csv\")\nX, y = df.drop(columns=\"price\").to_numpy(), df[\"price\"].to_numpy()\nX_train, X_test, y_train, y_test = X[:160], X[160:], y[:160], y[160:]\nguess, test = np.full(160, y_train.mean()), np.full(60, y_train.mean())\nprint(f\"only the average: error {abs(y_test - test).mean():.2f}\")\nfor i in range(1, 101):\n    tree = DecisionTreeRegressor(max_depth=2, random_state=0).fit(X_train, y_train - guess)\n    guess += 0.2 * tree.predict(X_train)\n    test += 0.2 * tree.predict(X_test)\n    if i in (1, 5, 20, 100):\n        print(f\"{i:3} trees: error {abs(y_test - test).mean():.2f}\")\n",
  "input": "",
  "out": "only the average: error 14.29\n  1 trees: error 12.15\n  5 trees: error 7.46\n 20 trees: error 4.43\n100 trees: error 4.73"
 },
 {
  "id": "ens-stack",
  "group": "Ensembles and honest testing",
  "name": "Stacking",
  "note": "A last model learns whom to trust.",
  "code": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import RandomForestClassifier, StackingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=5)\nbase = [(\"knn\", make_pipeline(StandardScaler(), KNeighborsClassifier())), (\"forest\", RandomForestClassifier(40, random_state=0))]\nmodel = StackingClassifier(base, LogisticRegression(), cv=4).fit(X_train, y_train)\nfor name, m in model.named_estimators_.items():\n    print(f\"{name:7} {m.score(X_test, y_test):.3f}\")\nprint(f\"stacked {model.score(X_test, y_test):.3f}\")\n",
  "input": "",
  "out": "knn     0.979\nforest  0.972\nstacked 0.972"
 },
 {
  "id": "eval-confusion",
  "group": "Ensembles and honest testing",
  "name": "Confusion matrix, precision, recall, F1 by hand",
  "note": "Four numbers explain what accuracy hides.",
  "code": "real  = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0]\nguess = [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]\ntp = sum(r == 1 and g == 1 for r, g in zip(real, guess))\nfn = sum(r == 1 and g == 0 for r, g in zip(real, guess))\nfp = sum(r == 0 and g == 1 for r, g in zip(real, guess))\ntn = sum(r == 0 and g == 0 for r, g in zip(real, guess))\nprint(f\"TP {tp}  FN {fn}\\nFP {fp}  TN {tn}\")\nprecision, recall = tp / (tp + fp), tp / (tp + fn)\nprint(f\"accuracy  {(tp + tn) / len(real):.2f}\")\nprint(f\"precision {precision:.2f}  of the alarms are right\")\nprint(f\"recall    {recall:.2f}  of the real ones are found\")\nprint(f\"F1        {2 * precision * recall / (precision + recall):.2f}\")\n",
  "input": "",
  "out": "TP 2  FN 2\nFP 1  TN 7\naccuracy  0.75\nprecision 0.67  of the alarms are right\nrecall    0.50  of the real ones are found\nF1        0.57"
 },
 {
  "id": "eval-roc",
  "group": "Ensembles and honest testing",
  "name": "ROC curve and AUC by hand",
  "note": "Move the limit and watch hits and false alarms.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nreal = np.array([1, 1, 0, 1, 1, 0, 0, 1, 0, 0])\nscore = np.array([.95, .9, .8, .7, .6, .55, .5, .4, .3, .1])\nP, N = real.sum(), (1 - real).sum()\npoints = [(0, 0)]\nfor limit in sorted(score, reverse=True):\n    g = score >= limit\n    points.append(((g & (real == 0)).sum() / N, (g & (real == 1)).sum() / P))\n    print(f\"limit {limit:.2f}: false alarms {points[-1][0]:.1f}, hits {points[-1][1]:.1f}\")\nauc = sum((x2 - x1) * (y1 + y2) / 2 for (x1, y1), (x2, y2) in zip(points, points[1:]))\nprint(f\"AUC = {auc:.2f}\")\nplt.plot(*zip(*points), \"o-\"); plt.plot([0, 1], [0, 1], \"--\"); plt.xlabel(\"false alarms\"); plt.ylabel(\"hits\"); plt.show()\n",
  "input": "",
  "out": "limit 0.95: false alarms 0.0, hits 0.2\nlimit 0.90: false alarms 0.0, hits 0.4\nlimit 0.80: false alarms 0.2, hits 0.4\nlimit 0.70: false alarms 0.2, hits 0.6\nlimit 0.60: false alarms 0.2, hits 0.8\nlimit 0.55: false alarms 0.4, hits 0.8\nlimit 0.50: false alarms 0.6, hits 0.8\nlimit 0.40: false alarms 0.6, hits 1.0\nlimit 0.30: false alarms 0.8, hits 1.0\nlimit 0.10: false alarms 1.0, hits 1.0\nAUC = 0.80"
 },
 {
  "id": "eval-kfold",
  "group": "Ensembles and honest testing",
  "name": "k-fold cross-validation by hand",
  "note": "Every row is tested exactly once.",
  "code": "import numpy as np\nfrom sklearn.datasets import load_iris\nfrom sklearn.neighbors import KNeighborsClassifier\nX, y = load_iris(return_X_y=True)\norder = np.random.default_rng(0).permutation(len(X))\nfolds = np.array_split(order, 5)\nscores = []\nfor i, test in enumerate(folds):\n    train = np.concatenate([f for j, f in enumerate(folds) if j != i])\n    model = KNeighborsClassifier(5).fit(X[train], y[train])\n    scores.append(np.mean(model.predict(X[test]) == y[test]))\n    print(f\"round {i + 1}: {len(train)} rows to learn, {len(test)} to test, {scores[-1]:.3f}\")\nprint(f\"average {np.mean(scores):.3f}, spread {np.std(scores):.3f}\")\n",
  "input": "",
  "out": "round 1: 120 rows to learn, 30 to test, 0.933\nround 2: 120 rows to learn, 30 to test, 1.000\nround 3: 120 rows to learn, 30 to test, 0.967\nround 4: 120 rows to learn, 30 to test, 0.967\nround 5: 120 rows to learn, 30 to test, 0.933\naverage 0.960, spread 0.025"
 },
 {
  "id": "eval-grid",
  "group": "Ensembles and honest testing",
  "name": "Tune with a grid search",
  "note": "The test rows are used once, at the very end.",
  "code": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import GridSearchCV, train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\ngrid = GridSearchCV(make_pipeline(StandardScaler(), SVC()), {\"svc__C\": [.1, 1, 10], \"svc__gamma\": [.001, .01, .1]}, cv=5)\ngrid.fit(X_train, y_train)\nprint(\"best:\", grid.best_params_)\nprint(f\"cross-validation {grid.best_score_:.3f}, new rows {grid.score(X_test, y_test):.3f}\")\n",
  "input": "",
  "out": "best: {'svc__C': 10, 'svc__gamma': 0.01}\ncross-validation 0.981, new rows 0.972"
 },
 {
  "id": "eval-bootstrap",
  "group": "Ensembles and honest testing",
  "name": "Bootstrap: how sure is the accuracy?",
  "note": "Draw the test rows again and again.",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\nright = np.array([1] * 34 + [0] * 6)\nscores = [rng.choice(right, 40).mean() for _ in range(5000)]\nlow, high = np.percentile(scores, [2.5, 97.5])\nprint(f\"accuracy {right.mean():.3f} on 40 rows\")\nprint(f\"95 % of the drawn samples lie between {low:.3f} and {high:.3f}\")\n",
  "input": "",
  "out": "accuracy 0.850 on 40 rows\n95 % of the drawn samples lie between 0.725 and 0.950"
 },
 {
  "id": "eval-compare",
  "group": "Ensembles and honest testing",
  "name": "Is model A better than model B?",
  "note": "McNemar's test on the same rows, and a paired t-test over the folds.",
  "code": "import numpy as np\nfrom scipy import stats\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_predict, cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = load_breast_cancer(return_X_y=True)\nA, B = make_pipeline(StandardScaler(), LogisticRegression()), DecisionTreeClassifier(random_state=0)\na, b = (cross_val_predict(m, X, y, cv=10) == y for m in (A, B))\nonly_a, only_b = int((a & ~b).sum()), int((~a & b).sum())\nchi = (abs(only_a - only_b) - 1) ** 2 / (only_a + only_b)\nprint(f\"only A right: {only_a}, only B right: {only_b}\")\nprint(f\"McNemar: {chi:.1f}, p = {stats.chi2.sf(chi, 1):.5f}\")\nd = cross_val_score(A, X, y, cv=10) - cross_val_score(B, X, y, cv=10)\nprint(f\"paired t-test over 10 folds: t = {stats.ttest_1samp(d, 0).statistic:.2f}\")\nprint(\"A is better\" if stats.chi2.sf(chi, 1) < .05 else \"It can be chance\")\n",
  "input": "",
  "out": "only A right: 40, only B right: 4\nMcNemar: 27.8, p = 0.00000\npaired t-test over 10 folds: t = 5.84\nA is better"
 },
 {
  "id": "eval-friedman",
  "group": "Ensembles and honest testing",
  "name": "Several algorithms on several data sets",
  "note": "Compare ranks, not scores: the Friedman test.",
  "code": "import numpy as np\nfrom scipy import stats\nfrom sklearn.datasets import load_breast_cancer, load_digits, load_iris, load_wine\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.naive_bayes import GaussianNB\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nmodels = {\"kNN\": KNeighborsClassifier(), \"tree\": DecisionTreeClassifier(random_state=0), \"Bayes\": GaussianNB()}\ntable = []\nfor load in (load_iris, load_wine, load_breast_cancer, load_digits):\n    X, y = load(return_X_y=True)\n    table.append([cross_val_score(m, X, y, cv=5).mean() for m in models.values()])\n    print(f\"{load.__name__[5:]:14}\", np.round(table[-1], 3))\nranks = np.array([stats.rankdata([-v for v in row]) for row in table])\nprint(\"average ranks:\", dict(zip(models, ranks.mean(axis=0).tolist())))\nprint(f\"Friedman p = {stats.friedmanchisquare(*np.array(table).T).pvalue:.2f}\")\n",
  "input": "",
  "out": "iris           [0.973 0.96  0.953]\nwine           [0.691 0.888 0.966]\nbreast_cancer  [0.928 0.917 0.939]\ndigits         [0.963 0.786 0.807]\naverage ranks: {'kNN': 1.75, 'tree': 2.5, 'Bayes': 1.75}\nFriedman p = 0.47"
 },
 {
  "id": "churn-forest",
  "group": "Ensembles and honest testing",
  "name": "Which customers leave the bank?",
  "note": "A rare class and class weights. RGPV deep learning list, customer churn.",
  "code": "import pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import classification_report\nfrom sklearn.model_selection import train_test_split\ndf = pd.read_csv(\"churn.csv\")\nX, y = df.drop(columns=\"left\"), df[\"left\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = RandomForestClassifier(150, min_samples_leaf=8, class_weight=\"balanced\", random_state=0)\nmodel.fit(X_train, y_train)\nprint(classification_report(y_test, model.predict(X_test), target_names=[\"stays\", \"leaves\"]))\n",
  "input": "",
  "out": "              precision    recall  f1-score   support\n\n       stays       0.89      0.85      0.87       105\n      leaves       0.36      0.45      0.40        20\n\n    accuracy                           0.78       125\n   macro avg       0.62      0.65      0.63       125\nweighted avg       0.81      0.78      0.79       125"
 },
 {
  "id": "km-points",
  "group": "Clustering",
  "name": "k-means with 3 centroids: classify (0.906, 0.606)",
  "note": "The table of the RGPV list, experiment 10.",
  "code": "import numpy as np\nimport pandas as pd\ndf = pd.read_csv(\"points.csv\")\nX, y = df[[\"VAR1\", \"VAR2\"]].to_numpy(), df[\"CLASS\"].to_numpy()\ncentre = X[[0, 1, 8]].copy()\nfor step in range(20):\n    distance = np.linalg.norm(X[:, None] - centre, axis=2)\n    group = distance.argmin(axis=1)\n    new = np.array([X[group == k].mean(axis=0) for k in range(3)])\n    if np.allclose(new, centre):\n        break\n    centre = new\nprint(\"rounds:\", step + 1, \"- groups:\", group)\nfor k in range(3):\n    print(f\"group {k}: centre {centre[k].round(3)}, classes {y[group == k].tolist()}\")\npoint = np.array([0.906, 0.606])\nk = np.linalg.norm(centre - point, axis=1).argmin()\nanswer = np.bincount(y[group == k]).argmax()\nprint(f\"(0.906, 0.606) is nearest to centre {k}, most of its points have class {answer}\")\n",
  "input": "",
  "out": "rounds: 2 - groups: [0 1 1 0 0 0 2 1 2]\ngroup 0: centre [1.351 1.254], classes [0, 0, 1, 0]\ngroup 1: centre [0.331 1.608], classes [1, 1, 1]\ngroup 2: centre [1.156 0.302], classes [1, 1]\n(0.906, 0.606) is nearest to centre 2, most of its points have class 1"
 },
 {
  "id": "km-sklearn",
  "group": "Clustering",
  "name": "k-means: groups of customers",
  "note": "The tab Map shows the groups and their centres.",
  "code": "import pandas as pd\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"customers.csv\")\nX = df[[\"income\", \"spending\"]]\nscaled = StandardScaler().fit_transform(X)\nmodel = KMeans(n_clusters=5, n_init=10, random_state=0)\ndf[\"group\"] = model.fit_predict(scaled)\nprint(df.groupby(\"group\")[[\"income\", \"spending\"]].mean().round(0))\nprint(df[\"group\"].value_counts().sort_index().to_dict())\n",
  "input": "",
  "out": "       income  spending\ngroup                  \n0        52.0      50.0\n1        27.0      80.0\n2        87.0      20.0\n3        55.0      18.0\n4        88.0      81.0\n{0: 59, 1: 45, 2: 37, 3: 49, 4: 40}"
 },
 {
  "id": "km-elbow",
  "group": "Clustering",
  "name": "How many groups? Elbow and silhouette",
  "note": "Two ways to choose k.",
  "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfrom sklearn.preprocessing import StandardScaler\nX = StandardScaler().fit_transform(pd.read_csv(\"customers.csv\")[[\"income\", \"spending\"]])\nks, inertia, sil = range(2, 10), [], []\nfor k in ks:\n    m = KMeans(k, n_init=10, random_state=0).fit(X)\n    inertia.append(m.inertia_); sil.append(silhouette_score(X, m.labels_))\n    print(f\"k = {k}: inside distance {m.inertia_:6.1f}, silhouette {sil[-1]:.3f}\")\nfig, (a, b) = plt.subplots(1, 2, figsize=(9, 3))\na.plot(ks, inertia, \"o-\"); a.set_title(\"elbow\"); b.plot(ks, sil, \"o-\"); b.set_title(\"silhouette\"); plt.show()\nprint(\"best silhouette:\", ks[sil.index(max(sil))])\n",
  "input": "",
  "out": "k = 2: inside distance  265.0, silhouette 0.397\nk = 3: inside distance  129.8, silhouette 0.521\nk = 4: inside distance   67.9, silhouette 0.578\nk = 5: inside distance   32.1, silhouette 0.649\nk = 6: inside distance   28.2, silhouette 0.596\nk = 7: inside distance   25.9, silhouette 0.521\nk = 8: inside distance   23.1, silhouette 0.445\nk = 9: inside distance   21.1, silhouette 0.415\nbest silhouette: 5"
 },
 {
  "id": "hier-hand",
  "group": "Clustering",
  "name": "Hierarchical clustering by hand",
  "note": "Join the two nearest groups until one is left. Single link.",
  "code": "points = {\"A\": (1, 1), \"B\": (1.5, 1.5), \"C\": (5, 5), \"D\": (3, 4), \"E\": (4, 4), \"F\": (3, 3.5)}\ndist = lambda p, q: ((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2) ** 0.5\ngroups = [[k] for k in points]\nwhile len(groups) > 1:\n    d, i, j = min((min(dist(points[p], points[q]) for p in g for q in h), i, j)\n                  for i, g in enumerate(groups) for j, h in enumerate(groups) if i < j)\n    print(f\"{'+'.join(groups[i]):6} and {'+'.join(groups[j]):8} joined at distance {d:.2f}\")\n    groups[i] += groups.pop(j)\n",
  "input": "",
  "out": "D      and F        joined at distance 0.50\nA      and B        joined at distance 0.71\nD+F    and E        joined at distance 1.00\nC      and D+F+E    joined at distance 1.41\nA+B    and C+D+F+E  joined at distance 2.50"
 },
 {
  "id": "hier-dendro",
  "group": "Clustering",
  "name": "Dendrogram, and four ways to measure distance",
  "note": "Single, complete, average and Ward link.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy.cluster.hierarchy import dendrogram, fcluster, linkage\nrng = np.random.default_rng(2)\nX = np.r_[rng.normal((0, 0), .5, (8, 2)), rng.normal((3, 3), .5, (8, 2)), rng.normal((0, 4), .5, (6, 2))]\nfig, ax = plt.subplots(1, 4, figsize=(12, 3))\nfor a, link in zip(ax, (\"single\", \"complete\", \"average\", \"ward\")):\n    Z = linkage(X, link)\n    dendrogram(Z, ax=a, no_labels=True); a.set_title(link)\n    print(f\"{link:8} last join at {Z[-1, 2]:.2f}, sizes of 3 groups {np.bincount(fcluster(Z, 3, 'maxclust'))[1:]}\")\nplt.show()\n",
  "input": "",
  "out": "single   last join at 2.18, sizes of 3 groups [6 8 8]\ncomplete last join at 6.13, sizes of 3 groups [8 6 8]\naverage  last join at 4.31, sizes of 3 groups [8 6 8]\nward     last join at 12.48, sizes of 3 groups [8 8 6]"
 },
 {
  "id": "dbscan-hand",
  "group": "Clustering",
  "name": "DBSCAN by hand",
  "note": "Core, border and noise points.",
  "code": "import math\nP = {\"A\": (1, 1), \"B\": (1.2, 1.1), \"C\": (.9, 1.3), \"D\": (1.1, .8), \"E\": (5, 5), \"F\": (5.2, 5.1), \"G\": (4.9, 5.3), \"H\": (9, 1), \"I\": (1.7, 1.3)}\neps, need = 0.6, 3\nnear = {a: [b for b in P if math.dist(P[a], P[b]) <= eps] for a in P}\ncore = {a for a in P if len(near[a]) >= need}\nlabel, n = {}, 0\nfor a in P:\n    if a in core and a not in label:\n        n += 1\n        todo = [a]\n        while todo:\n            b = todo.pop()\n            if b not in label:\n                label[b] = n\n                if b in core:\n                    todo += near[b]\nfor a in P:\n    kind = \"core\" if a in core else \"border\" if a in label else \"noise\"\n    print(a, f\"{len(near[a])} points within {eps}: {kind:6}\", f\"group {label[a]}\" if a in label else \"\")\n",
  "input": "",
  "out": "A 4 points within 0.6: core   group 1\nB 5 points within 0.6: core   group 1\nC 4 points within 0.6: core   group 1\nD 4 points within 0.6: core   group 1\nE 3 points within 0.6: core   group 2\nF 3 points within 0.6: core   group 2\nG 3 points within 0.6: core   group 2\nH 1 points within 0.6: noise  \nI 2 points within 0.6: border group 1"
 },
 {
  "id": "dbscan-moons",
  "group": "Clustering",
  "name": "DBSCAN against k-means on two moons",
  "note": "k-means can only make round groups.",
  "code": "import matplotlib.pyplot as plt\nfrom sklearn.cluster import DBSCAN, KMeans\nfrom sklearn.datasets import make_moons\nfrom sklearn.metrics import adjusted_rand_score\nX, y = make_moons(300, noise=.06, random_state=0)\nkm = KMeans(2, n_init=10, random_state=0).fit(X)\ndb = DBSCAN(eps=.2, min_samples=5).fit(X)\nfig, (a, b) = plt.subplots(1, 2, figsize=(9, 3))\na.scatter(*X.T, c=km.labels_, s=8); a.set_title(\"k-means\"); b.scatter(*X.T, c=db.labels_, s=8); b.set_title(\"DBSCAN\"); plt.show()\nprint(f\"agreement with the truth: k-means {adjusted_rand_score(y, km.labels_):.2f}, DBSCAN {adjusted_rand_score(y, db.labels_):.2f}\")\n",
  "input": "",
  "out": "agreement with the truth: k-means 0.23, DBSCAN 1.00"
 },
 {
  "id": "birch",
  "group": "Clustering",
  "name": "BIRCH: one pass over a large table",
  "note": "A tree keeps only N, the sum and the sum of squares of each group.",
  "code": "import numpy as np\nfrom sklearn.cluster import Birch\nfrom sklearn.datasets import make_blobs\na, b = np.array([[1., 2.], [2., 3.]]), np.array([[8., 8.]])\ncf = lambda P: (len(P), P.sum(axis=0), (P ** 2).sum())\n(n1, s1, q1), (n2, s2, q2) = cf(a), cf(b)\nn, s, q = n1 + n2, s1 + s2, q1 + q2\nprint(\"CF of a:\", n1, s1, q1, \"- CF of both by adding:\", n, s, q)\nprint(\"centre\", (s / n).round(2), \"- radius\", round(np.sqrt(q / n - ((s / n) ** 2).sum()), 2))\nX, y = make_blobs(5000, centers=4, random_state=1)\nmodel = Birch(threshold=.8, n_clusters=4).fit(X)\nprint(f\"5000 rows are kept as {len(model.subcluster_centers_)} small groups, then joined to {len(set(model.labels_.tolist()))}\")\n",
  "input": "",
  "out": "CF of a: 2 [3. 5.] 18.0 - CF of both by adding: 3 [11. 13.] 146.0\ncentre [3.67 4.33] - radius 4.06\n5000 rows are kept as 40 small groups, then joined to 4"
 },
 {
  "id": "cure",
  "group": "Clustering",
  "name": "CURE: several points stand for a group",
  "note": "Good for long groups and groups of different size.",
  "code": "import numpy as np\nrng = np.random.default_rng(1)\nX = np.r_[np.c_[rng.uniform(0, 10, 40), rng.normal(0, .2, 40)], rng.normal((5, 3), .4, (20, 2))]\nC, SHRINK, K = 4, 0.3, 2\n\ndef represent(P):\n    m = P.mean(axis=0)\n    r = [P[np.linalg.norm(P - m, axis=1).argmax()]]\n    while len(r) < min(C, len(P)):\n        r.append(P[np.min([np.linalg.norm(P - q, axis=1) for q in r], axis=0).argmax()])\n    return np.array(r) + SHRINK * (m - np.array(r))\n\ngroups = [[i] for i in range(len(X))]\nreps = [represent(X[g]) for g in groups]\nwhile len(groups) > K:\n    d = [(np.linalg.norm(reps[i][:, None] - reps[j], axis=2).min(), i, j) for i in range(len(groups)) for j in range(i)]\n    _, i, j = min(d)\n    groups[j] += groups.pop(i); reps.pop(i)\n    reps[j] = represent(X[groups[j]])\nfor g, r in zip(groups, reps):\n    print(len(g), \"points, represented by\", r.round(1).tolist())\n",
  "input": "",
  "out": "40 points, represented by [[8.4, -0.1], [1.7, 0.1], [5.1, 0.0], [3.3, -0.2]]\n20 points, represented by [[4.6, 3.5], [5.1, 2.5], [5.2, 3.3], [4.4, 3.0]]"
 },
 {
  "id": "gmm-em",
  "group": "Clustering",
  "name": "Gaussian mixture with EM by hand",
  "note": "E step: who belongs where, and how much? M step: new means and spreads.",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\nx = np.r_[rng.normal(150, 5, 120), rng.normal(172, 7, 180)]\nw, m, s = np.array([.5, .5]), np.array([140., 180.]), np.array([10., 10.])\nfor step in range(1, 101):\n    dens = w * np.exp(-.5 * ((x[:, None] - m) / s) ** 2) / (s * np.sqrt(2 * np.pi))\n    r = dens / dens.sum(axis=1, keepdims=True)\n    n = r.sum(axis=0)\n    w, m = n / len(x), (r * x[:, None]).sum(axis=0) / n\n    s = np.sqrt((r * (x[:, None] - m) ** 2).sum(axis=0) / n)\n    if step in (1, 2, 5, 100):\n        print(f\"round {step:3}: weights {w.round(2)}, means {m.round(1)}, spreads {s.round(1)}, log-likelihood {np.log(dens.sum(axis=1)).sum():.1f}\")\n",
  "input": "",
  "out": "round   1: weights [0.42 0.58], means [151.3 171.5], spreads [5.8 7.4], log-likelihood -1334.9\nround   2: weights [0.42 0.58], means [151.  171.5], spreads [5.5 7.3], log-likelihood -1146.7\nround   5: weights [0.4 0.6], means [150.6 171.2], spreads [5.  7.4], log-likelihood -1144.8\nround 100: weights [0.37 0.63], means [150.  170.6], spreads [4.6 7.8], log-likelihood -1144.1"
 },
 {
  "id": "gmm-sklearn",
  "group": "Clustering",
  "name": "How many Gaussians? BIC",
  "note": "BIC charges a price for every extra parameter.",
  "code": "import pandas as pd\nfrom sklearn.mixture import GaussianMixture\nfrom sklearn.preprocessing import StandardScaler\nX = StandardScaler().fit_transform(pd.read_csv(\"customers.csv\")[[\"income\", \"spending\"]])\nbic = {k: GaussianMixture(k, n_init=5, random_state=0).fit(X).bic(X) for k in range(1, 9)}\nfor k, v in bic.items():\n    print(k, round(v, 1))\nprint(\"lowest BIC:\", min(bic, key=bic.get))\nmodel = GaussianMixture(min(bic, key=bic.get), n_init=5, random_state=0).fit(X)\nprint(\"first row belongs to the groups with\", model.predict_proba(X[:1]).round(2)[0])\n",
  "input": "",
  "out": "1 1321.0\n2 1157.3\n3 1042.7\n4 989.1\n5 940.6\n6 969.0\n7 981.7\n8 1012.0\nlowest BIC: 5\nfirst row belongs to the groups with [0. 0. 1. 0. 0.]"
 },
 {
  "id": "fcm",
  "group": "Clustering",
  "name": "Fuzzy c-means",
  "note": "A point may belong 70 % to one group and 30 % to another.",
  "code": "import numpy as np\nX = np.array([[1, 2], [1.5, 1.8], [2, 2.2], [5, 4], [8, 8], [8.5, 7.5], [9, 8.2]])\nm, c = 2, 2\nU = np.random.default_rng(0).dirichlet(np.ones(c), len(X))\nfor step in range(50):\n    W = U ** m\n    centre = W.T @ X / W.sum(axis=0)[:, None]\n    d = np.linalg.norm(X[:, None] - centre, axis=2) + 1e-9\n    new = 1 / ((d[:, :, None] / d[:, None, :]) ** (2 / (m - 1))).sum(axis=2)\n    if abs(new - U).max() < 1e-5:\n        break\n    U = new\no = centre[:, 0].argsort()\nprint(\"centres:\", centre[o].round(2).tolist())\nfor p, u in zip(X, U[:, o]):\n    print(p, \"belongs\", u.round(2))\n",
  "input": "",
  "out": "centres: [[1.97, 2.27], [8.38, 7.77]]\n[1. 2.] belongs [0.99 0.01]\n[1.5 1.8] belongs [0.99 0.01]\n[2.  2.2] belongs [1. 0.]\n[5. 4.] belongs [0.68 0.32]\n[8. 8.] belongs [0. 1.]\n[8.5 7.5] belongs [0. 1.]\n[9.  8.2] belongs [0.01 0.99]"
 },
 {
  "id": "pca-hand",
  "group": "Fewer columns",
  "name": "PCA by hand",
  "note": "Centre, covariance, eigenvectors, project.",
  "code": "import numpy as np\nX = np.array([[2.5, 2.4], [.5, .7], [2.2, 2.9], [1.9, 2.2], [3.1, 3.0], [2.3, 2.7], [2, 1.6], [1, 1.1], [1.5, 1.6], [1.1, .9]])\ncentred = X - X.mean(axis=0)\nC = centred.T @ centred / (len(X) - 1)\nvalues, vectors = np.linalg.eigh(C)\norder = values.argsort()[::-1]\nvalues, vectors = values[order], vectors[:, order]\nvectors *= np.sign(vectors[0])\nprint(\"covariance:\\n\", C.round(4))\nprint(\"eigenvalues:\", values.round(4))\nprint(\"first direction:\", vectors[:, 0].round(4), f\"keeps {values[0] / values.sum():.1%}\")\nprint(\"new values:\", (centred @ vectors[:, 0]).round(2))\n",
  "input": "",
  "out": "covariance:\n [[0.6166 0.6154]\n [0.6154 0.7166]]\neigenvalues: [1.284  0.0491]\nfirst direction: [0.6779 0.7352] keeps 96.3%\nnew values: [ 0.83 -1.78  0.99  0.27  1.68  0.91 -0.1  -1.14 -0.44 -1.22]"
 },
 {
  "id": "pca-digits",
  "group": "Fewer columns",
  "name": "PCA: digits in two numbers, and back again",
  "note": "64 pixels to 2, 8 and 30 numbers.",
  "code": "import matplotlib.pyplot as plt\nfrom sklearn.datasets import load_digits\nfrom sklearn.decomposition import PCA\nd = load_digits()\ntwo = PCA(2).fit_transform(d.data)\nfig, ax = plt.subplots(1, 4, figsize=(12, 3))\nax[0].scatter(*two.T, c=d.target, cmap=\"tab10\", s=5); ax[0].set_title(\"2 numbers\")\nfor a, k in zip(ax[1:], (2, 8, 30)):\n    p = PCA(k).fit(d.data)\n    back = p.inverse_transform(p.transform(d.data[:1]))\n    a.imshow(back.reshape(8, 8), cmap=\"gray_r\"); a.set_title(f\"0 from {k} numbers\"); a.axis(\"off\")\n    print(f\"{k:2} numbers keep {p.explained_variance_ratio_.sum():.1%}\")\nplt.show()\n",
  "input": "",
  "out": " 2 numbers keep 28.5%\n 8 numbers keep 67.4%\n30 numbers keep 95.9%"
 },
 {
  "id": "svd-image",
  "group": "Fewer columns",
  "name": "SVD: compress a picture",
  "note": "Keep only the strongest directions.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\ny, x = np.mgrid[-1:1:96j, -1:1:128j]\nimg = np.exp(-8 * ((x + .4) ** 2 + (y + .2) ** 2)) + .8 * (abs(x - .4) + abs(y - .3) < .3) + .3 * np.sin(6 * x + 3 * y)\nU, S, Vt = np.linalg.svd(img, full_matrices=False)\nfig, ax = plt.subplots(1, 4, figsize=(12, 2.6))\nfor a, k in zip(ax, (1, 4, 12, 96)):\n    a.imshow(U[:, :k] * S[:k] @ Vt[:k], cmap=\"gray\"); a.set_title(f\"{k} of 96\"); a.axis(\"off\")\n    print(f\"{k:2} directions: {k * (96 + 128 + 1) / img.size:6.1%} of the numbers, {(S[:k] ** 2).sum() / (S ** 2).sum():.2%} of the picture\")\nplt.show()\n",
  "input": "",
  "out": " 1 directions:   1.8% of the numbers, 56.18% of the picture\n 4 directions:   7.3% of the numbers, 95.75% of the picture\n12 directions:  22.0% of the numbers, 99.57% of the picture\n96 directions: 175.8% of the numbers, 100.00% of the picture"
 },
 {
  "id": "lda",
  "group": "Fewer columns",
  "name": "LDA: directions that separate the classes",
  "note": "PCA doesn't know the classes, LDA does.",
  "code": "import numpy as np\nfrom sklearn.datasets import load_wine\nfrom sklearn.decomposition import PCA\nfrom sklearn.discriminant_analysis import LinearDiscriminantAnalysis\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nX, y = load_wine(return_X_y=True)\nfor name, step in ((\"PCA\", PCA(2)), (\"LDA\", LinearDiscriminantAnalysis(n_components=2))):\n    s = cross_val_score(make_pipeline(StandardScaler(), step, KNeighborsClassifier(5)), X, y, cv=5)\n    print(f\"{name} to 2 columns, then kNN: {s.mean():.3f}\")\n",
  "input": "",
  "out": "PCA to 2 columns, then kNN: 0.966\nLDA to 2 columns, then kNN: 0.989"
 },
 {
  "id": "manifold",
  "group": "Fewer columns",
  "name": "Kernel PCA and Isomap: unroll a Swiss roll",
  "note": "A curved surface in space becomes a flat sheet.",
  "code": "import matplotlib.pyplot as plt\nimport numpy as np\nfrom sklearn.datasets import make_swiss_roll\nfrom sklearn.decomposition import PCA, KernelPCA\nfrom sklearn.manifold import Isomap\nX, t = make_swiss_roll(600, random_state=0)\nfig, ax = plt.subplots(1, 3, figsize=(11, 3))\nfor a, (name, m) in zip(ax, {\"PCA\": PCA(2), \"kernel PCA\": KernelPCA(2, kernel=\"rbf\", gamma=.01), \"Isomap\": Isomap(n_neighbors=10)}.items()):\n    Z = m.fit_transform(X)\n    a.scatter(*Z.T, c=t, s=5); a.set_title(name)\n    print(f\"{name:10} first column follows the roll with |r| = {abs(np.corrcoef(Z[:, 0], t)[0, 1]):.2f}\")\nplt.show()\n",
  "input": "",
  "out": "PCA        first column follows the roll with |r| = 0.22\nkernel PCA first column follows the roll with |r| = 0.12\nIsomap     first column follows the roll with |r| = 0.87"
 },
 {
  "id": "curse",
  "group": "Fewer columns",
  "name": "The curse of dimensionality",
  "note": "In many dimensions all points are about equally far away.",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\nfor d in (1, 2, 5, 20, 100, 1000):\n    X = rng.random((300, d))\n    dist = np.linalg.norm(X[1:] - X[0], axis=1)\n    print(f\"{d:4} columns: farthest / nearest = {dist.max() / dist.min():8.1f}\")\n",
  "input": "",
  "out": "   1 columns: farthest / nearest =    220.2\n   2 columns: farthest / nearest =     36.9\n   5 columns: farthest / nearest =     15.3\n  20 columns: farthest / nearest =      2.1\n 100 columns: farthest / nearest =      1.4\n1000 columns: farthest / nearest =      1.1"
 },
 {
  "id": "apriori",
  "group": "Data mining",
  "name": "Apriori by hand",
  "note": "Frequent sets, then rules with support, confidence and lift.",
  "code": "from itertools import combinations\nbills = [{\"milk\", \"bread\", \"butter\"}, {\"bread\", \"butter\"}, {\"milk\", \"bread\"}, {\"milk\", \"butter\"}, {\"milk\", \"bread\", \"butter\", \"jam\"}]\nneed = 0.6\nsupport = lambda s: sum(s <= b for b in bills) / len(bills)\nlevel = [frozenset([i]) for i in sorted(set().union(*bills))]\nfrequent = {}\nwhile level:\n    keep = {s: support(s) for s in level if support(s) >= need}\n    print(f\"size {len(level[0])}: {len(level)} candidates,\", {\"+\".join(sorted(s)): round(v, 2) for s, v in keep.items()})\n    frequent |= keep\n    level = sorted({a | b for a, b in combinations(keep, 2) if len(a | b) == len(a) + 1 and all(frozenset(c) in keep for c in combinations(a | b, len(a)))}, key=sorted)\nfor s in frequent:\n    for a in (frozenset(c) for r in range(1, len(s)) for c in combinations(sorted(s), r)):\n        conf = frequent[s] / frequent[a]\n        print(f\"{'+'.join(sorted(a))} -> {'+'.join(sorted(s - a))}: confidence {conf:.2f}, lift {conf / frequent[s - a]:.2f}\")\n",
  "input": "",
  "out": "size 1: 4 candidates, {'bread': 0.8, 'butter': 0.8, 'milk': 0.8}\nsize 2: 3 candidates, {'bread+butter': 0.6, 'bread+milk': 0.6, 'butter+milk': 0.6}\nsize 3: 1 candidates, {}\nbread -> butter: confidence 0.75, lift 0.94\nbutter -> bread: confidence 0.75, lift 0.94\nbread -> milk: confidence 0.75, lift 0.94\nmilk -> bread: confidence 0.75, lift 0.94\nbutter -> milk: confidence 0.75, lift 0.94\nmilk -> butter: confidence 0.75, lift 0.94"
 },
 {
  "id": "baskets",
  "group": "Data mining",
  "name": "What is bought together?",
  "note": "200 bills from a CSV file. Rules sorted by lift.",
  "code": "import pandas as pd\nfrom itertools import combinations\nbills = [set(t.split()) for t in pd.read_csv(\"baskets.csv\")[\"items\"]]\nn = len(bills)\none, two = {}, {}\nfor b in bills:\n    for i in b:\n        one[i] = one.get(i, 0) + 1\n    for p in combinations(sorted(b), 2):\n        two[p] = two.get(p, 0) + 1\nrules = []\nfor (a, b), c in two.items():\n    if c / n >= .08:\n        rules += [(c / one[a] / (one[b] / n), a, b, c / n, c / one[a]), (c / one[b] / (one[a] / n), b, a, c / n, c / one[b])]\nfor lift, a, b, s, conf in sorted(rules, reverse=True)[:6]:\n    print(f\"{a:8} -> {b:8} support {s:.2f}  confidence {conf:.2f}  lift {lift:.2f}\")\n",
  "input": "",
  "out": "rice     -> dal      support 0.21  confidence 0.80  lift 2.28\ndal      -> rice     support 0.21  confidence 0.61  lift 2.28\nbutter   -> bread    support 0.21  confidence 0.70  lift 2.12\nbread    -> butter   support 0.21  confidence 0.64  lift 2.12\nbread    -> jam      support 0.08  confidence 0.24  lift 2.11\njam      -> bread    support 0.08  confidence 0.70  lift 2.11"
 },
 {
  "id": "fpgrowth",
  "group": "Data mining",
  "name": "FP-growth: the tree without candidates",
  "note": "Two passes over the bills, then only the tree is used.",
  "code": "from collections import defaultdict\nbills = [\"f a c d g i m p\", \"a b c f l m o\", \"b f h j o\", \"b c k s p\", \"a f c e l p m n\"]\nneed = 3\n\ndef mine(rows, tail, found):\n    count = defaultdict(int)\n    for items, n in rows:\n        for i in items:\n            count[i] += n\n    for i in sorted((i for i in count if count[i] >= need), key=lambda i: (count[i], i)):\n        found[tuple(sorted(tail + [i]))] = count[i]\n        order = sorted((j for j in count if count[j] >= need), key=lambda j: (-count[j], j))\n        before = order[:order.index(i)]\n        base = [([j for j in items if j in before], n) for items, n in rows if i in items]\n        mine(base, tail + [i], found)\n\ncount = defaultdict(int)\nfor b in bills:\n    for i in b.split():\n        count[i] += 1\norder = sorted((i for i in count if count[i] >= need), key=lambda i: (-count[i], i))\nprint(\"order:\", \" \".join(f\"{i}:{count[i]}\" for i in order))\ntree = {}\nfor b in bills:\n    node = tree\n    for i in [i for i in order if i in b.split()]:\n        node = node.setdefault(i, [0, {}]); node[0] += 1; node = node[1]\n\ndef show(node, depth=0):\n    for i, (n, rest) in node.items():\n        print(\"  \" * depth + f\"{i}:{n}\"); show(rest, depth + 1)\nshow(tree)\nfound = {}\nmine([(b.split(), 1) for b in bills], [], found)\nprint(len(found), \"frequent sets, the largest:\", max(found, key=len), found[max(found, key=len)])\n",
  "input": "",
  "out": "order: c:4 f:4 a:3 b:3 m:3 p:3\nc:4\n  f:3\n    a:3\n      m:2\n        p:2\n      b:1\n        m:1\n  b:1\n    p:1\nf:1\n  b:1\n18 frequent sets, the largest: ('a', 'c', 'f', 'm') 3"
 },
 {
  "id": "apriori-parallel",
  "group": "Data mining",
  "name": "Apriori in parts, as on many computers",
  "note": "Each part counts its own bills, then the counts are added. This is map and reduce.",
  "code": "from collections import Counter\nfrom itertools import combinations\nimport pandas as pd\nbills = [sorted(t.split()) for t in pd.read_csv(\"baskets.csv\")[\"items\"]]\nparts = [bills[i::4] for i in range(4)]\n\ndef count_part(part):\n    return Counter(p for b in part for p in combinations(b, 2))\n\npartial = [count_part(p) for p in parts]\nfor i, c in enumerate(partial):\n    print(f\"computer {i + 1}: {len(parts[i])} bills, bread+butter {c[('bread', 'butter')]}\")\ntotal = sum(partial, Counter())\nprint(\"added:\", total[(\"bread\", \"butter\")], \"- one computer alone:\", count_part(bills)[(\"bread\", \"butter\")])\nprint(total.most_common(3))\n",
  "input": "",
  "out": "computer 1: 50 bills, bread+butter 13\ncomputer 2: 50 bills, bread+butter 7\ncomputer 3: 50 bills, bread+butter 12\ncomputer 4: 50 bills, bread+butter 10\nadded: 42 - one computer alone: 42\n[(('sugar', 'tea'), 43), (('dal', 'rice'), 43), (('bread', 'butter'), 42)]"
 },
 {
  "id": "olap",
  "group": "Data mining",
  "name": "OLAP: roll up, drill down, slice, dice, pivot",
  "note": "The five operations of a data warehouse, in pandas.",
  "code": "import pandas as pd\ndf = pd.read_csv(\"sales.csv\", parse_dates=[\"date\"])\ndf[\"year\"], df[\"quarter\"] = df[\"date\"].dt.year, \"Q\" + df[\"date\"].dt.quarter.astype(str)\ndf[\"amount\"] /= 100000\ncube = df.groupby([\"year\", \"quarter\", \"state\", \"city\", \"category\", \"product\"])[\"amount\"].sum()\nprint(\"cube with\", cube.shape[0], \"filled cells\")\nprint(\"roll up to the state:\\n\", cube.groupby([\"year\", \"state\"]).sum().unstack().round(1))\nprint(\"drill down to the city:\\n\", cube.groupby([\"year\", \"city\"]).sum().unstack().round(1))\nprint(\"slice, only Phone:\\n\", cube.xs(\"Phone\", level=\"product\").groupby(\"city\").sum().round(1).to_dict())\ndice = df[(df[\"year\"] == 2026) & df[\"city\"].isin([\"Jabalpur\", \"Indore\"]) & df[\"quarter\"].isin([\"Q1\", \"Q2\"])]\nprint(\"dice:\\n\", dice.pivot_table(\"amount\", \"city\", \"quarter\", \"sum\").round(1))\n",
  "input": "",
  "out": "cube with 118 filled cells\nroll up to the state:\n state  Madhya Pradesh  Maharashtra\nyear                              \n2025             57.6         14.7\n2026             64.7         16.4\ndrill down to the city:\n city  Bhopal  Indore  Jabalpur  Nagpur\nyear                                  \n2025    14.4    30.2      12.9    14.7\n2026    23.6    26.4      14.7    16.4\nslice, only Phone:\n {'Bhopal': 14.3, 'Indore': 18.4, 'Jabalpur': 10.2, 'Nagpur': 11.0}\ndice:\n quarter    Q1   Q2\ncity              \nIndore    8.2  6.7\nJabalpur  6.5  3.6"
 },
 {
  "id": "star-schema",
  "group": "Data mining",
  "name": "A star schema with SQL",
  "note": "One fact table and three dimension tables, in SQLite.",
  "code": "import sqlite3\nimport pandas as pd\ns = pd.read_csv(\"sales.csv\")\ndb = sqlite3.connect(\":memory:\")\ncity = s[[\"city\", \"state\"]].drop_duplicates().reset_index(drop=True); city[\"city_id\"] = city.index + 1\nprod = s[[\"product\", \"category\"]].drop_duplicates().reset_index(drop=True); prod[\"product_id\"] = prod.index + 1\ndate = s[[\"date\"]].drop_duplicates().reset_index(drop=True); date[\"date_id\"] = date.index + 1; date[\"year\"] = date[\"date\"].str[:4]\nfact = s.merge(city).merge(prod).merge(date)[[\"date_id\", \"city_id\", \"product_id\", \"quantity\", \"amount\"]]\nfor name, t in ((\"dim_city\", city), (\"dim_product\", prod), (\"dim_date\", date), (\"fact_sales\", fact)):\n    t.to_sql(name, db, index=False)\n    print(f\"{name}: {len(t)} rows\")\nq = \"\"\"SELECT d.year, p.category, SUM(f.amount) / 100000 AS lakh\n       FROM fact_sales f JOIN dim_date d USING (date_id) JOIN dim_product p USING (product_id)\n       GROUP BY d.year, p.category ORDER BY 1, 2\"\"\"\nprint(pd.read_sql(q, db).round(1))\n",
  "input": "",
  "out": "dim_city: 4 rows\ndim_product: 4 rows\ndim_date: 315 rows\nfact_sales: 420 rows\n   year   category  lakh\n0  2025  Accessory     7\n1  2025     Device    64\n2  2026  Accessory     9\n3  2026     Device    71"
 },
 {
  "id": "similarity",
  "group": "Data mining",
  "name": "Similarity: Euclid, Manhattan, cosine, Jaccard",
  "note": "Different questions, different distances.",
  "code": "import math\na, b = [1, 2, 0, 3], [2, 1, 1, 3]\nprint(\"Euclid   \", round(math.dist(a, b), 3))\nprint(\"Manhattan\", sum(abs(x - y) for x, y in zip(a, b)))\nprint(\"maximum  \", max(abs(x - y) for x, y in zip(a, b)))\ndot = sum(x * y for x, y in zip(a, b))\nprint(\"cosine   \", round(dot / math.hypot(*a) / math.hypot(*b), 3))\np, q = [1, 0, 0, 1, 1, 0], [1, 0, 1, 1, 0, 0]\nboth, one = sum(x & y for x, y in zip(p, q)), sum(x ^ y for x, y in zip(p, q))\nprint(\"simple matching\", round((len(p) - one) / len(p), 3), \"- Jaccard\", round(both / (both + one), 3))\n",
  "input": "",
  "out": "Euclid    1.732\nManhattan 3\nmaximum   1\ncosine    0.897\nsimple matching 0.667 - Jaccard 0.5"
 },
 {
  "id": "fuzzy",
  "group": "Data mining",
  "name": "Fuzzy sets: how warm is warm?",
  "note": "Membership, AND, OR, NOT, and a small fan controller.",
  "code": "def triangle(x, a, b, c):\n    return max(0, min((x - a) / (b - a), (c - x) / (c - b)))\n\nt = 31\ncool, warm, hot = triangle(t, 10, 18, 26), triangle(t, 20, 28, 36), triangle(t, 28, 38, 48)\nprint(f\"{t} degrees: cool {cool:.2f}, warm {warm:.2f}, hot {hot:.2f}\")\nprint(f\"warm AND hot = min = {min(warm, hot):.2f}\")\nprint(f\"warm OR hot  = max = {max(warm, hot):.2f}\")\nprint(f\"NOT warm = {1 - warm:.2f}\")\nspeeds = {\"slow\": (cool, 20), \"middle\": (warm, 50), \"fast\": (hot, 90)}\nspeed = sum(m * s for m, s in speeds.values()) / sum(m for m, s in speeds.values())\nprint(f\"fan speed {speed:.0f} %\")\n",
  "input": "",
  "out": "31 degrees: cool 0.00, warm 0.62, hot 0.30\nwarm AND hot = min = 0.30\nwarm OR hot  = max = 0.62\nNOT warm = 0.38\nfan speed 63 %"
 },
 {
  "id": "ga",
  "group": "Optimisation and learning by doing",
  "name": "Genetic algorithm",
  "note": "Selection, crossover, mutation. It looks for the highest point of a curve.",
  "code": "import math, random\nrandom.seed(1)\nf = lambda x: x * math.sin(10 * math.pi * x) + 2\ndecode = lambda g: -1 + int(\"\".join(map(str, g)), 2) * 3 / (2 ** 16 - 1)\npeople = [[random.randint(0, 1) for _ in range(16)] for _ in range(40)]\nfor gen in range(41):\n    people.sort(key=lambda g: -f(decode(g)))\n    if gen % 10 == 0:\n        print(f\"generation {gen:2}: best x = {decode(people[0]):.4f}, f = {f(decode(people[0])):.4f}\")\n    parents = lambda: max(random.sample(people, 3), key=lambda g: f(decode(g)))\n    children = people[:2]\n    while len(children) < 40:\n        a, b, cut = parents(), parents(), random.randint(1, 15)\n        child = a[:cut] + b[cut:]\n        children.append([1 - v if random.random() < .03 else v for v in child])\n    people = children\n",
  "input": "",
  "out": "generation  0: best x = 1.6510, f = 3.6502\ngeneration 10: best x = 1.8476, f = 3.8424\ngeneration 20: best x = 1.8477, f = 3.8426\ngeneration 30: best x = 1.8477, f = 3.8426\ngeneration 40: best x = 1.8477, f = 3.8426"
 },
 {
  "id": "ga-features",
  "group": "Optimisation and learning by doing",
  "name": "A genetic algorithm chooses columns",
  "note": "Each creature is a list of 0 and 1: which columns may the model see?",
  "code": "import numpy as np\nfrom sklearn.datasets import load_wine\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.naive_bayes import GaussianNB\nX, y = load_wine(return_X_y=True)\nrng = np.random.default_rng(0)\nknown = {}\n\ndef fitness(g):\n    k = tuple(g.tolist())\n    if k not in known:\n        known[k] = cross_val_score(GaussianNB(), X[:, g], y, cv=4).mean() - .002 * g.sum() if g.any() else 0\n    return known[k]\n\npeople = [rng.random(13) < .5 for _ in range(16)]\nfor gen in range(12):\n    people.sort(key=lambda g: -fitness(g))\n    children = people[:4]\n    while len(children) < 16:\n        a, b = people[rng.integers(6)], people[rng.integers(6)]\n        children.append(np.where(rng.random(13) < .5, a, b) ^ (rng.random(13) < .06))\n    people = children\nbest = max(people, key=fitness)\nprint(\"columns:\", np.flatnonzero(best).tolist())\nprint(f\"all 13 columns {cross_val_score(GaussianNB(), X, y, cv=4).mean():.3f}, chosen {best.sum()} columns {cross_val_score(GaussianNB(), X[:, best], y, cv=4).mean():.3f}\")\nprint(\"The choice used all rows, so this score is a little too good.\")\n",
  "input": "",
  "out": "columns: [0, 2, 3, 4, 6, 8, 9, 10, 12]\nall 13 columns 0.961, chosen 9 columns 0.989\nThe choice used all rows, so this score is a little too good."
 },
 {
  "id": "rl-bandit",
  "group": "Optimisation and learning by doing",
  "name": "Which machine pays best? Explore and exploit",
  "note": "Epsilon-greedy with three slot machines.",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\npay = [0.3, 0.55, 0.45]\nfor eps in (0, .1, 1):\n    Q, N, total = np.zeros(3), np.zeros(3), 0\n    for t in range(2000):\n        a = rng.integers(3) if rng.random() < eps else Q.argmax()\n        r = rng.random() < pay[a]\n        N[a] += 1; Q[a] += (r - Q[a]) / N[a]; total += r\n    print(f\"epsilon {eps}: {total / 2000:.3f} per game, played {N.astype(int)}, learned {Q.round(2)}\")\n",
  "input": "",
  "out": "epsilon 0: 0.289 per game, played [2000    0    0], learned [0.29 0.   0.  ]\nepsilon 0.1: 0.523 per game, played [  96 1775  129], learned [0.33 0.54 0.47]\nepsilon 1: 0.429 per game, played [638 679 683], learned [0.3  0.53 0.45]"
 },
 {
  "id": "rl-value",
  "group": "Optimisation and learning by doing",
  "name": "Value iteration in a grid",
  "note": "Bellman's equation until nothing changes.",
  "code": "import numpy as np\nR, C, goal, pit, wall = 3, 4, (0, 3), (1, 3), (1, 1)\nmoves = {\"^\": (-1, 0), \"v\": (1, 0), \"<\": (0, -1), \">\": (0, 1)}\ngamma, V = 0.9, np.zeros((R, C))\n\ndef go(s, m):\n    n = (s[0] + m[0], s[1] + m[1])\n    return n if 0 <= n[0] < R and 0 <= n[1] < C and n != wall else s\n\ndef value(s, k):\n    side = {\"^\": \"<>\", \"v\": \"<>\", \"<\": \"^v\", \">\": \"^v\"}[k]\n    return sum(p * V[go(s, moves[m])] for p, m in ((.8, k), (.1, side[0]), (.1, side[1])))\n\nfor rounds in range(1, 100):\n    old = V.copy()\n    for s in np.ndindex(R, C):\n        if s == goal: V[s] = 1\n        elif s == pit: V[s] = -1\n        elif s != wall: V[s] = -.04 + gamma * max(value(s, k) for k in moves)\n    if abs(V - old).max() < 1e-4:\n        break\nprint(\"rounds:\", rounds)\nprint(V.round(2))\nfor r in range(R):\n    print(\" \".join(\"G\" if (r, c) == goal else \"X\" if (r, c) == pit else \"#\" if (r, c) == wall else max(moves, key=lambda k: value((r, c), k)) for c in range(C)))\n",
  "input": "",
  "out": "rounds: 12\n[[ 0.51  0.65  0.8   1.  ]\n [ 0.4   0.    0.49 -1.  ]\n [ 0.3   0.25  0.34  0.13]]\n> > > G\n^ # ^ X\n^ > ^ <"
 },
 {
  "id": "rl-policy",
  "group": "Optimisation and learning by doing",
  "name": "Policy iteration",
  "note": "Judge a plan exactly, improve it, and repeat.",
  "code": "import numpy as np\n# 4 states in a row, state 3 is the goal. Actions: 0 = left, 1 = right (slips with 20 %)\nn, gamma = 4, .9\nP = np.zeros((2, n, n))\nfor s in range(3):\n    P[0, s, max(s - 1, 0)] = 1\n    P[1, s, s + 1] = .8; P[1, s, s] = .2\nP[:, 3, 3] = 1\nR = np.array([-1., -1., -1., 0.])\npolicy = np.zeros(n, int)\nfor round_ in range(1, 10):\n    Pp = P[policy, np.arange(n)]\n    V = np.linalg.solve(np.eye(n) - gamma * Pp + np.diag([0, 0, 0, gamma]), R)\n    better = (R + gamma * P @ V).argmax(axis=0)\n    better[3] = 0\n    print(f\"round {round_}: plan {policy[:3]}, values {V.round(2)}\")\n    if (better == policy).all():\n        break\n    policy = better\nprint(\"best plan:\", [\"left\", \"right\"][policy[0]], \"in every state\")\n",
  "input": "",
  "out": "round 1: plan [0 0 0], values [-10. -10. -10.   0.]\nround 2: plan [0 0 1], values [-10.   -10.    -1.22   0.  ]\nround 3: plan [0 1 1], values [-10.    -2.29  -1.22   0.  ]\nround 4: plan [1 1 1], values [-3.23 -2.29 -1.22  0.  ]\nbest plan: right in every state"
 },
 {
  "id": "rl-qlearning",
  "group": "Optimisation and learning by doing",
  "name": "Q-learning: find the way out",
  "note": "The robot knows nothing at the start, not even the map.",
  "code": "import numpy as np\nworld = [\"S..#\", \".#..\", \"...G\"]\nH, W = 3, 4\nmoves = [(-1, 0), (1, 0), (0, -1), (0, 1)]\nQ = np.zeros((H, W, 4))\nrng = np.random.default_rng(0)\nlengths = []\nfor game in range(400):\n    s = (0, 0)\n    for step in range(100):\n        a = rng.integers(4) if rng.random() < .15 else Q[s].argmax()\n        n = (s[0] + moves[a][0], s[1] + moves[a][1])\n        if not (0 <= n[0] < H and 0 <= n[1] < W) or world[n[0]][n[1]] == \"#\":\n            n = s\n        r = 10 if world[n[0]][n[1]] == \"G\" else -1\n        Q[s][a] += .5 * (r + .9 * (0 if r == 10 else Q[n].max()) - Q[s][a])\n        s = n\n        if r == 10: break\n    lengths.append(step + 1)\nprint(\"steps in the first games:\", lengths[:5], \"- in the last:\", lengths[-5:])\nfor r in range(H):\n    print(\" \".join(world[r][c] if world[r][c] in \"#G\" else \"^v<>\"[Q[r, c].argmax()] for c in range(W)))\n",
  "input": "",
  "out": "steps in the first games: [48, 12, 19, 21, 17] - in the last: [5, 6, 6, 5, 5]\n> > v #\nv # v <\n> > > G"
 },
 {
  "id": "rl-sarsa",
  "group": "Optimisation and learning by doing",
  "name": "SARSA against Q-learning at a cliff",
  "note": "SARSA learns the safe way, Q-learning the short one.",
  "code": "import numpy as np\nH, W = 4, 8\nmoves = [(-1, 0), (1, 0), (0, -1), (0, 1)]\n\ndef train(sarsa, seed=0, eps=.1):\n    rng = np.random.default_rng(seed); Q = np.zeros((H, W, 4)); reward = []\n    pick = lambda s: rng.integers(4) if rng.random() < eps else rng.choice(np.flatnonzero(Q[s] == Q[s].max()))\n    for game in range(500):\n        s, total = (3, 0), 0; a = pick(s)\n        for _ in range(300):\n            n = (min(max(s[0] + moves[a][0], 0), H - 1), min(max(s[1] + moves[a][1], 0), W - 1)); r = -1; end = n == (3, W - 1)\n            if n[0] == 3 and 0 < n[1] < W - 1: r, n = -100, (3, 0)\n            b = pick(n); total += r\n            Q[s][a] += .5 * (r + (0 if end else Q[n][b] if sarsa else Q[n].max()) - Q[s][a]); s, a = n, b\n            if end: break\n        reward.append(total)\n    s, way = (3, 0), []\n    while s != (3, W - 1) and len(way) < 30:\n        a = Q[s].argmax(); s = (min(max(s[0] + moves[a][0], 0), H - 1), min(max(s[1] + moves[a][1], 0), W - 1)); way.append(\"^v<>\"[a])\n    return np.mean(reward[-200:]), \"\".join(way)\n\nfor name, k in ((\"SARSA\", True), (\"Q-learning\", False)):\n    m, way = train(k)\n    print(f\"{name:10} reward while learning {m:6.1f}, way {way}\")\n",
  "input": "",
  "out": "SARSA      reward while learning  -18.5, way ^^^>>>>>>>vvv\nQ-learning reward while learning  -28.8, way ^>>>>>>>v"
 },
 {
  "id": "rl-actor",
  "group": "Optimisation and learning by doing",
  "name": "Actor and critic",
  "note": "The actor plays, the critic says whether it was better than expected.",
  "code": "import numpy as np\nrng = np.random.default_rng(1)\nn, goal = 6, 5\ntheta, V = np.zeros((n, 2)), np.zeros(n)\nlengths = []\nfor game in range(300):\n    s = 0\n    for t in range(200):\n        p = np.exp(theta[s] - theta[s].max()); p /= p.sum()\n        a = rng.choice(2, p=p)\n        s2 = max(0, s + (1 if a else -1))\n        r = 0 if s2 == goal else -1\n        td = r + (0 if s2 == goal else V[s2]) - V[s]\n        V[s] += .2 * td\n        g = -p; g[a] += 1\n        theta[s] += .1 * td * g\n        s = s2\n        if s == goal: break\n    lengths.append(t + 1)\nprint(\"steps per game: first 10 games\", np.mean(lengths[:10]), \"- last 10 games\", np.mean(lengths[-10:]))\nprint(\"critic's values:\", V[:5].round(1))\n",
  "input": "",
  "out": "steps per game: first 10 games 13.3 - last 10 games 5.0\ncritic's values: [-4. -3. -2. -1. -0.]"
 },
 {
  "id": "ts-parts",
  "group": "Time series",
  "name": "Trend, season and rest",
  "note": "Take the airline passengers apart.",
  "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ny = pd.read_csv(\"airline.csv\")[\"passengers\"].astype(float)\ntrend = y.rolling(12).mean().rolling(2).mean().shift(-6)\nratio = y / trend\nseason = ratio.groupby(np.arange(len(y)) % 12).mean()\nrest = ratio / season.to_numpy()[np.arange(len(y)) % 12]\nfig, ax = plt.subplots(4, 1, figsize=(8, 6), sharex=True)\nfor a, (n, v) in zip(ax, {\"passengers\": y, \"trend\": trend, \"season\": pd.Series(season.to_numpy()[np.arange(len(y)) % 12]), \"rest\": rest}.items()):\n    a.plot(v); a.set_ylabel(n)\nplt.show()\nprint(\"strongest month:\", [\"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\", \"Jun\", \"Jul\", \"Aug\", \"Sep\", \"Oct\", \"Nov\", \"Dec\"][season.argmax()], f\"with {season.max():.2f} times the trend\")\n",
  "input": "",
  "out": "strongest month: Jul with 1.22 times the trend"
 },
 {
  "id": "ts-acf",
  "group": "Time series",
  "name": "Autocorrelation and differences",
  "note": "How is a month connected with the month k steps before?",
  "code": "import numpy as np\nimport pandas as pd\ny = pd.read_csv(\"airline.csv\")[\"passengers\"].to_numpy(float)\n\ndef acf(x, k):\n    x = x - x.mean()\n    return (x[k:] * x[:-k]).sum() / (x * x).sum()\n\nd = np.diff(np.log(y))\nprint(\"lag   series  after log and difference\")\nfor k in (1, 2, 3, 6, 12, 24):\n    print(f\"{k:3} {acf(y, k):8.2f} {acf(d, k):8.2f}\")\nprint(\"The trend disappears, the peak at 12 months stays.\")\n",
  "input": "",
  "out": "lag   series  after log and difference\n  1     0.95     0.20\n  2     0.88    -0.12\n  3     0.81    -0.15\n  6     0.68     0.03\n 12     0.76     0.84\n 24     0.53     0.74\nThe trend disappears, the peak at 12 months stays."
 },
 {
  "id": "ts-ar",
  "group": "Time series",
  "name": "An AR model by least squares",
  "note": "Next value = weights times the last values.",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\ny = np.zeros(400)\nfor t in range(2, 400):\n    y[t] = .6 * y[t - 1] + .3 * y[t - 2] + rng.normal()\nX = np.c_[y[1:-1], y[:-2]][:300]\ntarget = y[2:][:300]\nw = np.linalg.lstsq(X, target, rcond=None)[0]\nprint(\"true weights 0.6 and 0.3, found\", w.round(2))\ntest = np.c_[y[1:-1], y[:-2]][300:] @ w\nreal = y[2:][300:]\nprint(f\"error of the model {np.abs(real - test).mean():.2f}, of 'same as last time' {np.abs(real - y[1:-1][300:]).mean():.2f}\")\n",
  "input": "",
  "out": "true weights 0.6 and 0.3, found [0.62 0.27]\nerror of the model 0.74, of 'same as last time' 0.81"
 },
 {
  "id": "ts-arima",
  "group": "Time series",
  "name": "ARIMA with statsmodels",
  "note": "Loads one more package (about 8 MB) the first time.",
  "code": "import numpy as np\nimport pandas as pd\nfrom statsmodels.tsa.arima.model import ARIMA\ny = pd.read_csv(\"airline.csv\")[\"passengers\"].astype(float)\ntrain, test = np.log(y[:-24]), y[-24:]\nmodel = ARIMA(train, order=(1, 1, 1), seasonal_order=(0, 1, 1, 12)).fit()\nguess = np.exp(model.forecast(24))\nsame = y[-36:-24].to_numpy()\nprint(f\"ARIMA: average error {np.abs(guess.to_numpy() - test.to_numpy()).mean():.1f} thousand passengers\")\nprint(f\"'same as last year': {np.abs(np.tile(same, 2) - test.to_numpy()).mean():.1f}\")\n",
  "input": "",
  "out": "ARIMA: average error 36.3 thousand passengers\n'same as last year': 71.2"
 },
 {
  "id": "ts-fourier",
  "group": "Time series",
  "name": "Fourier analysis: find the period",
  "note": "Which waves are in the signal?",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\nt = np.arange(240)\ny = 3 * np.sin(2 * np.pi * t / 12) + 1.5 * np.sin(2 * np.pi * t / 30) + rng.normal(0, 1, 240)\npower = np.abs(np.fft.rfft(y - y.mean())) ** 2\nfreq = np.fft.rfftfreq(240)\nfor i in power.argsort()[::-1][:3]:\n    print(f\"period {1 / freq[i]:5.1f}  strength {power[i] / power.sum():.0%}\")\n",
  "input": "",
  "out": "period  12.0  strength 69%\nperiod  30.0  strength 16%\nperiod   7.7  strength 1%"
 },
 {
  "id": "ts-kalman",
  "group": "Time series",
  "name": "Kalman filter: a state-space model",
  "note": "Guess, measure, correct. Every GPS does it.",
  "code": "import numpy as np\nrng = np.random.default_rng(2)\ntrue = np.cumsum(rng.normal(0, .3, 100)) + 20\nseen = true + rng.normal(0, 2, 100)\nx, P, Q, R = seen[0], 1.0, .09, 4.0\nout = []\nfor z in seen:\n    P += Q\n    K = P / (P + R)\n    x += K * (z - x)\n    P *= 1 - K\n    out.append(x)\nprint(f\"error of the sensor {np.abs(seen - true).mean():.2f}, after the filter {np.abs(np.array(out) - true).mean():.2f}\")\nprint(f\"the filter trusts a new measurement with {K:.0%}\")\n",
  "input": "",
  "out": "error of the sensor 1.59, after the filter 0.42\nthe filter trusts a new measurement with 14%"
 },
 {
  "id": "nn-mcculloch",
  "group": "Neural networks from scratch",
  "name": "The McCulloch-Pitts neuron",
  "note": "1943: fixed weights and a limit. No learning yet.",
  "code": "def neuron(inputs, weights, limit):\n    return int(sum(i * w for i, w in zip(inputs, weights)) >= limit)\n\ngates = {\"AND\": ([1, 1], 2), \"OR\": ([1, 1], 1), \"NAND\": ([-1, -1], -1), \"NOR\": ([-1, -1], 0)}\nfor name, (w, limit) in gates.items():\n    print(f\"{name:4}\", [neuron((a, b), w, limit) for a in (0, 1) for b in (0, 1)], f\"weights {w}, limit {limit}\")\nxor = [neuron((neuron((a, b), [1, 1], 1), neuron((a, b), [-1, -1], -1)), [1, 1], 2) for a in (0, 1) for b in (0, 1)]\nprint(\"XOR \", xor, \"needs a second layer\")\n",
  "input": "",
  "out": "AND  [0, 0, 0, 1] weights [1, 1], limit 2\nOR   [0, 1, 1, 1] weights [1, 1], limit 1\nNAND [1, 1, 1, 0] weights [-1, -1], limit -1\nNOR  [1, 0, 0, 0] weights [-1, -1], limit 0\nXOR  [0, 1, 1, 0] needs a second layer"
 },
 {
  "id": "nn-activation",
  "group": "Neural networks from scratch",
  "name": "Activation functions and their slopes",
  "note": "Where the slope is 0, nothing is learned.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nx = np.linspace(-5, 5, 201)\nsig = 1 / (1 + np.exp(-x))\nf = {\"sigmoid\": (sig, sig * (1 - sig)), \"tanh\": (np.tanh(x), 1 - np.tanh(x) ** 2),\n     \"ReLU\": (np.maximum(0, x), (x > 0) * 1.0), \"leaky ReLU\": (np.where(x > 0, x, .1 * x), np.where(x > 0, 1, .1))}\nfig, ax = plt.subplots(1, 4, figsize=(12, 2.8))\nfor a, (name, (y, d)) in zip(ax, f.items()):\n    a.plot(x, y); a.plot(x, d, \"--\"); a.set_title(name)\n    print(f\"{name:10} largest slope {d.max():.2f}, slope at x = 5: {d[-1]:.4f}\")\nplt.show()\nz = np.array([2.0, 1.0, 0.1])\nprint(\"softmax of\", z, \"=\", (np.exp(z) / np.exp(z).sum()).round(3))\n",
  "input": "",
  "out": "sigmoid    largest slope 0.25, slope at x = 5: 0.0066\ntanh       largest slope 1.00, slope at x = 5: 0.0002\nReLU       largest slope 1.00, slope at x = 5: 1.0000\nleaky ReLU largest slope 1.00, slope at x = 5: 1.0000\nsoftmax of [2.  1.  0.1] = [0.659 0.242 0.099]"
 },
 {
  "id": "nn-xor",
  "group": "Neural networks from scratch",
  "name": "Backpropagation by hand: XOR",
  "note": "A network with one hidden layer in plain NumPy. RGPV list, experiment 3.",
  "code": "import numpy as np\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\ny = np.array([[0], [1], [1], [0]])\nrng = np.random.default_rng(3)\nW1, b1 = rng.normal(size=(2, 4)), np.zeros(4)\nW2, b2 = rng.normal(size=(4, 1)), np.zeros(1)\nsigmoid = lambda z: 1 / (1 + np.exp(-z))\nlr = 1.0\nfor epoch in range(5001):\n    h = sigmoid(X @ W1 + b1)              # forward\n    o = sigmoid(h @ W2 + b2)\n    d2 = (o - y) * o * (1 - o)            # backward: chain rule\n    d1 = d2 @ W2.T * h * (1 - h)\n    W2 -= lr * h.T @ d2; b2 -= lr * d2.sum(axis=0)\n    W1 -= lr * X.T @ d1; b1 -= lr * d1.sum(axis=0)\n    if epoch in (0, 1000, 5000):\n        print(f\"epoch {epoch:4}: error {((o - y) ** 2).mean():.4f}\")\nprint(o.round(2).ravel())\n",
  "input": "",
  "out": "epoch    0: error 0.2927\nepoch 1000: error 0.0015\nepoch 5000: error 0.0002\n[0.01 0.99 0.98 0.02]"
 },
 {
  "id": "nn-iris",
  "group": "Neural networks from scratch",
  "name": "A network by hand for the iris data",
  "note": "Softmax, cross-entropy and backpropagation. RGPV list, experiment 3.",
  "code": "import numpy as np\nfrom sklearn.datasets import load_iris\nfrom sklearn.metrics import accuracy_score\nfrom sklearn.model_selection import train_test_split\nX, y = load_iris(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmean, std = X_train.mean(axis=0), X_train.std(axis=0)\nX_train, X_test = (X_train - mean) / std, (X_test - mean) / std\nrng = np.random.default_rng(0)\nW1, b1 = rng.normal(0, .5, (4, 8)), np.zeros(8)\nW2, b2 = rng.normal(0, .5, (8, 3)), np.zeros(3)\nT = np.eye(3)[y_train]\n\ndef forward(X):\n    h = np.tanh(X @ W1 + b1)\n    s = h @ W2 + b2\n    e = np.exp(s - s.max(axis=1, keepdims=True))\n    return h, e / e.sum(axis=1, keepdims=True)\n\nfor epoch in range(401):\n    h, p = forward(X_train)\n    d2 = (p - T) / len(T)\n    d1 = d2 @ W2.T * (1 - h ** 2)\n    W2 -= .5 * h.T @ d2; b2 -= .5 * d2.sum(axis=0)\n    W1 -= .5 * X_train.T @ d1; b1 -= .5 * d1.sum(axis=0)\n    if epoch % 200 == 0:\n        print(f\"epoch {epoch}: loss {-np.log(p[T == 1]).mean():.3f}\")\nguess = forward(X_test)[1].argmax(axis=1)\nprint(f\"accuracy on new flowers: {accuracy_score(y_test, guess):.3f}\")\n",
  "input": "",
  "out": "epoch 0: loss 1.546\nepoch 200: loss 0.063\nepoch 400: loss 0.055\naccuracy on new flowers: 1.000"
 },
 {
  "id": "nn-gradcheck",
  "group": "Neural networks from scratch",
  "name": "Is my gradient right? Check it with numbers",
  "note": "Move one weight a little and compare. Every student should do it once.",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\nx, t, w = rng.normal(size=5), 1.0, rng.normal(size=5)\n\ndef loss(w):\n    p = 1 / (1 + np.exp(-w @ x))\n    return -(t * np.log(p) + (1 - t) * np.log(1 - p))\n\np = 1 / (1 + np.exp(-w @ x))\nformula = (p - t) * x\neps = 1e-6\nnumbers = np.array([(loss(w + eps * e) - loss(w - eps * e)) / (2 * eps) for e in np.eye(5)])\nprint(\"formula:\", formula.round(5))\nprint(\"numbers:\", numbers.round(5))\nprint(\"largest difference below 1e-8:\", bool(abs(formula - numbers).max() < 1e-8))\n",
  "input": "",
  "out": "formula: [-0.03178  0.0334  -0.1619  -0.02652  0.13541]\nnumbers: [-0.03178  0.0334  -0.1619  -0.02652  0.13541]\nlargest difference below 1e-8: True"
 },
 {
  "id": "nn-optimisers",
  "group": "Neural networks from scratch",
  "name": "GD, momentum, Nesterov, AdaGrad, RMSProp, Adam",
  "note": "Six walkers in the same long valley.",
  "code": "import numpy as np\ngrad = lambda p: np.array([p[0], 25 * p[1]])\nf = lambda p: .5 * p[0] ** 2 + 12.5 * p[1] ** 2\n\ndef walk(name, lr, steps=60):\n    p, m, v = np.array([-8., 2.]), np.zeros(2), np.zeros(2)\n    for t in range(1, steps + 1):\n        g = grad(p - lr * .9 * m if name == \"Nesterov\" else p)\n        if name == \"GD\": p = p - lr * g\n        elif name in (\"momentum\", \"Nesterov\"): m = .9 * m + g; p = p - lr * m\n        elif name == \"AdaGrad\": v += g * g; p = p - lr * g / (np.sqrt(v) + 1e-8)\n        elif name == \"RMSProp\": v = .9 * v + .1 * g * g; p = p - lr * g / (np.sqrt(v) + 1e-8)\n        elif name == \"Adam\":\n            m = .9 * m + .1 * g; v = .999 * v + .001 * g * g\n            p = p - lr * (m / (1 - .9 ** t)) / (np.sqrt(v / (1 - .999 ** t)) + 1e-8)\n    return p\n\nfor name, lr in ((\"GD\", .07), (\"momentum\", .02), (\"Nesterov\", .02), (\"AdaGrad\", 1.5), (\"RMSProp\", .3), (\"Adam\", .5)):\n    p = walk(name, lr)\n    print(f\"{name:9} after 60 steps at ({p[0]:6.3f}, {p[1]:6.3f}), height {f(p):.4f}\")\n",
  "input": "",
  "out": "GD        after 60 steps at (-0.103,  0.000), height 0.0053\nmomentum  after 60 steps at (-0.012,  0.064), height 0.0505\nNesterov  after 60 steps at (-0.063, -0.000), height 0.0020\nAdaGrad   after 60 steps at (-0.015,  0.000), height 0.0001\nRMSProp   after 60 steps at (-0.000,  0.003), height 0.0001\nAdam      after 60 steps at (-0.307,  0.045), height 0.0728"
 },
 {
  "id": "nn-init",
  "group": "Neural networks from scratch",
  "name": "Weights at the start, and vanishing gradients",
  "note": "What arrives after 20 layers?",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\nx = rng.normal(size=(500, 100))\nstarts = {\"0.01\": lambda: rng.normal(0, .01, (100, 100)), \"1\": lambda: rng.normal(0, 1, (100, 100)),\n          \"Xavier\": lambda: rng.normal(0, np.sqrt(1 / 100), (100, 100)), \"He\": lambda: rng.normal(0, np.sqrt(2 / 100), (100, 100))}\nfor act, f in ((\"tanh\", np.tanh), (\"ReLU\", lambda z: np.maximum(0, z))):\n    for name, start in starts.items():\n        h, spread = x, []\n        for layer in range(20):\n            h = f(h @ start()); spread.append(h.std())\n        print(f\"{act:4} start {name:6}: spread in layer 1 {spread[0]:.3g}, in layer 20 {spread[-1]:.3g}\")\n",
  "input": "",
  "out": "tanh start 0.01  : spread in layer 1 0.0987, in layer 20 8.83e-21\ntanh start 1     : spread in layer 1 0.96, in layer 20 0.958\ntanh start Xavier: spread in layer 1 0.623, in layer 20 0.16\ntanh start He    : spread in layer 1 0.719, in layer 20 0.554\nReLU start 0.01  : spread in layer 1 0.0589, in layer 20 6.95e-24\nReLU start 1     : spread in layer 1 5.8, in layer 20 5.06e+16\nReLU start Xavier: spread in layer 1 0.592, in layer 20 0.000746\nReLU start He    : spread in layer 1 0.82, in layer 20 1"
 },
 {
  "id": "nn-conv",
  "group": "Neural networks from scratch",
  "name": "Convolution by hand",
  "note": "Slide a small window over a picture: edges light up.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nimg = np.zeros((10, 10)); img[2:8, 3:7] = 1\n\ndef conv(img, k, stride=1, pad=0):\n    img = np.pad(img, pad)\n    n = (img.shape[0] - k.shape[0]) // stride + 1\n    return np.array([[(img[i * stride:i * stride + len(k), j * stride:j * stride + len(k)] * k).sum() for j in range(n)] for i in range(n)])\n\ndef pool(a, s=2):\n    return a[:len(a) // s * s, :len(a) // s * s].reshape(len(a) // s, s, -1, s).max(axis=(1, 3))\n\nvertical = np.array([[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]])\nedges = conv(img, vertical, pad=1)\nfig, ax = plt.subplots(1, 3, figsize=(8, 2.6))\nfor a, (t, v) in zip(ax, {\"picture\": img, \"vertical edges\": edges, \"after pooling\": pool(np.maximum(edges, 0))}.items()):\n    a.imshow(v, cmap=\"coolwarm\"); a.set_title(t)\nplt.show()\nprint(\"sizes:\", img.shape, \"->\", conv(img, vertical).shape, \"without padding,\", edges.shape, \"with,\", conv(img, vertical, 2).shape, \"with stride 2\")\n",
  "input": "",
  "out": "sizes: (10, 10) -> (8, 8) without padding, (10, 10) with, (4, 4) with stride 2"
 },
 {
  "id": "nn-dropout",
  "group": "Neural networks from scratch",
  "name": "Dropout and batch normalisation in numbers",
  "note": "What they do in training, and what in use.",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\nh = np.array([.5, 1.2, .3, 2., .9, 1.5])\nmask = rng.random(6) > .5\nprint(\"training:\", (h * mask / .5).round(2), \"- some are 0, the others are doubled\")\nprint(\"in use  :\", h, \"- nothing happens\")\nbatch = rng.normal(40, 12, (8, 2))\nmean, var = batch.mean(axis=0), batch.var(axis=0)\nout = (batch - mean) / np.sqrt(var + 1e-5)\nprint(\"batch norm: mean\", batch.mean(axis=0).round(1), \"->\", abs(out.mean(axis=0)).round(2), \"- spread\", batch.std(axis=0).round(1), \"->\", out.std(axis=0).round(2))\n",
  "input": "",
  "out": "training: [1.  0.  0.  0.  1.8 3. ] - some are 0, the others are doubled\nin use  : [0.5 1.2 0.3 2.  0.9 1.5] - nothing happens\nbatch norm: mean [34.2 41.3] -> [0. 0.] - spread [12.1 10.4] -> [1. 1.]"
 },
 {
  "id": "pt-autograd",
  "group": "PyTorch",
  "name": "PyTorch: tensors and automatic slopes",
  "note": "backward() calculates every derivative.",
  "code": "import torch\nx = torch.tensor(3.0, requires_grad=True)\ny = x ** 2 + 2 * x + 1\ny.backward()\nprint(\"y =\", y.item(), \"- dy/dx =\", x.grad.item(), \"- by hand 2x + 2 = 8\")\nW = torch.tensor([[1., 2.], [3., 4.]], requires_grad=True)\nv = torch.tensor([1., -1.])\nloss = ((W @ v) ** 2).sum()\nloss.backward()\nprint(W.grad)\n",
  "input": "",
  "out": "y = 16.0 - dy/dx = 8.0 - by hand 2x + 2 = 8\ntensor([[-2.,  2.],\n        [-2.,  2.]])"
 },
 {
  "id": "pt-line",
  "group": "PyTorch",
  "name": "PyTorch: the training loop",
  "note": "The five lines that every network needs. The tab Network shows the loss.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.linspace(0, 1, 50).reshape(-1, 1)\ny = 3 * X + 2 + torch.randn(50, 1) * .1\nmodel = nn.Linear(1, 1)\nloss_fn = nn.MSELoss()\noptimizer = torch.optim.SGD(model.parameters(), lr=0.5)\nfor epoch in range(200):\n    pred = model(X)\n    loss = loss_fn(pred, y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"y = {model.weight.item():.1f} x + {model.bias.item():.1f}\")\n",
  "input": "",
  "out": "y = 3.1 x + 2.0"
 },
 {
  "id": "pt-moons",
  "group": "PyTorch",
  "name": "PyTorch: a network for two moons",
  "note": "nn.Sequential, Adam and accuracy on new points.",
  "code": "import torch\nimport torch.nn as nn\nfrom sklearn.datasets import make_moons\ntorch.manual_seed(1)\nX, y = make_moons(400, noise=.15, random_state=0)\nX, y = torch.tensor(X, dtype=torch.float32), torch.tensor(y)\nnet = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 16), nn.ReLU(), nn.Linear(16, 2))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.02)\nfor epoch in range(150):\n    loss = nn.CrossEntropyLoss()(net(X[:300]), y[:300])\n    optimizer.zero_grad(); loss.backward(); optimizer.step()\nnet.eval()\nwith torch.no_grad():\n    right = (net(X[300:]).argmax(1) == y[300:]).float().mean().item()\nprint(f\"loss {loss.item():.2f}, accuracy on new points {right:.2f}\")\n",
  "input": "",
  "out": "loss 0.01, accuracy on new points 0.97"
 },
 {
  "id": "pt-cnn-digits",
  "group": "PyTorch",
  "name": "PyTorch: a CNN reads digits",
  "note": "Filters and feature maps are in the tab Network. RGPV deep learning list, digit recognition with CNN.",
  "code": "import torch\nimport torch.nn as nn\nfrom sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nfrom torch.utils.data import DataLoader, TensorDataset\ntorch.manual_seed(0)\nd = load_digits()\nX = torch.tensor(d.images / 16, dtype=torch.float32).unsqueeze(1)\ny = torch.tensor(d.target)\ntrain, test = train_test_split(range(len(y)), test_size=.2, random_state=0)\n\nclass CNN(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.conv1 = nn.Conv2d(1, 8, 3, padding=1)\n        self.conv2 = nn.Conv2d(8, 16, 3, padding=1)\n        self.pool = nn.MaxPool2d(2)\n        self.out = nn.Linear(16 * 2 * 2, 10)\n    def forward(self, x):\n        x = self.pool(torch.relu(self.conv1(x)))\n        x = self.pool(torch.relu(self.conv2(x)))\n        return self.out(x.flatten(1))\n\nnet = CNN()\noptimizer = torch.optim.Adam(net.parameters(), lr=0.01)\nfor epoch in range(6):\n    for xb, yb in DataLoader(TensorDataset(X[train], y[train]), batch_size=64, shuffle=True):\n        loss = nn.CrossEntropyLoss()(net(xb), yb)\n        optimizer.zero_grad(); loss.backward(); optimizer.step()\nnet.eval()\nwith torch.no_grad():\n    accuracy = (net(X[test]).argmax(1) == y[test]).float().mean().item()\nprint(sum(p.numel() for p in net.parameters()), \"weights\")\nprint(f\"accuracy on {len(test)} new digits: {accuracy:.2f}\")\n",
  "input": "",
  "out": "1898 weights\naccuracy on 360 new digits: 0.94"
 },
 {
  "id": "pt-regularise",
  "group": "PyTorch",
  "name": "PyTorch: dropout, weight decay, early stopping",
  "note": "Few rows and a large network: what helps against learning by heart?",
  "code": "import copy\nimport torch\nimport torch.nn as nn\nfrom sklearn.datasets import make_moons\nX, y = make_moons(500, noise=.35, random_state=3)\nX, y = torch.tensor(X, dtype=torch.float32), torch.tensor(y)\ntr, va, te = slice(0, 60), slice(60, 200), slice(200, 500)\n\ndef train(drop=0., decay=0., stop=False):\n    torch.manual_seed(0)\n    net = nn.Sequential(nn.Linear(2, 64), nn.ReLU(), nn.Dropout(drop), nn.Linear(64, 64), nn.ReLU(), nn.Dropout(drop), nn.Linear(64, 2))\n    opt = torch.optim.Adam(net.parameters(), lr=.01, weight_decay=decay)\n    best, keep, wait = 9, None, 0\n    for epoch in range(300):\n        net.train()\n        loss = nn.CrossEntropyLoss()(net(X[tr]), y[tr]); opt.zero_grad(); loss.backward(); opt.step()\n        net.eval()\n        if stop:\n            v = nn.CrossEntropyLoss()(net(X[va]), y[va]).item()\n            if v < best: best, keep, wait = v, copy.deepcopy(net.state_dict()), 0\n            else: wait += 1\n            if wait == 30: net.load_state_dict(keep); break\n    acc = lambda s: (net(X[s]).argmax(1) == y[s]).float().mean().item()\n    return epoch + 1, nn.CrossEntropyLoss()(net(X[te]), y[te]).item(), acc(tr), acc(te)\n\nfor name, k in ((\"nothing\", {}), (\"dropout\", dict(drop=.4)), (\"weight decay\", dict(decay=.02)), (\"early stopping\", dict(stop=True))):\n    e, l, a, b = train(**k)\n    print(f\"{name:14} {e:3} rounds, training {a:.2f}, new points {b:.2f}, loss on new points {l:.2f}\")\n",
  "input": "",
  "out": "nothing        300 rounds, training 1.00, new points 0.83, loss on new points 4.23\ndropout        300 rounds, training 0.97, new points 0.84, loss on new points 3.08\nweight decay   300 rounds, training 0.95, new points 0.84, loss on new points 0.39\nearly stopping  34 rounds, training 0.90, new points 0.84, loss on new points 0.36"
 },
 {
  "id": "pt-vanish",
  "group": "PyTorch",
  "name": "PyTorch: gradients that vanish",
  "note": "Six layers with sigmoid. Look at the gradients in the tab Network, then replace Sigmoid by ReLU.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 10)\ny = (X[:, 0] * X[:, 1] > 0).long()\nlayers = []\nfor i in range(6):\n    layers += [nn.Linear(10 if i == 0 else 20, 20), nn.Sigmoid()]\nnet = nn.Sequential(*layers, nn.Linear(20, 2))\nopt = torch.optim.SGD(net.parameters(), lr=.1)\nfor epoch in range(100):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    opt.zero_grad(); loss.backward(); opt.step()\n    if epoch == 0:\n        first, last = net[0].weight.grad.abs().mean().item(), net[-1].weight.grad.abs().mean().item()\nprint(f\"first round: gradient in the first layer {first:.0e}, in the last layer {last:.0e}\")\nprint(f\"The last layer gets {last / first:,.0f} times as much.\")\nprint(f\"loss after 100 rounds {loss.item():.2f} (0.69 is guessing)\")\n",
  "input": "",
  "out": "first round: gradient in the first layer 4e-08, in the last layer 8e-02\nThe last layer gets 2,173,685 times as much.\nloss after 100 rounds 0.69 (0.69 is guessing)"
 },
 {
  "id": "pt-rnn-sine",
  "group": "PyTorch",
  "name": "PyTorch: an RNN continues a wave",
  "note": "Hidden state, a window of 20 values, the next one is asked.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nt = torch.arange(0, 300) * .2\nwave = torch.sin(t)\nX = torch.stack([wave[i:i + 20] for i in range(260)]).unsqueeze(-1)\ny = wave[20:280].unsqueeze(-1)\n\nclass Net(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.rnn = nn.RNN(1, 16, batch_first=True)\n        self.out = nn.Linear(16, 1)\n    def forward(self, x):\n        h, last = self.rnn(x)\n        return self.out(h[:, -1])\n\nnet = Net()\nopt = torch.optim.Adam(net.parameters(), lr=.01)\nfor epoch in range(120):\n    loss = nn.MSELoss()(net(X[:200]), y[:200])\n    opt.zero_grad(); loss.backward(); opt.step()\nprint(f\"squared error on the 200 known values {loss.item():.4f}, on 60 new ones {nn.MSELoss()(net(X[200:]), y[200:]).item():.4f}\")\nprint(f\"squared error if it always said 0: {(y[200:] ** 2).mean().item():.4f}\")\n",
  "input": "",
  "out": "squared error on the 200 known values 0.0002, on 60 new ones 0.0002\nsquared error if it always said 0: 0.5168"
 },
 {
  "id": "pt-lstm-air",
  "group": "PyTorch",
  "name": "PyTorch: airline passengers with an LSTM",
  "note": "12 months in, the next month out. RGPV deep learning list, airline passengers.",
  "code": "import numpy as np\nimport pandas as pd\nimport torch\nimport torch.nn as nn\nimport matplotlib.pyplot as plt\ntorch.manual_seed(2)\ny = pd.read_csv(\"airline.csv\")[\"passengers\"].to_numpy(np.float32)\nz = np.diff(np.log(y)) * 8\nX = torch.tensor(np.stack([z[i:i + 12] for i in range(len(z) - 12)]), dtype=torch.float32).unsqueeze(-1)\nT = torch.tensor(z[12:], dtype=torch.float32).unsqueeze(-1)\ncut = len(X) - 24\n\nclass Net(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.lstm = nn.LSTM(1, 24, batch_first=True)\n        self.out = nn.Linear(24, 1)\n    def forward(self, x):\n        return self.out(self.lstm(x)[0][:, -1])\n\nnet = Net()\nopt = torch.optim.Adam(net.parameters(), lr=.02)\nfor epoch in range(150):\n    loss = nn.MSELoss()(net(X[:cut]), T[:cut])\n    opt.zero_grad(); loss.backward(); opt.step()\nwith torch.no_grad():\n    step = net(X[cut:]).numpy().ravel() / 8\nguess = y[-25:-1] * np.exp(step)\nlstm, naive = abs(guess - y[-24:]).mean(), abs(y[-25:-1] - y[-24:]).mean()\nplt.plot(y[-24:], label=\"real\"); plt.plot(guess, \"--\", label=\"LSTM\"); plt.legend(); plt.show()\nprint(f\"average error of the LSTM: {lstm:.0f} thousand passengers\")\nprint(f\"average error of 'same as last month': {naive:.0f}\")\n",
  "input": "",
  "out": "average error of the LSTM: 13 thousand passengers\naverage error of 'same as last month': 44"
 },
 {
  "id": "pt-gates",
  "group": "PyTorch",
  "name": "PyTorch: does the first word still reach the end?",
  "note": "The slope from the last output back to the first input, for RNN and LSTM.",
  "code": "import torch\nimport torch.nn as nn\n\ndef reach(net, length):\n    x = torch.randn(1, length, 1, requires_grad=True)\n    out, state = net(x)\n    out[:, -1].sum().backward()\n    return x.grad[0, 0].abs().item()\n\ntorch.manual_seed(0)\nrnn, lstm, open_lstm = nn.RNN(1, 16, batch_first=True), nn.LSTM(1, 16, batch_first=True), nn.LSTM(1, 16, batch_first=True)\nwith torch.no_grad():\n    open_lstm.bias_ih_l0[16:32] = 4.0      # the forget gate starts open\nprint(\"steps      RNN      LSTM  LSTM, forget gate open\")\nfor n in (5, 20, 60):\n    print(f\"{n:5} {reach(rnn, n):9.1e} {reach(lstm, n):9.1e} {reach(open_lstm, n):9.1e}\")\n",
  "input": "",
  "out": "steps      RNN      LSTM  LSTM, forget gate open\n    5   3.8e-02   5.1e-04   9.9e-02\n   20   1.1e-06   4.5e-06   8.5e-03\n   60   9.6e-16   3.5e-13   6.7e-02"
 },
 {
  "id": "pt-attention",
  "group": "PyTorch",
  "name": "PyTorch: attention with numbers you can follow",
  "note": "Query, key, value. The table is in the tab Network.",
  "code": "import torch\nimport torch.nn.functional as F\nwords = [\"the\", \"animal\", \"was\", \"tired\"]\nQ = torch.tensor([[1., 0.], [0., 2.], [1., 1.], [0., 3.]])\nK = torch.tensor([[1., 0.], [0., 3.], [1., 0.], [0., 1.]])\nV = torch.tensor([[1., 0.], [10., 1.], [2., 0.], [5., 5.]])\nscore = Q @ K.T / 2 ** .5\nweight = F.softmax(score, dim=-1)\nout = weight @ V\nfor w, row in zip(words, weight):\n    print(f\"{w:7} looks at\", {k: round(v, 2) for k, v in zip(words, row.tolist())})\nprint(out)\nprint(\"same as the library:\", torch.allclose(out, F.scaled_dot_product_attention(Q, K, V), atol=1e-6))\n",
  "input": "",
  "out": "the     looks at {'the': 0.33, 'animal': 0.17, 'was': 0.33, 'tired': 0.17}\nanimal  looks at {'the': 0.01, 'animal': 0.92, 'was': 0.01, 'tired': 0.05}\nwas     looks at {'the': 0.14, 'animal': 0.58, 'was': 0.14, 'tired': 0.14}\ntired   looks at {'the': 0.0, 'animal': 0.98, 'was': 0.0, 'tired': 0.01}\ntensor([[3.4814, 0.9907],\n        [9.5038, 1.1909],\n        [6.9072, 1.2812],\n        [9.9006, 1.0531]])\nsame as the library: True"
 },
 {
  "id": "pt-transformer",
  "group": "PyTorch",
  "name": "PyTorch: a small transformer sorts numbers",
  "note": "Attention, feed-forward, residuals, positions: a GPT in 40 lines.",
  "code": "import torch\nimport torch.nn as nn\nimport torch.nn.functional as F\ntorch.manual_seed(0)\nN, V, D = 5, 8, 32\n\nclass Block(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.q, self.k, self.v = nn.Linear(D, D), nn.Linear(D, D), nn.Linear(D, D)\n        self.n1, self.n2 = nn.LayerNorm(D), nn.LayerNorm(D)\n        self.ff = nn.Sequential(nn.Linear(D, 64), nn.ReLU(), nn.Linear(64, D))\n    def forward(self, x):\n        h = self.n1(x)\n        x = x + F.scaled_dot_product_attention(self.q(h), self.k(h), self.v(h), is_causal=True)\n        return x + self.ff(self.n2(x))\n\nclass GPT(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.word, self.place = nn.Embedding(V + 1, D), nn.Embedding(2 * N + 1, D)\n        self.blocks = nn.Sequential(Block(), Block())\n        self.out = nn.Linear(D, V)\n    def forward(self, s):\n        return self.out(self.blocks(self.word(s) + self.place(torch.arange(s.shape[1]))))\n\nnet = GPT()\nopt = torch.optim.Adam(net.parameters(), lr=.005)\nfor step in range(300):\n    x = torch.randint(0, V, (64, N)); y = torch.sort(x, 1).values\n    s = torch.cat([x, torch.full((64, 1), V), y], 1)\n    p = net(s[:, :-1])[:, N:]\n    loss = F.cross_entropy(p.reshape(-1, V), y.reshape(-1))\n    opt.zero_grad(); loss.backward(); opt.step()\ns = torch.tensor([[5, 1, 7, 1, 3, V]])\nfor i in range(N):\n    s = torch.cat([s, net(s)[:, -1:].argmax(-1)], 1)\nprint(\"5 1 7 1 3 sorted:\", *s[0, N + 1:].tolist())\n",
  "input": "",
  "out": "5 1 7 1 3 sorted: 1 1 3 5 7"
 },
 {
  "id": "pt-transfer",
  "group": "PyTorch",
  "name": "PyTorch: transfer learning",
  "note": "Learn digits 0 to 4 with many rows, then 5 to 9 with only 8 pictures each.",
  "code": "import torch\nimport torch.nn as nn\nfrom sklearn.datasets import load_digits\ntorch.manual_seed(0)\nd = load_digits()\nX, y = torch.tensor(d.data / 16, dtype=torch.float32), torch.tensor(d.target)\n\ndef fit(net, params, X, y, steps):\n    opt = torch.optim.Adam(params, lr=.01)\n    for _ in range(steps):\n        loss = nn.CrossEntropyLoss()(net(X), y); opt.zero_grad(); loss.backward(); opt.step()\n\nold = y < 5\nbody, head = nn.Sequential(nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 32), nn.ReLU()), nn.Linear(32, 5)\nfit(nn.Sequential(body, head), list(body.parameters()) + list(head.parameters()), X[old], y[old], 120)\nfew = torch.cat([torch.arange(len(y))[y == c][:8] for c in range(5, 10)])\nrest = torch.ones(len(y)).bool(); rest[few] = False; rest = rest & (y >= 5)\nnew_head = nn.Linear(32, 5)\nfit(nn.Sequential(body, new_head), new_head.parameters(), X[few], y[few] - 5, 200)\na = (nn.Sequential(body, new_head)(X[rest]).argmax(1) == y[rest] - 5).float().mean().item()\nprint(f\"40 pictures, only the last layer is new: {a:.2f} of {int(rest.float().sum().item())} right (0.20 is guessing)\")\n",
  "input": "",
  "out": "40 pictures, only the last layer is new: 0.49 of 856 right (0.20 is guessing)"
 },
 {
  "id": "pt-bugs",
  "group": "PyTorch",
  "name": "PyTorch: one network, three silent mistakes",
  "note": "It runs without any error message. Read the tab Honest?, then repair it.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 4)\ny = (X[:, 0] + X[:, 1] > 0).long()\nnet = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Dropout(.5), nn.Linear(16, 2), nn.Softmax(dim=1))\nopt = torch.optim.SGD(net.parameters(), lr=.05)\nfor epoch in range(60):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    loss.backward()\n    opt.step()\nprint(\"It runs. But is it right?\")\n",
  "input": "",
  "out": "It runs. But is it right?"
 },
 {
  "id": "ke-first",
  "group": "Keras",
  "name": "Keras: the first network",
  "note": "Sequential, compile, fit, evaluate.",
  "code": "from tensorflow import keras\nfrom tensorflow.keras import layers\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nkeras.utils.set_random_seed(0)\nX, y = load_iris(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\ns = StandardScaler().fit(X_train)\nmodel = keras.Sequential([keras.Input(shape=(4,)), layers.Dense(16, activation=\"relu\"), layers.Dense(3, activation=\"softmax\")])\nmodel.compile(optimizer=keras.optimizers.Adam(0.01), loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])\nmodel.summary()\nmodel.fit(s.transform(X_train), y_train, epochs=60, batch_size=16, verbose=0)\nloss, accuracy = model.evaluate(s.transform(X_test), y_test, verbose=0)\nprint(f\"loss {loss:.2f}, accuracy on new flowers {accuracy:.2f}\")\n",
  "input": "",
  "out": "Model: \"sequential\"\nLayer (type)                      Output Shape            Param #\n=================================================================\ndense (Dense)                     (None, 16)                   80\ndense_1 (Dense)                   (None, 3)                    51\n=================================================================\nTotal params: 131\nloss 0.05, accuracy on new flowers 0.97"
 },
 {
  "id": "ke-diabetes",
  "group": "Keras",
  "name": "Keras: sequential and functional, diabetes detection",
  "note": "The same network written in two ways. RGPV deep learning list, diabetes detection.",
  "code": "import pandas as pd\nfrom tensorflow import keras\nfrom tensorflow.keras import layers\nfrom sklearn.metrics import recall_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"patients.csv\")\nX, y = df.drop(columns=\"ill\").to_numpy(), df[\"ill\"].to_numpy()\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\ns = StandardScaler().fit(X_train)\nX_train, X_test = s.transform(X_train), s.transform(X_test)\n\ndef sequential():\n    return keras.Sequential([keras.Input(shape=(4,)), layers.Dense(12, activation=\"relu\"), layers.Dense(1, activation=\"sigmoid\")])\n\ndef functional():\n    i = keras.Input(shape=(4,))\n    h = layers.Dense(12, activation=\"relu\")(i)\n    o = layers.Dense(1, activation=\"sigmoid\")(layers.Concatenate()([h, i]))\n    return keras.Model(i, o)\n\nfor build in (sequential, functional):\n    keras.utils.set_random_seed(1)\n    model = build()\n    model.compile(optimizer=keras.optimizers.Adam(0.01), loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\n    model.fit(X_train, y_train, epochs=30, verbose=0)\n    p = model.predict(X_test, verbose=0).ravel()\n    print(f\"{build.__name__:10} {model.count_params()} weights, found of the ill people: {recall_score(y_test, p > .5):.2f}, with the limit 0.2: {recall_score(y_test, p > .2):.2f}\")\n",
  "input": "",
  "out": "sequential 73 weights, found of the ill people: 0.06, with the limit 0.2: 0.41\nfunctional 77 weights, found of the ill people: 0.06, with the limit 0.2: 0.41"
 },
 {
  "id": "ke-churn",
  "group": "Keras",
  "name": "Keras: which customers will leave?",
  "note": "Text and numbers, a rare class. RGPV deep learning list, customer churn.",
  "code": "import pandas as pd\nfrom tensorflow import keras\nfrom tensorflow.keras import layers\nfrom sklearn.metrics import confusion_matrix\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"churn.csv\")\nX, y = df.drop(columns=\"left\"), df[\"left\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\ns = StandardScaler().fit(X_train)\nkeras.utils.set_random_seed(0)\nmodel = keras.Sequential([keras.Input(shape=(5,)), layers.Dense(16, activation=\"relu\"), layers.Dropout(.2), layers.Dense(1, activation=\"sigmoid\")])\nmodel.compile(optimizer=keras.optimizers.Adam(.01), loss=\"binary_crossentropy\", metrics=[\"accuracy\"])\nstop = keras.callbacks.EarlyStopping(monitor=\"val_loss\", patience=8, restore_best_weights=True)\nh = model.fit(s.transform(X_train), y_train, epochs=80, validation_split=.2, verbose=0, callbacks=[stop])\np = model.predict(s.transform(X_test), verbose=0).ravel()\nprint(\"stopped after\", len(h.history[\"loss\"]), \"of 80 rounds\")\nfor limit in (.5, .25):\n    print(\"limit\", limit, \"\\n\", confusion_matrix(y_test, p > limit))\n",
  "input": "",
  "out": "stopped after 12 of 80 rounds\nlimit 0.5 \n [[105   0]\n [ 20   0]]\nlimit 0.25 \n [[85 20]\n [11  9]]"
 },
 {
  "id": "ke-wine",
  "group": "Keras",
  "name": "Keras: several classes, the wine data",
  "note": "One-hot answers and softmax. RGPV deep learning list, multiclass wine classification.",
  "code": "from tensorflow import keras\nfrom tensorflow.keras import layers\nfrom sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nX, y = load_wine(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\ns = StandardScaler().fit(X_train)\nT = keras.utils.to_categorical(y_train)\nprint(\"first answers:\", y_train[:3], \"->\", T[:3].astype(int).tolist())\nkeras.utils.set_random_seed(0)\nmodel = keras.Sequential([keras.Input(shape=(13,)), layers.Dense(16, activation=\"relu\"), layers.Dense(3, activation=\"softmax\")])\nmodel.compile(optimizer=keras.optimizers.Adam(.01), loss=\"categorical_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(s.transform(X_train), T, epochs=40, verbose=0)\n_, a = model.evaluate(s.transform(X_test), keras.utils.to_categorical(y_test), verbose=0)\nprint(f\"accuracy on new wines {a:.2f}\")\n",
  "input": "",
  "out": "first answers: [0 1 1] -> [[1, 0, 0], [0, 1, 0], [0, 1, 0]]\naccuracy on new wines 1.00"
 },
 {
  "id": "ke-cnn",
  "group": "Keras",
  "name": "Keras: classify pictures with a CNN",
  "note": "Circles, squares, triangles and crosses, drawn by the program. RGPV deep learning list, image classification with CNN.",
  "code": "import numpy as np\nfrom tensorflow import keras\nfrom tensorflow.keras import layers\nrng = np.random.default_rng(0)\ny_, x_ = np.mgrid[:16, :16]\n\ndef draw(kind):\n    cx, cy, r = rng.uniform(5, 11), rng.uniform(5, 11), rng.uniform(2.5, 4.5)\n    dx, dy = x_ - cx, y_ - cy\n    shape = [np.hypot(dx, dy) < r, (abs(dx) < r * .85) & (abs(dy) < r * .85), (dy < r * .8) & (dy > -r + 1.8 * abs(dx)), (np.minimum(abs(dx), abs(dy)) < 1) & (np.maximum(abs(dx), abs(dy)) < r)][kind]\n    return np.clip(shape + rng.normal(0, .15, (16, 16)), 0, 1)\n\ny = rng.integers(0, 4, 700)\nX = np.stack([draw(k) for k in y])[..., None]\nkeras.utils.set_random_seed(0)\nmodel = keras.Sequential([keras.Input(shape=(16, 16, 1)),\n    layers.Conv2D(8, 3, activation=\"relu\", padding=\"same\"), layers.MaxPooling2D(),\n    layers.Conv2D(16, 3, activation=\"relu\", padding=\"same\"), layers.MaxPooling2D(),\n    layers.Flatten(), layers.Dense(4, activation=\"softmax\")])\nmodel.compile(optimizer=keras.optimizers.Adam(.01), loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(X[:550], y[:550], epochs=8, verbose=0)\nprint(f\"{model.count_params()} weights, accuracy on 150 new pictures {model.evaluate(X[550:], y[550:], verbose=0)[1]:.2f}\")\n",
  "input": "",
  "out": "2276 weights, accuracy on 150 new pictures 0.97"
 },
 {
  "id": "ke-lstm",
  "group": "Keras",
  "name": "Keras: airline passengers with RNN and LSTM",
  "note": "RGPV deep learning list, airline passengers.",
  "code": "import numpy as np\nimport pandas as pd\nfrom tensorflow import keras\nfrom tensorflow.keras import layers\ny = pd.read_csv(\"airline.csv\")[\"passengers\"].to_numpy(float)\nz = np.diff(np.log(y)) * 8\nX = np.stack([z[i:i + 12] for i in range(len(z) - 12)])[..., None]\nT, cut = z[12:], len(z) - 12 - 24\nfor layer in (layers.SimpleRNN, layers.LSTM):\n    keras.utils.set_random_seed(3)\n    model = keras.Sequential([keras.Input(shape=(12, 1)), layer(20), layers.Dense(1)])\n    model.compile(optimizer=keras.optimizers.Adam(.02), loss=\"mse\")\n    model.fit(X[:cut], T[:cut], epochs=40, batch_size=32, verbose=0)\n    guess = y[-25:-1] * np.exp(model.predict(X[cut:], verbose=0).ravel() / 8)\n    print(f\"{layer.__name__:9} average error {abs(guess - y[-24:]).mean():.0f} thousand passengers\")\nprint(f\"same as last month: {abs(y[-25:-1] - y[-24:]).mean():.0f}\")\n",
  "input": "",
  "out": "SimpleRNN average error 16 thousand passengers\nLSTM      average error 17 thousand passengers\nsame as last month: 44"
 },
 {
  "id": "ke-face",
  "group": "Keras",
  "name": "Find a face in a picture",
  "note": "A window slides over the picture and a small network says face or not. RGPV deep learning list, face detection.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom tensorflow import keras\nfrom tensorflow.keras import layers\nrng = np.random.default_rng(1)\n\ndef face():\n    f = np.full((12, 12), .8); f[3:5, 2:4] = f[3:5, 8:10] = .1; f[8:9, 3:9] = .2; f[5:7, 5:7] = .6\n    return np.clip(f + rng.normal(0, .1, f.shape), 0, 1)\n\nother = lambda: np.clip(np.repeat(np.repeat(rng.random((3, 3)), 4, 0), 4, 1) + rng.normal(0, .1, (12, 12)), 0, 1)\ny = np.arange(600) % 2\nX = np.stack([face() if k else (np.roll(face(), rng.integers(2, 9), rng.integers(2)) if i % 4 == 0 else other()) for i, k in enumerate(y)])\nkeras.utils.set_random_seed(0)\nnet = keras.Sequential([keras.Input(shape=(12, 12, 1)), layers.Conv2D(6, 3, activation=\"relu\"), layers.MaxPooling2D(), layers.Flatten(), layers.Dense(1, activation=\"sigmoid\")])\nnet.compile(optimizer=keras.optimizers.Adam(.01), loss=\"binary_crossentropy\")\nnet.fit(X[..., None], y, epochs=8, verbose=0)\nphoto = np.clip(rng.normal(.4, .15, (48, 64)), 0, 1); photo[20:32, 37:49] = face()\nspots = [(r, c) for r in range(37) for c in range(53)]\np = net.predict(np.stack([photo[r:r + 12, c:c + 12] for r, c in spots])[..., None], verbose=0).ravel()\nr, c = spots[p.argmax()]\nplt.imshow(photo, cmap=\"gray\", vmin=0, vmax=1); plt.gca().add_patch(plt.Rectangle((c - .5, r - .5), 12, 12, fill=False, ec=\"red\", lw=2)); plt.show()\nprint(f\"{len(spots)} places tried, the face is at row 20, column 37\")\nprint(f\"found at row {r}, column {c}\")\n",
  "input": "",
  "out": "1961 places tried, the face is at row 20, column 37\nfound at row 20, column 37"
 },
 {
  "id": "cv-face",
  "group": "Keras",
  "name": "OpenCV: find faces in a photo",
  "note": "The drawn faces are only a start. Press \"Add a file\", choose a photo and write its name into the program. The photo stays in this browser. RGPV deep learning list, face detection.",
  "code": "import cv2, os\nimport matplotlib.pyplot as plt\nimport numpy as np\n\ndef drawn():\n    \"\"\"A simple face, only light and shadow, twice in one picture\"\"\"\n    p = np.full((260, 420), 120, np.uint8)\n    for x, y, s in [(110, 130, 1.0), (310, 120, .75)]:\n        def oval(dx, dy, w, h, c): cv2.ellipse(p, (int(x + dx * s), int(y + dy * s)), (int(w * s), int(h * s)), 0, 0, 360, c, -1)\n        oval(0, -14, 72, 94, 45); oval(0, 6, 58, 78, 200)\n        for d in (-24, 24):\n            oval(d, -22, 15, 5, 80); oval(d, -9, 13, 7, 70); oval(d, 22, 14, 10, 220)\n        oval(0, 6, 7, 22, 225); oval(0, 24, 10, 4, 130); oval(0, 46, 22, 6, 90)\n    return cv2.GaussianBlur(p, (9, 9), 0)\n\nname = \"photo.jpg\"      # your own photo: press \"Add a file\" and write its name here\ngrey = cv2.imread(name, cv2.IMREAD_GRAYSCALE) if os.path.exists(name) else drawn()\nfinder = cv2.CascadeClassifier(cv2.data.haarcascades + \"haarcascade_frontalface_default.xml\")\nfaces = finder.detectMultiScale(grey, scaleFactor=1.05, minNeighbors=3)\nprint(len(faces), \"faces found\")\nfor x, y, w, h in faces:\n    print(f\"at column {x}, row {y}, size {w}\")\n    cv2.rectangle(grey, (int(x), int(y)), (int(x + w), int(y + h)), 255, 3)\nplt.imshow(grey, cmap=\"gray\")\nplt.axis(\"off\")\nplt.show()\n",
  "input": "",
  "out": "2 faces found\nat column 250, row 64, size 121\nat column 31, row 56, size 161"
 },
 {
  "id": "ke-music",
  "group": "Keras",
  "name": "Rock or lullaby? Classify sound",
  "note": "Spectrum of short tones made by the program. RGPV deep learning list, music genre classification.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom tensorflow import keras\nfrom tensorflow.keras import layers\nrng = np.random.default_rng(0)\nrate, t = 4000, np.arange(4000) / 4000\ngenres = [\"lullaby\", \"rock\", \"march\"]\n\ndef song(g):\n    base = rng.uniform(180, 330)\n    if g == 0: s = np.sin(2 * np.pi * base * t) * (.6 + .4 * np.sin(2 * np.pi * rng.uniform(.8, 1.5) * t))\n    elif g == 1: s = np.sign(np.sin(2 * np.pi * base * t)) + .7 * np.sign(np.sin(3 * np.pi * base * t))\n    else: s = np.sin(2 * np.pi * base * 1.5 * t) * (np.sin(2 * np.pi * rng.uniform(3.6, 4.4) * t) > 0)\n    return s / abs(s).max() + rng.normal(0, .2, len(t))\n\ndef spectrum(s, n=200):\n    frames = s.reshape(-1, n) * np.hanning(n)\n    return np.log1p(abs(np.fft.rfft(frames, axis=1))[:, :48])\n\ny = rng.integers(0, 3, 240)\nX = np.stack([spectrum(song(g)) for g in y]) / 4\nfig, ax = plt.subplots(1, 3, figsize=(10, 2.6))\nfor a, g in zip(ax, range(3)): a.imshow(X[y == g][0].T, origin=\"lower\", aspect=\"auto\"); a.set_title(genres[g])\nplt.show()\nkeras.utils.set_random_seed(0)\nm = keras.Sequential([keras.Input(shape=X.shape[1:] + (1,)), layers.Conv2D(6, 3, activation=\"relu\"), layers.MaxPooling2D(3), layers.Flatten(), layers.Dense(3, activation=\"softmax\")])\nm.compile(optimizer=keras.optimizers.Adam(.01), loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])\nm.fit(X[:180, ..., None], y[:180], epochs=6, verbose=0)\nprint(f\"accuracy on 60 new songs {m.evaluate(X[180:, ..., None], y[180:], verbose=0)[1]:.2f}\")\n",
  "input": "",
  "out": "accuracy on 60 new songs 0.93"
 },
 {
  "id": "ae-compress",
  "group": "Autoencoders and generative models",
  "name": "Autoencoder: compress digits",
  "note": "64 numbers through a gap of 8, and back. RGPV deep learning list, compression with encoder and decoder.",
  "code": "import matplotlib.pyplot as plt\nimport torch\nimport torch.nn as nn\nfrom sklearn.datasets import load_digits\nfrom sklearn.decomposition import PCA\ntorch.manual_seed(0)\nX = torch.tensor(load_digits().data / 16, dtype=torch.float32)\nencoder = nn.Sequential(nn.Linear(64, 32), nn.ReLU(), nn.Linear(32, 8))\ndecoder = nn.Sequential(nn.Linear(8, 32), nn.ReLU(), nn.Linear(32, 64))\nnet = nn.Sequential(encoder, decoder)\nopt = torch.optim.Adam(net.parameters(), lr=.01)\nfor epoch in range(250):\n    loss = nn.MSELoss()(net(X[:1400]), X[:1400])\n    opt.zero_grad(); loss.backward(); opt.step()\nback = net(X[1400:]).detach()\nfig, ax = plt.subplots(2, 8, figsize=(9, 2.4))\nfor i in range(8):\n    for r, v in enumerate((X[1400 + i], back[i])): ax[r, i].imshow(v.reshape(8, 8).numpy(), cmap=\"gray_r\"); ax[r, i].axis(\"off\")\nplt.show()\np = PCA(8).fit(X[:1400].numpy())\npca = ((p.inverse_transform(p.transform(X[1400:].numpy())) - X[1400:].numpy()) ** 2).mean()\nprint(f\"error of the autoencoder with 8 numbers: {nn.MSELoss()(back, X[1400:]).item():.3f}\")\nprint(f\"PCA with 8 numbers has the error {pca:.3f}. A linear autoencoder finds the same space.\")\n",
  "input": "",
  "out": "error of the autoencoder with 8 numbers: 0.023\nPCA with 8 numbers has the error 0.025. A linear autoencoder finds the same space."
 },
 {
  "id": "ae-denoise",
  "group": "Autoencoders and generative models",
  "name": "Denoising autoencoder",
  "note": "Noisy digits go in, clean ones are wanted.",
  "code": "import matplotlib.pyplot as plt\nimport torch\nimport torch.nn as nn\nfrom sklearn.datasets import load_digits\ntorch.manual_seed(0)\nX = torch.tensor(load_digits().data / 16, dtype=torch.float32)\nnoisy = (X + .35 * torch.randn(*X.shape)).clamp(0, 1)\nnet = nn.Sequential(nn.Linear(64, 48), nn.ReLU(), nn.Linear(48, 64), nn.Sigmoid())\nopt = torch.optim.Adam(net.parameters(), lr=.01)\nfor epoch in range(200):\n    loss = nn.MSELoss()(net(noisy[:1400]), X[:1400])\n    opt.zero_grad(); loss.backward(); opt.step()\nclean = net(noisy[1400:]).detach()\nfig, ax = plt.subplots(2, 8, figsize=(9, 2.4))\nfor i in range(8):\n    for r, v in enumerate((noisy[1400 + i], clean[i])): ax[r, i].imshow(v.reshape(8, 8).numpy(), cmap=\"gray_r\"); ax[r, i].axis(\"off\")\nplt.show()\nmse = nn.MSELoss()\nprint(f\"error of the noisy digits {mse(noisy[1400:], X[1400:]).item():.3f}, after the network {mse(clean, X[1400:]).item():.3f}\")\n",
  "input": "",
  "out": "error of the noisy digits 0.068, after the network 0.028"
 },
 {
  "id": "vae",
  "group": "Autoencoders and generative models",
  "name": "Variational autoencoder: new digits",
  "note": "Mean and spread instead of a point, then sample.",
  "code": "import matplotlib.pyplot as plt\nimport torch\nimport torch.nn as nn\nfrom sklearn.datasets import load_digits\ntorch.manual_seed(1)\nX = torch.tensor(load_digits().data / 16, dtype=torch.float32)\n\nclass VAE(nn.Module):\n    def __init__(self, k=4):\n        super().__init__()\n        self.enc = nn.Sequential(nn.Linear(64, 48), nn.ReLU())\n        self.mean, self.logvar = nn.Linear(48, k), nn.Linear(48, k)\n        self.dec = nn.Sequential(nn.Linear(k, 48), nn.ReLU(), nn.Linear(48, 64), nn.Sigmoid())\n    def forward(self, x):\n        h = self.enc(x)\n        m, v = self.mean(h), self.logvar(h)\n        z = m + torch.exp(v / 2) * torch.randn(*m.shape)\n        return self.dec(z), m, v\n\nnet = VAE()\nopt = torch.optim.Adam(net.parameters(), lr=.005)\nstart = None\nfor epoch in range(300):\n    out, m, v = net(X)\n    rebuild = ((out - X) ** 2).sum(1).mean()\n    kl = (-.5 * (1 + v - m ** 2 - torch.exp(v))).sum(1).mean()\n    loss = rebuild + .1 * kl\n    start = start or loss.item()\n    opt.zero_grad(); loss.backward(); opt.step()\nnew = net.dec(torch.randn(8, 4)).detach()\nfig, ax = plt.subplots(1, 8, figsize=(9, 1.3))\nfor a, v in zip(ax, new): a.imshow(v.reshape(8, 8).numpy(), cmap=\"gray_r\"); a.axis(\"off\")\nplt.show()\nprint(f\"loss at the start {start:.1f}, at the end {loss.item():.1f}\")\n",
  "input": "",
  "out": "loss at the start 12.4, at the end 2.6"
 },
 {
  "id": "gan",
  "group": "Autoencoders and generative models",
  "name": "GAN: the forger and the detective",
  "note": "One network makes numbers, the other must find the fakes.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nreal = lambda n: 4 + 1.25 * torch.randn(n, 1)\nG = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 1))\nD = nn.Sequential(nn.Linear(1, 24), nn.LeakyReLU(.2), nn.Linear(24, 1))\nog, od = torch.optim.Adam(G.parameters(), lr=.002, betas=(.5, .999)), torch.optim.Adam(D.parameters(), lr=.004, betas=(.5, .999))\nbce, one, zero = nn.BCEWithLogitsLoss(), torch.ones(64, 1), torch.zeros(64, 1)\nbefore = G(torch.randn(2000, 4)).mean().item()\nfor step in range(1500):\n    fake = G(torch.randn(64, 4))\n    d = bce(D(real(64)), one) + bce(D(fake.detach()), zero)\n    od.zero_grad(); d.backward(); od.step()\n    g = bce(D(fake), one)\n    og.zero_grad(); g.backward(); og.step()\nafter = G(torch.randn(2000, 4))\nprint(\"real numbers: mean 4.00, spread 1.25\")\nprint(f\"forged numbers: mean {before:.2f} before the training, {after.mean().item():.2f} after it, spread {after.std().item():.2f}\")\n",
  "input": "",
  "out": "real numbers: mean 4.00, spread 1.25\nforged numbers: mean 0.37 before the training, 4.07 after it, spread 1.59"
 },
 {
  "id": "rbm",
  "group": "Autoencoders and generative models",
  "name": "Restricted Boltzmann machine with Gibbs sampling",
  "note": "Contrastive divergence in plain NumPy.",
  "code": "import numpy as np\nrng = np.random.default_rng(0)\npatterns = np.array([[1, 1, 1, 0, 0, 0], [0, 0, 0, 1, 1, 1], [1, 1, 0, 0, 0, 0], [0, 0, 0, 0, 1, 1]])\nX = patterns[rng.integers(0, 4, 400)].astype(float)\nW, a, b = rng.normal(0, .1, (6, 2)), np.zeros(6), np.zeros(2)\nsig = lambda z: 1 / (1 + np.exp(-z))\nsample = lambda p: (rng.random(p.shape) < p).astype(float)\nfor epoch in range(300):\n    ph = sig(X @ W + b)\n    v = sample(sig(sample(ph) @ W.T + a))\n    pv = sig(v @ W + b)\n    W += .1 * (X.T @ ph - v.T @ pv) / len(X)\n    a += .1 * (X - v).mean(axis=0); b += .1 * (ph - pv).mean(axis=0)\nprint(\"hidden units for each pattern:\\n\", sig(patterns @ W + b).round(1))\nv = np.array([[1, 0, 1, 0, 0, 0.]])\nfor _ in range(3): v = sample(sig(sample(sig(v @ W + b)) @ W.T + a))\nprint(\"a damaged pattern 1 0 1 0 0 0 becomes likely:\", sig(sig(np.array([[1, 0, 1, 0, 0, 0.]]) @ W + b) @ W.T + a).round(1)[0])\n",
  "input": "",
  "out": "hidden units for each pattern:\n [[1. 0.]\n [0. 1.]\n [1. 0.]\n [0. 1.]]\na damaged pattern 1 0 1 0 0 0 becomes likely: [0.9 0.9 0.4 0.1 0.1 0.1]"
 },
 {
  "id": "markov",
  "group": "Autoencoders and generative models",
  "name": "Markov chain: the weather after many days",
  "note": "Tomorrow depends only on today.",
  "code": "import numpy as np\nstates = [\"sun\", \"cloud\", \"rain\"]\nP = np.array([[.7, .2, .1], [.3, .4, .3], [.2, .4, .4]])\np = np.array([1., 0, 0])\nfor day in range(1, 31):\n    p = p @ P\n    if day in (1, 2, 5, 30):\n        print(f\"day {day:2}:\", dict(zip(states, p.round(3).tolist())))\nvalues, vectors = np.linalg.eig(P.T)\ns = np.real(vectors[:, np.argmax(values.real)]); print(\"steady state from the eigenvector:\", (s / s.sum()).round(3))\n",
  "input": "",
  "out": "day  1: {'sun': 0.7, 'cloud': 0.2, 'rain': 0.1}\nday  2: {'sun': 0.57, 'cloud': 0.26, 'rain': 0.17}\nday  5: {'sun': 0.472, 'cloud': 0.303, 'rain': 0.225}\nday 30: {'sun': 0.462, 'cloud': 0.308, 'rain': 0.231}\nsteady state from the eigenvector: [0.462 0.308 0.231]"
 },
 {
  "id": "ar-model",
  "group": "Autoencoders and generative models",
  "name": "An autoregressive model draws digits pixel by pixel",
  "note": "Each pixel is guessed from the ones before it. The idea of NADE, MADE, PixelRNN and GPT.",
  "code": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import load_digits\nfrom sklearn.linear_model import LogisticRegression\nd = load_digits()\nX = (d.data[d.target == 0] > 7).astype(int)\nrng = np.random.default_rng(0)\nmodels = []\nfor i in range(64):\n    y = X[:, i]\n    models.append(y.mean() if i == 0 or y.min() == y.max() or min(y.sum(), len(y) - y.sum()) < 3 else LogisticRegression(C=.1).fit(X[:, :i], y))\nnew = np.zeros((8, 64), int)\nfor i, m in enumerate(models):\n    p = np.full(8, m) if np.isscalar(m) else m.predict_proba(new[:, :i])[:, 1]\n    new[:, i] = rng.random(8) < p\nfig, ax = plt.subplots(1, 8, figsize=(9, 1.3))\nfor a, v in zip(ax, new): a.imshow(v.reshape(8, 8), cmap=\"gray_r\"); a.axis(\"off\")\nplt.show()\nprint(\"dark pixels in real zeros:\", X.sum(axis=1).mean().round(1), \"- in new ones:\", new.sum(axis=1).mean().round(1))\n",
  "input": "",
  "out": "dark pixels in real zeros: 21.2 - in new ones: 18.8"
 },
 {
  "id": "nl-regex",
  "group": "Text: words and sentences",
  "name": "Regular expressions: find dates, numbers and mails",
  "note": "The oldest tool of language processing.",
  "code": "import re\ntext = \"Exam on 12-05-2026 at 10:30, room 204. Write to office@college.ac.in or call 0761-2601234. Fee Rs 1,500.\"\nprint(\"dates \", re.findall(r\"\\b\\d{2}-\\d{2}-\\d{4}\\b\", text))\nprint(\"times \", re.findall(r\"\\b\\d{1,2}:\\d{2}\\b\", text))\nprint(\"mails \", re.findall(r\"[\\w.]+@[\\w.]+\\w\", text))\nprint(\"phones\", re.findall(r\"\\b\\d{3,5}-\\d{6,8}\\b\", text))\nprint(\"money \", re.findall(r\"Rs\\s?([\\d,]+)\", text))\nprint(re.sub(r\"\\d\", \"#\", text))\n",
  "input": "",
  "out": "dates  ['12-05-2026']\ntimes  ['10:30']\nmails  ['office@college.ac.in']\nphones ['0761-2601234']\nmoney  ['1,500']\nExam on ##-##-#### at ##:##, room ###. Write to office@college.ac.in or call ####-#######. Fee Rs #,###."
 },
 {
  "id": "nl-tokens",
  "group": "Text: words and sentences",
  "name": "Split a text into sentences and words",
  "note": "Harder than it looks: Dr., don't, 3.5.",
  "code": "import re\ntext = \"Dr. Rao didn't come. He paid Rs. 3.5 lakh! Is that true?\"\nprint(\"split():  \", text.split())\nprint(\"sentences:\", re.split(r\"(?<=[.!?])(?<!Dr\\.)(?<!Rs\\.)\\s+\", text))\nword = r\"\\d+(?:\\.\\d+)?|(?:Dr|Rs)\\.|\\w+(?=n't)|n't|\\w+|[^\\w\\s]\"\nprint(\"words:    \", re.findall(word, text))\n",
  "input": "",
  "out": "split():   ['Dr.', 'Rao', \"didn't\", 'come.', 'He', 'paid', 'Rs.', '3.5', 'lakh!', 'Is', 'that', 'true?']\nsentences: [\"Dr. Rao didn't come.\", 'He paid Rs. 3.5 lakh!', 'Is that true?']\nwords:     ['Dr.', 'Rao', 'did', \"n't\", 'come', '.', 'He', 'paid', 'Rs.', '3.5', 'lakh', '!', 'Is', 'that', 'true', '?']"
 },
 {
  "id": "nl-clean",
  "group": "Text: words and sentences",
  "name": "Lower case, stop words, stems and lemmas",
  "note": "How many different words are left?",
  "code": "import re\nfrom nltk.stem import PorterStemmer\ntext = \"The runners were running quickly. A runner runs, and the studies study how they studied running.\"\nstop = {\"the\", \"a\", \"an\", \"and\", \"were\", \"was\", \"how\", \"they\", \"is\", \"are\", \"of\", \"to\"}\nwords = re.findall(r\"[a-z]+\", text.lower())\ncontent = [w for w in words if w not in stop]\nstem = PorterStemmer().stem\nlemma = {\"runners\": \"runner\", \"running\": \"run\", \"runs\": \"run\", \"studies\": \"study\", \"studied\": \"study\"}\nprint(\"words  \", len(set(words)), sorted(set(words)))\nprint(\"content\", len(set(content)), sorted(set(content)))\nprint(\"stems  \", len({stem(w) for w in content}), sorted({stem(w) for w in content}))\nprint(\"lemmas \", len({lemma.get(w, w) for w in content}), sorted({lemma.get(w, w) for w in content}))\n",
  "input": "",
  "out": "words   14 ['a', 'and', 'how', 'quickly', 'runner', 'runners', 'running', 'runs', 'studied', 'studies', 'study', 'the', 'they', 'were']\ncontent 8 ['quickly', 'runner', 'runners', 'running', 'runs', 'studied', 'studies', 'study']\nstems   4 ['quickli', 'run', 'runner', 'studi']\nlemmas  4 ['quickly', 'run', 'runner', 'study']"
 },
 {
  "id": "nl-morph",
  "group": "Text: words and sentences",
  "name": "Morphology: a small machine for English and Hindi endings",
  "note": "Root and ending, number and gender. Finite-state rules.",
  "code": "rules_en = [(\"ies\", \"y\", \"plural\"), (\"sses\", \"ss\", \"plural\"), (\"s\", \"\", \"plural\"), (\"ing\", \"\", \"going on\"), (\"ed\", \"\", \"past\")]\nroots_en = {\"cat\", \"city\", \"glass\", \"play\", \"walk\"}\nrules_hi = [(\"ियाँ\", \"ी\", \"feminine, plural\"), (\"े\", \"ा\", \"masculine, plural\"), (\"ा\", \"ा\", \"masculine, singular\"), (\"ी\", \"ी\", \"feminine, singular\")]\nroots_hi = {\"लड़का\", \"लड़की\", \"नदी\", \"कमरा\"}\n\ndef parse(word, rules, roots):\n    if word in roots and rules is rules_en:\n        return word, \"root\"\n    for end, put, meaning in rules:\n        if word.endswith(end) and word[:len(word) - len(end)] + put in roots:\n            return word[:len(word) - len(end)] + put, meaning\n    return word, \"unknown\"\n\nfor w in (\"cities\", \"cats\", \"glasses\", \"playing\", \"walked\", \"blorks\"):\n    print(f\"{w:8} ->\", *parse(w, rules_en, roots_en), sep=\"  \")\nfor w in (\"लड़के\", \"लड़कियाँ\", \"नदियाँ\", \"कमरा\"):\n    print(w, \"->\", *parse(w, rules_hi, roots_hi), sep=\"  \")\n",
  "input": "",
  "out": "cities   ->  city  plural\ncats     ->  cat  plural\nglasses  ->  glass  plural\nplaying  ->  play  going on\nwalked   ->  walk  past\nblorks   ->  blorks  unknown\nलड़के  ->  लड़का  masculine, plural\nलड़कियाँ  ->  लड़की  feminine, plural\nनदियाँ  ->  नदी  feminine, plural\nकमरा  ->  कमरा  masculine, singular"
 },
 {
  "id": "nl-bow",
  "group": "Text: words and sentences",
  "name": "Bag of words",
  "note": "A text becomes a row of numbers. The order is lost.",
  "code": "from sklearn.feature_extraction.text import CountVectorizer\nimport pandas as pd\ntexts = [\"the dog bites the man\", \"the man bites the dog\", \"the cat sleeps\"]\nv = CountVectorizer()\nX = v.fit_transform(texts)\nprint(pd.DataFrame(X.toarray(), columns=v.get_feature_names_out()))\nprint(\"sentences 1 and 2 look the same:\", bool((X[0] != X[1]).nnz == 0))\nprint(CountVectorizer(ngram_range=(2, 2)).fit(texts[:2]).get_feature_names_out())\n",
  "input": "",
  "out": "   bites  cat  dog  man  sleeps  the\n0      1    0    1    1       0    2\n1      1    0    1    1       0    2\n2      0    1    0    0       1    1\nsentences 1 and 2 look the same: True\n['bites the' 'dog bites' 'man bites' 'the dog' 'the man']"
 },
 {
  "id": "nl-tfidf",
  "group": "Text: words and sentences",
  "name": "TF-IDF by hand, and a small search engine",
  "note": "Rare words say more than common ones.",
  "code": "import math\ndocs = {\"d1\": \"machine learning learns from data\", \"d2\": \"deep learning is machine learning with deep networks\", \"d3\": \"a database stores data in tables\"}\nwords = {d: t.split() for d, t in docs.items()}\ndf = lambda w: sum(w in t for t in words.values())\nidf = lambda w: math.log(len(docs) / df(w)) if df(w) else 0\nvector = lambda t: {w: t.count(w) / len(t) * idf(w) for w in set(t)}\nD = {d: vector(t) for d, t in words.items()}\nfor d, v in D.items():\n    print(d, {w: round(x, 3) for w, x in sorted(v.items(), key=lambda p: (-p[1], p[0]))[:3]})\n\ndef cosine(a, b):\n    dot = sum(x * b.get(w, 0) for w, x in a.items())\n    size = math.hypot(*a.values()) * math.hypot(*b.values())\n    return dot / size if size else 0\n\nq = vector(\"deep machine learning\".split())\nprint(\"query 'deep machine learning':\", {d: round(cosine(q, v), 3) for d, v in D.items()})\n",
  "input": "",
  "out": "d1 {'from': 0.22, 'learns': 0.22, 'data': 0.081}\nd2 {'deep': 0.275, 'is': 0.137, 'networks': 0.137}\nd3 {'a': 0.183, 'database': 0.183, 'in': 0.183}\nquery 'deep machine learning': {'d1': 0.156, 'd2': 0.77, 'd3': 0.0}"
 },
 {
  "id": "nl-ngram",
  "group": "Language models",
  "name": "A bigram model with smoothing and perplexity",
  "note": "How likely is a sentence?",
  "code": "import math\nfrom collections import Counter\ncorpus = [\"<s> i am sam </s>\", \"<s> sam i am </s>\", \"<s> i do not like green eggs and ham </s>\"]\none, two = Counter(), Counter()\nfor line in corpus:\n    w = line.split()\n    one.update(w[:-1]); two.update(zip(w, w[1:]))\nV = len(set(\" \".join(corpus).split()) - {\"<s>\"})\nraw = lambda a, b: two[a, b] / one[a] if one[a] else 0\nlaplace = lambda a, b: (two[a, b] + 1) / (one[a] + V)\nprint(\"P(i | <s>) =\", round(raw(\"<s>\", \"i\"), 3), \"- P(am | i) =\", round(raw(\"i\", \"am\"), 3), \"- P(sam | am) =\", round(raw(\"am\", \"sam\"), 3))\nfor s in (\"<s> i am sam </s>\", \"<s> sam am green </s>\"):\n    w = s.split(); pairs = list(zip(w, w[1:]))\n    p, q = math.prod(raw(*x) for x in pairs), math.prod(laplace(*x) for x in pairs)\n    print(f\"{s}: without smoothing {p:.4f}, Laplace {q:.6f}, perplexity {q ** (-1 / len(pairs)):.1f}\")\n",
  "input": "",
  "out": "P(i | <s>) = 0.667 - P(am | i) = 0.667 - P(sam | am) = 0.5\n<s> i am sam </s>: without smoothing 0.1111, Laplace 0.001087, perplexity 5.5\n<s> sam am green </s>: without smoothing 0.0000, Laplace 0.000070, perplexity 10.9"
 },
 {
  "id": "nl-backoff",
  "group": "Language models",
  "name": "Backoff, interpolation and unknown words",
  "note": "What if a pair has never been seen?",
  "code": "from collections import Counter\ntrain = \"the cat sat on the mat the dog sat on the rug the cat saw the dog\".split()\nseen_once = {w for w, n in Counter(train).items() if n == 1}\nprint(\"rare words become <unk>:\", sorted(seen_once))\ntext = [w if w not in {\"rug\"} else \"<unk>\" for w in train]\nuni, bi, N = Counter(text), Counter(zip(text, text[1:])), len(text)\n\ndef backoff(a, b):\n    return bi[a, b] / uni[a] if bi[a, b] else 0.4 * uni[b] / N\n\ndef mix(a, b, l=.7):\n    return l * (bi[a, b] / uni[a] if uni[a] else 0) + (1 - l) * uni[b] / N\n\nfor a, b in ((\"the\", \"cat\"), (\"cat\", \"dog\"), (\"on\", \"tiger\")):\n    c = b if b in uni else \"<unk>\"\n    print(f\"P({b} | {a}): backoff {backoff(a, c):.3f}, mixed {mix(a, c):.3f}\", \"(unknown word)\" if c != b else \"\")\n",
  "input": "",
  "out": "rare words become <unk>: ['mat', 'rug', 'saw']\nP(cat | the): backoff 0.333, mixed 0.269 \nP(dog | cat): backoff 0.047, mixed 0.035 \nP(tiger | on): backoff 0.024, mixed 0.018 (unknown word)"
 },
 {
  "id": "nl-generate",
  "group": "Language models",
  "name": "Text from an n-gram model",
  "note": "Always the next word from what came after the last ones. A tiny ancestor of ChatGPT.",
  "code": "import random\nfrom collections import defaultdict\nimport pandas as pd\nrandom.seed(4)\nfollow = defaultdict(list)\nfor t in pd.read_csv(\"reviews.csv\")[\"text\"]:\n    w = [\"<s>\", \"<s>\"] + t.split() + [\"</s>\"]\n    for a, b, c in zip(w, w[1:], w[2:]):\n        follow[a, b].append(c)\nfor _ in range(5):\n    a, b, out = \"<s>\", \"<s>\", []\n    while b != \"</s>\" and len(out) < 15:\n        a, b = b, random.choice(follow[a, b])\n        out.append(b)\n    print(\" \".join(out[:-1]))\n",
  "input": "",
  "out": "i liked the music\nthe book was excellent\nthe room was lovely\nthe ending and the battery\nthe room was really good"
 },
 {
  "id": "nl-entropy",
  "group": "Language models",
  "name": "Entropy of letters and words",
  "note": "How many bits does one letter need?",
  "code": "import math\nfrom collections import Counter\n\ndef entropy(items):\n    n = Counter(items); total = sum(n.values())\n    return 0 - sum(c / total * math.log2(c / total) for c in n.values())\n\nfor name, s in ((\"one letter only\", \"aaaaaaaa\"), (\"fair coin\", \"HTHTTHHT\"), (\"English\", \"the quick brown fox jumps over the lazy dog and runs into the forest\")):\n    print(f\"{name:16} {entropy(s):.3f} bits for each letter\")\ns = \"to be or not to be that is the question\"\npairs = entropy(list(zip(s, s[1:])))\nprint(f\"letter {entropy(s[:-1]):.2f} bits, letter after a known letter {pairs - entropy(s[:-1]):.2f} bits\")\n",
  "input": "",
  "out": "one letter only  0.000 bits for each letter\nfair coin        1.000 bits for each letter\nEnglish          4.248 bits for each letter\nletter 3.25 bits, letter after a known letter 1.43 bits"
 },
 {
  "id": "nl-bpe",
  "group": "Language models",
  "name": "Byte pair encoding: how GPT cuts words",
  "note": "The most common pair becomes a new piece, again and again.",
  "code": "from collections import Counter\nwords = {\"low\": 5, \"lower\": 2, \"newest\": 6, \"widest\": 3}\nsplit = {w: list(w) + [\"_\"] for w in words}\nrules = []\nfor step in range(8):\n    pairs = Counter()\n    for w, n in words.items():\n        for p in zip(split[w], split[w][1:]):\n            pairs[p] += n\n    best = max(pairs, key=lambda p: (pairs[p], p))\n    rules.append(best)\n    for w, s in split.items():\n        i, new = 0, []\n        while i < len(s):\n            if tuple(s[i:i + 2]) == best: new.append(s[i] + s[i + 1]); i += 2\n            else: new.append(s[i]); i += 1\n        split[w] = new\n    print(f\"{step + 1}. {best[0]} + {best[1]}  ({pairs[best]} times)\")\nprint(split)\ns = list(\"lowest\") + [\"_\"]\nfor a, b in rules:\n    i = 0\n    while i < len(s) - 1:\n        if (s[i], s[i + 1]) == (a, b): s[i:i + 2] = [a + b]\n        else: i += 1\nprint(\"a new word, lowest:\", s)\n",
  "input": "",
  "out": "1. t + _  (9 times)\n2. s + t_  (9 times)\n3. e + st_  (9 times)\n4. o + w  (7 times)\n5. l + ow  (7 times)\n6. w + est_  (6 times)\n7. n + e  (6 times)\n8. ne + west_  (6 times)\n{'low': ['low', '_'], 'lower': ['low', 'e', 'r', '_'], 'newest': ['newest_'], 'widest': ['w', 'i', 'd', 'est_']}\na new word, lowest: ['low', 'est_']"
 },
 {
  "id": "nl-edit",
  "group": "Spelling and tagging",
  "name": "Edit distance",
  "note": "How many changes from one word to the other? With the way back.",
  "code": "def edit(a, b):\n    D = [[i + j if i * j == 0 else 0 for j in range(len(b) + 1)] for i in range(len(a) + 1)]\n    for i in range(1, len(a) + 1):\n        for j in range(1, len(b) + 1):\n            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))\n    i, j, steps = len(a), len(b), []\n    while i or j:\n        if i and j and D[i][j] == D[i - 1][j - 1] + (a[i - 1] != b[j - 1]):\n            if a[i - 1] != b[j - 1]: steps.append(f\"{a[i - 1]}->{b[j - 1]}\")\n            i, j = i - 1, j - 1\n        elif i and D[i][j] == D[i - 1][j] + 1: steps.append(f\"delete {a[i - 1]}\"); i -= 1\n        else: steps.append(f\"insert {b[j - 1]}\"); j -= 1\n    return D, steps[::-1]\n\nD, steps = edit(\"intention\", \"execution\")\nprint(f\"distance {D[-1][-1]}: {', '.join(steps)}\")\nprint(\"kitten -> sitting:\", edit(\"kitten\", \"sitting\")[0][-1][-1])\n",
  "input": "",
  "out": "distance 5: i->e, n->x, t->e, e->c, n->u\nkitten -> sitting: 3"
 },
 {
  "id": "nl-spell",
  "group": "Spelling and tagging",
  "name": "Correct spelling with Bayes",
  "note": "Likely word times likely slip.",
  "code": "import re\nfrom collections import Counter\nbig = \"\"\"the exam starts at ten and the student must bring the card the teacher will check the answer of each student\nthe student writes the answer and the teacher reads the answer their answer is right there is a chair in the exam room\nplease write the name on the first page and check the spelling of each word before the end of the exam\"\"\".lower()\ncount = Counter(re.findall(r\"\\w+\", big))\nN = sum(count.values())\nletters = \"abcdefghijklmnopqrstuvwxyz\"\n\ndef one_change(w):\n    cut = [(w[:i], w[i:]) for i in range(len(w) + 1)]\n    return ({a + b[1:] for a, b in cut if b} | {a + b[1] + b[0] + b[2:] for a, b in cut if len(b) > 1}\n            | {a + c + b[1:] for a, b in cut if b for c in letters} | {a + c + b for a, b in cut for c in letters})\n\ndef correct(w):\n    if w in count:\n        return w\n    near = {c: count[c] / N * .9 for c in one_change(w) if c in count}\n    if not near:\n        near = {c: count[c] / N * .1 for d in one_change(w) for c in one_change(d) if c in count}\n    return max(sorted(near), key=near.get) if near else w\n\nfor w in (\"studnet\", \"anser\", \"techer\", \"exm\", \"speling\", \"zebra\"):\n    print(f\"{w:8} -> {correct(w)}\")\n",
  "input": "",
  "out": "studnet  -> student\nanser    -> answer\ntecher   -> teacher\nexm      -> exam\nspeling  -> spelling\nzebra    -> zebra"
 },
 {
  "id": "nl-tag-rule",
  "group": "Spelling and tagging",
  "name": "Part of speech with rules, corrected by Brill's idea",
  "note": "First guess, then repair the most common mistakes. TBL.",
  "code": "lexicon = {\"the\": \"DET\", \"a\": \"DET\", \"can\": \"VERB\", \"fish\": \"NOUN\", \"race\": \"NOUN\", \"to\": \"TO\", \"is\": \"VERB\", \"expected\": \"VERB\", \"he\": \"PRON\", \"was\": \"VERB\", \"old\": \"ADJ\", \"tomorrow\": \"NOUN\"}\n\ndef first(w):\n    if w in lexicon: return lexicon[w]\n    if w.endswith(\"ing\") or w.endswith(\"ed\"): return \"VERB\"\n    if w.endswith(\"ly\"): return \"ADV\"\n    return \"NOUN\"\n\nrules = [(\"NOUN\", \"VERB\", \"TO\"), (\"VERB\", \"NOUN\", \"DET\")]   # change from, to, if the word before has this tag\nfor s in (\"he is expected to race tomorrow\", \"the can was old\", \"he was quickly walking to the race\"):\n    w = s.split()\n    t = [first(x) for x in w]\n    old = t[:]\n    for a, b, before in rules:\n        for i in range(1, len(t)):\n            if t[i] == a and t[i - 1] == before: t[i] = b\n    print(\" \".join(f\"{x}/{y}\" + (f\"(was {o})\" if o != y else \"\") for x, y, o in zip(w, t, old)))\n",
  "input": "",
  "out": "he/PRON is/VERB expected/VERB to/TO race/VERB(was NOUN) tomorrow/NOUN\nthe/DET can/NOUN(was VERB) was/VERB old/ADJ\nhe/PRON was/VERB quickly/ADV walking/VERB to/TO the/DET race/NOUN"
 },
 {
  "id": "nl-viterbi",
  "group": "Spelling and tagging",
  "name": "HMM tagging with the Viterbi algorithm",
  "note": "The best way through all tags, not the best tag for each word.",
  "code": "import numpy as np\ntags = [\"NOUN\", \"VERB\", \"DET\"]\nstart = np.array([.3, .1, .6])\ntrans = np.array([[.2, .6, .2], [.3, .1, .6], [.9, .05, .05]])\nemit = {\"the\": [0, 0, .9], \"fish\": [.3, .3, 0], \"can\": [.1, .5, 0], \"swim\": [.05, .4, 0]}\nwords = \"the fish can swim\".split()\nV, back = [start * emit[words[0]]], []\nfor w in words[1:]:\n    step = V[-1][:, None] * trans\n    back.append(step.argmax(axis=0))\n    V.append(step.max(axis=0) * emit[w])\nfor w, v in zip(words, V):\n    print(f\"{w:5}\", {t: float(f'{x:.2g}') for t, x in zip(tags, v)})\npath = [int(V[-1].argmax())]\nfor b in reversed(back):\n    path.append(int(b[path[-1]]))\nprint(\" \".join(f\"{w}/{tags[i]}\" for w, i in zip(words, reversed(path))))\n",
  "input": "",
  "out": "the   {'NOUN': 0.0, 'VERB': 0.0, 'DET': 0.54}\nfish  {'NOUN': 0.15, 'VERB': 0.0081, 'DET': 0.0}\ncan   {'NOUN': 0.0029, 'VERB': 0.044, 'DET': 0.0}\nswim  {'NOUN': 0.00066, 'VERB': 0.0017, 'DET': 0.0}\nthe/DET fish/NOUN can/VERB swim/VERB"
 },
 {
  "id": "nl-baumwelch",
  "group": "Spelling and tagging",
  "name": "HMM learns by itself: forward, backward, EM",
  "note": "Ice creams eaten each day. Which days were hot?",
  "code": "import numpy as np\nobs = np.array([3, 3, 2, 3, 2, 3, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1, 1, 2, 3, 3, 2, 3, 2, 2]) - 1\npi, A, B = np.array([.5, .5]), np.array([[.8, .2], [.2, .8]]), np.array([[.2, .4, .4], [.5, .4, .1]])\nfor step in range(1, 31):\n    T = len(obs); a, b, c = np.zeros((T, 2)), np.ones((T, 2)), np.zeros(T)\n    for t in range(T):\n        a[t] = (pi if t == 0 else a[t - 1] @ A) * B[:, obs[t]]; c[t] = a[t].sum(); a[t] /= c[t]\n    for t in range(T - 2, -1, -1):\n        b[t] = A @ (B[:, obs[t + 1]] * b[t + 1]) / c[t + 1]\n    g = a * b\n    x = np.array([a[t][:, None] * A * B[:, obs[t + 1]] * b[t + 1] / c[t + 1] for t in range(T - 1)]).sum(axis=0)\n    if step in (1, 5, 30): print(f\"round {step:2}: log-likelihood {np.log(c).sum():.2f}\")\n    pi, A = g[0], x / x.sum(axis=1, keepdims=True)\n    B = np.array([g[obs == k].sum(axis=0) for k in range(3)]).T; B /= B.sum(axis=1, keepdims=True)\nprint(\"hot days :\", \"\".join(\"H\" if p > .5 else \"c\" for p in g[:, 0]))\nprint(\"eats 1, 2, 3 when hot\", B[0].round(2), \"- when cold\", B[1].round(2))\n",
  "input": "",
  "out": "round  1: log-likelihood -27.16\nround  5: log-likelihood -23.76\nround 30: log-likelihood -23.70\nhot days : HHHHHHccccccccccccHHHHHHH\neats 1, 2, 3 when hot [0.   0.45 0.55] - when cold [0.7 0.2 0.1]"
 },
 {
  "id": "nl-ner",
  "group": "Spelling and tagging",
  "name": "Find names, places and dates",
  "note": "A list, the shape of a word and its neighbours.",
  "code": "import re\nplaces = {\"Jabalpur\", \"Bhopal\", \"Delhi\"}\ntext = \"Priya Sharma met Dr. Anil Verma at Kendriya Vidyalaya in Jabalpur on 5 March 2026. Infotech Ltd. opened in Pune.\"\ntokens = re.findall(r\"\\d+|[A-Z][a-z]+\\.?|\\w+|[^\\w\\s]\", text)\nfound, i = [], 0\nwhile i < len(tokens):\n    j = i\n    while j < len(tokens) and re.match(r\"[A-Z][a-z]\", tokens[j]): j += 1\n    group = \" \".join(tokens[i:j])\n    if group and i and tokens[i - 1].isdigit(): found.append((f\"{tokens[i - 1]} {group} {tokens[j]}\", \"DATE\")); i = j + 1; continue\n    if group:\n        kind = \"ORG\" if re.search(r\"Ltd|Vidyalaya|College|University\", group) else \"PLACE\" if tokens[i - 1] == \"in\" or group in places else \"PERSON\"\n        found.append((group, kind))\n    i = max(j, i + 1)\nfor f in found:\n    print(f\"{f[1]:7} {f[0]}\")\n",
  "input": "",
  "out": "PERSON  Priya Sharma\nPERSON  Dr. Anil Verma\nORG     Kendriya Vidyalaya\nPLACE   Jabalpur\nDATE    5 March 2026\nORG     Infotech Ltd.\nPLACE   Pune."
 },
 {
  "id": "nl-cfg",
  "group": "Parsing and meaning",
  "name": "A grammar and its parse trees",
  "note": "One sentence, two trees: who has the telescope?",
  "code": "import nltk\ngrammar = nltk.CFG.fromstring(\"\"\"\n  S -> NP VP\n  NP -> 'I' | Det N | NP PP\n  VP -> V NP | VP PP\n  PP -> P NP\n  Det -> 'a' | 'the'\n  N -> 'man' | 'telescope'\n  V -> 'saw'\n  P -> 'with'\n\"\"\")\ntrees = list(nltk.ChartParser(grammar).parse(\"I saw the man with a telescope\".split()))\nprint(len(trees), \"trees\")\nfor t in trees:\n    print(t)\n",
  "input": "",
  "out": "2 trees\n(S\n  (NP I)\n  (VP\n    (VP (V saw) (NP (Det the) (N man)))\n    (PP (P with) (NP (Det a) (N telescope)))))\n(S\n  (NP I)\n  (VP\n    (V saw)\n    (NP\n      (NP (Det the) (N man))\n      (PP (P with) (NP (Det a) (N telescope))))))"
 },
 {
  "id": "nl-cyk",
  "group": "Parsing and meaning",
  "name": "CYK parsing by hand",
  "note": "Fill a triangle from short pieces to the whole sentence.",
  "code": "rules = {(\"NP\", \"VP\"): \"S\", (\"Det\", \"N\"): \"NP\", (\"V\", \"NP\"): \"VP\", (\"P\", \"NP\"): \"PP\", (\"VP\", \"PP\"): \"VP\", (\"NP\", \"PP\"): \"NP\"}\nwords = {\"she\": \"NP\", \"eats\": \"V\", \"a\": \"Det\", \"fish\": \"N\", \"with\": \"P\", \"fork\": \"N\"}\ns = \"she eats a fish with a fork\".split()\nn = len(s)\nT = [[set() for _ in range(n + 1)] for _ in range(n)]\nfor i, w in enumerate(s):\n    T[i][i + 1] = {words[w]}\nfor size in range(2, n + 1):\n    for i in range(n - size + 1):\n        for k in range(i + 1, i + size):\n            for a in T[i][k]:\n                for b in T[k][i + size]:\n                    if (a, b) in rules: T[i][i + size].add(rules[a, b])\n        if T[i][i + size]:\n            print(f\"{' '.join(s[i:i + size]):30} {sorted(T[i][i + size])}\")\nprint(\"a sentence:\", \"S\" in T[0][n])\n",
  "input": "",
  "out": "a fish                         ['NP']\na fork                         ['NP']\neats a fish                    ['VP']\nwith a fork                    ['PP']\nshe eats a fish                ['S']\na fish with a fork             ['NP']\neats a fish with a fork        ['VP']\nshe eats a fish with a fork    ['S']\na sentence: True"
 },
 {
  "id": "nl-pcfg",
  "group": "Parsing and meaning",
  "name": "Probable parsing: choose the better tree",
  "note": "Rules with probabilities decide the attachment.",
  "code": "import nltk\ngrammar = nltk.PCFG.fromstring(\"\"\"\n  S -> NP VP [1.0]\n  NP -> 'she' [0.3] | Det N [0.5] | NP PP [0.2]\n  VP -> V NP [0.6] | VP PP [0.4]\n  PP -> P NP [1.0]\n  Det -> 'a' [1.0]\n  N -> 'fish' [0.5] | 'fork' [0.5]\n  V -> 'eats' [1.0]\n  P -> 'with' [1.0]\n\"\"\")\nbest = next(nltk.ViterbiParser(grammar).parse(\"she eats a fish with a fork\".split()))\nprint(best)\nprint(\"'with a fork' belongs to:\", \"eats\" if best[1][1].label() == \"PP\" else \"a fish\")\n",
  "input": "",
  "out": "(S\n  (NP she)\n  (VP\n    (VP (V eats) (NP (Det a) (N fish)))\n    (PP (P with) (NP (Det a) (N fork))))) (p=0.0045)\n'with a fork' belongs to: eats"
 },
 {
  "id": "nl-lesk",
  "group": "Parsing and meaning",
  "name": "Which meaning of \"bank\"? The Lesk algorithm",
  "note": "Compare the words around with the explanations of a dictionary.",
  "code": "senses = {\"bank (money)\": \"an institution that keeps money and gives loans, customers have an account and pay interest\",\n          \"bank (river)\": \"the land at the side of a river or water, grass and trees grow and boats stop there\"}\nstop = set(\"a an the that and of or at to i is in my for on we\".split())\nclean = lambda t: set(t.lower().replace(\",\", \"\").split()) - stop\nfor s in (\"I opened an account to pay the loans at the bank\", \"we sat in the grass on the bank and watched the boats\"):\n    overlap = {k: clean(d) & clean(s) for k, d in senses.items()}\n    best = max(overlap, key=lambda k: len(overlap[k]))\n    print(s, \"\\n  ->\", best, sorted(overlap[best]))\n",
  "input": "",
  "out": "I opened an account to pay the loans at the bank \n  -> bank (money) ['account', 'loans', 'pay']\nwe sat in the grass on the bank and watched the boats \n  -> bank (river) ['boats', 'grass']"
 },
 {
  "id": "nl-similar",
  "group": "Parsing and meaning",
  "name": "Similar words by their neighbours",
  "note": "\"You know a word by the company it keeps.\" Counts, PPMI and cosine.",
  "code": "import numpy as np\ntext = \"\"\"the cat drinks milk . the dog drinks milk . the dog drinks water . the cat chases the mouse . the dog chases the cat . the king rules the land .\nthe queen rules the land . the king wears a crown . the queen wears a crown . the mouse eats cheese . the dog eats fish . the cat eats fish . the dog eats meat .\"\"\".split()\nwords = sorted(set(text) - {\".\"}); ix = {w: i for i, w in enumerate(words)}\nC = np.zeros((len(words),) * 2)\nfor i, w in enumerate(text):\n    for j in (i - 2, i - 1, i + 1, i + 2):\n        if 0 <= j < len(text) and w != \".\" and text[j] != \".\" and \".\" not in text[min(i, j):max(i, j)]: C[ix[w], ix[text[j]]] += 1\nP = C / C.sum()\nM = np.maximum(0, np.log2(np.maximum(P, 1e-12) / (P.sum(axis=1, keepdims=True) * P.sum(axis=0))))\nM /= np.linalg.norm(M, axis=1, keepdims=True)\nfor w in (\"king\", \"cat\", \"crown\"):\n    s = M @ M[ix[w]]\n    print(f\"{w:6} is like\", [(words[i], round(float(s[i]), 2)) for i in s.argsort()[::-1] if words[i] != w][:3])\n",
  "input": "",
  "out": "king   is like [('queen', 1.0), ('crown', 0.81), ('land', 0.57)]\ncat    is like [('dog', 0.51), ('drinks', 0.39), ('eats', 0.32)]\ncrown  is like [('king', 0.81), ('queen', 0.81), ('wears', 0.41)]"
 },
 {
  "id": "nl-coref",
  "group": "Parsing and meaning",
  "name": "Whom does \"she\" mean?",
  "note": "Hobbs in small: go back to the nearest name that fits.",
  "code": "import re\npeople = {\"Asha\": \"f\", \"Ravi\": \"m\", \"Meena\": \"f\", \"teacher\": \"?\", \"book\": \"n\", \"bag\": \"n\"}\nfits = {\"she\": \"f?\", \"her\": \"f?\", \"he\": \"m?\", \"him\": \"m?\", \"it\": \"n\"}\ntext = \"Asha met Ravi in the library. He gave her a book. She put it into the bag. Meena saw it later.\"\nseen, out = [], []\nfor w in re.findall(r\"\\w+|[.]\", text):\n    k = w.lower()\n    if k in fits:\n        who = next((p for p in reversed(seen) if people[p] in fits[k]), None)\n        out.append(f\"{w}[{who}]\")\n        if who: seen.remove(who); seen.append(who)\n    else:\n        if w in people: seen = [s for s in seen if s != w] + [w]\n        out.append(w)\nprint(\" \".join(out).replace(\" .\", \".\"))\nprint(\"The last 'it' may be the bag or the book. The rule takes the nearest, people think about the meaning.\")\n",
  "input": "",
  "out": "Asha met Ravi in the library. He[Ravi] gave her[Asha] a book. She[Asha] put it[book] into the bag. Meena saw it[bag] later.\nThe last 'it' may be the bag or the book. The rule takes the nearest, people think about the meaning."
 },
 {
  "id": "nl-spam",
  "group": "Classify and translate texts",
  "name": "Spam or not?",
  "note": "Naive Bayes on made-up messages. Press a wrong message to see which words misled it.",
  "code": "import pandas as pd\nfrom sklearn.feature_extraction.text import CountVectorizer\nfrom sklearn.metrics import confusion_matrix\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import make_pipeline\ndf = pd.read_csv(\"sms.csv\")\nX_train, X_test, y_train, y_test = train_test_split(df[\"text\"], df[\"label\"], stratify=df[\"label\"], test_size=.4, random_state=2)\nmodel = make_pipeline(CountVectorizer(), MultinomialNB())\nmodel.fit(X_train, y_train)\nprint(confusion_matrix(y_test, model.predict(X_test)))\nprint(model.predict([\"win a free phone now\", \"see you in the lab tomorrow\"]))\n",
  "input": "",
  "out": "[[34  3]\n [ 0 28]]\n['spam' 'ham']"
 },
 {
  "id": "nl-sentiment",
  "group": "Classify and translate texts",
  "name": "Good or bad review? The trouble with \"not\"",
  "note": "Single words against pairs of words.",
  "code": "import pandas as pd\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\ndf = pd.read_csv(\"reviews.csv\")\nX_train, X_test, y_train, y_test = train_test_split(df[\"text\"], df[\"label\"], random_state=0)\nfor name, n in ((\"single words\", (1, 1)), (\"with pairs\", (1, 2))):\n    model = make_pipeline(TfidfVectorizer(ngram_range=n), LogisticRegression(C=10))\n    model.fit(X_train, y_train)\n    print(f\"{name:12} accuracy {model.score(X_test, y_test):.3f}, 'the film was not bad' is\", model.predict([\"the film was not bad\"])[0])\n",
  "input": "",
  "out": "single words accuracy 0.745, 'the film was not bad' is neg\nwith pairs   accuracy 0.989, 'the film was not bad' is pos"
 },
 {
  "id": "nl-word2vec",
  "group": "Classify and translate texts",
  "name": "word2vec: words become vectors",
  "note": "Skip-gram with negative sampling, in NumPy.",
  "code": "import numpy as np\nrng = np.random.default_rng(1)\nanimals, drinks = [\"cat\", \"dog\", \"cow\", \"goat\"], [\"milk\", \"water\", \"tea\", \"juice\"]\nsentences = [[\"the\", rng.choice(animals), \"drinks\", rng.choice(drinks)] for _ in range(300)] + [[\"a\", rng.choice(animals), \"sleeps\", \"here\"] for _ in range(150)] + [[\"i\", \"sell\", \"cold\", rng.choice(drinks)] for _ in range(150)]\nwords = sorted({str(w) for s in sentences for w in s}); ix = {w: i for i, w in enumerate(words)}\npairs = np.array([(ix[s[i]], ix[s[j]]) for s in sentences for i in range(4) for j in range(4) if i != j and abs(i - j) <= 2])\nU, V = rng.normal(0, .1, (len(words), 12)), rng.normal(0, .1, (len(words), 12))\nsig = lambda z: 1 / (1 + np.exp(-z))\nfor epoch in range(30):\n    rng.shuffle(pairs)\n    for b in np.array_split(pairs, len(pairs) // 50):\n        c = np.c_[b[:, 1], rng.integers(0, len(words), (len(b), 4))]\n        t = np.zeros(c.shape); t[:, 0] = 1\n        u, v = U[b[:, 0]], V[c]\n        g = sig((v @ u[:, :, None])[:, :, 0]) - t\n        np.add.at(U, b[:, 0], -.05 * (g[:, :, None] * v).sum(axis=1)); np.add.at(V, c, -.05 * g[:, :, None] * u[:, None])\nN = U / np.linalg.norm(U, axis=1, keepdims=True)\nfor w in (\"cat\", \"tea\"):\n    s = N @ N[ix[w]]\n    print(f\"{w} is nearest to\", sorted(words[i] for i in s.argsort()[::-1][1:4]))\n",
  "input": "",
  "out": "cat is nearest to ['cow', 'dog', 'goat']\ntea is nearest to ['juice', 'milk', 'water']"
 },
 {
  "id": "nl-lstm-text",
  "group": "Classify and translate texts",
  "name": "An LSTM reads reviews",
  "note": "Embedding, LSTM, one answer. Text classification with PyTorch.",
  "code": "import pandas as pd\nimport torch\nimport torch.nn as nn\ntorch.manual_seed(0)\ndf = pd.read_csv(\"reviews.csv\")\nvocab = {w: i + 1 for i, w in enumerate(sorted(set(\" \".join(df[\"text\"]).split())))}\nids = [[vocab[w] for w in t.split()] for t in df[\"text\"]]\nL = max(map(len, ids))\nX = torch.tensor([[0] * (L - len(s)) + s for s in ids])\ny = torch.tensor((df[\"label\"] == \"pos\").astype(int).tolist())\n\nclass Net(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.words = nn.Embedding(len(vocab) + 1, 12)\n        self.lstm = nn.LSTM(12, 20, batch_first=True)\n        self.out = nn.Linear(20, 2)\n    def forward(self, x):\n        return self.out(self.lstm(self.words(x))[0][:, -1])\n\nnet = Net()\nopt = torch.optim.Adam(net.parameters(), lr=.02)\nfor epoch in range(35):\n    loss = nn.CrossEntropyLoss()(net(X[:290]), y[:290])\n    opt.zero_grad(); loss.backward(); opt.step()\nwith torch.no_grad():\n    accuracy = (net(X[290:]).argmax(1) == y[290:]).float().mean().item()\n    s = \"the film was not bad\".split()\n    p = net(torch.tensor([[0] * (L - len(s)) + [vocab[w] for w in s]])).argmax(1).item()\nprint(f\"accuracy on new reviews {accuracy:.2f} - 'the film was not bad' is\", [\"neg\", \"pos\"][p])\n",
  "input": "",
  "out": "accuracy on new reviews 1.00 - 'the film was not bad' is pos"
 },
 {
  "id": "nl-charrnn",
  "group": "Classify and translate texts",
  "name": "A network writes names letter by letter",
  "note": "Text generation with a GRU.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(3)\nnames = \"rampur nagpur jabalpur kanpur raipur jaipur udaipur gorakhpur sitapur bilaspur jodhpur solapur kolhapur mirzapur bhagalpur jamshedpur durgapur berhampur sambalpur kharagpur\".split()\nchars = \".\" + \"\".join(sorted(set(\"\".join(names)))); ix = {c: i for i, c in enumerate(chars)}\nL = max(map(len, names)) + 2\ndata = torch.tensor([[ix[c] for c in (\".\" + n + \".\" * L)[:L]] for n in names])\nemb, gru, out = nn.Embedding(len(chars), 10), nn.GRU(10, 40, batch_first=True), nn.Linear(40, len(chars))\nparams = [*emb.parameters(), *gru.parameters(), *out.parameters()]\nopt = torch.optim.Adam(params, lr=.02)\nfor step in range(45):\n    p = out(gru(emb(data[:, :-1]))[0])\n    loss = nn.CrossEntropyLoss()(p.reshape(-1, len(chars)), data[:, 1:].reshape(-1))\n    opt.zero_grad(); loss.backward(); opt.step()\nwith torch.no_grad():\n    for _ in range(5):\n        c, h, word = torch.tensor([[0]]), None, \"\"\n        while len(word) < 14:\n            o, h = gru(emb(c), h)\n            c = torch.multinomial(torch.softmax(out(o[:, -1]), 1), 1)\n            if c.item() == 0: break\n            word += chars[c.item()]\n        print(word, \"(known)\" if word in names else \"(new)\")\n",
  "input": "",
  "out": "kanpur (known)\nmirgagpur (new)\nmirzapur (known)\nberhampur (known)\njaipur (known)"
 },
 {
  "id": "nl-translate",
  "group": "Classify and translate texts",
  "name": "Translate word by word: IBM model 1",
  "note": "EM finds which word belongs to which, only from pairs of sentences.",
  "code": "from collections import defaultdict\npairs = [(\"मेरा घर\", \"my house\"), (\"मेरी किताब\", \"my book\"), (\"बड़ा घर\", \"big house\"), (\"बड़ी किताब\", \"big book\"), (\"घर\", \"house\"), (\"किताब\", \"book\")]\npairs = [(a.split(), b.split()) for a, b in pairs]\nhindi = {h for a, _ in pairs for h in a}\nt = defaultdict(lambda: 1 / 6)\nfor step in range(15):\n    count, total = defaultdict(float), defaultdict(float)\n    for a, b in pairs:\n        for e in b:\n            z = sum(t[e, h] for h in a)\n            for h in a:\n                count[e, h] += t[e, h] / z; total[h] += t[e, h] / z\n    t = defaultdict(float, {k: v / total[k[1]] for k, v in count.items()})\nfor h in sorted(hindi):\n    e, p = max(((e, p) for (e, g), p in t.items() if g == h), key=lambda x: x[1])\n    print(f\"{h} = {e} ({p:.2f})\")\n",
  "input": "",
  "out": "किताब = book (1.00)\nघर = house (1.00)\nबड़ा = big (0.96)\nबड़ी = big (0.96)\nमेरा = my (0.96)\nमेरी = my (0.96)"
 },
 {
  "id": "nl-beam",
  "group": "Classify and translate texts",
  "name": "Beam search: don't take the best word at once",
  "note": "Greedy finds a good start, the beam a better sentence.",
  "code": "import math\nP = {\"<s>\": {\"a\": .5, \"the\": .4, \"one\": .1}, \"a\": {\"dog\": .4, \"cat\": .35, \"house\": .25}, \"the\": {\"dog\": .9, \"cat\": .1}, \"one\": {\"dog\": 1.},\n     \"dog\": {\"</s>\": 1.}, \"cat\": {\"</s>\": 1.}, \"house\": {\"</s>\": 1.}}\n\ndef beam(width):\n    b = [(0., [\"<s>\"])]\n    while any(s[-1] != \"</s>\" for _, s in b):\n        new = [(p + math.log(q), s + [w]) for p, s in b if s[-1] != \"</s>\" for w, q in P[s[-1]].items()] + [x for x in b if x[1][-1] == \"</s>\"]\n        b = sorted(new, reverse=True)[:width]\n    return b[0]\n\nfor k in (1, 2, 3):\n    p, s = beam(k)\n    print(f\"width {k}: {' '.join(s[1:-1])}, probability {math.exp(p):.3f}\")\n",
  "input": "",
  "out": "width 1: a dog, probability 0.200\nwidth 2: the dog, probability 0.360\nwidth 3: the dog, probability 0.360"
 },
 {
  "id": "nl-bleu",
  "group": "Classify and translate texts",
  "name": "BLEU: how good is a translation?",
  "note": "Common pieces of 1 to 4 words, and a punishment for short answers.",
  "code": "import math\nfrom collections import Counter\n\ndef bleu(guess, refs, N=4):\n    g, R = guess.split(), [r.split() for r in refs]\n    logs = 0\n    for n in range(1, N + 1):\n        grams = lambda w: Counter(tuple(w[i:i + n]) for i in range(len(w) - n + 1))\n        c, most = grams(g), Counter()\n        for r in R: most |= grams(r)\n        hit, all_ = sum((c & most).values()), max(1, sum(c.values()))\n        print(f\"  {n} word(s): {hit}/{all_}\", end=\"\")\n        logs += math.log(max(hit, 1e-9) / all_) / N\n    r = min((len(x) for x in R), key=lambda l: (abs(l - len(g)), l))\n    bp = 1 if len(g) > r else math.exp(1 - r / len(g))\n    print(f\"\\n  short penalty {bp:.3f}, BLEU {bp * math.exp(logs):.3f}\")\n\nprint(\"good:\"); bleu(\"the cat sits on the mat now\", [\"the cat is sitting on the mat\", \"a cat sits on the mat today\"])\nprint(\"cheating with one word:\"); bleu(\"the the the the the the\", [\"the cat is on the mat\"], 2)\n",
  "input": "",
  "out": "good:\n  1 word(s): 6/7  2 word(s): 5/6  3 word(s): 3/5  4 word(s): 2/4\n  short penalty 1.000, BLEU 0.680\ncheating with one word:\n  1 word(s): 2/6  2 word(s): 0/5\n  short penalty 1.000, BLEU 0.000"
 },
 {
  "id": "nl-chatbot",
  "group": "Classify and translate texts",
  "name": "A small assistant for questions in plain words",
  "note": "Natural language to a database question. No AI service needed.",
  "code": "import sqlite3\nimport pandas as pd\ndb = sqlite3.connect(\":memory:\")\npd.read_csv(\"sales.csv\").to_sql(\"sales\", db, index=False)\ncities, products = [\"jabalpur\", \"bhopal\", \"indore\", \"nagpur\"], [\"laptop\", \"phone\", \"printer\", \"headset\"]\n\ndef answer(q):\n    w = q.lower().replace(\"?\", \"\").replace(\"phones\", \"phone\").replace(\"laptops\", \"laptop\").split()\n    where = [f\"lower(city) = '{c}'\" for c in cities if c in w] + [f\"lower(product) = '{p}'\" for p in products if p in w] + [f\"date LIKE '{y}%'\" for y in (\"2025\", \"2026\") if y in w]\n    what = \"SUM(quantity)\" if \"many\" in w else \"ROUND(SUM(amount) / 100000.0, 1)\"\n    group = \"city\" if \"city\" in w else \"product\" if \"product\" in w else None\n    sql = f\"SELECT {group + ', ' if group else ''}{what} FROM sales\" + (\" WHERE \" + \" AND \".join(where) if where else \"\") + (f\" GROUP BY {group} ORDER BY 2 DESC LIMIT 1\" if group else \"\")\n    return sql, db.execute(sql).fetchone()\n\nfor q in (\"How many phones were sold in Indore?\", \"How much money in 2026?\", \"Which city earned the most with laptops?\"):\n    sql, a = answer(q)\n    print(q, \"->\", *a); print(\"   \", sql)\n",
  "input": "",
  "out": "How many phones were sold in Indore? -> 125\n    SELECT SUM(quantity) FROM sales WHERE lower(city) = 'indore' AND lower(product) = 'phone'\nHow much money in 2026? -> 81.1\n    SELECT ROUND(SUM(amount) / 100000.0, 1) FROM sales WHERE date LIKE '2026%'\nWhich city earned the most with laptops? -> Indore 32.8\n    SELECT city, ROUND(SUM(amount) / 100000.0, 1) FROM sales WHERE lower(product) = 'laptop' GROUP BY city ORDER BY 2 DESC LIMIT 1"
 },
 {
  "id": "nl-soundex",
  "group": "Classify and translate texts",
  "name": "Soundex: names that sound alike",
  "note": "Speech and spelling: Sharma, Sarma, Shrama.",
  "code": "def soundex(name):\n    code = {c: d for d, s in {\"1\": \"bfpv\", \"2\": \"cgjkqsxz\", \"3\": \"dt\", \"4\": \"l\", \"5\": \"mn\", \"6\": \"r\"}.items() for c in s}\n    s = name.lower()\n    out, last = s[0].upper(), code.get(s[0], \"\")\n    for c in s[1:]:\n        d = code.get(c, \"\")\n        if d and d != last: out += d\n        if c not in \"hw\": last = d\n    return (out + \"000\")[:4]\n\nfor group in ((\"Sharma\", \"Sarma\", \"Shrama\"), (\"Robert\", \"Rupert\"), (\"Singh\", \"Sinha\", \"Sing\"), (\"Mishra\", \"Misra\")):\n    print({n: soundex(n) for n in group})\n",
  "input": "",
  "out": "{'Sharma': 'S650', 'Sarma': 'S650', 'Shrama': 'S650'}\n{'Robert': 'R163', 'Rupert': 'R163'}\n{'Singh': 'S520', 'Sinha': 'S500', 'Sing': 'S520'}\n{'Mishra': 'M260', 'Misra': 'M260'}"
 },
 {
  "id": "t-own",
  "group": "Find the mistake",
  "name": "100 % right?",
  "note": "The tree gets 100 %. The teacher doesn't believe it. Make the score honest.",
  "hint": "The score must come from rows that the model has never seen.",
  "code": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = DecisionTreeClassifier(random_state=0)\nmodel.fit(X_train, y_train)\nscore = model.score(X_test, y_test)\nprint(f\"Accuracy: {score:.1%}\")\n",
  "input": "",
  "out": "Accuracy: 88.1%",
  "start": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = DecisionTreeClassifier(random_state=0)\nmodel.fit(X_train, y_train)\nscore = model.score(X_train, y_train)\nprint(f\"Accuracy: {score:.1%}\")\n"
 },
 {
  "id": "t-chance",
  "group": "Find the mistake",
  "name": "83 % from pure chance",
  "note": "All numbers in this table are random, so nobody can guess better than 50 %. The program gets more than 80 %. Find out why, and repair the order of the steps.",
  "hint": "SelectKBest looks at y. Which rows may it look at?",
  "code": "import numpy as np\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(1)\nX = rng.normal(size=(120, 4000))\ny = rng.integers(0, 2, 120)\nselect = SelectKBest(k=20)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=.4, random_state=0)\nX_train = select.fit_transform(X_train, y_train)\nX_test = select.transform(X_test)\nmodel = LogisticRegression().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "Accuracy: 56.2%",
  "start": "import numpy as np\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(1)\nX = rng.normal(size=(120, 4000))\ny = rng.integers(0, 2, 120)\nselect = SelectKBest(k=20)\nX = select.fit_transform(X, y)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=.4, random_state=0)\nmodel = LogisticRegression().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n"
 },
 {
  "id": "t-scaler",
  "group": "Find the mistake",
  "name": "The scaler that knew too much",
  "note": "The scaler has seen the test rows. Put the steps in the right order, or use a pipeline.",
  "hint": "Split first. fit_transform for the training rows, transform for the test rows.",
  "code": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nX, y = load_wine(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nscaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)\nX_test = scaler.transform(X_test)\nmodel = KNeighborsClassifier().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "Accuracy: 97.8%",
  "start": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nX, y = load_wine(return_X_y=True)\nX = StandardScaler().fit_transform(X)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = KNeighborsClassifier().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n"
 },
 {
  "id": "t-refit",
  "group": "Find the mistake",
  "name": "fit_transform twice",
  "note": "One word in this program is wrong. The lab marks the line.",
  "hint": "What does fit_transform learn from the test rows?",
  "code": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nscaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)\nX_test = scaler.transform(X_test)\nmodel = SVC().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "Accuracy: 96.5%",
  "start": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nscaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)\nX_test = scaler.fit_transform(X_test)\nmodel = SVC().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n"
 },
 {
  "id": "t-spy",
  "group": "Find the mistake",
  "name": "A column from the future",
  "note": "The model should say on the first day whether a student will pass. It is right in 100 % of the cases. One column can't be known on the first day. Remove it.",
  "hint": "Look at the tab Model: which column decides everything? When is it written down?",
  "code": "import numpy as np\nimport pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(0)\ndf = pd.read_csv(\"students.csv\").dropna()\ndf[\"certificate_no\"] = np.where(df[\"result\"] == \"pass\", rng.integers(1000, 9999, len(df)), 0)\nX = df[[\"attendance\", \"internal\", \"assignment\"]]\ny = df[\"result\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = RandomForestClassifier(100, random_state=0).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "Accuracy: 82.9%",
  "start": "import numpy as np\nimport pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(0)\ndf = pd.read_csv(\"students.csv\").dropna()\ndf[\"certificate_no\"] = np.where(df[\"result\"] == \"pass\", rng.integers(1000, 9999, len(df)), 0)\nX = df[[\"attendance\", \"internal\", \"assignment\", \"certificate_no\"]]\ny = df[\"result\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = RandomForestClassifier(100, random_state=0).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n"
 },
 {
  "id": "t-rare",
  "group": "Find the mistake",
  "name": "92 % right and hardly a patient found",
  "note": "The accuracy is above 90 %, but the model hardly finds any ill person. Change the model so that it finds more than half of them.",
  "hint": "class_weight=\"balanced\" makes the rare rows count more.",
  "code": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"patients.csv\")\nX, y = df.drop(columns=\"ill\"), df[\"ill\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = make_pipeline(StandardScaler(), LogisticRegression(class_weight=\"balanced\"))\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\nprint(confusion_matrix(y_test, model.predict(X_test)))\n",
  "input": "",
  "out": "Accuracy: 72.0%\n[[147  61]\n [  2  15]]",
  "start": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"patients.csv\")\nX, y = df.drop(columns=\"ill\"), df[\"ill\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\nprint(confusion_matrix(y_test, model.predict(X_test)))\n"
 },
 {
  "id": "t-twice",
  "group": "Find the mistake",
  "name": "Copies in both boxes",
  "note": "To make the classes equal, the rare rows were copied. Then came the split. Now copies of the same row are in the training and in the test data. Repair it.",
  "hint": "Split first, then copy only training rows.",
  "code": "import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\ndf = pd.read_csv(\"patients.csv\")\ntrain, test = train_test_split(df, random_state=0)\ntrain = pd.concat([train] + [train[train[\"ill\"] == 1]] * 12)\nX_train, y_train = train.drop(columns=\"ill\"), train[\"ill\"]\nX_test, y_test = test.drop(columns=\"ill\"), test[\"ill\"]\nmodel = KNeighborsClassifier(3).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "Accuracy: 84.9%",
  "start": "import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\ndf = pd.read_csv(\"patients.csv\")\nill = df[df[\"ill\"] == 1]\ndf = pd.concat([df] + [ill] * 12)\nX, y = df.drop(columns=\"ill\"), df[\"ill\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = KNeighborsClassifier(3).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n"
 },
 {
  "id": "t-sorted",
  "group": "Find the mistake",
  "name": "The class that never came",
  "note": "The flowers are sorted by kind in the table. The model knows two kinds only.",
  "hint": "shuffle=False takes the last rows as they are.",
  "code": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\niris = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=50, stratify=iris.target, random_state=0)\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "Accuracy: 98.0%",
  "start": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\niris = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=50, shuffle=False)\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n"
 },
 {
  "id": "t-scale",
  "group": "Find the mistake",
  "name": "One column drowns the others",
  "note": "kNN measures distances. Look at the tab Honest?, then bring all columns to the same size without looking at the test rows.",
  "hint": "make_pipeline(StandardScaler(), KNeighborsClassifier())",
  "code": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nwine = load_wine(as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(wine.data, wine.target, random_state=0)\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier())\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "Accuracy: 97.8%",
  "start": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nwine = load_wine(as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(wine.data, wine.target, random_state=0)\nmodel = KNeighborsClassifier()\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n"
 },
 {
  "id": "t-over",
  "group": "Find the mistake",
  "name": "It knows the training rows by heart",
  "note": "100 % on the training rows, much less on new ones. Limit the tree so that both numbers come close.",
  "hint": "Try max_depth or min_samples_leaf.",
  "code": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = make_moons(500, noise=.4, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = DecisionTreeClassifier(max_depth=4, random_state=0).fit(X_train, y_train)\nprint(f\"training {model.score(X_train, y_train):.1%}\")\nprint(f\"new rows {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "training 88.5%\nnew rows 80.0%",
  "start": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = make_moons(500, noise=.4, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = DecisionTreeClassifier(random_state=0).fit(X_train, y_train)\nprint(f\"training {model.score(X_train, y_train):.1%}\")\nprint(f\"new rows {model.score(X_test, y_test):.1%}\")\n"
 },
 {
  "id": "t-tuned",
  "group": "Find the mistake",
  "name": "The best of 40 tries",
  "note": "k is chosen with the test rows. So the test rows aren't new any more. Choose k with cross-validation on the training rows, and use the test rows once.",
  "hint": "cross_val_score(KNeighborsClassifier(k), X_train, y_train, cv=5).mean()",
  "code": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import cross_val_score, train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nX, y = make_moons(300, noise=.35, random_state=1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=.2, random_state=0)\nbest_k, best = 0, 0\nfor k in range(1, 25):\n    score = cross_val_score(KNeighborsClassifier(k), X_train, y_train, cv=5).mean()\n    if score > best:\n        best_k, best = k, score\nmodel = KNeighborsClassifier(best_k).fit(X_train, y_train)\nprint(f\"k = {best_k}, accuracy {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "k = 18, accuracy 90.0%",
  "start": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import cross_val_score, train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nX, y = make_moons(300, noise=.35, random_state=1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=.2, random_state=0)\nbest_k, best = 0, 0\nfor k in range(1, 25):\n    score = KNeighborsClassifier(k).fit(X_train, y_train).score(X_test, y_test)\n    if score > best:\n        best_k, best = k, score\nmodel = KNeighborsClassifier(best_k).fit(X_train, y_train)\nprint(f\"k = {best_k}, accuracy {model.score(X_test, y_test):.1%}\")\n"
 },
 {
  "id": "t-swap",
  "group": "Find the mistake",
  "name": "Precision and recall exchanged",
  "note": "The report is wrong, but the model is fine. Which argument comes first?",
  "hint": "sklearn wants the right answers first.",
  "code": "import pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import precision_score, recall_score\nfrom sklearn.model_selection import train_test_split\ndf = pd.read_csv(\"churn.csv\")\nX, y = df.drop(columns=\"left\"), df[\"left\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = RandomForestClassifier(100, min_samples_leaf=5, class_weight=\"balanced\", random_state=0).fit(X_train, y_train)\ny_pred = model.predict(X_test)\nprecision = precision_score(y_test, y_pred)\nrecall = recall_score(y_test, y_pred)\nprint(f\"precision {precision:.2f}, recall {recall:.2f}\")\n",
  "input": "",
  "out": "precision 0.33, recall 0.35",
  "start": "import pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import precision_score, recall_score\nfrom sklearn.model_selection import train_test_split\ndf = pd.read_csv(\"churn.csv\")\nX, y = df.drop(columns=\"left\"), df[\"left\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = RandomForestClassifier(100, min_samples_leaf=5, class_weight=\"balanced\", random_state=0).fit(X_train, y_train)\ny_pred = model.predict(X_test)\nprecision = precision_score(y_pred, y_test)\nrecall = recall_score(y_pred, y_test)\nprint(f\"precision {precision:.2f}, recall {recall:.2f}\")\n"
 },
 {
  "id": "t-names",
  "group": "Find the mistake",
  "name": "k-means with 3 % accuracy",
  "note": "The groups are good, the score says they are terrible. Use a score that doesn't care about the numbers of the groups. Put it into score.",
  "hint": "adjusted_rand_score(y, labels)",
  "code": "from sklearn.cluster import KMeans\nfrom sklearn.datasets import load_iris\nfrom sklearn.metrics import adjusted_rand_score\nX, y = load_iris(return_X_y=True)\nlabels = (KMeans(3, n_init=10, random_state=0).fit(X).labels_ + 1) % 3\nscore = adjusted_rand_score(y, labels)\nprint(f\"score {score:.2f}\")\n",
  "input": "",
  "out": "score 0.73",
  "start": "from sklearn.cluster import KMeans\nfrom sklearn.datasets import load_iris\nfrom sklearn.metrics import accuracy_score\nX, y = load_iris(return_X_y=True)\nlabels = (KMeans(3, n_init=10, random_state=0).fit(X).labels_ + 1) % 3\nscore = accuracy_score(y, labels)\nprint(f\"score {score:.2f}\")\n"
 },
 {
  "id": "t-auc",
  "group": "Find the mistake",
  "name": "An AUC with one corner",
  "note": "The AUC was calculated from finished answers. Give it the probabilities.",
  "hint": "predict_proba gives two columns. The second is class 1.",
  "code": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"loans.csv\")\nX, y = df.drop(columns=\"default\"), df[\"default\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=1)\nmodel = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)\nauc = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])\nprint(f\"AUC {auc:.3f}\")\n",
  "input": "",
  "out": "AUC 0.933",
  "start": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"loans.csv\")\nX, y = df.drop(columns=\"default\"), df[\"default\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=1)\nmodel = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)\nauc = roc_auc_score(y_test, model.predict(X_test))\nprint(f\"AUC {auc:.3f}\")\n"
 },
 {
  "id": "t-zero",
  "group": "Find the mistake",
  "name": "The network runs away",
  "note": "One line is missing in the training loop.",
  "hint": "backward() adds to the old gradients.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 3)\ny = X @ torch.tensor([[2.], [-1.], [.5]]) + 1\nnet = nn.Linear(3, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(100):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.4f}\")\n",
  "input": "",
  "out": "loss 0.0000",
  "start": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 3)\ny = X @ torch.tensor([[2.], [-1.], [.5]]) + 1\nnet = nn.Linear(3, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(100):\n    loss = nn.MSELoss()(net(X), y)\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.4f}\")\n"
 },
 {
  "id": "t-soft",
  "group": "Find the mistake",
  "name": "Softmax twice",
  "note": "The network learns, but the loss gets stuck near 0.55. Take one layer out.",
  "hint": "Read what CrossEntropyLoss does itself.",
  "code": "import torch\nimport torch.nn as nn\nfrom sklearn.datasets import load_iris\ntorch.manual_seed(0)\niris = load_iris()\nX = torch.tensor((iris.data - iris.data.mean(0)) / iris.data.std(0), dtype=torch.float32)\ny = torch.tensor(iris.target)\nnet = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.02)\nfor epoch in range(200):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.3f}\")\n",
  "input": "",
  "out": "loss 0.041",
  "start": "import torch\nimport torch.nn as nn\nfrom sklearn.datasets import load_iris\ntorch.manual_seed(0)\niris = load_iris()\nX = torch.tensor((iris.data - iris.data.mean(0)) / iris.data.std(0), dtype=torch.float32)\ny = torch.tensor(iris.target)\nnet = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3), nn.Softmax(dim=1))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.02)\nfor epoch in range(200):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.3f}\")\n"
 },
 {
  "id": "t-broad",
  "group": "Find the mistake",
  "name": "Everyone compared with everyone",
  "note": "The network learns only the average of y. Look at the shapes at the right side of the lines.",
  "hint": "net(X) has the shape [100, 1]. And y?",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(100, 2)\ny = 3 * X[:, 0] - 2 * X[:, 1]\ny = y.unsqueeze(1)\nnet = nn.Linear(2, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(100):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(net.weight)\n",
  "input": "",
  "out": "tensor([[ 3., -2.]], requires_grad=True)",
  "start": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(100, 2)\ny = 3 * X[:, 0] - 2 * X[:, 1]\nnet = nn.Linear(2, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(100):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(net.weight)\n"
 },
 {
  "id": "t-eval",
  "group": "Find the mistake",
  "name": "Different answers every time",
  "note": "The trained network gives two different answers for the same input. One line is missing after the training.",
  "hint": "Dropout must be switched off.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 4)\ny = (X[:, 0] > 0).long()\nnet = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Dropout(0.5), nn.Linear(32, 2))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.01)\nfor epoch in range(100):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nnet.eval()\nfirst = net(X[:3])\nsecond = net(X[:3])\nprint(first)\nprint(second)\n",
  "input": "",
  "out": "tensor([[-0.9738,  0.7145],\n        [ 3.0949, -3.4455],\n        [ 3.5292, -3.9474]], grad_fn=<...>)\ntensor([[-0.9738,  0.7145],\n        [ 3.0949, -3.4455],\n        [ 3.5292, -3.9474]], grad_fn=<...>)",
  "start": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 4)\ny = (X[:, 0] > 0).long()\nnet = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Dropout(0.5), nn.Linear(32, 2))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.01)\nfor epoch in range(100):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nfirst = net(X[:3])\nsecond = net(X[:3])\nprint(first)\nprint(second)\n"
 },
 {
  "id": "t-lr",
  "group": "Find the mistake",
  "name": "Steps that are too large",
  "note": "The loss grows to nan. Choose a better learning rate, or scale the input.",
  "hint": "Try 0.0001, or divide X by 100.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.arange(1, 101).float().unsqueeze(1) / 100\ny = 2 * X + 5\nnet = nn.Linear(1, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(300):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.3f}\")\n",
  "input": "",
  "out": "loss 0.000",
  "start": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.arange(1, 101).float().unsqueeze(1)\ny = 2 * X + 5\nnet = nn.Linear(1, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(300):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.3f}\")\n"
 },
 {
  "id": "t-same",
  "group": "Find the mistake",
  "name": "Sixteen neurons that are one",
  "note": "All weights start at 0. The network can't learn XOR. Give it a better start.",
  "hint": "Remove the loop that sets the weights, or use nn.init.xavier_uniform_.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(1)\nX = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])\ny = torch.tensor([0, 1, 1, 0])\nnet = nn.Sequential(nn.Linear(2, 16), nn.Tanh(), nn.Linear(16, 2))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.05)\nfor epoch in range(300):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(net(X).argmax(1))\n",
  "input": "",
  "out": "tensor([0, 1, 1, 0])",
  "start": "import torch\nimport torch.nn as nn\ntorch.manual_seed(1)\nX = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])\ny = torch.tensor([0, 1, 1, 0])\nnet = nn.Sequential(nn.Linear(2, 16), nn.Tanh(), nn.Linear(16, 2))\nfor p in net.parameters():\n    nn.init.zeros_(p)\noptimizer = torch.optim.Adam(net.parameters(), lr=0.05)\nfor epoch in range(300):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(net(X).argmax(1))\n"
 },
 {
  "id": "t-other",
  "group": "Find the mistake",
  "name": "The optimizer of another network",
  "note": "The loss doesn't move at all. Two lines are in the wrong order.",
  "hint": "Whose parameters does the optimizer have?",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(100, 2)\ny = (X[:, 0] + X[:, 1]).unsqueeze(1)\nnet = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(200):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.4f}\")\n",
  "input": "",
  "out": "loss 0.0042",
  "start": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(100, 2)\ny = (X[:, 0] + X[:, 1]).unsqueeze(1)\nnet = nn.Linear(2, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nnet = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))\nfor epoch in range(200):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.4f}\")\n"
 },
 {
  "id": "w-stats",
  "group": "Write it yourself",
  "name": "Mean and standard deviation",
  "note": "Write stats(values). It returns the mean and the standard deviation (divide by n). No library.",
  "hint": "Second step: the average of the squared distances, then the root.",
  "code": "def stats(values):\n    mean = sum(values) / len(values)\n    var = sum((v - mean) ** 2 for v in values) / len(values)\n    return mean, var ** 0.5\n\nprint(stats([2, 4, 4, 4, 5, 5, 7, 9]))\n",
  "input": "",
  "out": "(5.0, 2.0)"
 },
 {
  "id": "w-minmax",
  "group": "Write it yourself",
  "name": "Min-max scaling",
  "note": "Write scale(values): the smallest value becomes 0, the largest 1. If all values are equal, return zeros.",
  "hint": "(v - min) / (max - min)",
  "code": "def scale(values):\n    lo, hi = min(values), max(values)\n    if lo == hi:\n        return [0] * len(values)\n    return [(v - lo) / (hi - lo) for v in values]\n\nprint(scale([10, 20, 40]))\n",
  "input": "",
  "out": "[0.0, 0.3333333333333333, 1.0]"
 },
 {
  "id": "w-bayes",
  "group": "Write it yourself",
  "name": "Bayes' rule",
  "note": "Write bayes(prior, hit, false_alarm): how likely is the illness after a positive test?",
  "hint": "hit × prior, divided by all positive tests.",
  "code": "def bayes(prior, hit, false_alarm):\n    ill = hit * prior\n    healthy = false_alarm * (1 - prior)\n    return ill / (ill + healthy)\n\nprint(bayes(0.01, 0.9, 0.05))\n",
  "input": "",
  "out": "0.15384615384615385"
 },
 {
  "id": "w-group",
  "group": "Write it yourself",
  "name": "pandas: average per group",
  "note": "Fill table with the average price for each number of bedrooms, sorted by bedrooms. Use houses.csv.",
  "hint": "df.groupby(...)[...].mean()",
  "code": "import pandas as pd\ndf = pd.read_csv(\"houses.csv\")\ntable = df.groupby(\"bedrooms\")[\"price\"].mean()\nprint(table)\n",
  "input": "",
  "out": "bedrooms\n1    29.150000\n2    48.236709\n3    60.025000\n4    78.808333\n5    89.900000\nName: price, dtype: float64"
 },
 {
  "id": "w-line",
  "group": "Write it yourself",
  "name": "Slope and start of the best line",
  "note": "Write fit(x, y). It returns a and b of the line y = a + b·x with the smallest squared error.",
  "hint": "b = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)², a = ȳ − b·x̄",
  "code": "def fit(x, y):\n    mx, my = sum(x) / len(x), sum(y) / len(y)\n    b = sum((p - mx) * (q - my) for p, q in zip(x, y)) / sum((p - mx) ** 2 for p in x)\n    a = my - b * mx\n    return a, b\n\nprint(fit([1, 2, 3], [3, 5, 7]))\n",
  "input": "",
  "out": "(1.0, 2.0)"
 },
 {
  "id": "w-gd",
  "group": "Write it yourself",
  "name": "One step of gradient descent",
  "note": "Write step(a, b, x, y, lr) for the line a + b·x and the mean squared error. It returns the new a and b.",
  "hint": "The slope for a is 2 × mean(error), for b it is 2 × mean(error × x).",
  "code": "import numpy as np\n\ndef step(a, b, x, y, lr):\n    error = a + b * x - y\n    return a - lr * 2 * error.mean(), b - lr * 2 * (error * x).mean()\n\nx, y = np.array([1., 2, 3]), np.array([3., 5, 7])\na = b = 0\nfor i in range(3000):\n    a, b = step(a, b, x, y, 0.05)\nprint(a, b)\n",
  "input": "",
  "out": "0.9999999999999907 2.0000000000000044"
 },
 {
  "id": "w-knn",
  "group": "Write it yourself",
  "name": "kNN in a few lines",
  "note": "Write predict(X, y, row, k): the most common answer among the k nearest rows.",
  "hint": "Distances, argsort, then Counter.",
  "code": "import numpy as np\nfrom collections import Counter\n\ndef predict(X, y, row, k):\n    distance = ((X - np.array(row)) ** 2).sum(axis=1)\n    nearest = distance.argsort()[:k]\n    return Counter(y[i] for i in nearest).most_common(1)[0][0]\n\nX = np.array([[1, 1], [1, 2], [2, 1], [6, 6], [7, 6], [6, 7]])\ny = [\"red\", \"red\", \"red\", \"blue\", \"blue\", \"blue\"]\nprint(predict(X, y, [5, 5], 3))\n",
  "input": "",
  "out": "blue"
 },
 {
  "id": "w-entropy",
  "group": "Write it yourself",
  "name": "Entropy and information gain",
  "note": "Write entropy(labels) in bits, and gain(labels, parts), where parts is a list of lists after the split.",
  "hint": "−Σ p·log2 p. The gain is the entropy before minus the weighted entropy after.",
  "code": "import math\n\ndef entropy(labels):\n    n = len(labels)\n    return -sum(labels.count(c) / n * math.log2(labels.count(c) / n) for c in set(labels))\n\ndef gain(labels, parts):\n    return entropy(labels) - sum(len(p) / len(labels) * entropy(p) for p in parts)\n\nprint(entropy([\"yes\"] * 9 + [\"no\"] * 5))\n",
  "input": "",
  "out": "0.9402859586706311"
 },
 {
  "id": "w-metrics",
  "group": "Write it yourself",
  "name": "Precision, recall and F1",
  "note": "Write metrics(real, guess) for 0 and 1. If a division is by 0, the value is 0.",
  "hint": "Count TP, FP and FN first.",
  "code": "def metrics(real, guess):\n    tp = sum(r == 1 and g == 1 for r, g in zip(real, guess))\n    fp = sum(r == 0 and g == 1 for r, g in zip(real, guess))\n    fn = sum(r == 1 and g == 0 for r, g in zip(real, guess))\n    p = tp / (tp + fp) if tp + fp else 0\n    r = tp / (tp + fn) if tp + fn else 0\n    f = 2 * p * r / (p + r) if p + r else 0\n    return p, r, f\n\nprint(metrics([1, 1, 1, 0, 0], [1, 0, 1, 1, 0]))\n",
  "input": "",
  "out": "(0.6666666666666666, 0.6666666666666666, 0.6666666666666666)"
 },
 {
  "id": "w-kmeans",
  "group": "Write it yourself",
  "name": "One round of k-means",
  "note": "Write one_round(X, centre). It returns the group of each row and the new centres.",
  "hint": "Distance to each centre, argmin, then the mean of each group.",
  "code": "import numpy as np\n\ndef one_round(X, centre):\n    distance = np.linalg.norm(X[:, None] - centre, axis=2)\n    group = distance.argmin(axis=1)\n    new = np.array([X[group == k].mean(axis=0) for k in range(len(centre))])\n    return group, new\n\nX = np.array([[1., 1], [2, 1], [8, 8], [9, 9]])\nprint(one_round(X, np.array([[0., 0], [10, 10]])))\n",
  "input": "",
  "out": "(array([0, 0, 1, 1]), array([[1.5, 1. ],\n       [8.5, 8.5]]))"
 },
 {
  "id": "w-rules",
  "group": "Write it yourself",
  "name": "Support, confidence and lift",
  "note": "Write rule(bills, a, b) for the rule a → b. Each bill is a set. It returns support, confidence and lift.",
  "hint": "Lift is the confidence divided by the support of b.",
  "code": "def rule(bills, a, b):\n    n = len(bills)\n    both = sum(a in x and b in x for x in bills) / n\n    pa, pb = sum(a in x for x in bills) / n, sum(b in x for x in bills) / n\n    return both, both / pa, both / pa / pb\n\nbills = [{\"tea\", \"sugar\"}, {\"tea\", \"sugar\", \"milk\"}, {\"tea\"}, {\"milk\"}, {\"sugar\"}]\nprint(rule(bills, \"tea\", \"sugar\"))\n",
  "input": "",
  "out": "(0.4, 0.6666666666666667, 1.1111111111111114)"
 },
 {
  "id": "w-softmax",
  "group": "Write it yourself",
  "name": "Softmax and cross-entropy",
  "note": "Write softmax(z) that also works for large numbers, and loss(z, k), the cross-entropy for the right class k.",
  "hint": "Subtract the maximum first.",
  "code": "import numpy as np\n\ndef softmax(z):\n    e = np.exp(z - z.max())\n    return e / e.sum()\n\ndef loss(z, k):\n    return -np.log(softmax(z)[k])\n\nprint(softmax(np.array([2., 1, .1])), loss(np.array([2., 1, .1]), 0))\n",
  "input": "",
  "out": "[0.65900114 0.24243297 0.09856589] 0.4170300162778335"
 },
 {
  "id": "w-backprop",
  "group": "Write it yourself",
  "name": "Backpropagation for one neuron",
  "note": "For p = sigmoid(w·x + b) and the loss (p − t)², write slopes(w, b, x, t): the slope for w and for b.",
  "hint": "Chain rule: 2(p − t) · p(1 − p) · x",
  "code": "import math\n\ndef slopes(w, b, x, t):\n    p = 1 / (1 + math.exp(-(w * x + b)))\n    d = 2 * (p - t) * p * (1 - p)\n    return d * x, d\n\nprint(slopes(.5, 0, 2, 1))\n",
  "input": "",
  "out": "(-0.21150837113706686, -0.10575418556853343)"
 },
 {
  "id": "w-convsize",
  "group": "Write it yourself",
  "name": "Size after a convolution",
  "note": "Write size(n, kernel, stride, padding) and params(inp, out, kernel), the number of weights with bias.",
  "hint": "⌊(n + 2p − k) / s⌋ + 1",
  "code": "def size(n, kernel, stride=1, padding=0):\n    return (n + 2 * padding - kernel) // stride + 1\n\ndef params(inp, out, kernel):\n    return (inp * kernel * kernel + 1) * out\n\nprint(size(32, 5, 1, 2), params(3, 16, 3))\n",
  "input": "",
  "out": "32 448"
 },
 {
  "id": "w-attention",
  "group": "Write it yourself",
  "name": "Attention",
  "note": "Write attention(Q, K, V) with NumPy. It returns the output and the weights.",
  "hint": "softmax(Q·Kᵀ / √d) · V",
  "code": "import numpy as np\n\ndef attention(Q, K, V):\n    s = Q @ K.T / np.sqrt(K.shape[1])\n    w = np.exp(s - s.max(axis=1, keepdims=True))\n    w /= w.sum(axis=1, keepdims=True)\n    return w @ V, w\n\nQ = K = V = np.eye(3)\nprint(attention(Q, K, V))\n",
  "input": "",
  "out": "(array([[0.47108308, 0.26445846, 0.26445846],\n       [0.26445846, 0.47108308, 0.26445846],\n       [0.26445846, 0.26445846, 0.47108308]]), array([[0.47108308, 0.26445846, 0.26445846],\n       [0.26445846, 0.47108308, 0.26445846],\n       [0.26445846, 0.26445846, 0.47108308]]))"
 },
 {
  "id": "w-tfidf",
  "group": "Write it yourself",
  "name": "TF-IDF",
  "note": "Write tfidf(word, doc, docs). tf is the share of the word in the document, idf is ln(N / number of documents with the word).",
  "hint": "Unknown words get 0.",
  "code": "import math\n\ndef tfidf(word, doc, docs):\n    n = sum(word in d for d in docs)\n    return doc.count(word) / len(doc) * math.log(len(docs) / n) if n else 0\n\ndocs = [t.split() for t in (\"the cat sat\", \"the dog sat\", \"the bird flew away\")]\nprint(tfidf(\"cat\", docs[0], docs))\n",
  "input": "",
  "out": "0.3662040962227032"
 },
 {
  "id": "w-bigram",
  "group": "Write it yourself",
  "name": "Bigram with add-one smoothing",
  "note": "Write prob(a, b, words): how likely is b after a, with add-one smoothing? words is the training text as a list.",
  "hint": "(count(a b) + 1) / (count(a) + V). The last word starts no pair.",
  "code": "def prob(a, b, words):\n    pairs = list(zip(words, words[1:]))\n    return (pairs.count((a, b)) + 1) / (words[:-1].count(a) + len(set(words)))\n\nwords = \"a b a b a c\".split()\nprint(prob(\"a\", \"b\", words))\n",
  "input": "",
  "out": "0.5"
 },
 {
  "id": "w-edit",
  "group": "Write it yourself",
  "name": "Edit distance",
  "note": "Write distance(a, b): the fewest inserts, deletes and replacements.",
  "hint": "Table D: D[i][j] = min(up + 1, left + 1, diagonal + 0 or 1)",
  "code": "def distance(a, b):\n    row = list(range(len(b) + 1))\n    for i, x in enumerate(a, 1):\n        new = [i]\n        for j, y in enumerate(b, 1):\n            new.append(min(row[j] + 1, new[-1] + 1, row[j - 1] + (x != y)))\n        row = new\n    return row[-1]\n\nprint(distance(\"kitten\", \"sitting\"))\n",
  "input": "",
  "out": "3"
 },
 {
  "id": "w-qlearn",
  "group": "Write it yourself",
  "name": "The Q-learning step",
  "note": "Write update(q, r, best_next, alpha, gamma): the new value of Q after one step.",
  "hint": "Old value plus alpha times the surprise.",
  "code": "def update(q, r, best_next, alpha, gamma):\n    return q + alpha * (r + gamma * best_next - q)\n\nprint(update(2, -1, 5, .5, .9))\n",
  "input": "",
  "out": "2.75"
 },
 {
  "id": "w-project",
  "group": "Write it yourself",
  "name": "Your first honest project",
  "note": "Use loans.csv. Split, build a pipeline with a scaler, train, and score on new rows. The lab must find no red or yellow mistake.",
  "hint": "make_pipeline(StandardScaler(), LogisticRegression())",
  "code": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"loans.csv\")\nX, y = df.drop(columns=\"default\"), df[\"default\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "input": "",
  "out": "Accuracy: 88.0%"
 }
];
