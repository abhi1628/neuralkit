// Made by build.mjs from content/
export const GROUPS = [["A great score, and still wrong","Each program has one mistake. Python doesn't complain, and the score looks fine."],["Networks with a silent mistake","The training runs without an error message and still goes wrong."],["Write it: data and Python","Write the missing part. Your function is tested with several inputs."],["Write it: machine learning","Write the missing part. Your function is tested with several inputs."],["Write it: networks","Write the missing part. Your function is tested with several inputs."],["Write it: language","Write the missing part. Your function is tested with several inputs."]];
export const TASKS = [
 {
  "id": "t-own",
  "name": "100 % right?",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "The tree gets 100 %. The teacher doesn't believe it. Make the score honest.",
  "hint": "The score must come from rows that the model has never seen.",
  "code": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = DecisionTreeClassifier(random_state=0)\nmodel.fit(X_train, y_train)\nscore = model.score(X_train, y_train)\nprint(f\"Accuracy: {score:.1%}\")\n",
  "answer": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = load_breast_cancer(return_X_y=True, as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = DecisionTreeClassifier(random_state=0)\nmodel.fit(X_train, y_train)\nscore = model.score(X_test, y_test)\nprint(f\"Accuracy: {score:.1%}\")\n",
  "tests": [
   [
    "score is from new rows",
    "seen.test is not None and seen.free('own')"
   ],
   [
    "score holds this number",
    "abs(score - seen.test) < 1e-3"
   ]
  ],
  "out": "Accuracy: 88.1%"
 },
 {
  "id": "t-chance",
  "name": "83 % from pure chance",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "All numbers in this table are random, so nobody can guess better than 50 %. The program gets more than 80 %. Find out why, and repair the order of the steps.",
  "hint": "SelectKBest looks at y. Which rows may it look at?",
  "code": "import numpy as np\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(1)\nX = rng.normal(size=(120, 4000))\ny = rng.integers(0, 2, 120)\nselect = SelectKBest(k=20)\nX = select.fit_transform(X, y)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=.4, random_state=0)\nmodel = LogisticRegression().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "answer": "import numpy as np\nfrom sklearn.feature_selection import SelectKBest\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(1)\nX = rng.normal(size=(120, 4000))\ny = rng.integers(0, 2, 120)\nselect = SelectKBest(k=20)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=.4, random_state=0)\nX_train = select.fit_transform(X_train, y_train)\nX_test = select.transform(X_test)\nmodel = LogisticRegression().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "SelectKBest sees only the training rows",
    "seen.free('leak', 'refit')"
   ],
   [
    "it still chooses 20 columns",
    "seen.M['w'] in (20, 4000) and 'SelectKBest' in str(seen.steps) and seen.M['ntr'] < 100"
   ],
   [
    "the score is now near 50 %",
    ".3 < seen.test < .7"
   ]
  ],
  "out": "Accuracy: 56.2%"
 },
 {
  "id": "t-scaler",
  "name": "The scaler that knew too much",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "The scaler has seen the test rows. Put the steps in the right order, or use a pipeline.",
  "hint": "Split first. fit_transform for the training rows, transform for the test rows.",
  "code": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nX, y = load_wine(return_X_y=True)\nX = StandardScaler().fit_transform(X)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = KNeighborsClassifier().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "answer": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nX, y = load_wine(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nscaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)\nX_test = scaler.transform(X_test)\nmodel = KNeighborsClassifier().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "the columns are still scaled",
    "'StandardScaler' in seen.steps"
   ],
   [
    "the scaler was fitted on training rows only",
    "seen.free('leak', 'refit')"
   ],
   [
    "there is a score on new rows",
    "seen.test is not None"
   ]
  ],
  "out": "Accuracy: 97.8%"
 },
 {
  "id": "t-refit",
  "name": "fit_transform twice",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "One word in this program is wrong. The lab marks the line.",
  "hint": "What does fit_transform learn from the test rows?",
  "code": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nscaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)\nX_test = scaler.fit_transform(X_test)\nmodel = SVC().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "answer": "from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nscaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)\nX_test = scaler.transform(X_test)\nmodel = SVC().fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "the test rows are only transformed",
    "seen.free('refit', 'leak')"
   ],
   [
    "both parts are scaled",
    "'StandardScaler' in seen.steps and abs(X_train.mean()) < 1e-6"
   ]
  ],
  "out": "Accuracy: 96.5%"
 },
 {
  "id": "t-spy",
  "name": "A column from the future",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "The model should say on the first day whether a student will pass. It is right in 100 % of the cases. One column can't be known on the first day. Remove it.",
  "hint": "Look at the tab Model: which column decides everything? When is it written down?",
  "code": "import numpy as np\nimport pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(0)\ndf = pd.read_csv(\"students.csv\").dropna()\ndf[\"certificate_no\"] = np.where(df[\"result\"] == \"pass\", rng.integers(1000, 9999, len(df)), 0)\nX = df[[\"attendance\", \"internal\", \"assignment\", \"certificate_no\"]]\ny = df[\"result\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = RandomForestClassifier(100, random_state=0).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "answer": "import numpy as np\nimport pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nrng = np.random.default_rng(0)\ndf = pd.read_csv(\"students.csv\").dropna()\ndf[\"certificate_no\"] = np.where(df[\"result\"] == \"pass\", rng.integers(1000, 9999, len(df)), 0)\nX = df[[\"attendance\", \"internal\", \"assignment\"]]\ny = df[\"result\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = RandomForestClassifier(100, random_state=0).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "the certificate number is not used",
    "'certificate_no' not in seen.M['names']"
   ],
   [
    "the other columns are still there",
    "{'attendance', 'internal', 'assignment'} <= set(seen.M['names'])"
   ],
   [
    "the lab finds no spy column",
    "seen.free('spy')"
   ]
  ],
  "out": "Accuracy: 82.9%"
 },
 {
  "id": "t-rare",
  "name": "92 % right and hardly a patient found",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "The accuracy is above 90 %, but the model hardly finds any ill person. Change the model so that it finds more than half of them.",
  "hint": "class_weight=\"balanced\" makes the rare rows count more.",
  "code": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"patients.csv\")\nX, y = df.drop(columns=\"ill\"), df[\"ill\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\nprint(confusion_matrix(y_test, model.predict(X_test)))\n",
  "answer": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"patients.csv\")\nX, y = df.drop(columns=\"ill\"), df[\"ill\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = make_pipeline(StandardScaler(), LogisticRegression(class_weight=\"balanced\"))\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\nprint(confusion_matrix(y_test, model.predict(X_test)))\n",
  "tests": [
   [
    "more than half of the ill people are found",
    "seen.recall.get('1', 0) > .5"
   ],
   [
    "it doesn't simply call everybody ill",
    "seen.recall.get('0', 0) > .5"
   ],
   [
    "the score comes from new rows",
    "seen.free('own', 'twice')"
   ]
  ],
  "out": "Accuracy: 72.0%\n[[147  61]\n [  2  15]]"
 },
 {
  "id": "t-twice",
  "name": "Copies in both boxes",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "To make the classes equal, the rare rows were copied. Then came the split. Now copies of the same row are in the training and in the test data. Repair it.",
  "hint": "Split first, then copy only training rows.",
  "code": "import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\ndf = pd.read_csv(\"patients.csv\")\nill = df[df[\"ill\"] == 1]\ndf = pd.concat([df] + [ill] * 12)\nX, y = df.drop(columns=\"ill\"), df[\"ill\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = KNeighborsClassifier(3).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "answer": "import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\ndf = pd.read_csv(\"patients.csv\")\ntrain, test = train_test_split(df, random_state=0)\ntrain = pd.concat([train] + [train[train[\"ill\"] == 1]] * 12)\nX_train, y_train = train.drop(columns=\"ill\"), train[\"ill\"]\nX_test, y_test = test.drop(columns=\"ill\"), test[\"ill\"]\nmodel = KNeighborsClassifier(3).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "no copies between training and test",
    "seen.free('twice')"
   ],
   [
    "the model is tested on new rows",
    "seen.test is not None"
   ],
   [
    "the rare rows still have more weight in training",
    "seen.M['ctr'][1] > 150"
   ]
  ],
  "out": "Accuracy: 84.9%"
 },
 {
  "id": "t-sorted",
  "name": "The class that never came",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "The flowers are sorted by kind in the table. The model knows two kinds only.",
  "hint": "shuffle=False takes the last rows as they are.",
  "code": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\niris = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=50, shuffle=False)\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "answer": "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\niris = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=50, stratify=iris.target, random_state=0)\nmodel = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "all three kinds are in the training data",
    "len(set(y_train)) == 3"
   ],
   [
    "no class is missing",
    "seen.free('gone')"
   ],
   [
    "more than 85 % right",
    "seen.test > .85"
   ]
  ],
  "out": "Accuracy: 98.0%"
 },
 {
  "id": "t-scale",
  "name": "One column drowns the others",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "kNN measures distances. Look at the tab Honest?, then bring all columns to the same size without looking at the test rows.",
  "hint": "make_pipeline(StandardScaler(), KNeighborsClassifier())",
  "code": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nwine = load_wine(as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(wine.data, wine.target, random_state=0)\nmodel = KNeighborsClassifier()\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "answer": "from sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nwine = load_wine(as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(wine.data, wine.target, random_state=0)\nmodel = make_pipeline(StandardScaler(), KNeighborsClassifier())\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "the columns have the same size",
    "seen.free('scale')"
   ],
   [
    "the test rows were not used for it",
    "seen.free('leak', 'refit')"
   ],
   [
    "more than 90 % right",
    "seen.test > .9"
   ]
  ],
  "out": "Accuracy: 97.8%"
 },
 {
  "id": "t-over",
  "name": "It knows the training rows by heart",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "100 % on the training rows, much less on new ones. Limit the tree so that both numbers come close.",
  "hint": "Try max_depth or min_samples_leaf.",
  "code": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = make_moons(500, noise=.4, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = DecisionTreeClassifier(random_state=0).fit(X_train, y_train)\nprint(f\"training {model.score(X_train, y_train):.1%}\")\nprint(f\"new rows {model.score(X_test, y_test):.1%}\")\n",
  "answer": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = make_moons(500, noise=.4, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\nmodel = DecisionTreeClassifier(max_depth=4, random_state=0).fit(X_train, y_train)\nprint(f\"training {model.score(X_train, y_train):.1%}\")\nprint(f\"new rows {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "training and new rows differ by less than 10 points",
    "seen.train - seen.test < .1"
   ],
   [
    "at least 78 % on new rows",
    "seen.test >= .78"
   ],
   [
    "it is still a decision tree",
    "seen.model == 'DecisionTreeClassifier'"
   ]
  ],
  "out": "training 88.5%\nnew rows 80.0%"
 },
 {
  "id": "t-tuned",
  "name": "The best of 40 tries",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "k is chosen with the test rows. So the test rows aren't new any more. Choose k with cross-validation on the training rows, and use the test rows once.",
  "hint": "cross_val_score(KNeighborsClassifier(k), X_train, y_train, cv=5).mean()",
  "code": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import cross_val_score, train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nX, y = make_moons(300, noise=.35, random_state=1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=.2, random_state=0)\nbest_k, best = 0, 0\nfor k in range(1, 25):\n    score = KNeighborsClassifier(k).fit(X_train, y_train).score(X_test, y_test)\n    if score > best:\n        best_k, best = k, score\nmodel = KNeighborsClassifier(best_k).fit(X_train, y_train)\nprint(f\"k = {best_k}, accuracy {model.score(X_test, y_test):.1%}\")\n",
  "answer": "from sklearn.datasets import make_moons\nfrom sklearn.model_selection import cross_val_score, train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nX, y = make_moons(300, noise=.35, random_state=1)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=.2, random_state=0)\nbest_k, best = 0, 0\nfor k in range(1, 25):\n    score = cross_val_score(KNeighborsClassifier(k), X_train, y_train, cv=5).mean()\n    if score > best:\n        best_k, best = k, score\nmodel = KNeighborsClassifier(best_k).fit(X_train, y_train)\nprint(f\"k = {best_k}, accuracy {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "cross-validation chooses k",
    "seen.cv"
   ],
   [
    "the test rows are used once",
    "seen.free('tuned') and seen.test is not None"
   ],
   [
    "best_k is one of the numbers tried",
    "1 <= best_k <= 24"
   ]
  ],
  "out": "k = 18, accuracy 90.0%"
 },
 {
  "id": "t-swap",
  "name": "Precision and recall exchanged",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "The report is wrong, but the model is fine. Which argument comes first?",
  "hint": "sklearn wants the right answers first.",
  "code": "import pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import precision_score, recall_score\nfrom sklearn.model_selection import train_test_split\ndf = pd.read_csv(\"churn.csv\")\nX, y = df.drop(columns=\"left\"), df[\"left\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = RandomForestClassifier(100, min_samples_leaf=5, class_weight=\"balanced\", random_state=0).fit(X_train, y_train)\ny_pred = model.predict(X_test)\nprecision = precision_score(y_pred, y_test)\nrecall = recall_score(y_pred, y_test)\nprint(f\"precision {precision:.2f}, recall {recall:.2f}\")\n",
  "answer": "import pandas as pd\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import precision_score, recall_score\nfrom sklearn.model_selection import train_test_split\ndf = pd.read_csv(\"churn.csv\")\nX, y = df.drop(columns=\"left\"), df[\"left\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = RandomForestClassifier(100, min_samples_leaf=5, class_weight=\"balanced\", random_state=0).fit(X_train, y_train)\ny_pred = model.predict(X_test)\nprecision = precision_score(y_test, y_pred)\nrecall = recall_score(y_test, y_pred)\nprint(f\"precision {precision:.2f}, recall {recall:.2f}\")\n",
  "tests": [
   [
    "precision is right",
    "abs(precision - ((y_pred == 1) & (y_test == 1)).sum() / (y_pred == 1).sum()) < 1e-9"
   ],
   [
    "recall is right",
    "abs(recall - ((y_pred == 1) & (y_test == 1)).sum() / (y_test == 1).sum()) < 1e-9"
   ]
  ],
  "out": "precision 0.33, recall 0.35"
 },
 {
  "id": "t-names",
  "name": "k-means with 3 % accuracy",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "The groups are good, the score says they are terrible. Use a score that doesn't care about the numbers of the groups. Put it into score.",
  "hint": "adjusted_rand_score(y, labels)",
  "code": "from sklearn.cluster import KMeans\nfrom sklearn.datasets import load_iris\nfrom sklearn.metrics import accuracy_score\nX, y = load_iris(return_X_y=True)\nlabels = (KMeans(3, n_init=10, random_state=0).fit(X).labels_ + 1) % 3\nscore = accuracy_score(y, labels)\nprint(f\"score {score:.2f}\")\n",
  "answer": "from sklearn.cluster import KMeans\nfrom sklearn.datasets import load_iris\nfrom sklearn.metrics import adjusted_rand_score\nX, y = load_iris(return_X_y=True)\nlabels = (KMeans(3, n_init=10, random_state=0).fit(X).labels_ + 1) % 3\nscore = adjusted_rand_score(y, labels)\nprint(f\"score {score:.2f}\")\n",
  "tests": [
   [
    "group numbers are no longer compared with classes",
    "seen.free('names')"
   ],
   [
    "the score is above 0.7",
    "score > .7"
   ],
   [
    "it doesn't change when the groups get other numbers",
    "abs(score - __import__('sklearn.metrics', fromlist=['x']).adjusted_rand_score(y, (labels + 2) % 3)) < 1e-9"
   ]
  ],
  "out": "score 0.73"
 },
 {
  "id": "t-auc",
  "name": "An AUC with one corner",
  "group": "A great score, and still wrong",
  "kind": "bug",
  "task": "The AUC was calculated from finished answers. Give it the probabilities.",
  "hint": "predict_proba gives two columns. The second is class 1.",
  "code": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"loans.csv\")\nX, y = df.drop(columns=\"default\"), df[\"default\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=1)\nmodel = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)\nauc = roc_auc_score(y_test, model.predict(X_test))\nprint(f\"AUC {auc:.3f}\")\n",
  "answer": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"loans.csv\")\nX, y = df.drop(columns=\"default\"), df[\"default\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=1)\nmodel = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)\nauc = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])\nprint(f\"AUC {auc:.3f}\")\n",
  "tests": [
   [
    "auc uses the probabilities",
    "abs(auc - __import__('sklearn.metrics', fromlist=['x']).roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])) < 1e-9"
   ],
   [
    "the lab agrees",
    "seen.free('hard')"
   ]
  ],
  "out": "AUC 0.933"
 },
 {
  "id": "t-zero",
  "name": "The network runs away",
  "group": "Networks with a silent mistake",
  "kind": "bug",
  "task": "One line is missing in the training loop.",
  "hint": "backward() adds to the old gradients.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 3)\ny = X @ torch.tensor([[2.], [-1.], [.5]]) + 1\nnet = nn.Linear(3, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(100):\n    loss = nn.MSELoss()(net(X), y)\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.4f}\")\n",
  "answer": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 3)\ny = X @ torch.tensor([[2.], [-1.], [.5]]) + 1\nnet = nn.Linear(3, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(100):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.4f}\")\n",
  "tests": [
   [
    "the gradients start at 0 in every step",
    "seen.free('zero')"
   ],
   [
    "the loss is below 0.001",
    "loss.item() < .001"
   ]
  ],
  "out": "loss 0.0000"
 },
 {
  "id": "t-soft",
  "name": "Softmax twice",
  "group": "Networks with a silent mistake",
  "kind": "bug",
  "task": "The network learns, but the loss gets stuck near 0.55. Take one layer out.",
  "hint": "Read what CrossEntropyLoss does itself.",
  "code": "import torch\nimport torch.nn as nn\nfrom sklearn.datasets import load_iris\ntorch.manual_seed(0)\niris = load_iris()\nX = torch.tensor((iris.data - iris.data.mean(0)) / iris.data.std(0), dtype=torch.float32)\ny = torch.tensor(iris.target)\nnet = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3), nn.Softmax(dim=1))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.02)\nfor epoch in range(200):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.3f}\")\n",
  "answer": "import torch\nimport torch.nn as nn\nfrom sklearn.datasets import load_iris\ntorch.manual_seed(0)\niris = load_iris()\nX = torch.tensor((iris.data - iris.data.mean(0)) / iris.data.std(0), dtype=torch.float32)\ny = torch.tensor(iris.target)\nnet = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.02)\nfor epoch in range(200):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.3f}\")\n",
  "tests": [
   [
    "softmax is applied once",
    "seen.free('soft')"
   ],
   [
    "the loss is below 0.2",
    "loss.item() < .2"
   ]
  ],
  "out": "loss 0.041"
 },
 {
  "id": "t-broad",
  "name": "Everyone compared with everyone",
  "group": "Networks with a silent mistake",
  "kind": "bug",
  "task": "The network learns only the average of y. Look at the shapes at the right side of the lines.",
  "hint": "net(X) has the shape [100, 1]. And y?",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(100, 2)\ny = 3 * X[:, 0] - 2 * X[:, 1]\nnet = nn.Linear(2, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(100):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(net.weight)\n",
  "answer": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(100, 2)\ny = 3 * X[:, 0] - 2 * X[:, 1]\ny = y.unsqueeze(1)\nnet = nn.Linear(2, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(100):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(net.weight)\n",
  "tests": [
   [
    "guesses and answers have the same shape",
    "seen.free('broad')"
   ],
   [
    "the weights are near 3 and -2",
    "abs(net.weight[0, 0].item() - 3) < .05 and abs(net.weight[0, 1].item() + 2) < .05"
   ]
  ],
  "out": "tensor([[ 3., -2.]], requires_grad=True)"
 },
 {
  "id": "t-eval",
  "name": "Different answers every time",
  "group": "Networks with a silent mistake",
  "kind": "bug",
  "task": "The trained network gives two different answers for the same input. One line is missing after the training.",
  "hint": "Dropout must be switched off.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 4)\ny = (X[:, 0] > 0).long()\nnet = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Dropout(0.5), nn.Linear(32, 2))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.01)\nfor epoch in range(100):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nfirst = net(X[:3])\nsecond = net(X[:3])\nprint(first)\nprint(second)\n",
  "answer": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(200, 4)\ny = (X[:, 0] > 0).long()\nnet = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Dropout(0.5), nn.Linear(32, 2))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.01)\nfor epoch in range(100):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nnet.eval()\nfirst = net(X[:3])\nsecond = net(X[:3])\nprint(first)\nprint(second)\n",
  "tests": [
   [
    "dropout is off",
    "seen.free('eval') and not net.training"
   ],
   [
    "both answers are the same",
    "torch.allclose(first, second)"
   ],
   [
    "dropout still helps in training",
    "any(type(m).__name__ == 'Dropout' for m in net.modules())"
   ]
  ],
  "out": "tensor([[-0.9738,  0.7145],\n        [ 3.0949, -3.4455],\n        [ 3.5292, -3.9474]], grad_fn=<...>)\ntensor([[-0.9738,  0.7145],\n        [ 3.0949, -3.4455],\n        [ 3.5292, -3.9474]], grad_fn=<...>)"
 },
 {
  "id": "t-lr",
  "name": "Steps that are too large",
  "group": "Networks with a silent mistake",
  "kind": "bug",
  "task": "The loss grows to nan. Choose a better learning rate, or scale the input.",
  "hint": "Try 0.0001, or divide X by 100.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.arange(1, 101).float().unsqueeze(1)\ny = 2 * X + 5\nnet = nn.Linear(1, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(300):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.3f}\")\n",
  "answer": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.arange(1, 101).float().unsqueeze(1) / 100\ny = 2 * X + 5\nnet = nn.Linear(1, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(300):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.3f}\")\n",
  "tests": [
   [
    "the loss is a number",
    "loss.item() == loss.item() and loss.item() < 1e9"
   ],
   [
    "the loss is below 10",
    "loss.item() < 10"
   ]
  ],
  "out": "loss 0.000"
 },
 {
  "id": "t-same",
  "name": "Sixteen neurons that are one",
  "group": "Networks with a silent mistake",
  "kind": "bug",
  "task": "All weights start at 0. The network can't learn XOR. Give it a better start.",
  "hint": "Remove the loop that sets the weights, or use nn.init.xavier_uniform_.",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(1)\nX = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])\ny = torch.tensor([0, 1, 1, 0])\nnet = nn.Sequential(nn.Linear(2, 16), nn.Tanh(), nn.Linear(16, 2))\nfor p in net.parameters():\n    nn.init.zeros_(p)\noptimizer = torch.optim.Adam(net.parameters(), lr=0.05)\nfor epoch in range(300):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(net(X).argmax(1))\n",
  "answer": "import torch\nimport torch.nn as nn\ntorch.manual_seed(1)\nX = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])\ny = torch.tensor([0, 1, 1, 0])\nnet = nn.Sequential(nn.Linear(2, 16), nn.Tanh(), nn.Linear(16, 2))\noptimizer = torch.optim.Adam(net.parameters(), lr=0.05)\nfor epoch in range(300):\n    loss = nn.CrossEntropyLoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(net(X).argmax(1))\n",
  "tests": [
   [
    "the neurons are different",
    "seen.free('same')"
   ],
   [
    "XOR is right",
    "net(X).argmax(1).tolist() == [0, 1, 1, 0]"
   ]
  ],
  "out": "tensor([0, 1, 1, 0])"
 },
 {
  "id": "t-other",
  "name": "The optimizer of another network",
  "group": "Networks with a silent mistake",
  "kind": "bug",
  "task": "The loss doesn't move at all. Two lines are in the wrong order.",
  "hint": "Whose parameters does the optimizer have?",
  "code": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(100, 2)\ny = (X[:, 0] + X[:, 1]).unsqueeze(1)\nnet = nn.Linear(2, 1)\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nnet = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))\nfor epoch in range(200):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.4f}\")\n",
  "answer": "import torch\nimport torch.nn as nn\ntorch.manual_seed(0)\nX = torch.randn(100, 2)\ny = (X[:, 0] + X[:, 1]).unsqueeze(1)\nnet = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 1))\noptimizer = torch.optim.SGD(net.parameters(), lr=0.1)\nfor epoch in range(200):\n    loss = nn.MSELoss()(net(X), y)\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\nprint(f\"loss {loss.item():.4f}\")\n",
  "tests": [
   [
    "the optimizer changes this network",
    "seen.free('other')"
   ],
   [
    "the loss is below 0.05",
    "loss.item() < .05"
   ]
  ],
  "out": "loss 0.0042"
 },
 {
  "id": "w-stats",
  "name": "Mean and standard deviation",
  "group": "Write it: data and Python",
  "kind": "write",
  "task": "Write stats(values). It returns the mean and the standard deviation (divide by n). No library.",
  "hint": "Second step: the average of the squared distances, then the root.",
  "code": "def stats(values):\n    # your code\n    return 0, 0\n\nprint(stats([2, 4, 4, 4, 5, 5, 7, 9]))\n",
  "answer": "def stats(values):\n    mean = sum(values) / len(values)\n    var = sum((v - mean) ** 2 for v in values) / len(values)\n    return mean, var ** 0.5\n\nprint(stats([2, 4, 4, 4, 5, 5, 7, 9]))\n",
  "tests": [
   [
    "[2, 4, 4, 4, 5, 5, 7, 9] gives 5 and 2",
    "all(abs(a - b) < 1e-9 for a, b in zip(stats([2, 4, 4, 4, 5, 5, 7, 9]), (5, 2)))"
   ],
   [
    "[10] gives 10 and 0",
    "all(abs(a - b) < 1e-9 for a, b in zip(stats([10]), (10, 0)))"
   ],
   [
    "[1, 2, 3, 4] gives 2.5 and 1.118",
    "abs(stats([1, 2, 3, 4])[1] - 1.118034) < 1e-5"
   ]
  ],
  "out": "(5.0, 2.0)"
 },
 {
  "id": "w-minmax",
  "name": "Min-max scaling",
  "group": "Write it: data and Python",
  "kind": "write",
  "task": "Write scale(values): the smallest value becomes 0, the largest 1. If all values are equal, return zeros.",
  "hint": "(v - min) / (max - min)",
  "code": "def scale(values):\n    # your code\n    return values\n\nprint(scale([10, 20, 40]))\n",
  "answer": "def scale(values):\n    lo, hi = min(values), max(values)\n    if lo == hi:\n        return [0] * len(values)\n    return [(v - lo) / (hi - lo) for v in values]\n\nprint(scale([10, 20, 40]))\n",
  "tests": [
   [
    "[10, 20, 40]",
    "[round(v, 4) for v in scale([10, 20, 40])] == [0, .3333, 1]"
   ],
   [
    "negative numbers",
    "[round(v, 4) for v in scale([-2, 0, 2])] == [0, .5, 1]"
   ],
   [
    "equal values",
    "list(scale([5, 5, 5])) == [0, 0, 0]"
   ]
  ],
  "out": "[0.0, 0.3333333333333333, 1.0]"
 },
 {
  "id": "w-bayes",
  "name": "Bayes' rule",
  "group": "Write it: data and Python",
  "kind": "write",
  "task": "Write bayes(prior, hit, false_alarm): how likely is the illness after a positive test?",
  "hint": "hit × prior, divided by all positive tests.",
  "code": "def bayes(prior, hit, false_alarm):\n    return 0\n\nprint(bayes(0.01, 0.9, 0.05))\n",
  "answer": "def bayes(prior, hit, false_alarm):\n    ill = hit * prior\n    healthy = false_alarm * (1 - prior)\n    return ill / (ill + healthy)\n\nprint(bayes(0.01, 0.9, 0.05))\n",
  "tests": [
   [
    "1 % ill, test 90 %, false alarm 5 %",
    "abs(bayes(.01, .9, .05) - .153846) < 1e-5"
   ],
   [
    "50 % ill",
    "abs(bayes(.5, .9, .1) - .9) < 1e-9"
   ],
   [
    "nobody is ill",
    "bayes(0, .9, .05) == 0"
   ]
  ],
  "out": "0.15384615384615385"
 },
 {
  "id": "w-group",
  "name": "pandas: average per group",
  "group": "Write it: data and Python",
  "kind": "write",
  "task": "Fill table with the average price for each number of bedrooms, sorted by bedrooms. Use houses.csv.",
  "hint": "df.groupby(...)[...].mean()",
  "code": "import pandas as pd\ndf = pd.read_csv(\"houses.csv\")\ntable = None\nprint(table)\n",
  "answer": "import pandas as pd\ndf = pd.read_csv(\"houses.csv\")\ntable = df.groupby(\"bedrooms\")[\"price\"].mean()\nprint(table)\n",
  "tests": [
   [
    "one row for each number of bedrooms",
    "len(table) == df[\"bedrooms\"].nunique()"
   ],
   [
    "the average for 2 bedrooms is right",
    "abs(float(table.loc[2]) - df[df[\"bedrooms\"] == 2][\"price\"].mean()) < 1e-9"
   ]
  ],
  "out": "bedrooms\n1    29.150000\n2    48.236709\n3    60.025000\n4    78.808333\n5    89.900000\nName: price, dtype: float64"
 },
 {
  "id": "w-line",
  "name": "Slope and start of the best line",
  "group": "Write it: machine learning",
  "kind": "write",
  "task": "Write fit(x, y). It returns a and b of the line y = a + b·x with the smallest squared error.",
  "hint": "b = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)², a = ȳ − b·x̄",
  "code": "def fit(x, y):\n    a = b = 0\n    return a, b\n\nprint(fit([1, 2, 3], [3, 5, 7]))\n",
  "answer": "def fit(x, y):\n    mx, my = sum(x) / len(x), sum(y) / len(y)\n    b = sum((p - mx) * (q - my) for p, q in zip(x, y)) / sum((p - mx) ** 2 for p in x)\n    a = my - b * mx\n    return a, b\n\nprint(fit([1, 2, 3], [3, 5, 7]))\n",
  "tests": [
   [
    "points on y = 1 + 2x",
    "all(abs(p - q) < 1e-9 for p, q in zip(fit([1, 2, 3], [3, 5, 7]), (1, 2)))"
   ],
   [
    "points that don't lie on a line",
    "all(abs(p - q) < 1e-6 for p, q in zip(fit([1, 2, 3, 4], [2, 4, 5, 4]), (2., .7)))"
   ]
  ],
  "out": "(1.0, 2.0)"
 },
 {
  "id": "w-gd",
  "name": "One step of gradient descent",
  "group": "Write it: machine learning",
  "kind": "write",
  "task": "Write step(a, b, x, y, lr) for the line a + b·x and the mean squared error. It returns the new a and b.",
  "hint": "The slope for a is 2 × mean(error), for b it is 2 × mean(error × x).",
  "code": "import numpy as np\n\ndef step(a, b, x, y, lr):\n    return a, b\n\nx, y = np.array([1., 2, 3]), np.array([3., 5, 7])\na = b = 0\nfor i in range(3000):\n    a, b = step(a, b, x, y, 0.05)\nprint(a, b)\n",
  "answer": "import numpy as np\n\ndef step(a, b, x, y, lr):\n    error = a + b * x - y\n    return a - lr * 2 * error.mean(), b - lr * 2 * (error * x).mean()\n\nx, y = np.array([1., 2, 3]), np.array([3., 5, 7])\na = b = 0\nfor i in range(3000):\n    a, b = step(a, b, x, y, 0.05)\nprint(a, b)\n",
  "tests": [
   [
    "first step from 0, 0 with lr 0.1",
    "np.allclose(step(0, 0, np.array([1., 2]), np.array([2., 4]), .1), (.6, 1.))"
   ],
   [
    "many steps end at 1 and 2",
    "abs(a - 1) < .01 and abs(b - 2) < .01"
   ]
  ],
  "out": "0.9999999999999907 2.0000000000000044"
 },
 {
  "id": "w-knn",
  "name": "kNN in a few lines",
  "group": "Write it: machine learning",
  "kind": "write",
  "task": "Write predict(X, y, row, k): the most common answer among the k nearest rows.",
  "hint": "Distances, argsort, then Counter.",
  "code": "import numpy as np\nfrom collections import Counter\n\ndef predict(X, y, row, k):\n    return y[0]\n\nX = np.array([[1, 1], [1, 2], [2, 1], [6, 6], [7, 6], [6, 7]])\ny = [\"red\", \"red\", \"red\", \"blue\", \"blue\", \"blue\"]\nprint(predict(X, y, [5, 5], 3))\n",
  "answer": "import numpy as np\nfrom collections import Counter\n\ndef predict(X, y, row, k):\n    distance = ((X - np.array(row)) ** 2).sum(axis=1)\n    nearest = distance.argsort()[:k]\n    return Counter(y[i] for i in nearest).most_common(1)[0][0]\n\nX = np.array([[1, 1], [1, 2], [2, 1], [6, 6], [7, 6], [6, 7]])\ny = [\"red\", \"red\", \"red\", \"blue\", \"blue\", \"blue\"]\nprint(predict(X, y, [5, 5], 3))\n",
  "tests": [
   [
    "(5, 5) is blue",
    "predict(X, y, [5, 5], 3) == 'blue'"
   ],
   [
    "(2, 2) is red",
    "predict(X, y, [2, 2], 3) == 'red'"
   ],
   [
    "k = 1 takes the nearest",
    "predict(np.array([[0], [10], [11]]), ['a', 'b', 'b'], [4], 1) == 'a' and predict(np.array([[0], [10], [11]]), ['a', 'b', 'b'], [4], 3) == 'b'"
   ]
  ],
  "out": "blue"
 },
 {
  "id": "w-entropy",
  "name": "Entropy and information gain",
  "group": "Write it: machine learning",
  "kind": "write",
  "task": "Write entropy(labels) in bits, and gain(labels, parts), where parts is a list of lists after the split.",
  "hint": "−Σ p·log2 p. The gain is the entropy before minus the weighted entropy after.",
  "code": "import math\n\ndef entropy(labels):\n    return 0\n\ndef gain(labels, parts):\n    return 0\n\nprint(entropy([\"yes\"] * 9 + [\"no\"] * 5))\n",
  "answer": "import math\n\ndef entropy(labels):\n    n = len(labels)\n    return -sum(labels.count(c) / n * math.log2(labels.count(c) / n) for c in set(labels))\n\ndef gain(labels, parts):\n    return entropy(labels) - sum(len(p) / len(labels) * entropy(p) for p in parts)\n\nprint(entropy([\"yes\"] * 9 + [\"no\"] * 5))\n",
  "tests": [
   [
    "9 yes, 5 no: 0.940",
    "abs(entropy([\"yes\"] * 9 + [\"no\"] * 5) - .940286) < 1e-5"
   ],
   [
    "only one class: 0",
    "abs(entropy([\"a\", \"a\"])) < 1e-9"
   ],
   [
    "gain of Wind in the tennis table: 0.048",
    "abs(gain([\"y\"] * 9 + [\"n\"] * 5, [[\"y\"] * 6 + [\"n\"] * 2, [\"y\"] * 3 + [\"n\"] * 3]) - .048127) < 1e-5"
   ]
  ],
  "out": "0.9402859586706311"
 },
 {
  "id": "w-metrics",
  "name": "Precision, recall and F1",
  "group": "Write it: machine learning",
  "kind": "write",
  "task": "Write metrics(real, guess) for 0 and 1. If a division is by 0, the value is 0.",
  "hint": "Count TP, FP and FN first.",
  "code": "def metrics(real, guess):\n    return 0, 0, 0\n\nprint(metrics([1, 1, 1, 0, 0], [1, 0, 1, 1, 0]))\n",
  "answer": "def metrics(real, guess):\n    tp = sum(r == 1 and g == 1 for r, g in zip(real, guess))\n    fp = sum(r == 0 and g == 1 for r, g in zip(real, guess))\n    fn = sum(r == 1 and g == 0 for r, g in zip(real, guess))\n    p = tp / (tp + fp) if tp + fp else 0\n    r = tp / (tp + fn) if tp + fn else 0\n    f = 2 * p * r / (p + r) if p + r else 0\n    return p, r, f\n\nprint(metrics([1, 1, 1, 0, 0], [1, 0, 1, 1, 0]))\n",
  "tests": [
   [
    "2 hits, 1 false alarm, 1 missed",
    "all(abs(a - 2 / 3) < 1e-9 for a in metrics([1, 1, 1, 0, 0], [1, 0, 1, 1, 0]))"
   ],
   [
    "no alarm at all gives 0",
    "tuple(metrics([1, 0], [0, 0])) == (0, 0, 0)"
   ],
   [
    "precision and recall differ",
    "all(abs(a - b) < 1e-9 for a, b in zip(metrics([1, 0, 0, 0], [1, 1, 1, 1]), (.25, 1, .4)))"
   ]
  ],
  "out": "(0.6666666666666666, 0.6666666666666666, 0.6666666666666666)"
 },
 {
  "id": "w-kmeans",
  "name": "One round of k-means",
  "group": "Write it: machine learning",
  "kind": "write",
  "task": "Write one_round(X, centre). It returns the group of each row and the new centres.",
  "hint": "Distance to each centre, argmin, then the mean of each group.",
  "code": "import numpy as np\n\ndef one_round(X, centre):\n    group = np.zeros(len(X), int)\n    return group, centre\n\nX = np.array([[1., 1], [2, 1], [8, 8], [9, 9]])\nprint(one_round(X, np.array([[0., 0], [10, 10]])))\n",
  "answer": "import numpy as np\n\ndef one_round(X, centre):\n    distance = np.linalg.norm(X[:, None] - centre, axis=2)\n    group = distance.argmin(axis=1)\n    new = np.array([X[group == k].mean(axis=0) for k in range(len(centre))])\n    return group, new\n\nX = np.array([[1., 1], [2, 1], [8, 8], [9, 9]])\nprint(one_round(X, np.array([[0., 0], [10, 10]])))\n",
  "tests": [
   [
    "the groups are 0 0 1 1",
    "list(one_round(X, np.array([[0., 0], [10, 10]]))[0]) == [0, 0, 1, 1]"
   ],
   [
    "the new centres are right",
    "np.allclose(one_round(X, np.array([[0., 0], [10, 10]]))[1], [[1.5, 1], [8.5, 8.5]])"
   ]
  ],
  "out": "(array([0, 0, 1, 1]), array([[1.5, 1. ],\n       [8.5, 8.5]]))"
 },
 {
  "id": "w-rules",
  "name": "Support, confidence and lift",
  "group": "Write it: machine learning",
  "kind": "write",
  "task": "Write rule(bills, a, b) for the rule a → b. Each bill is a set. It returns support, confidence and lift.",
  "hint": "Lift is the confidence divided by the support of b.",
  "code": "def rule(bills, a, b):\n    return 0, 0, 0\n\nbills = [{\"tea\", \"sugar\"}, {\"tea\", \"sugar\", \"milk\"}, {\"tea\"}, {\"milk\"}, {\"sugar\"}]\nprint(rule(bills, \"tea\", \"sugar\"))\n",
  "answer": "def rule(bills, a, b):\n    n = len(bills)\n    both = sum(a in x and b in x for x in bills) / n\n    pa, pb = sum(a in x for x in bills) / n, sum(b in x for x in bills) / n\n    return both, both / pa, both / pa / pb\n\nbills = [{\"tea\", \"sugar\"}, {\"tea\", \"sugar\", \"milk\"}, {\"tea\"}, {\"milk\"}, {\"sugar\"}]\nprint(rule(bills, \"tea\", \"sugar\"))\n",
  "tests": [
   [
    "support 0.4, confidence 0.667, lift 1.111",
    "all(abs(x - y) < 1e-3 for x, y in zip(rule(bills, \"tea\", \"sugar\"), (.4, .6667, 1.1111)))"
   ],
   [
    "lift is the same in both directions",
    "abs(rule(bills, \"milk\", \"tea\")[2] - rule(bills, \"tea\", \"milk\")[2]) < 1e-9 and rule(bills, \"milk\", \"tea\")[2] > 0"
   ]
  ],
  "out": "(0.4, 0.6666666666666667, 1.1111111111111114)"
 },
 {
  "id": "w-softmax",
  "name": "Softmax and cross-entropy",
  "group": "Write it: networks",
  "kind": "write",
  "task": "Write softmax(z) that also works for large numbers, and loss(z, k), the cross-entropy for the right class k.",
  "hint": "Subtract the maximum first.",
  "code": "import numpy as np\n\ndef softmax(z):\n    return z\n\ndef loss(z, k):\n    return 0\n\nprint(softmax(np.array([2., 1, .1])), loss(np.array([2., 1, .1]), 0))\n",
  "answer": "import numpy as np\n\ndef softmax(z):\n    e = np.exp(z - z.max())\n    return e / e.sum()\n\ndef loss(z, k):\n    return -np.log(softmax(z)[k])\n\nprint(softmax(np.array([2., 1, .1])), loss(np.array([2., 1, .1]), 0))\n",
  "tests": [
   [
    "[2, 1, 0.1]",
    "np.allclose(softmax(np.array([2., 1, .1])), [.659, .242, .099], atol=1e-3)"
   ],
   [
    "very large numbers",
    "np.allclose(softmax(np.array([1000., 1000])), [.5, .5])"
   ],
   [
    "the loss",
    "abs(loss(np.array([2., 1, .1]), 0) - .41703) < 1e-4"
   ]
  ],
  "out": "[0.65900114 0.24243297 0.09856589] 0.4170300162778335"
 },
 {
  "id": "w-backprop",
  "name": "Backpropagation for one neuron",
  "group": "Write it: networks",
  "kind": "write",
  "task": "For p = sigmoid(w·x + b) and the loss (p − t)², write slopes(w, b, x, t): the slope for w and for b.",
  "hint": "Chain rule: 2(p − t) · p(1 − p) · x",
  "code": "import math\n\ndef slopes(w, b, x, t):\n    return 0, 0\n\nprint(slopes(.5, 0, 2, 1))\n",
  "answer": "import math\n\ndef slopes(w, b, x, t):\n    p = 1 / (1 + math.exp(-(w * x + b)))\n    d = 2 * (p - t) * p * (1 - p)\n    return d * x, d\n\nprint(slopes(.5, 0, 2, 1))\n",
  "tests": [
   [
    "compared with tiny steps",
    "all(abs(slopes(w, b, x, t)[0] - ((1 / (1 + math.exp(-((w + 1e-6) * x + b))) - t) ** 2 - (1 / (1 + math.exp(-((w - 1e-6) * x + b))) - t) ** 2) / 2e-6) < 1e-6 for w, b, x, t in ((.5, 0, 2, 1), (-1, .3, .7, 0), (2, -1, -1.5, 1)))"
   ],
   [
    "the slope for b",
    "abs(slopes(.5, 0, 2, 1)[1] + .105754) < 1e-5"
   ]
  ],
  "out": "(-0.21150837113706686, -0.10575418556853343)"
 },
 {
  "id": "w-convsize",
  "name": "Size after a convolution",
  "group": "Write it: networks",
  "kind": "write",
  "task": "Write size(n, kernel, stride, padding) and params(inp, out, kernel), the number of weights with bias.",
  "hint": "⌊(n + 2p − k) / s⌋ + 1",
  "code": "def size(n, kernel, stride=1, padding=0):\n    return n\n\ndef params(inp, out, kernel):\n    return 0\n\nprint(size(32, 5, 1, 2), params(3, 16, 3))\n",
  "answer": "def size(n, kernel, stride=1, padding=0):\n    return (n + 2 * padding - kernel) // stride + 1\n\ndef params(inp, out, kernel):\n    return (inp * kernel * kernel + 1) * out\n\nprint(size(32, 5, 1, 2), params(3, 16, 3))\n",
  "tests": [
   [
    "32, kernel 5, padding 2",
    "size(32, 5, 1, 2) == 32"
   ],
   [
    "224, kernel 7, stride 2, padding 3",
    "size(224, 7, 2, 3) == 112"
   ],
   [
    "3 to 16 channels, kernel 3",
    "params(3, 16, 3) == 448"
   ]
  ],
  "out": "32 448"
 },
 {
  "id": "w-attention",
  "name": "Attention",
  "group": "Write it: networks",
  "kind": "write",
  "task": "Write attention(Q, K, V) with NumPy. It returns the output and the weights.",
  "hint": "softmax(Q·Kᵀ / √d) · V",
  "code": "import numpy as np\n\ndef attention(Q, K, V):\n    return V, None\n\nQ = K = V = np.eye(3)\nprint(attention(Q, K, V))\n",
  "answer": "import numpy as np\n\ndef attention(Q, K, V):\n    s = Q @ K.T / np.sqrt(K.shape[1])\n    w = np.exp(s - s.max(axis=1, keepdims=True))\n    w /= w.sum(axis=1, keepdims=True)\n    return w @ V, w\n\nQ = K = V = np.eye(3)\nprint(attention(Q, K, V))\n",
  "tests": [
   [
    "the weights of each row add up to 1",
    "np.allclose(attention(Q, K, V)[1].sum(axis=1), 1)"
   ],
   [
    "the values are right",
    "np.allclose(attention(Q, K, V)[0][0], [.471, .2645, .2645], atol=1e-3)"
   ],
   [
    "other shapes work too",
    "attention(np.ones((2, 4)), np.ones((5, 4)), np.ones((5, 7)))[0].shape == (2, 7)"
   ]
  ],
  "out": "(array([[0.47108308, 0.26445846, 0.26445846],\n       [0.26445846, 0.47108308, 0.26445846],\n       [0.26445846, 0.26445846, 0.47108308]]), array([[0.47108308, 0.26445846, 0.26445846],\n       [0.26445846, 0.47108308, 0.26445846],\n       [0.26445846, 0.26445846, 0.47108308]]))"
 },
 {
  "id": "w-tfidf",
  "name": "TF-IDF",
  "group": "Write it: language",
  "kind": "write",
  "task": "Write tfidf(word, doc, docs). tf is the share of the word in the document, idf is ln(N / number of documents with the word).",
  "hint": "Unknown words get 0.",
  "code": "import math\n\ndef tfidf(word, doc, docs):\n    return 0\n\ndocs = [t.split() for t in (\"the cat sat\", \"the dog sat\", \"the bird flew away\")]\nprint(tfidf(\"cat\", docs[0], docs))\n",
  "answer": "import math\n\ndef tfidf(word, doc, docs):\n    n = sum(word in d for d in docs)\n    return doc.count(word) / len(doc) * math.log(len(docs) / n) if n else 0\n\ndocs = [t.split() for t in (\"the cat sat\", \"the dog sat\", \"the bird flew away\")]\nprint(tfidf(\"cat\", docs[0], docs))\n",
  "tests": [
   [
    "cat in the first text: 0.366",
    "abs(tfidf(\"cat\", docs[0], docs) - .366204) < 1e-5"
   ],
   [
    "the is worth nothing",
    "abs(tfidf(\"the\", docs[0], docs)) < 1e-9"
   ],
   [
    "an unknown word",
    "tfidf(\"fish\", docs[0], docs) == 0"
   ]
  ],
  "out": "0.3662040962227032"
 },
 {
  "id": "w-bigram",
  "name": "Bigram with add-one smoothing",
  "group": "Write it: language",
  "kind": "write",
  "task": "Write prob(a, b, words): how likely is b after a, with add-one smoothing? words is the training text as a list.",
  "hint": "(count(a b) + 1) / (count(a) + V). The last word starts no pair.",
  "code": "def prob(a, b, words):\n    return 0\n\nwords = \"a b a b a c\".split()\nprint(prob(\"a\", \"b\", words))\n",
  "answer": "def prob(a, b, words):\n    pairs = list(zip(words, words[1:]))\n    return (pairs.count((a, b)) + 1) / (words[:-1].count(a) + len(set(words)))\n\nwords = \"a b a b a c\".split()\nprint(prob(\"a\", \"b\", words))\n",
  "tests": [
   [
    "P(b | a) = 3/6",
    "abs(prob(\"a\", \"b\", words) - .5) < 1e-9"
   ],
   [
    "P(a | a) = 1/6",
    "abs(prob(\"a\", \"a\", words) - 1 / 6) < 1e-9"
   ],
   [
    "all together give 1",
    "abs(sum(prob(\"b\", w, words) for w in \"abc\") - 1) < 1e-9"
   ]
  ],
  "out": "0.5"
 },
 {
  "id": "w-edit",
  "name": "Edit distance",
  "group": "Write it: language",
  "kind": "write",
  "task": "Write distance(a, b): the fewest inserts, deletes and replacements.",
  "hint": "Table D: D[i][j] = min(up + 1, left + 1, diagonal + 0 or 1)",
  "code": "def distance(a, b):\n    return 0\n\nprint(distance(\"kitten\", \"sitting\"))\n",
  "answer": "def distance(a, b):\n    row = list(range(len(b) + 1))\n    for i, x in enumerate(a, 1):\n        new = [i]\n        for j, y in enumerate(b, 1):\n            new.append(min(row[j] + 1, new[-1] + 1, row[j - 1] + (x != y)))\n        row = new\n    return row[-1]\n\nprint(distance(\"kitten\", \"sitting\"))\n",
  "tests": [
   [
    "kitten, sitting: 3",
    "distance(\"kitten\", \"sitting\") == 3"
   ],
   [
    "intention, execution: 5",
    "distance(\"intention\", \"execution\") == 5"
   ],
   [
    "an empty word",
    "distance(\"\", \"abc\") == 3 and distance(\"abc\", \"abc\") == 0"
   ]
  ],
  "out": "3"
 },
 {
  "id": "w-qlearn",
  "name": "The Q-learning step",
  "group": "Write it: machine learning",
  "kind": "write",
  "task": "Write update(q, r, best_next, alpha, gamma): the new value of Q after one step.",
  "hint": "Old value plus alpha times the surprise.",
  "code": "def update(q, r, best_next, alpha, gamma):\n    return q\n\nprint(update(2, -1, 5, .5, .9))\n",
  "answer": "def update(q, r, best_next, alpha, gamma):\n    return q + alpha * (r + gamma * best_next - q)\n\nprint(update(2, -1, 5, .5, .9))\n",
  "tests": [
   [
    "Q 2, reward -1, best next 5",
    "abs(update(2, -1, 5, .5, .9) - 2.75) < 1e-9"
   ],
   [
    "alpha 0 learns nothing",
    "update(7, 100, 3, 0, .9) == 7"
   ]
  ],
  "out": "2.75"
 },
 {
  "id": "w-project",
  "name": "Your first honest project",
  "group": "Write it: machine learning",
  "kind": "write",
  "task": "Use loans.csv. Split, build a pipeline with a scaler, train, and score on new rows. The lab must find no red or yellow mistake.",
  "hint": "make_pipeline(StandardScaler(), LogisticRegression())",
  "code": "import pandas as pd\ndf = pd.read_csv(\"loans.csv\")\nprint(df.head())\n# the column \"default\" is the answer\n",
  "answer": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\ndf = pd.read_csv(\"loans.csv\")\nX, y = df.drop(columns=\"default\"), df[\"default\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, stratify=y, random_state=0)\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nmodel.fit(X_train, y_train)\nprint(f\"Accuracy: {model.score(X_test, y_test):.1%}\")\n",
  "tests": [
   [
    "the rows were split",
    "seen.split"
   ],
   [
    "the score comes from new rows",
    "seen.test is not None and seen.free('own', 'none')"
   ],
   [
    "better than always the same answer",
    "seen.test is not None and seen.test > seen.M.get('base', 1) + .03"
   ],
   [
    "the lab finds no red mistake",
    "seen.test is not None and not seen.red"
   ]
  ],
  "out": "Accuracy: 88.0%"
 }
];
