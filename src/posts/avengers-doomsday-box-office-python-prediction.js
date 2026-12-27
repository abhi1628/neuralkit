// src/posts/avengers-doomsday-box-office-python-prediction.js
// Numbers in the text come from scripts run on the dataset in the code block; update both together.
const post = {
  "slug": "avengers-doomsday-box-office-python-prediction",
  "title": "Can Python Predict Avengers: Doomsday's Box Office? A Beginner Data Science Project",
  "date": "December 20, 2026",
  "readTime": "14 min read",
  "category": "Data Science",
  "categoryColor": "#8b5cf6",
  "excerpt": "Updated December 27 with real numbers: a live dashboard compares our Python forecast with Doomsday's actual box office, a new second-weekend model, and why it is earning less than Endgame. The original model uses 38 Marvel films, pandas and NumPy. Runs in your browser.",
  "coverEmoji": "🎬",
  "tags": [
    "Data Science",
    "Python",
    "pandas",
    "NumPy",
    "Regression",
    "Forecasting",
    "Box Office",
    "Avengers"
  ],
  "content": [
    {
      "type": "intro",
      "text": "Avengers: Doomsday opened on December 18, 2026 and broke records within hours: $75 million from Thursday previews, then $180 million on its first day in the US and Canada, previews included. Trackers expect the weekend to end somewhere between $370 million and $390 million, the biggest opening ever. Everyone is asking the same question: how much will it make in the end? It is also a perfect beginner data science problem. In this article we answer it with 38 Marvel films, about 60 lines of pandas and NumPy, and one chart, and we are honest about what the model cannot know."
    },
    {
      "type": "h2",
      "text": "Update, December 27: Ten Days Later, How Did Our Forecast Do?"
    },
    {
      "type": "p",
      "text": "We published this forecast on December 20, before the weekend numbers were final. A forecast is only useful if you check it, so here is the check. The dashboard below compares the forecast with the real box office and updates as new figures come in."
    },
    {
      "type": "callout",
      "icon": "",
      "text": "WHAT'S NEW IN THIS UPDATE  |  1. The real opening weekend ($365.3M, not the $380M we assumed) and the model rerun with it.  2. A live dashboard: domestic and worldwide totals against every forecast.  3. A new model built from the second weekend, with code you can run.  4. Why Doomsday is earning less than Endgame, and what that teaches about forecasting."
    },
    {
      "type": "box-office-tracker"
    },
    {
      "type": "h2",
      "text": "Why Doomsday Is Earning Less Than Endgame"
    },
    {
      "type": "p",
      "text": "First, be clear about what \"less\" means. Doomsday had the biggest US opening weekend ever. The money did not fail to arrive; it arrived early and is fading fast. A 66% drop in the second weekend, on Christmas weekend, is closer to Batman v Superman (69%) than to Endgame (59%) or The Force Awakens (40%), which opened on exactly the same December dates in 2015."
    },
    {
      "type": "mistakes",
      "items": [
        {
          "title": "The weakest reviews of any Avengers film",
          "text": "Critics gave it about 40% on Rotten Tomatoes, the lowest score of all 39 Marvel films. Endgame had 94% and Infinity War 85%. Many reviews called the story messy and the huge cast underused."
        },
        {
          "title": "Audiences liked it, but not like Endgame",
          "text": "Opening-night audiences gave it a B CinemaScore, the first Avengers film below an A (Endgame and The Avengers got A+). Fans are kinder than critics (about 83% audience score), but a B usually means fewer people come back a second time or tell friends to go."
        },
        {
          "title": "Fans came early",
          "text": "Marvel fans buy tickets in the first days to avoid spoilers. That makes event films front-loaded by nature, and a weak word of mouth makes it worse: the people who were going to go have mostly gone."
        },
        {
          "title": "A strong rival on the same day",
          "text": "Dune: Part Three opened on the same day with an A- CinemaScore and took many IMAX and premium screens, which earn the most per ticket."
        }
      ]
    },
    {
      "type": "p",
      "text": "Our model never saw any of this. It only knew the opening weekend. That is the main lesson of this update: when a number the model cannot see (here, how much people liked the film) turns out unusual, the forecast misses in that direction. On December 20 we wrote that weak word of mouth points to the lower scenario, and that is exactly what happened."
    },
    {
      "type": "h2",
      "text": "A New Model: What the Second Weekend Tells Us"
    },
    {
      "type": "p",
      "text": "Now we know one more number, the second weekend. So we can ask a better question: does a steep second-weekend drop mean a short run? We took eight event films, measured how much each one fell in its second weekend, and compared that with its final legs. The pattern is very strong: a straight line explains 96% of the variation (R² = 0.96). Every 1 point of extra drop costs about 0.06 of legs."
    },
    {
      "type": "p",
      "text": "Doomsday fell 66.6%. The line says its legs will be about 2.06, which means about $752 million domestic. But look at the dashboard: it already has $645 million after 10 days, and the New Year holiday week, one of the busiest of the year, is still ahead. $752 million would mean almost no money after New Year, which is very unlikely. The industry expects about $900 million."
    },
    {
      "type": "p",
      "text": "So why is a model with R² = 0.96 probably wrong? Because most of its eight films opened in spring or summer, when the weeks after the second weekend are ordinary school weeks. Doomsday's next week is a holiday week. A high R² tells you the line fits the films you gave it. It does not tell you the new case is like them. This is the third big lesson of the article: check that the case you predict looks like the data you learned from."
    },
    {
      "type": "code-block",
      "label": "drop_model.py",
      "code": "# Does a steep second weekend mean a short run? (in $ millions, US & Canada)\nimport numpy as np\nimport pandas as pd\n\nfilms = pd.DataFrame([\n    # title, opening, second weekend, final domestic\n    (\"Force Awakens\", 247.97, 149.20, 936.66),\n    (\"Black Panther\", 202.00, 111.66, 700.06),\n    (\"The Avengers\", 207.44, 103.05, 623.36),\n    (\"Infinity War\", 257.70, 114.75, 678.82),\n    (\"Endgame\", 357.12, 147.38, 858.37),\n    (\"Age of Ultron\", 191.27, 77.75, 459.01),\n    (\"Brand New Day\", 360.00, 144.25, 968.00),\n    (\"Batman v Superman\", 166.01, 51.34, 330.36),\n], columns=[\"title\", \"opening\", \"weekend2\", \"domestic\"])\n\nfilms[\"drop\"] = 100 * (1 - films[\"weekend2\"] / films[\"opening\"])\nfilms[\"legs\"] = films[\"domestic\"] / films[\"opening\"]\n\nslope, intercept = np.polyfit(films[\"drop\"], films[\"legs\"], 1)\nr2 = np.corrcoef(films[\"drop\"], films[\"legs\"])[0, 1] ** 2\nprint(films[[\"title\", \"drop\", \"legs\"]].round(2).to_string(index=False))\nprint(f\"\\nlegs = {slope:.3f} * drop + {intercept:.2f}   (R² = {r2:.2f})\")\n\n# Avengers: Doomsday\nOPENING, WEEKEND2, SO_FAR = 365.3, 122.0, 644.7\ndrop = 100 * (1 - WEEKEND2 / OPENING)\nlegs = slope * drop + intercept\nprint(f\"\\nDoomsday fell {drop:.1f}% -> predicted legs {legs:.2f}\")\nprint(f\"Predicted final domestic: ${OPENING * legs:.0f}M (already ${SO_FAR}M after 10 days)\")\n"
    },
    {
      "type": "code-block",
      "label": "Output",
      "code": "            title  drop  legs\n    Force Awakens 39.83  3.78\n    Black Panther 44.72  3.47\n     The Avengers 50.32  3.01\n     Infinity War 55.47  2.63\n          Endgame 58.73  2.40\n    Age of Ultron 59.35  2.40\n    Brand New Day 59.93  2.69\nBatman v Superman 69.07  1.99\n\nlegs = -0.062 * drop + 6.18   (R² = 0.96)\n\nDoomsday fell 66.6% -> predicted legs 2.06\nPredicted final domestic: $752M (already $644.7M after 10 days)"
    },
    {
      "type": "callout",
      "icon": "",
      "text": "OUR READ, DECEMBER 27  |  Domestic: most likely $850M to $950M, near our old front-loaded case ($876M with the real opening). Worldwide: about $2.2B to $2.5B, the regression model. The Avengers ratio (3.03×) is too high: Doomsday is earning about 2.5× its domestic total so far."
    },
    {
      "type": "h2",
      "text": "The Original Forecast (December 20, Kept Unchanged)"
    },
    {
      "type": "p",
      "text": "A snapshot of the original model, built from the figures and assumptions used in this article. The estimates below are deliberately preserved: the goal is not to make a forecast look perfect, but to make the reasoning visible and give readers a clear benchmark to revisit as the theatrical run unfolds."
    },
    {
      "type": "callout",
      "icon": "🎬",
      "text": "THE MODEL'S STARTING POINT  |  Assumed opening weekend: $380M. Comparable big openers suggest domestic legs between 2.40 and 3.01, with 2.63 as the midpoint. Think of this as a range of possibilities—not a verdict on the film."
    },
    {
      "type": "table",
      "headers": [
        "Model scenario",
        "Domestic estimate",
        "Worldwide (regression)",
        "Worldwide (Avengers ratio)"
      ],
      "rows": [
        [
          "Cautious · front-loaded",
          "$912M",
          "$2.33B",
          "$2.76B"
        ],
        [
          "Central · typical legs",
          "$1.001B",
          "$2.57B",
          "$3.03B"
        ],
        [
          "Optimistic · strong word of mouth",
          "$1.144B",
          "$2.96B",
          "$3.47B"
        ]
      ]
    },
    {
      "type": "p",
      "text": "How to read the range: the cautious case still points to a remarkable domestic run. The central case gives us a useful planning benchmark, while the optimistic case shows what sustained audience enthusiasm could make possible. The two worldwide columns are not competing promises: one learns from the full MCU dataset, while the other uses the smaller set of Avengers event films."
    },
    {
      "type": "callout",
      "icon": "📈",
      "text": "A forecast is a starting line, not a finish line. As real collections arrive, compare them with these benchmarks, ask which assumptions are holding up, and update the model transparently. A thoughtful model that learns is more valuable than a bold prediction that never gets tested."
    },
    {
      "type": "h2",
      "text": "The Question, Stated Like a Data Scientist"
    },
    {
      "type": "p",
      "text": "\"Will Doomsday be a hit?\" cannot be measured. \"Given its opening weekend, what will its final US and Canada total be, and what will it make worldwide?\" can. That rewording is the first real skill in data science: turn a vague question into one with a number you can check later. We will check ours: the final totals arrive over the next two months."
    },
    {
      "type": "p",
      "text": "We know one number already: the opening weekend. Everything else has to be estimated from how earlier films behaved after their openings. That is the whole method: learn the pattern from the past, apply it to the new case, and say how unsure you are."
    },
    {
      "type": "h2",
      "text": "Step 1: The Data"
    },
    {
      "type": "p",
      "text": "For every Marvel Cinematic Universe film from Iron Man (2008) to Spider-Man: Brand New Day (2026) we need three numbers: the opening weekend in the US and Canada, the final US and Canada total (called \"domestic\"), and the worldwide total. These are published by Box Office Mojo; we used the rounded figures compiled by BoxOfficeWatch and checked them against Wikipedia. All figures are in millions of US dollars, rounded to one decimal, as of mid-December 2026. Avengers: Endgame's totals include its 2026 re-release."
    },
    {
      "type": "p",
      "text": "Thirty-eight films is a small dataset, and that is fine. A small, clean dataset you understand beats a huge one you don't. Here are the films that opened above $150 million, the group Doomsday belongs to:"
    },
    {
      "type": "table",
      "headers": [
        "Film",
        "Opening",
        "Domestic",
        "Legs"
      ],
      "rows": [
        [
          "Spider-Man: Brand New Day (2026)",
          "$360.1M",
          "$968.0M",
          "2.69"
        ],
        [
          "Avengers: Endgame (2019)",
          "$357.1M",
          "$898.5M",
          "2.52"
        ],
        [
          "Spider-Man: No Way Home (2021)",
          "$260.0M",
          "$814.8M",
          "3.13"
        ],
        [
          "Avengers: Infinity War (2018)",
          "$257.8M",
          "$678.8M",
          "2.63"
        ],
        [
          "Deadpool & Wolverine (2024)",
          "$211.4M",
          "$636.8M",
          "3.01"
        ],
        [
          "The Avengers (2012)",
          "$207.0M",
          "$623.4M",
          "3.01"
        ],
        [
          "Black Panther (2018)",
          "$202.0M",
          "$700.1M",
          "3.47"
        ],
        [
          "Avengers: Age of Ultron (2015)",
          "$191.3M",
          "$459.0M",
          "2.40"
        ],
        [
          "Doctor Strange in the Multiverse of Madness (2022)",
          "$187.4M",
          "$411.3M",
          "2.19"
        ],
        [
          "Black Panther: Wakanda Forever (2022)",
          "$181.3M",
          "$453.8M",
          "2.50"
        ],
        [
          "Captain America: Civil War (2016)",
          "$179.1M",
          "$408.1M",
          "2.28"
        ],
        [
          "Iron Man 3 (2013)",
          "$174.0M",
          "$409.0M",
          "2.35"
        ],
        [
          "Captain Marvel (2019)",
          "$153.4M",
          "$426.8M",
          "2.78"
        ]
      ]
    },
    {
      "type": "h2",
      "text": "Step 2: \"Legs\", the One Number That Matters"
    },
    {
      "type": "p",
      "text": "Box office analysts use a simple ratio called legs: final domestic total divided by opening weekend. A film with legs of 3.0 earns three times its opening in total. Front-loaded films, where fans rush in on day one and word of mouth is weak, end near 2.2 to 2.4. Films people keep recommending reach 3 or more."
    },
    {
      "type": "p",
      "text": "In pandas this is one line: df[\"legs\"] = df[\"domestic\"] / df[\"opening\"]. Across all 38 films the median is 2.65. For the 13 films that opened above $150 million the middle half runs from 2.40 to 3.01, with a median of 2.63. We use the big openers only, because a film that opens at $380 million has already used up much of its audience on the first weekend, the way the Avengers films did."
    },
    {
      "type": "callout",
      "icon": "📌",
      "text": "Why the 25th and 75th percentiles instead of the lowest and highest? Extremes are usually special cases (Black Panther's 3.47 came from months of word of mouth and a February release with little competition). The middle half of comparable films gives a range that is neither naive nor alarmist."
    },
    {
      "type": "h2",
      "text": "Step 3: The Domestic Forecast"
    },
    {
      "type": "p",
      "text": "Multiply the opening by the three legs values. With an opening of $380 million (a middle estimate between Deadline's \"$370M+\" and The Numbers' $388 million model on Saturday): (The real opening turned out to be $365.3 million; the update at the top reruns everything with it.)"
    },
    {
      "type": "table",
      "headers": [
        "Scenario",
        "Legs",
        "Domestic total"
      ],
      "rows": [
        [
          "Front-loaded (like Age of Ultron)",
          "2.40",
          "about $912M"
        ],
        [
          "Typical big Marvel opener",
          "2.63",
          "about $1.0B"
        ],
        [
          "Strong word of mouth",
          "3.01",
          "about $1.14B"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Even the cautious scenario would put Doomsday among the biggest domestic grosses ever. The middle one would make it the first film ever to reach $1 billion in the US and Canada alone; the current record holder, Spider-Man: Brand New Day, stands at roughly $960 million."
    },
    {
      "type": "h2",
      "text": "Step 4: From Domestic to Worldwide, With a Regression"
    },
    {
      "type": "p",
      "text": "To turn a domestic total into a worldwide one, we fit a straight line. Box office numbers grow multiplicatively, so we fit the line on their logarithms: log(worldwide) = a × log(domestic) + b. NumPy does it in one call, np.polyfit(x, y, 1)."
    },
    {
      "type": "p",
      "text": "The fit is good: R² = 0.93, meaning the line explains 93% of the variation between films. The slope is 1.06, so worldwide grosses grow slightly faster than domestic ones. But the typical error is about ±18%, and that matters: on a $2.5 billion forecast, 18% is $450 million either way. Always report the error with the estimate."
    },
    {
      "type": "p",
      "text": "The regression says a $1.0 billion domestic run means about $2.57 billion worldwide."
    },
    {
      "type": "h2",
      "text": "Two Reasonable Models, Two Different Answers"
    },
    {
      "type": "p",
      "text": "Now look only at the four Avengers films. Their worldwide totals are about 3.03 times their domestic totals, much higher than the MCU average, because team-up films are events abroad too. Using that ratio instead, a $1.0 billion domestic run means about $3.03 billion worldwide, which would be record territory."
    },
    {
      "type": "p",
      "text": "So which is right: $2.57 billion or $3.03 billion? Both are defensible. The regression uses all 38 films but treats Doomsday like an average Marvel film. The Avengers ratio fits Doomsday's type but rests on just four films. This is the second big lesson: the choice of comparison group can move your answer more than any algorithm. Report both, explain why they differ, and let the real number teach you which assumption was better."
    },
    {
      "type": "code-block",
      "label": "Output (December 20, OPENING = 380)",
      "code": "38 films, 13 opened above $150M\nLegs of big openers: 25th 2.40 | median 2.63 | 75th 3.01\nWorldwide fit: log(ww) = 1.06*log(dom) + 0.55, R² = 0.93\nAvengers films: worldwide = 3.03 x domestic\n\nForecast for an $380M opening:\nscenario      legs   domestic   ww (fit)  ww (Avengers)\nfront-loaded  2.40       912M      2.33B          2.76B\ntypical       2.63      1001M      2.57B          3.03B\nstrong legs   3.01      1144M      2.96B          3.47B"
    },
    {
      "type": "h2",
      "text": "The Full Program (Run It in Your Browser)"
    },
    {
      "type": "p",
      "text": "Here is the complete analysis. Press Run in Playground: it runs on your own device with pandas, NumPy and matplotlib, prints the forecast table and draws the chart of opening weekend against final domestic total, with Doomsday's forecast range as the orange star. OPENING is now set to the real opening, $365.3 million. Change it back to 380 to see the original December 20 forecast."
    },
    {
      "type": "code-block",
      "label": "doomsday_forecast.py",
      "code": "# Can Python predict Avengers: Doomsday's box office?\n# Data: MCU films, in $ millions (opening weekend and domestic = US & Canada).\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\nfilms = [\n    # title, year, opening, domestic, worldwide\n    (\"Iron Man\", 2008, 98.6, 318.6, 584.9),\n    (\"The Incredible Hulk\", 2008, 55.4, 134.8, 265.6),\n    (\"Iron Man 2\", 2010, 128.0, 312.4, 621.2),\n    (\"Thor\", 2011, 65.7, 181.0, 449.3),\n    (\"Captain America: TFA\", 2011, 65.1, 176.7, 370.6),\n    (\"The Avengers\", 2012, 207.0, 623.4, 1515.0),\n    (\"Iron Man 3\", 2013, 174.0, 409.0, 1215.0),\n    (\"Thor: The Dark World\", 2013, 85.7, 206.4, 644.6),\n    (\"Captain America: TWS\", 2014, 95.0, 259.7, 714.4),\n    (\"Guardians of the Galaxy\", 2014, 94.3, 333.7, 770.9),\n    (\"Avengers: Age of Ultron\", 2015, 191.3, 459.0, 1395.0),\n    (\"Ant-Man\", 2015, 57.2, 180.2, 518.9),\n    (\"Captain America: Civil War\", 2016, 179.1, 408.1, 1152.0),\n    (\"Doctor Strange\", 2016, 85.1, 232.6, 676.3),\n    (\"Guardians Vol. 2\", 2017, 146.5, 389.8, 869.1),\n    (\"Spider-Man: Homecoming\", 2017, 117.0, 334.6, 878.9),\n    (\"Thor: Ragnarok\", 2017, 122.7, 315.1, 850.5),\n    (\"Black Panther\", 2018, 202.0, 700.1, 1334.0),\n    (\"Avengers: Infinity War\", 2018, 257.8, 678.8, 2048.0),\n    (\"Ant-Man and the Wasp\", 2018, 75.8, 216.6, 623.1),\n    (\"Captain Marvel\", 2019, 153.4, 426.8, 1130.0),\n    (\"Avengers: Endgame\", 2019, 357.1, 898.5, 2939.0),\n    (\"Spider-Man: Far From Home\", 2019, 92.6, 391.4, 1137.0),\n    (\"Black Widow\", 2021, 80.4, 183.7, 379.8),\n    (\"Shang-Chi\", 2021, 71.4, 224.5, 432.2),\n    (\"Eternals\", 2021, 71.0, 164.9, 402.1),\n    (\"Spider-Man: No Way Home\", 2021, 260.0, 814.8, 1921.0),\n    (\"Doctor Strange MoM\", 2022, 187.4, 411.3, 955.8),\n    (\"Thor: Love and Thunder\", 2022, 144.2, 343.3, 760.9),\n    (\"Black Panther: Wakanda Forever\", 2022, 181.3, 453.8, 859.2),\n    (\"Ant-Man: Quantumania\", 2023, 106.1, 214.5, 476.1),\n    (\"Guardians Vol. 3\", 2023, 118.4, 359.0, 845.6),\n    (\"The Marvels\", 2023, 46.1, 84.5, 206.1),\n    (\"Deadpool & Wolverine\", 2024, 211.4, 636.8, 1338.0),\n    (\"Captain America: BNW\", 2025, 88.8, 200.5, 415.1),\n    (\"Thunderbolts*\", 2025, 74.3, 190.3, 382.5),\n    (\"Fantastic Four: First Steps\", 2025, 117.6, 274.3, 521.9),\n    (\"Spider-Man: Brand New Day\", 2026, 360.1, 968.0, 2537.0),\n]\ndf = pd.DataFrame(films, columns=[\"title\", \"year\", \"opening\", \"domestic\", \"worldwide\"])\n\n# Doomsday's opening weekend in $ millions. Estimate on Sunday, 20 Dec 2026:\n# change it to the final figure when it is announced.\nOPENING = 365.3  # the real opening; the December 20 forecast used 380\n\n# 1) Legs = domestic total / opening weekend\ndf[\"legs\"] = df[\"domestic\"] / df[\"opening\"]\nbig = df[df[\"opening\"] >= 150]  # films that opened like an event\nlow, mid, high = big[\"legs\"].quantile([0.25, 0.50, 0.75])\n\n# 2) Worldwide: straight line between log(domestic) and log(worldwide)\nx, y = np.log(df[\"domestic\"]), np.log(df[\"worldwide\"])\nslope, intercept = np.polyfit(x, y, 1)\nr2 = 1 - ((y - (slope * x + intercept)) ** 2).sum() / ((y - y.mean()) ** 2).sum()\ndef worldwide_from(domestic):\n    return np.exp(slope * np.log(domestic) + intercept)\n\n# 3) Avengers films earn more abroad than other MCU films\navengers = df[df[\"title\"].str.contains(\"Avengers\")]\navengers_ratio = (avengers[\"worldwide\"] / avengers[\"domestic\"]).median()\n\nprint(f\"{len(df)} films, {len(big)} opened above $150M\")\nprint(f\"Legs of big openers: 25th {low:.2f} | median {mid:.2f} | 75th {high:.2f}\")\nprint(f\"Worldwide fit: log(ww) = {slope:.2f}*log(dom) + {intercept:.2f}, R² = {r2:.2f}\")\nprint(f\"Avengers films: worldwide = {avengers_ratio:.2f} x domestic\\n\")\nprint(f\"Forecast for an ${OPENING}M opening:\")\nprint(f\"{'scenario':<12}{'legs':>6}{'domestic':>11}{'ww (fit)':>11}{'ww (Avengers)':>15}\")\nfor name, legs in [(\"front-loaded\", low), (\"typical\", mid), (\"strong legs\", high)]:\n    dom = OPENING * legs\n    print(f\"{name:<12}{legs:>6.2f}{dom:>10.0f}M{worldwide_from(dom)/1000:>10.2f}B{dom*avengers_ratio/1000:>14.2f}B\")\n\n# Chart: opening vs domestic total, with lines of equal legs\nfig, ax = plt.subplots(figsize=(7, 4.5))\nax.scatter(df[\"opening\"], df[\"domestic\"], color=\"#94a3b8\", label=\"MCU films\")\nax.scatter(avengers[\"opening\"], avengers[\"domestic\"], color=\"#047857\", label=\"Avengers films\")\nxs = np.array([40, 420])\nfor legs, style in [(low, \":\"), (mid, \"--\"), (high, \":\")]:\n    ax.plot(xs, xs * legs, style, color=\"#64748b\", linewidth=1)\nax.errorbar([OPENING], [OPENING * mid], yerr=[[OPENING * (mid - low)], [OPENING * (high - mid)]],\n            fmt=\"*\", markersize=14, color=\"#f97316\", capsize=6, label=\"Doomsday forecast\")\nfor _, r in df[df[\"opening\"] > 250].iterrows():\n    ax.annotate(r[\"title\"], (r[\"opening\"], r[\"domestic\"]), fontsize=7, xytext=(-5, 6), textcoords=\"offset points\", ha=\"right\")\nax.set_xlabel(\"Opening weekend ($M)\")\nax.set_ylabel(\"Domestic total ($M)\")\nax.set_title(\"Opening weekend vs final domestic total\")\nax.legend(loc=\"upper left\", fontsize=8)\nplt.tight_layout()\nplt.show()"
    },
    {
      "type": "h2",
      "text": "What the Model Cannot See"
    },
    {
      "type": "p",
      "text": "A model is only as good as the information inside it. Ours knows openings and totals. It does not know:"
    },
    {
      "type": "mistakes",
      "items": [
        {
          "title": "Reviews and word of mouth",
          "text": "Doomsday opened to the weakest reviews of any Avengers film, according to early coverage. Weak word of mouth usually means a front-loaded run, which points to the lower scenario."
        },
        {
          "title": "The calendar",
          "text": "December releases often have long runs because schools and offices close for the holidays. Star Wars: The Force Awakens opened on December 18, 2015 and earned 3.78 times its opening; No Way Home, another December film, reached 3.13. That pushes the other way."
        },
        {
          "title": "Competition",
          "text": "Dune: Part Three opened the same day. Two event films share premium screens such as IMAX, which can cap Doomsday's later weekends."
        },
        {
          "title": "Ticket prices",
          "text": "A dollar in 2008 bought more tickets than a dollar in 2026. We did not adjust for inflation, which slightly favours recent films in this dataset."
        }
      ]
    },
    {
      "type": "p",
      "text": "Good forecasters write these down before the result is known. When the final number lands, you can see which of them mattered most."
    },
    {
      "type": "h2",
      "text": "Try It Yourself"
    },
    {
      "type": "checklist",
      "items": [
        "☐ Run the program with OPENING = 380 and then 365.3, and see how much each forecast moves",
        "☐ Add release_month to the drop model and check whether December films keep earning longer",
        "☐ Add a column release_month and compare the legs of December films with summer films",
        "☐ Fit the worldwide line on Avengers films only and compare it with the full fit",
        "☐ Change the $150M cut-off for big openers to $100M or $200M and see how the range moves",
        "☐ Add Star Wars or DC films and check whether legs behave the same way outside Marvel"
      ]
    },
    {
      "type": "p",
      "text": "We are tracking the real totals in the dashboard at the top of this article and will keep updating it until the run ends. If you build a better model, share it in the comments below."
    },
    {
      "type": "p",
      "text": "Sources: opening-weekend, domestic and worldwide figures from Box Office Mojo, as compiled by BoxOfficeWatch and checked against Wikipedia's List of Marvel Cinematic Universe films (as of mid-December 2026); Avengers: Doomsday preview, opening-day and weekend estimates from Deadline, Variety and The Numbers (December 18 to 20, 2026); The Force Awakens figures from Box Office Mojo. Calculations are our own and are shown in the code above. Update (December 27): real weekend and running totals from Box Office Mojo, Deadline, TheWrap, ScreenStat, World of Reel and Disney; second weekends and final totals of the comparison films from Box Office Mojo (Brand New Day from TheWrap); reviews from Rotten Tomatoes and CinemaScore, as reported by Variety and 9to5Marvel."
    }
  ],
  "updated": "December 27, 2026"
};

export default post;
