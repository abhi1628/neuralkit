// Made by build.mjs: the list of experiments and exercises for the website
export const labs = [
 {
  "id": "newton-rings",
  "group": "Wave optics",
  "for": [
   "BT201 2"
  ],
  "name": "Wavelength of sodium light with Newton's rings",
  "note": "Measure the diameters of dark rings with a travelling microscope and find the wavelength of sodium light.",
  "formula": "λ = (D²ₘ − D²ₙ) / (4R (m − n)), the slope of D² against n divided by 4R",
  "given": [
   [
    "Radius of the lens R",
    "990 mm"
   ]
  ],
  "ins": [
   "Microscope screw, least count 0.01 mm"
  ],
  "steps": [
   "Turn the screw until the cross-wire stands on the dark centre, then count outwards.",
   "Go beyond ring 20 on the left and turn back towards the centre only once.",
   "Read the left edge of the rings 19, 16, 13, 10, 7 and 4. Go on through the centre and read the right sides.",
   "Never turn back in between.",
   "Draw D² against n and take the slope."
  ],
  "once": [],
  "cols": [
   "No.",
   "Ring n",
   "Left (mm)",
   "Right (mm)",
   "D (mm)",
   "D² (mm²)"
  ],
  "rows": [
   [
    "1",
    "4",
    "23.41",
    "26.41",
    "3.00",
    "9.000"
   ],
   [
    "2",
    "7",
    "22.91",
    "26.92",
    "4.01",
    "16.080"
   ],
   [
    "3",
    "10",
    "22.51",
    "27.32",
    "4.81",
    "23.136"
   ],
   [
    "4",
    "13",
    "22.16",
    "27.65",
    "5.49",
    "30.140"
   ],
   [
    "5",
    "16",
    "21.87",
    "27.95",
    "6.08",
    "36.966"
   ],
   [
    "6",
    "19",
    "21.58",
    "28.23",
    "6.65",
    "44.223"
   ]
  ],
  "calc": [
   "Slope of D² against n = 2.341 mm²",
   "λ = slope / 4R = 2.341 / (4 × 990) = 0.0005911 mm"
  ],
  "result": "Wavelength λ = 591.1 ± 1.5 nm",
  "viva": [
   [
    "Why is the centre dark?",
    "There the air film has no thickness. The light reflected at the lower glass is turned by half a wave, so the two waves cancel."
   ],
   [
    "Why do the rings come closer together outside?",
    "The film gets thicker faster, because the lens surface is curved. The radius grows only with √n."
   ],
   [
    "Why is the slope used and not one ring?",
    "Dust can lift the lens a little. That shifts all D² by the same amount, and the slope doesn't change."
   ],
   [
    "What happens with water in the gap?",
    "The wavelength in water is shorter, so all rings shrink by √1.33."
   ]
  ]
 },
 {
  "id": "double-slit",
  "group": "Wave optics",
  "for": [
   "BT201 4"
  ],
  "name": "Young's double slit",
  "note": "Find the wavelength from the distance of the fringes behind two narrow slits.",
  "formula": "λ = β d / D, with the fringe width β",
  "given": [
   [
    "Distance of the slits d",
    "0.27 mm"
   ]
  ],
  "ins": [
   "Micrometer eyepiece, least count 0.01 mm",
   "Optical bench, least count 5 mm"
  ],
  "steps": [
   "Set a screen distance D.",
   "Put the cross-wire on the middle of a bright fringe and read. Call it fringe 0.",
   "Move on over about ten fringes, count them, and read again.",
   "Repeat for five distances. β grows in proportion to D."
  ],
  "once": [],
  "cols": [
   "No.",
   "D (mm)",
   "Fringe 0 (mm)",
   "Fringes N",
   "Fringe N (mm)",
   "β (mm)"
  ],
  "rows": [
   [
    "1",
    "700",
    "7.50",
    "6",
    "16.65",
    "1.525"
   ],
   [
    "2",
    "900",
    "8.14",
    "5",
    "17.97",
    "1.966"
   ],
   [
    "3",
    "1100",
    "7.27",
    "4",
    "16.88",
    "2.402"
   ],
   [
    "4",
    "1300",
    "9.23",
    "3",
    "17.75",
    "2.840"
   ],
   [
    "5",
    "1500",
    "8.81",
    "3",
    "18.61",
    "3.267"
   ]
  ],
  "calc": [
   "Slope of β against D = 0.002179",
   "λ = slope × d = 0.002179 × 0.27 mm = 0.0005882 mm"
  ],
  "result": "Wavelength λ = 588.24 ± 0.80 nm",
  "viva": [
   [
    "Why must both slits get light from one slit?",
    "Only then the two waves keep a fixed phase difference. Two lamps would give no fringes."
   ],
   [
    "What happens to the fringes when d becomes smaller?",
    "They get wider, because β = λD/d."
   ],
   [
    "Why count ten fringes and not one?",
    "The error of the two readings is then divided by ten."
   ],
   [
    "What is seen with white light?",
    "A white fringe in the middle and a few coloured ones beside it."
   ]
  ]
 },
 {
  "id": "telescope-resolving",
  "group": "Wave optics",
  "for": [
   "BT201 3"
  ],
  "name": "Resolving power of a telescope",
  "note": "Close the slit in front of a telescope until the lines of a grid just melt together, and test Rayleigh's rule.",
  "formula": "Smallest angle: d / D = λ / a, so the resolving power is D / d = a / λ",
  "given": [
   [
    "Distance of the grid lines d",
    "1.5 mm"
   ],
   [
    "Light",
    "sodium, 589.3 nm"
   ]
  ],
  "ins": [
   "Slit with vernier, least count 0.01 mm"
  ],
  "steps": [
   "Close the slit and read its vernier: this is the zero error.",
   "Set the distance D and open the slit. The lines of the grid are sharp.",
   "Close the slit slowly until the lines just vanish. Read it.",
   "Repeat for five distances."
  ],
  "once": [
   [
    "Reading with closed slit",
    "0.07 mm"
   ]
  ],
  "cols": [
   "No.",
   "D (mm)",
   "Slit reading (mm)",
   "a (mm)",
   "D/d"
  ],
  "rows": [
   [
    "1",
    "2000",
    "0.87",
    "0.80",
    "1333"
   ],
   [
    "2",
    "3000",
    "1.26",
    "1.19",
    "2000"
   ],
   [
    "3",
    "4000",
    "1.67",
    "1.60",
    "2667"
   ],
   [
    "4",
    "5000",
    "2.04",
    "1.97",
    "3333"
   ],
   [
    "5",
    "6000",
    "2.42",
    "2.35",
    "4000"
   ]
  ],
  "calc": [
   "Slope of a against D/d = 0.000582 mm",
   "This is the wavelength: 582 nm. The rule of Rayleigh holds when it is close to 589 nm."
  ],
  "result": "Mean wavelength λ from the limit = 582.0 ± 2.4 nm",
  "viva": [
   [
    "What does Rayleigh's criterion say?",
    "Two points are just resolved when the middle of one diffraction pattern falls on the first minimum of the other."
   ],
   [
    "Why does a wider opening show more?",
    "Diffraction spreads the light by about λ/a. A wide opening spreads it less."
   ],
   [
    "Where does the factor 1.22 come from?",
    "It belongs to a round opening. For a slit it is 1."
   ],
   [
    "Does a stronger eyepiece resolve more?",
    "No. It only makes the blurred picture larger."
   ]
  ]
 },
 {
  "id": "single-slit",
  "group": "Wave optics",
  "for": [
   "BT201 7",
   "12"
  ],
  "name": "Laser wavelength with a single slit",
  "note": "Measure the dark places behind a narrow slit and find the wavelength of the diode laser.",
  "formula": "a sin θ = m λ, for small angles λ = a xₘ / (m D)",
  "given": [
   [
    "Slit width a",
    "0.14 mm"
   ]
  ],
  "ins": [
   "Scale on the screen, least count 0.5 mm"
  ],
  "steps": [
   "Set the distance of the screen.",
   "Move the pointer to the first dark place on the left and read. Then the first one on the right.",
   "Repeat for m = 2, 3 and 4.",
   "The middle band is twice as wide as the others. Don't count its half as a minimum."
  ],
  "once": [],
  "cols": [
   "No.",
   "D (mm)",
   "Minimum m",
   "Left (mm)",
   "Right (mm)",
   "sin θ"
  ],
  "rows": [
   [
    "1",
    "2000",
    "1",
    "69.0",
    "87.5",
    "0.00462"
   ],
   [
    "2",
    "2000",
    "2",
    "60.0",
    "97.5",
    "0.00937"
   ],
   [
    "3",
    "2000",
    "3",
    "50.5",
    "106.5",
    "0.01400"
   ],
   [
    "4",
    "2000",
    "4",
    "41.0",
    "116.0",
    "0.01875"
   ]
  ],
  "calc": [
   "Slope of sin θ against m = 0.004687",
   "λ = a × slope = 0.14 × 0.004687 = 0.0006561 mm"
  ],
  "result": "Wavelength λ = 656.1 ± 3.0 nm",
  "viva": [
   [
    "What happens when the slit becomes narrower?",
    "The pattern becomes wider. The width goes with λ/a."
   ],
   [
    "Why is the middle bright band twice as wide?",
    "It reaches from the first minimum on one side to the first on the other."
   ],
   [
    "Why does a slit show diffraction, but a door doesn't?",
    "The slit is only some hundred wavelengths wide, the door more than a million."
   ]
  ]
 },
 {
  "id": "laser-grating",
  "group": "Wave optics",
  "for": [
   "BT201 15"
  ],
  "name": "Laser wavelength with a grating",
  "note": "Find the wavelength of a laser from the bright spots behind a plane transmission grating.",
  "formula": "d sin θ = n λ, with tan θ = xₙ / D",
  "given": [
   [
    "Lines of the grating",
    "300 per mm"
   ]
  ],
  "ins": [
   "Scale on the screen, least count 0.5 mm"
  ],
  "steps": [
   "The brightest spot in the middle is order 0.",
   "Read the spots of order 1 on both sides, then order 2 when it is there.",
   "Repeat with another screen distance.",
   "Use sin θ, not tan θ: the angles are not small."
  ],
  "once": [],
  "cols": [
   "No.",
   "D (mm)",
   "Order n",
   "Left (mm)",
   "Right (mm)",
   "θ (°)",
   "λ (nm)"
  ],
  "rows": [
   [
    "1",
    "300",
    "1",
    "152.5",
    "249.5",
    "9.183",
    "532.0"
   ],
   [
    "2",
    "400",
    "1",
    "136.5",
    "265.5",
    "9.160",
    "530.6"
   ],
   [
    "3",
    "500",
    "1",
    "120.5",
    "282.0",
    "9.174",
    "531.4"
   ],
   [
    "4",
    "600",
    "1",
    "104.0",
    "298.0",
    "9.183",
    "532.0"
   ]
  ],
  "calc": [
   "Grating element d = 1 / 300 mm = 0.003333 mm",
   "λ = d sin θ / n in each row, mean of 4 rows"
  ],
  "result": "Wavelength λ = 531.51 ± 0.70 nm",
  "viva": [
   [
    "Why are the spots so sharp?",
    "Thousands of slits add up. A little beside the right angle all the waves cancel."
   ],
   [
    "How many orders are possible?",
    "n can't be larger than d/λ, because sin θ is never above 1."
   ],
   [
    "Which spots move out when red is replaced by green?",
    "None. All move in, because green has the shorter wavelength."
   ]
  ]
 },
 {
  "id": "sodium-grating",
  "group": "Wave optics",
  "for": [
   "BT201 12"
  ],
  "name": "Wavelength of sodium light with a grating",
  "note": "Measure the angles of the first and second order on the spectrometer and find the wavelength of sodium light.",
  "formula": "λ = d sin θ / n, with 2θ = difference of the left and right reading",
  "given": [
   [
    "Lines of the grating",
    "500 per mm"
   ]
  ],
  "ins": [
   "Spectrometer, least count 1 minute"
  ],
  "steps": [
   "Turn the grating table until the first orders on the left and on the right stand at the same angle from the middle. Then the grating is at right angles to the light.",
   "Put the cross-wire on the line of the first order on the left and read the vernier.",
   "Read the same order on the right.",
   "Repeat for the second order."
  ],
  "once": [],
  "cols": [
   "No.",
   "Order n",
   "Left (°)",
   "Right (°)",
   "θ (°)",
   "λ (nm)"
  ],
  "rows": [
   [
    "1",
    "1",
    "146°13'",
    "111°57'",
    "17.133",
    "589.2"
   ],
   [
    "2",
    "1",
    "146°13'",
    "111°57'",
    "17.133",
    "589.2"
   ],
   [
    "3",
    "2",
    "165°12'",
    "92°59'",
    "36.108",
    "589.3"
   ],
   [
    "4",
    "2",
    "165°12'",
    "92°59'",
    "36.108",
    "589.3"
   ]
  ],
  "calc": [
   "Grating element d = 1 / 500 mm = 2000 nm",
   "λ = d sin θ / n in each row, mean of 4 rows"
  ],
  "result": "Wavelength λ = 589.253 ± 0.075 nm",
  "viva": [
   [
    "Why is the light first made parallel?",
    "Only then all slits get the wave in the same phase and one angle belongs to one wavelength."
   ],
   [
    "Why are both sides measured?",
    "The difference is 2θ. The reading of the direct image is then not needed, and a small tilt cancels almost."
   ],
   [
    "What are the D lines?",
    "Two lines of sodium at 589.0 and 589.6 nm. A finer grating or a higher order separates them."
   ],
   [
    "What is the difference between a prism and a grating spectrum?",
    "A grating bends red most and has several orders. A prism bends violet most and has only one spectrum."
   ]
  ]
 },
 {
  "id": "mercury-grating",
  "group": "Wave optics",
  "for": [
   "BT201 13"
  ],
  "name": "Lines of mercury with a grating",
  "note": "Find the wavelengths of the strong lines in the mercury spectrum.",
  "formula": "λ = d sin θ / n",
  "given": [
   [
    "Lines of the grating",
    "500 per mm"
   ],
   [
    "Order",
    "first"
   ]
  ],
  "ins": [
   "Spectrometer, least count 1 minute"
  ],
  "steps": [
   "Make the grating perpendicular: the green lines left and right must have the same angle.",
   "Go outwards from the middle on the left: violet, blue, green, and two yellow lines close together.",
   "Read each of them, then the same lines on the right."
  ],
  "once": [],
  "cols": [
   "What",
   "Left (°)",
   "Right (°)",
   "θ (°)",
   "λ (nm)"
  ],
  "rows": [
   [
    "Violet",
    "208°37'",
    "185°17'",
    "11.667",
    "404.4"
   ],
   [
    "Blue",
    "209°32'",
    "184°22'",
    "12.583",
    "435.7"
   ],
   [
    "Green",
    "212°48'",
    "181°06'",
    "15.850",
    "546.2"
   ],
   [
    "Yellow 1",
    "213°43'",
    "180°11'",
    "16.767",
    "576.9"
   ],
   [
    "Yellow 2",
    "213°47'",
    "180°07'",
    "16.833",
    "579.2"
   ]
  ],
  "calc": [
   "d = 1 / 500 mm = 2000 nm",
   "Violet: 2000 × sin 11.667° = 404.4 nm (book: 404.7 nm)",
   "Blue: 2000 × sin 12.583° = 435.7 nm (book: 435.8 nm)",
   "Green: 2000 × sin 15.850° = 546.2 nm (book: 546.1 nm)",
   "Yellow 1: 2000 × sin 16.767° = 576.9 nm (book: 577 nm)",
   "Yellow 2: 2000 × sin 16.833° = 579.2 nm (book: 579.1 nm)"
  ],
  "result": "Wavelength of the green line = 546.24 ± 0.20 nm",
  "viva": [
   [
    "Why does mercury give lines and not a rainbow?",
    "The atoms of a gas can lose only certain amounts of energy. Each amount is one colour."
   ],
   [
    "Which lines are hardest to separate?",
    "The two yellow ones, 577.0 and 579.1 nm. They need a resolving power of about 275."
   ],
   [
    "What is the resolving power of a grating?",
    "λ/Δλ = nN: order times the number of lines in the beam."
   ]
  ]
 },
 {
  "id": "michelson",
  "group": "Wave optics",
  "for": [
   "Module 2"
  ],
  "name": "Laser wavelength with a Michelson interferometer",
  "note": "Move one mirror, count the rings that appear, and find the wavelength.",
  "formula": "λ = 2 d / N, with the path d of the mirror",
  "given": [
   [
    "Lever of the mirror",
    "1 : 20 (1 mm on the screw moves the mirror by 0.05 mm)"
   ]
  ],
  "ins": [
   "Micrometer screw, least count 0.01 mm"
  ],
  "steps": [
   "Read the screw and note it as the start.",
   "Turn slowly in one direction and count each ring that comes out of the middle. The button \"Turn and count\" does it for you, 50 rings at a time.",
   "After about 200 rings read again.",
   "Repeat three times."
  ],
  "once": [],
  "cols": [
   "No.",
   "Start (mm)",
   "End (mm)",
   "Rings N",
   "Mirror path d (µm)",
   "λ (nm)"
  ],
  "rows": [
   [
    "1",
    "0.50",
    "1.80",
    "200",
    "65.00",
    "650.0"
   ],
   [
    "2",
    "2.00",
    "3.30",
    "200",
    "65.00",
    "650.0"
   ],
   [
    "3",
    "3.50",
    "4.80",
    "200",
    "65.00",
    "650.0"
   ]
  ],
  "calc": [
   "All rows together: λ = 2 × 195 µm / 600 rings"
  ],
  "result": "Wavelength λ = 650.0 ± 2.0 nm",
  "viva": [
   [
    "Why does one ring belong to half a wavelength of mirror path?",
    "The light goes to the mirror and back, so the path changes by twice the movement."
   ],
   [
    "Why did Michelson and Morley build it?",
    "They looked for the wind of an ether. They found none, and this led to the theory of relativity."
   ],
   [
    "Where is it used today?",
    "For exact lengths, in infrared spectrometers and in the detectors for gravitational waves."
   ]
  ]
 },
 {
  "id": "concave-mirror",
  "group": "Prisms and lenses",
  "for": [
   "12"
  ],
  "name": "Focal length of a concave mirror",
  "note": "Find the image of a needle without parallax and calculate the focal length from u and v.",
  "formula": "1/f = 1/v + 1/u (all lengths positive), f = uv / (u + v)",
  "given": [
   [
    "Mirror",
    "at 5.0 cm on the bench"
   ]
  ],
  "ins": [
   "Scale at the image needle, least count 0.05 cm"
  ],
  "steps": [
   "Put the object needle between f and 2f or beyond it.",
   "Move the image needle until its tip meets the tip of the inverted image.",
   "Move your eye left and right. When the two move apart, change the position of the image needle until they stay together.",
   "Read its position. Repeat for five distances."
  ],
  "once": [],
  "cols": [
   "No.",
   "u (cm)",
   "Image needle at (cm)",
   "v (cm)",
   "f (cm)",
   "1/u",
   "1/v"
  ],
  "rows": [
   [
    "1",
    "23.4",
    "63.35",
    "58.35",
    "16.70",
    "0.0427",
    "0.0171"
   ],
   [
    "2",
    "26.7",
    "49.55",
    "44.55",
    "16.69",
    "0.0375",
    "0.0224"
   ],
   [
    "3",
    "33.4",
    "38.40",
    "33.40",
    "16.70",
    "0.0299",
    "0.0299"
   ],
   [
    "4",
    "43.4",
    "32.15",
    "27.15",
    "16.70",
    "0.0230",
    "0.0368"
   ],
   [
    "5",
    "53.4",
    "29.35",
    "24.35",
    "16.72",
    "0.0187",
    "0.0411"
   ]
  ],
  "calc": [
   "f = uv / (u + v) in each row",
   "Mean of 5 rows = 16.70 cm"
  ],
  "result": "Focal length f = 16.7045 ± 0.0034 cm",
  "viva": [
   [
    "What is parallax?",
    "Two things at different distances shift against each other when the eye moves. No shift means they are at the same place."
   ],
   [
    "Where is the image when the object is at 2f?",
    "Also at 2f, inverted and of the same size."
   ],
   [
    "How do you get f quickly before the experiment?",
    "Throw the image of a distant window on a sheet of paper. Its distance from the mirror is f."
   ]
  ]
 },
 {
  "id": "convex-lens",
  "group": "Prisms and lenses",
  "for": [
   "12"
  ],
  "name": "Focal length of a convex lens (u–v method)",
  "note": "Find the focal length of a convex lens from the positions of a needle and its image.",
  "formula": "1/f = 1/v + 1/u (sizes only), f = uv / (u + v)",
  "given": [
   [
    "Lens",
    "at 50.0 cm on the bench"
   ]
  ],
  "ins": [
   "Scale at the image needle, least count 0.05 cm"
  ],
  "steps": [
   "Put the object needle farther from the lens than f.",
   "Move the image needle on the other side until there is no parallax between it and the image.",
   "Read, then repeat for five values of u from about 1.5f to 2.5f.",
   "The points 1/v against 1/u lie on a line that cuts both axes at 1/f."
  ],
  "once": [],
  "cols": [
   "No.",
   "u (cm)",
   "Image needle at (cm)",
   "v (cm)",
   "f (cm)",
   "1/u",
   "1/v"
  ],
  "rows": [
   [
    "1",
    "27.4",
    "95.45",
    "45.45",
    "17.09",
    "0.0365",
    "0.0220"
   ],
   [
    "2",
    "29.9",
    "89.95",
    "39.95",
    "17.10",
    "0.0334",
    "0.0250"
   ],
   [
    "3",
    "34.2",
    "84.15",
    "34.15",
    "17.09",
    "0.0292",
    "0.0293"
   ],
   [
    "4",
    "38.5",
    "80.75",
    "30.75",
    "17.10",
    "0.0260",
    "0.0325"
   ],
   [
    "5",
    "42.8",
    "78.45",
    "28.45",
    "17.09",
    "0.0234",
    "0.0351"
   ]
  ],
  "calc": [
   "f = uv / (u + v) in each row",
   "Mean of 5 rows = 17.09 cm"
  ],
  "result": "Focal length f = 17.0937 ± 0.0029 cm",
  "viva": [
   [
    "What happens when the object is nearer than f?",
    "The image becomes virtual and upright. No needle on the other side can meet it."
   ],
   [
    "How large must the distance of object and image be?",
    "At least 4f."
   ],
   [
    "How does f change under water?",
    "It becomes about four times larger, because glass and water differ less."
   ]
  ]
 },
 {
  "id": "concave-lens",
  "group": "Prisms and lenses",
  "for": [
   "12"
  ],
  "name": "Focal length of a concave lens with a convex lens",
  "note": "Use the image of a convex lens as the object for a concave lens and find its focal length.",
  "formula": "f = u v / (u − v) with sign: f = −uv / (v − u)",
  "given": [
   [
    "Convex lens",
    "at 40.0 cm"
   ]
  ],
  "ins": [
   "Scale at the image needle, least count 0.05 cm"
  ],
  "steps": [
   "Without the concave lens, find the image I₁ of the convex lens.",
   "Put the concave lens about 10 cm before I₁.",
   "The image moves away. Find it again: I₂.",
   "u is the distance from the concave lens to I₁, v the one to I₂. Repeat four times."
  ],
  "once": [],
  "cols": [
   "No.",
   "Image without it, I₁ (cm)",
   "Concave lens at (cm)",
   "Image with it, I₂ (cm)",
   "u (cm)",
   "v (cm)",
   "f (cm)"
  ],
  "rows": [
   [
    "1",
    "72.60",
    "63.5",
    "82.25",
    "9.10",
    "18.75",
    "−17.68"
   ],
   [
    "2",
    "71.85",
    "62.0",
    "83.75",
    "9.85",
    "21.75",
    "−18.00"
   ],
   [
    "3",
    "71.05",
    "60.0",
    "88.85",
    "11.05",
    "28.85",
    "−17.91"
   ],
   [
    "4",
    "70.35",
    "58.5",
    "93.45",
    "11.85",
    "34.95",
    "−17.93"
   ]
  ],
  "calc": [
   "f = −uv / (v − u) in each row",
   "Mean of 4 rows = -17.88 cm"
  ],
  "result": "Focal length f = −17.881 ± 0.039 cm",
  "viva": [
   [
    "Why is a second lens needed?",
    "A concave lens alone gives only virtual images, and a needle can't be put there to compare."
   ],
   [
    "Why must I₁ lie closer than f behind the concave lens?",
    "Only then the light still meets in a real image."
   ],
   [
    "What is the power of a lens with f = −20 cm?",
    "P = 1 / (−0.20 m) = −5 dioptres."
   ]
  ]
 },
 {
  "id": "convex-mirror",
  "group": "Prisms and lenses",
  "for": [
   "12"
  ],
  "name": "Focal length of a convex mirror with a convex lens",
  "note": "Find the centre of a convex mirror with a convex lens. Half the radius is the focal length.",
  "formula": "f = R / 2, where R is the distance from the mirror to the image I of the lens alone",
  "given": [
   [
    "Convex lens",
    "at 35.0 cm"
   ]
  ],
  "ins": [
   "Scale at the mirror, least count 0.05 cm",
   "Scale at the image needle, least count 0.05 cm"
  ],
  "steps": [
   "With the mirror on the bench, move it until the image falls exactly on the object needle, without parallax. Now the light hits the mirror at right angles.",
   "Read the mirror.",
   "Take the mirror away and find the image I of the lens with the image needle.",
   "The distance from the mirror to I is the radius R."
  ],
  "once": [],
  "cols": [
   "No.",
   "Mirror at (cm)",
   "Image I of the lens at (cm)",
   "R (cm)"
  ],
  "rows": [
   [
    "1",
    "61.35",
    "83.35",
    "22.00"
   ],
   [
    "2",
    "58.80",
    "80.90",
    "22.10"
   ],
   [
    "3",
    "56.60",
    "78.60",
    "22.00"
   ],
   [
    "4",
    "54.65",
    "76.70",
    "22.05"
   ]
  ],
  "calc": [
   "Mean R = 22.04 cm",
   "f = R / 2"
  ],
  "result": "Focal length f = 11.0188 ± 0.0088 cm",
  "viva": [
   [
    "Why does the light return to the object?",
    "It runs towards the centre of the mirror, so it meets the surface at right angles and goes back the same way."
   ],
   [
    "Where are convex mirrors used?",
    "As rear-view mirrors, because their field of view is large."
   ]
  ]
 },
 {
  "id": "prism-id",
  "group": "Prisms and lenses",
  "for": [
   "12"
  ],
  "name": "Angle of minimum deviation: the i–δ curve",
  "note": "Draw the deviation against the angle of incidence, find the lowest point and the refractive index.",
  "formula": "μ = sin((A + δₘ)/2) / sin(A/2)",
  "given": [
   [
    "Angle of the prism A",
    "60°"
   ]
  ],
  "ins": [
   "Protractor, least count 0.5 °"
  ],
  "steps": [
   "Set an angle of incidence i.",
   "Turn the pointer onto the outgoing ray and read δ.",
   "Take at least seven angles from 38° to 62°.",
   "Draw a smooth curve, not a broken line. Its lowest point is δₘ."
  ],
  "once": [],
  "cols": [
   "No.",
   "i (°)",
   "δ (°)"
  ],
  "rows": [
   [
    "1",
    "38",
    "46.0"
   ],
   [
    "2",
    "42",
    "43.0"
   ],
   [
    "3",
    "46",
    "42.0"
   ],
   [
    "4",
    "50",
    "42.0"
   ],
   [
    "5",
    "54",
    "42.0"
   ],
   [
    "6",
    "58",
    "42.5"
   ],
   [
    "7",
    "62",
    "43.5"
   ]
  ],
  "calc": [
   "Lowest point of the smooth curve: δₘ = 41.69° at i = 49.5°",
   "μ = sin((60° + 41.69°)/2) / sin 30°"
  ],
  "result": "Refractive index μ = 1.5508 ± 0.0016",
  "viva": [
   [
    "Why is the curve not symmetric?",
    "δ rises faster on the side of small i. For small angles the light may even be totally reflected inside."
   ],
   [
    "What is special at the lowest point?",
    "i = e, and the ray inside runs parallel to the base."
   ],
   [
    "Why does δ depend on the colour?",
    "μ is different for each wavelength. That is dispersion."
   ]
  ]
 },
 {
  "id": "glass-slab",
  "group": "Prisms and lenses",
  "for": [
   "12"
  ],
  "name": "Refractive index of a glass slab with a travelling microscope",
  "note": "Compare the real with the apparent thickness of a glass slab.",
  "formula": "μ = real thickness / apparent thickness = (r₃ − r₁) / (r₃ − r₂)",
  "given": [],
  "ins": [
   "Vernier of the microscope, least count 0.01 mm"
  ],
  "steps": [
   "Focus on the ink mark and read r₁.",
   "Put the slab on it. The mark seems to rise. Focus again and read r₂.",
   "Strew some powder on the slab, focus on it and read r₃.",
   "Repeat three times. Move the microscope slowly: a hundredth of a millimetre matters."
  ],
  "once": [],
  "cols": [
   "No.",
   "r₁ mark (mm)",
   "r₂ through the slab (mm)",
   "r₃ powder (mm)",
   "μ"
  ],
  "rows": [
   [
    "1",
    "12.05",
    "16.79",
    "25.45",
    "1.5473"
   ],
   [
    "2",
    "12.07",
    "16.81",
    "25.47",
    "1.5473"
   ],
   [
    "3",
    "12.06",
    "16.81",
    "25.48",
    "1.5479"
   ]
  ],
  "calc": [
   "Mean of 3 rows = 1.5475"
  ],
  "result": "Refractive index μ = 1.54752 ± 0.00064",
  "viva": [
   [
    "Why does the mark seem to rise?",
    "Light that leaves the glass is bent away from the normal. The eye follows it straight back to a higher point."
   ],
   [
    "By how much?",
    "By t (1 − 1/μ), about a third of the thickness."
   ],
   [
    "Does it depend on the colour?",
    "Yes, violet is lifted most."
   ]
  ]
 },
 {
  "id": "liquid-lens",
  "group": "Prisms and lenses",
  "for": [
   "12"
  ],
  "name": "Refractive index of a liquid with a lens and a plane mirror",
  "note": "Measure the focal length of a lens with and without a liquid below it and find the refractive index of the liquid.",
  "formula": "1/fₗ = 1/F − 1/f, μ = 1 + R / fₗ (sizes)",
  "given": [
   [
    "Radius of the lower surface R (spherometer)",
    "16.8 cm"
   ]
  ],
  "ins": [
   "Scale beside the needle, least count 0.05 cm"
  ],
  "steps": [
   "Air below the lens: move the needle until it meets its own image without parallax. Its height is f.",
   "Bring some drops of the liquid between lens and mirror.",
   "The image has moved. Find it again: the height is F."
  ],
  "once": [],
  "cols": [
   "What",
   "Needle above the lens (cm)"
  ],
  "rows": [
   [
    "Lens alone",
    "16.20"
   ],
   [
    "Lens and liquid",
    "29.65"
   ]
  ],
  "calc": [
   "f = 16.20 cm, F = 29.65 cm",
   "Focal length of the liquid lens: 1/fₗ = 1/29.65 − 1/16.20, size 35.71 cm",
   "μ = 1 + 16.8 / 35.71"
  ],
  "result": "Refractive index of the liquid = 1.4704 ± 0.0017",
  "viva": [
   [
    "Why does the image fall on the needle at the height f?",
    "Light from the focus leaves the lens parallel, returns from the mirror parallel and meets in the focus again."
   ],
   [
    "What kind of lens is the liquid?",
    "A plano-concave one. It weakens the glass lens."
   ]
  ]
 },
 {
  "id": "inverse-square",
  "group": "Prisms and lenses",
  "for": [
   "12",
   "11"
  ],
  "name": "Inverse square law with a light sensor",
  "note": "Measure how the brightness falls with the distance from a small lamp.",
  "formula": "E = I / dⁿ, so log E against log d is a line with slope −n",
  "given": [],
  "ins": [
   "Lux meter, least count 1 lx"
  ],
  "steps": [
   "Switch the lamp off and note the light of the room.",
   "Switch it on and measure at six distances.",
   "Subtract the light of the room from each reading.",
   "Draw log E against log d. The slope should be −2."
  ],
  "once": [
   [
    "Light of the room, lamp off",
    "44 lx"
   ]
  ],
  "cols": [
   "No.",
   "d (cm)",
   "Reading (lx)",
   "E − E₀ (lx)",
   "log d",
   "log E"
  ],
  "rows": [
   [
    "1",
    "25",
    "1274",
    "1230",
    "1.398",
    "3.090"
   ],
   [
    "2",
    "35",
    "672",
    "628",
    "1.544",
    "2.798"
   ],
   [
    "3",
    "45",
    "428",
    "384",
    "1.653",
    "2.584"
   ],
   [
    "4",
    "55",
    "299",
    "255",
    "1.740",
    "2.407"
   ],
   [
    "5",
    "65",
    "227",
    "183",
    "1.813",
    "2.262"
   ],
   [
    "6",
    "75",
    "183",
    "139",
    "1.875",
    "2.143"
   ]
  ],
  "calc": [
   "Slope of log E against log d = -1.988",
   "n = −slope"
  ],
  "result": "Exponent n in E ∝ 1/dⁿ = 1.9884 ± 0.0037",
  "viva": [
   [
    "Why does the brightness fall with the square?",
    "The same light spreads over a sphere, and its area grows with d²."
   ],
   [
    "When does the law fail?",
    "When the lamp is not small compared with d, or when light comes back from the walls."
   ]
  ]
 },
 {
  "id": "prism-angle",
  "group": "Prisms and lenses",
  "for": [
   "BT201 1",
   "12"
  ],
  "name": "Angle of a prism on the spectrometer",
  "note": "Find the angle of a prism from the light reflected at two of its faces.",
  "formula": "2A = difference of the two telescope readings",
  "given": [],
  "ins": [
   "Spectrometer, least count 1 minute"
  ],
  "steps": [
   "The edge of the prism points to the collimator, so both faces reflect light.",
   "Find the image on the left, near 60°, and read the vernier.",
   "Find the image on the right and read it.",
   "Half the difference is A. Repeat three times."
  ],
  "once": [],
  "cols": [
   "No.",
   "Face 1 (°)",
   "Face 2 (°)",
   "A (°)"
  ],
  "rows": [
   [
    "1",
    "350°21'",
    "231°37'",
    "59.367"
   ],
   [
    "2",
    "350°22'",
    "231°37'",
    "59.375"
   ],
   [
    "3",
    "350°22'",
    "231°37'",
    "59.375"
   ]
  ],
  "calc": [
   "Mean of 3 rows: 59.372°"
  ],
  "result": "Angle A = 59.3722 ± 0.0034 °",
  "viva": [
   [
    "Why is it 2A and not A?",
    "A reflected ray turns by twice the angle of the mirror."
   ],
   [
    "How can you tell a reflected image from a refracted one?",
    "The reflected image has no coloured edges with white light."
   ]
  ]
 },
 {
  "id": "dispersive-power",
  "group": "Prisms and lenses",
  "for": [
   "BT201 1"
  ],
  "name": "Dispersive power of a prism",
  "note": "Measure the smallest deviation for violet, yellow and red light, and find the dispersive power of the glass.",
  "formula": "ω = (μᵥ − μᵣ) / (μᵧ − 1), with μ = sin((A + δ)/2) / sin(A/2)",
  "given": [
   [
    "Angle of the prism A",
    "60°00'"
   ]
  ],
  "ins": [
   "Spectrometer, least count 1 minute"
  ],
  "steps": [
   "Read the direct image first (telescope at 0°).",
   "Find the spectrum near 50°. Put the cross-wire on the violet line.",
   "Turn the prism table slowly. The line moves towards smaller angles, stops and turns back. At the turning point read the vernier.",
   "Do the same for yellow and red. The turning point is a little different for each colour."
  ],
  "once": [
   [
    "Direct image, without prism",
    "232°38' °"
   ]
  ],
  "cols": [
   "What",
   "Reading at the turning point (°)",
   "δ (°)",
   "μ"
  ],
  "rows": [
   [
    "Violet",
    "287°15'",
    "54.617",
    "1.6832"
   ],
   [
    "Yellow",
    "283°17'",
    "50.650",
    "1.6448"
   ],
   [
    "Red",
    "282°36'",
    "49.967",
    "1.6380"
   ]
  ],
  "calc": [
   "μ violet = 1.6832, μ yellow = 1.6448, μ red = 1.6380",
   "ω = (1.6832 − 1.6380) / (1.6448 − 1)"
  ],
  "result": "Dispersive power ω = 0.07011 ± 0.00018",
  "viva": [
   [
    "Why is the smallest deviation used?",
    "There the ray passes the prism symmetrically, the formula for μ is simple, and a small error of the angle of incidence has almost no effect."
   ],
   [
    "What does ω depend on?",
    "Only on the glass, not on the angle of the prism."
   ],
   [
    "Which colour is bent most?",
    "Violet, because μ is largest for short wavelengths."
   ],
   [
    "Why is flint glass used for spectra?",
    "Its dispersive power is about 0.03 to 0.05, crown glass has only about 0.02."
   ]
  ]
 },
 {
  "id": "liquid-mirror",
  "group": "Prisms and lenses",
  "for": [
   "12"
  ],
  "name": "Refractive index of a liquid with a concave mirror",
  "note": "Find where a needle meets its own image above a concave mirror, without and with a liquid in it.",
  "formula": "μ = h₁ / h₂, the real by the apparent radius of curvature",
  "given": [],
  "ins": [
   "Scale beside the needle, least count 0.05 cm"
  ],
  "steps": [
   "Mirror empty: move the needle until it meets its own inverted image without parallax. Its height is the radius h₁.",
   "Pour in a little liquid. The image has moved.",
   "Find it again. The height is now h₂.",
   "μ = h₁ / h₂. Only a thin layer of liquid, else its depth must be considered."
  ],
  "once": [],
  "cols": [
   "What",
   "Needle above the mirror (cm)"
  ],
  "rows": [
   [
    "Mirror empty",
    "44.00"
   ],
   [
    "Mirror with liquid",
    "33.00"
   ]
  ],
  "calc": [
   "h₁ = 44.00 cm, the radius of the mirror",
   "h₂ = 33.00 cm, with the liquid",
   "μ = 44.00 / 33.00"
  ],
  "result": "Refractive index of the liquid = 1.3333 ± 0.0013",
  "viva": [
   [
    "Why does the image fall on the needle at the centre of curvature?",
    "Every ray from there meets the mirror at right angles and returns the same way."
   ],
   [
    "Why does the height become smaller?",
    "The liquid bends the rays at its surface, so they meet the mirror at right angles from a lower point."
   ]
  ]
 },
 {
  "id": "mirror-distant-object",
  "group": "Prisms and lenses",
  "for": [
   "10"
  ],
  "name": "Focal length of a concave mirror with a distant object",
  "note": "Catch the sharp image of a distant object on a screen and measure its distance from the mirror.",
  "formula": "f = distance from the mirror to the sharp image",
  "given": [],
  "ins": [
   "Scale at the screen, least count 0.05 cm"
  ],
  "steps": [
   "Turn the mirror towards a distant tree or building, never towards the sun.",
   "Move the screen in front of it until the upside-down picture is sharp.",
   "Read the places of mirror and screen. Their distance is f.",
   "Repeat with the mirror at other places and take the mean."
  ],
  "once": [],
  "cols": [
   "No.",
   "Mirror at (cm)",
   "Screen at (cm)",
   "f (cm)"
  ],
  "rows": [
   [
    "1",
    "5.0",
    "18.10",
    "13.10"
   ],
   [
    "2",
    "15.0",
    "28.05",
    "13.05"
   ],
   [
    "3",
    "25.0",
    "38.05",
    "13.05"
   ]
  ],
  "calc": [
   "f = distance of the sharp image in each row",
   "Mean of 3 rows = 13.07 cm"
  ],
  "result": "Focal length f = 13.067 ± 0.014 cm",
  "viva": [
   [
    "Why must the object be far away?",
    "Its rays then arrive almost parallel, and parallel rays meet at the focus."
   ],
   [
    "What kind of image is it?",
    "Real, inverted and much smaller than the object."
   ],
   [
    "How is f related to the radius of curvature?",
    "f = R / 2."
   ],
   [
    "What sign has f of a concave mirror?",
    "Negative in the Cartesian sign convention."
   ]
  ]
 },
 {
  "id": "lens-distant-object",
  "group": "Prisms and lenses",
  "for": [
   "10"
  ],
  "name": "Focal length of a convex lens with a distant object",
  "note": "Catch the sharp image of a distant object on a screen and measure its distance from the lens.",
  "formula": "f = distance from the lens to the sharp image",
  "given": [],
  "ins": [
   "Scale at the screen, least count 0.05 cm"
  ],
  "steps": [
   "Turn the lens towards a distant tree or building, never towards the sun.",
   "Move the screen behind it until the upside-down picture is sharp.",
   "Read the places of lens and screen. Their distance is f.",
   "Repeat with the lens at other places and take the mean."
  ],
  "once": [],
  "cols": [
   "No.",
   "Lens at (cm)",
   "Screen at (cm)",
   "f (cm)"
  ],
  "rows": [
   [
    "1",
    "30.0",
    "50.40",
    "20.40"
   ],
   [
    "2",
    "40.0",
    "60.40",
    "20.40"
   ],
   [
    "3",
    "50.0",
    "70.40",
    "20.40"
   ]
  ],
  "calc": [
   "f = distance of the sharp image in each row",
   "Mean of 3 rows = 20.40 cm"
  ],
  "result": "Focal length f = 20.400 ± 0.014 cm",
  "viva": [
   [
    "Why is it dangerous to do this with the sun?",
    "All its light and heat meet in one small spot. It can burn paper and blind an eye."
   ],
   [
    "What is the power of this lens?",
    "P = 1 / f with f in metres. A lens of 20 cm has 5 dioptres."
   ],
   [
    "How can you know a convex lens by touch?",
    "It is thicker in the middle than at the edge."
   ],
   [
    "What do you see when half of the lens is covered?",
    "The whole image, but darker."
   ]
  ]
 },
 {
  "id": "slab-ray",
  "group": "Prisms and lenses",
  "for": [
   "10"
  ],
  "name": "Path of a ray through a glass slab",
  "note": "Trace a ray through a rectangular glass slab for several angles of incidence. Measure the angles of incidence, refraction and emergence.",
  "formula": "e = i, n = sin i / sin r",
  "given": [],
  "ins": [
   "Protractor, least count 0.5 °"
  ],
  "steps": [
   "Draw the outline of the slab and a normal. Draw the incident ray at the angle i and put the pins P₁ and P₂ on it.",
   "Look through the slab from the other side. Put P₃ and P₄ so that all four pins seem to stand in one line.",
   "Take the slab away, join the points, and measure r and e with the protractor.",
   "Repeat for four angles from 30° to 60°."
  ],
  "once": [],
  "cols": [
   "No.",
   "i (°)",
   "r (°)",
   "e (°)",
   "sin i / sin r"
  ],
  "rows": [
   [
    "1",
    "30",
    "19.5",
    "30.0",
    "1.498"
   ],
   [
    "2",
    "40",
    "25.5",
    "40.0",
    "1.493"
   ],
   [
    "3",
    "50",
    "31.0",
    "50.0",
    "1.487"
   ],
   [
    "4",
    "60",
    "35.5",
    "60.0",
    "1.491"
   ]
  ],
  "calc": [
   "e − i in the rows: 0.0, 0.0, 0.0, 0.0°. The ray leaves parallel to the one that came.",
   "Mean of sin i / sin r = 1.492"
  ],
  "result": "Refractive index n = 1.4924 ± 0.0067",
  "viva": [
   [
    "Why does the ray leave parallel to the incident ray?",
    "The two faces are parallel. What the first bends, the second bends back."
   ],
   [
    "What is lateral displacement?",
    "The distance between the emergent ray and the line of the incident ray. It grows with i, with the thickness and with n."
   ],
   [
    "Towards which side does the ray bend in glass?",
    "Towards the normal, because light is slower in glass."
   ],
   [
    "What happens at i = 0?",
    "The ray goes straight through without bending."
   ]
  ]
 },
 {
  "id": "prism-ray",
  "group": "Prisms and lenses",
  "for": [
   "10"
  ],
  "name": "Path of a ray through a glass prism",
  "note": "Trace rays through a prism with pins, measure the angles of emergence and deviation, and find the angle of the prism from them.",
  "formula": "i + e = A + δ, so A = i + e − δ",
  "given": [],
  "ins": [
   "Protractor, least count 0.5 °"
  ],
  "steps": [
   "Draw the outline of the prism, a normal, and the incident ray at the angle i. Put the pins P₁ and P₂ on it.",
   "Look through the other face. Put P₃ and P₄ so that all four pins seem to stand in one line.",
   "Take the prism away and join the points. Lengthen the incident ray: its angle with the emergent ray is δ.",
   "Measure e and δ for four or five angles. i + e − δ must be the same each time."
  ],
  "once": [],
  "cols": [
   "No.",
   "i (°)",
   "e (°)",
   "δ (°)",
   "i + e − δ (°)"
  ],
  "rows": [
   [
    "1",
    "35",
    "64.0",
    "41.0",
    "58.0"
   ],
   [
    "2",
    "40",
    "57.0",
    "39.0",
    "58.0"
   ],
   [
    "3",
    "45",
    "51.0",
    "38.0",
    "58.0"
   ],
   [
    "4",
    "50",
    "46.0",
    "38.0",
    "58.0"
   ],
   [
    "5",
    "60",
    "37.5",
    "39.5",
    "58.0"
   ]
  ],
  "calc": [
   "i + e − δ in the rows: 58.0, 58.0, 58.0, 58.0, 58.0°",
   "Mean A = 58.00°"
  ],
  "result": "Angle of the prism A = 58.00 ± 0.16 °",
  "viva": [
   [
    "Towards which side does a prism bend the light?",
    "Towards its base."
   ],
   [
    "Why are the emergent and the incident ray not parallel, as with a slab?",
    "The two faces of the prism are inclined to each other."
   ],
   [
    "What happens to δ when i grows from 35°?",
    "It falls to a smallest value and then rises again."
   ],
   [
    "Why does white light come out in colours?",
    "n is a little different for each colour. Violet is bent most and red least."
   ]
  ]
 },
 {
  "id": "fibre-na",
  "group": "Lasers and fibre",
  "for": [
   "BT201 14"
  ],
  "name": "Numerical aperture of an optical fibre",
  "note": "Measure the spot behind a fibre and find its numerical aperture and acceptance angle.",
  "formula": "NA = sin θ = W / √(W² + 4 z²)",
  "given": [],
  "ins": [
   "Scale on the screen, least count 0.5 mm"
  ],
  "steps": [
   "Put the screen at a distance z from the end of the fibre.",
   "Move the pointer to the left edge of the spot and read, then to the right edge.",
   "Repeat for five distances.",
   "W is the full width of the spot. θ belongs to half of it."
  ],
  "once": [],
  "cols": [
   "No.",
   "z (mm)",
   "Left edge (mm)",
   "Right edge (mm)",
   "W (mm)",
   "NA"
  ],
  "rows": [
   [
    "1",
    "10",
    "26.0",
    "37.0",
    "11.0",
    "0.4819"
   ],
   [
    "2",
    "15",
    "23.0",
    "40.0",
    "17.0",
    "0.4930"
   ],
   [
    "3",
    "20",
    "20.0",
    "42.5",
    "22.5",
    "0.4903"
   ],
   [
    "4",
    "25",
    "17.5",
    "45.5",
    "28.0",
    "0.4886"
   ],
   [
    "5",
    "30",
    "14.5",
    "48.5",
    "34.0",
    "0.4930"
   ]
  ],
  "calc": [
   "Mean NA of 5 rows = 0.4894",
   "Acceptance angle θ = arcsin NA = 29.3°"
  ],
  "result": "Numerical aperture NA = 0.4894 ± 0.0033",
  "viva": [
   [
    "What does the numerical aperture tell?",
    "How wide a cone of light the fibre accepts: NA = √(n₁² − n₂²)."
   ],
   [
    "Why does the light stay inside?",
    "The core has a higher refractive index than the cladding, so light at a small angle is totally reflected."
   ],
   [
    "Which fibre has a small NA?",
    "A single-mode fibre, about 0.1. A plastic fibre has about 0.5."
   ]
  ]
 },
 {
  "id": "ac-mains",
  "group": "Electricity",
  "for": [
   "BT201 5",
   "12"
  ],
  "name": "Frequency of the AC mains",
  "note": "Find the length of a wire that vibrates in resonance with the alternating current.",
  "formula": "f = (1 / 2L) √(T / m), with the tension T = M g and the mass per length m",
  "given": [
   [
    "Mass per length of the wire",
    "4.6 g/m"
   ],
   [
    "Mass of the hanger",
    "100 g, not in the display of the weights"
   ]
  ],
  "ins": [
   "Scale of the sonometer, least count 0.05 cm"
  ],
  "steps": [
   "The wire is not magnetic. It carries the alternating current and hangs between the poles of a horseshoe magnet.",
   "Load the hanger and push the bridges together, then apart, until the paper rider jumps off.",
   "Read the length between the bridges.",
   "Repeat with four more loads. Add the mass of the hanger."
  ],
  "once": [],
  "cols": [
   "No.",
   "Weights (g)",
   "L (cm)",
   "f (Hz)"
  ],
  "rows": [
   [
    "1",
    "400",
    "32.55",
    "50.16"
   ],
   [
    "2",
    "700",
    "41.10",
    "50.25"
   ],
   [
    "3",
    "1000",
    "48.25",
    "50.19"
   ],
   [
    "4",
    "1300",
    "54.55",
    "50.08"
   ],
   [
    "5",
    "1600",
    "60.05",
    "50.13"
   ]
  ],
  "calc": [
   "f = √(M g / m) / 2L in each row, with M = weights + hanger",
   "Mean of 5 rows = 50.16 Hz"
  ],
  "result": "Frequency f = 50.164 ± 0.013 Hz",
  "viva": [
   [
    "Why is a non-magnetic wire used here?",
    "The force comes from the current in the magnetic field and changes 50 times in a second. An iron wire over an electromagnet is pulled twice in each period and gives 100 Hz."
   ],
   [
    "What is resonance?",
    "The frequency of the force meets the natural frequency of the wire, and the amplitude becomes largest."
   ],
   [
    "How does L change when the load is four times larger?",
    "It doubles, because L ∝ √T."
   ]
  ]
 },
 {
  "id": "ammeter-calibration",
  "group": "Electricity",
  "for": [
   "BT201 10"
  ],
  "name": "Calibration of an ammeter with a reference Zener",
  "note": "Compare an ammeter with a potentiometer that is calibrated by a reference Zener diode.",
  "formula": "k = V_Z / l₀, true current I′ = k l / R",
  "given": [
   [
    "Reference Zener V_Z",
    "2.500 V"
   ],
   [
    "Standard resistor R",
    "1.00 Ω"
   ]
  ],
  "ins": [
   "Wire of the potentiometer, least count 0.1 cm",
   "Ammeter under test, least count 0.01 A"
  ],
  "steps": [
   "Key to the reference Zener. Balance: this length l₀ belongs to 2.500 V.",
   "Key to the standard resistor. Set a current and read the ammeter.",
   "Balance again: the length gives the true voltage on 1 Ω, so the true current.",
   "Repeat for five currents and draw the correction."
  ],
  "once": [
   [
    "Balance length for the Zener l₀",
    "874.2 cm"
   ]
  ],
  "cols": [
   "No.",
   "Ammeter I (A)",
   "Balance length l (cm)",
   "True current I′ (A)",
   "Correction (A)"
  ],
  "rows": [
   [
    "1",
    "0.31",
    "104.9",
    "0.300",
    "−0.010"
   ],
   [
    "2",
    "0.60",
    "209.8",
    "0.600",
    "−0.000"
   ],
   [
    "3",
    "0.89",
    "314.7",
    "0.900",
    "0.010"
   ],
   [
    "4",
    "1.18",
    "419.6",
    "1.200",
    "0.020"
   ],
   [
    "5",
    "1.47",
    "524.4",
    "1.500",
    "0.030"
   ]
  ],
  "calc": [
   "k = 2.500 V / 874.2 cm = 2.86 mV/cm",
   "Line through the points: I′ = 1.034 I − 0.021",
   "When the ammeter shows 1.00 A, the current is 1.014 A"
  ],
  "result": "True current when the ammeter shows 1 A = 1.0137 ± 0.0024 A",
  "viva": [
   [
    "Why is a potentiometer better than a voltmeter?",
    "At balance it takes no current from the circuit that is measured."
   ],
   [
    "Why a Zener and not a normal cell?",
    "The voltage of a reference Zener stays constant for years and hardly changes with temperature."
   ],
   [
    "What is a calibration curve?",
    "The correction drawn against the reading. It is added to every later reading."
   ]
  ]
 },
 {
  "id": "resistivity",
  "group": "Electricity",
  "for": [
   "12"
  ],
  "name": "Resistivity of a wire",
  "note": "Find the resistance of a wire from V and I and calculate the resistivity.",
  "formula": "ρ = R π d² / (4 L), R = slope of V against I",
  "given": [
   [
    "Length of the wire L",
    "105.5 cm"
   ]
  ],
  "ins": [
   "Screw gauge, least count 0.01 mm",
   "Voltmeter, least count 0.05 V",
   "Ammeter, least count 0.01 A"
  ],
  "steps": [
   "Close the empty screw gauge and note its reading: the zero error.",
   "Measure the wire with it.",
   "Look at the ammeter without current.",
   "Read V and I for five settings. The slope of V against I is R."
  ],
  "once": [
   [
    "Screw gauge closed",
    "−0.03 mm"
   ],
   [
    "Reading with the wire",
    "0.48 mm"
   ],
   [
    "Ammeter without current",
    "0.00 A"
   ]
  ],
  "cols": [
   "No.",
   "V (V)",
   "I (A)",
   "I corrected (A)"
  ],
  "rows": [
   [
    "1",
    "0.50",
    "0.19",
    "0.190"
   ],
   [
    "2",
    "0.95",
    "0.38",
    "0.380"
   ],
   [
    "3",
    "1.40",
    "0.57",
    "0.570"
   ],
   [
    "4",
    "1.90",
    "0.76",
    "0.760"
   ],
   [
    "5",
    "2.40",
    "0.95",
    "0.950"
   ]
  ],
  "calc": [
   "R = slope of V against I = 2.5 Ω",
   "d = 0.48 − (-0.03) = 0.51 mm",
   "ρ = R π d² / 4L = 2.5 × π × (0.51 × 10⁻³)² / (4 × 1.055) = 48.41 × 10⁻⁸ Ω m"
  ],
  "result": "Resistivity ρ = (48.4 ± 1.6) × 10⁻⁸ Ω m",
  "viva": [
   [
    "Which reading must be the most careful?",
    "The diameter. It is squared, so its error counts twice."
   ],
   [
    "What is the difference between resistance and resistivity?",
    "Resistance belongs to one wire, resistivity to the material."
   ],
   [
    "Why is the current kept small?",
    "A hot wire has a larger resistance."
   ],
   [
    "Why is manganin or constantan used?",
    "Their resistance hardly changes with temperature."
   ]
  ]
 },
 {
  "id": "metre-bridge",
  "group": "Electricity",
  "for": [
   "12"
  ],
  "name": "Unknown resistance with a metre bridge",
  "note": "Balance a metre bridge and find an unknown resistance.",
  "formula": "S = R (100 − l) / l",
  "given": [],
  "ins": [
   "Wire of the bridge, least count 0.1 cm"
  ],
  "steps": [
   "Choose R so that the balance comes near the middle.",
   "Touch the wire with the jockey, don't slide it. Find the point where the galvanometer shows zero, and read l.",
   "Change R and S and balance again. This removes the resistance of the end strips.",
   "Repeat for four values of R."
  ],
  "once": [],
  "cols": [
   "No.",
   "R (Ω)",
   "l, R on the left (cm)",
   "l′, R on the right (cm)",
   "mean l (cm)",
   "S (Ω)"
  ],
  "rows": [
   [
    "1",
    "5",
    "45.8",
    "54.2",
    "45.80",
    "5.917"
   ],
   [
    "2",
    "6",
    "50.4",
    "49.6",
    "50.40",
    "5.905"
   ],
   [
    "3",
    "7",
    "54.3",
    "45.7",
    "54.30",
    "5.891"
   ],
   [
    "4",
    "8",
    "57.6",
    "42.4",
    "57.60",
    "5.889"
   ]
  ],
  "calc": [
   "S = R (100 − l) / l with the mean of l and 100 − l′",
   "Mean of 4 rows = 5.901 Ω"
  ],
  "result": "Unknown resistance S = 5.9005 ± 0.0042 Ω",
  "viva": [
   [
    "Why is the balance best in the middle?",
    "S = R(100 − l)/l. A small error of l has the least effect at l = 50 cm."
   ],
   [
    "What is the end correction?",
    "The metal strips and joints at the ends act like some millimetres of wire. Changing places cancels most of it."
   ],
   [
    "Does the balance depend on the battery?",
    "No. A stronger battery only makes the galvanometer more sensitive."
   ],
   [
    "Why can't it measure a very small resistance?",
    "The strips and contacts then count as much as the resistor."
   ]
  ]
 },
 {
  "id": "series-parallel",
  "group": "Electricity",
  "for": [
   "12"
  ],
  "name": "Resistances in series and in parallel",
  "note": "Test the laws of combination with a metre bridge.",
  "formula": "R_s = R₁ + R₂, 1/R_p = 1/R₁ + 1/R₂",
  "given": [],
  "ins": [
   "Wire of the bridge, least count 0.1 cm"
  ],
  "steps": [
   "Put R₁ into the right gap, choose R for a balance near the middle, and read l.",
   "Do the same with R₂, with both in series and with both in parallel.",
   "Compare the measured values with the two laws."
  ],
  "once": [],
  "cols": [
   "What",
   "R (Ω)",
   "l (cm)",
   "Resistance (Ω)"
  ],
  "rows": [
   [
    "R₁ alone",
    "6",
    "52.2",
    "5.494"
   ],
   [
    "R₂ alone",
    "7",
    "50.5",
    "6.861"
   ],
   [
    "in series",
    "12",
    "49.3",
    "12.341"
   ],
   [
    "in parallel",
    "3",
    "49.6",
    "3.048"
   ]
  ],
  "calc": [
   "Series: measured 12.34 Ω, calculated R₁ + R₂ = 12.36 Ω",
   "Parallel: measured 3.048 Ω, calculated R₁R₂/(R₁ + R₂) = 3.051 Ω"
  ],
  "result": "Resistance in parallel = 3.0484 ± 0.0061 Ω",
  "viva": [
   [
    "Why is the parallel resistance smaller than each of them?",
    "The current has two ways, like a wider wire."
   ],
   [
    "How are the lamps in a house connected?",
    "In parallel. Each gets the full voltage and has its own switch."
   ],
   [
    "What stays equal in series?",
    "The current. In parallel it is the voltage."
   ]
  ]
 },
 {
  "id": "half-deflection",
  "group": "Electricity",
  "for": [
   "12"
  ],
  "name": "Resistance and figure of merit of a galvanometer",
  "note": "Find the resistance of a galvanometer by half deflection, and the current for one division.",
  "formula": "G = R S / (R − S), k = E / ((R + G) θ)",
  "given": [
   [
    "Voltage of the cell E",
    "2.0 V"
   ]
  ],
  "ins": [
   "Galvanometer, least count 0.5 div"
  ],
  "steps": [
   "Shunt open: choose R so that the deflection is large and even, for example 28.",
   "Close the shunt and change S until the deflection is exactly half.",
   "Note R, θ and S. Repeat with other values of R.",
   "G is almost S, because R is much larger."
  ],
  "once": [],
  "cols": [
   "No.",
   "R (Ω)",
   "θ, shunt open (div)",
   "θ, shunt closed (div)",
   "S (Ω)",
   "G (Ω)",
   "k (µA/div)"
  ],
  "rows": [
   [
    "1",
    "3500",
    "27.0",
    "13.5",
    "101.0",
    "104.0",
    "20.55"
   ],
   [
    "2",
    "4100",
    "23.0",
    "11.5",
    "101.5",
    "104.1",
    "20.68"
   ],
   [
    "3",
    "4900",
    "19.5",
    "9.5",
    "102.0",
    "104.2",
    "20.50"
   ],
   [
    "4",
    "6100",
    "15.5",
    "8.0",
    "102.5",
    "104.3",
    "20.80"
   ]
  ],
  "calc": [
   "Mean G = 104.1 Ω",
   "Figure of merit k = 20.63 µA for one division",
   "Full deflection (30 divisions): 0.619 mA"
  ],
  "result": "Resistance of the galvanometer G = 104.1 ± 0.0 Ω",
  "viva": [
   [
    "Why does G ≈ S at half deflection?",
    "The current splits into two equal parts when both ways have the same resistance."
   ],
   [
    "What is the figure of merit?",
    "The current that moves the pointer by one division."
   ],
   [
    "Why must R be large?",
    "So that the total current stays almost the same when the shunt is closed."
   ]
  ]
 },
 {
  "id": "galvanometer-voltmeter",
  "group": "Electricity",
  "for": [
   "12"
  ],
  "name": "From galvanometer to voltmeter",
  "note": "Calibrate a galvanometer with series resistances and find the one that makes a 3 V voltmeter of it.",
  "formula": "V = k θ (R + G), so R = 3 V / (30 k) − G",
  "given": [],
  "ins": [
   "Galvanometer, least count 0.5 div",
   "Standard voltmeter, least count 0.01 V"
  ],
  "steps": [
   "Choose R, then a voltage that gives a large deflection, but not beyond the scale.",
   "Read the standard voltmeter and the galvanometer.",
   "Repeat for five values of R. The range grows in a straight line with R.",
   "Check the answer: set this R and 3 V. The pointer must stand at 30."
  ],
  "once": [],
  "cols": [
   "No.",
   "R (Ω)",
   "V (V)",
   "θ (div)",
   "V for 30 divisions (V)"
  ],
  "rows": [
   [
    "1",
    "1000",
    "0.82",
    "28.0",
    "0.879"
   ],
   [
    "2",
    "2500",
    "1.98",
    "28.0",
    "2.121"
   ],
   [
    "3",
    "4000",
    "3.12",
    "28.0",
    "3.343"
   ],
   [
    "4",
    "5500",
    "4.00",
    "26.0",
    "4.615"
   ],
   [
    "5",
    "7000",
    "4.00",
    "20.5",
    "5.854"
   ]
  ],
  "calc": [
   "Range = 30 k (R + G): slope 0.8296 mV/Ω, so k = 27.65 µA/div and G = 52.97 Ω",
   "Range 3 V needs R = (3 − 0.04395) / 0.0008296 = 3563 Ω"
  ],
  "result": "Series resistance for a range of 3 V = 3563 ± 18 Ω",
  "viva": [
   [
    "And how do you make an ammeter?",
    "With a small resistance (shunt) in parallel."
   ],
   [
    "Why must a voltmeter have a high resistance?",
    "Otherwise it takes current and changes the voltage that it should measure."
   ],
   [
    "What is an ideal ammeter?",
    "One with no resistance."
   ]
  ]
 },
 {
  "id": "potentiometer-emf",
  "group": "Electricity",
  "for": [
   "12"
  ],
  "name": "Comparing two cells with a potentiometer",
  "note": "Compare the electromotive forces of two cells.",
  "formula": "E₁ / E₂ = l₁ / l₂",
  "given": [],
  "ins": [
   "Wire of the potentiometer, least count 0.1 cm"
  ],
  "steps": [
   "Put cell E₁ into the circuit and find the balance point.",
   "Change to E₂ without changing the current, and balance again.",
   "Repeat with other currents in the wire. The lengths change, the ratio stays."
  ],
  "once": [],
  "cols": [
   "No.",
   "Gradient (mV/cm)",
   "l₁ (cm)",
   "l₂ (cm)",
   "l₁/l₂"
  ],
  "rows": [
   [
    "1",
    "2.60",
    "546.1",
    "407.7",
    "1.3395"
   ],
   [
    "2",
    "3.00",
    "473.3",
    "353.4",
    "1.3393"
   ],
   [
    "3",
    "3.40",
    "417.7",
    "311.8",
    "1.3396"
   ]
  ],
  "calc": [
   "Mean of l₁/l₂ = 1.3395"
  ],
  "result": "Ratio E₁ / E₂ = 1.33946 ± 0.00014",
  "viva": [
   [
    "What is the potential gradient?",
    "The voltage along one centimetre of the wire."
   ],
   [
    "Why can a potentiometer measure the EMF and a voltmeter can't?",
    "At balance no current flows through the cell, so nothing is lost inside it."
   ],
   [
    "What if no balance point is found?",
    "The driving cell is weaker than the cell under test, or a pole is reversed."
   ]
  ]
 },
 {
  "id": "internal-resistance",
  "group": "Electricity",
  "for": [
   "12"
  ],
  "name": "Internal resistance of a cell",
  "note": "Find the internal resistance of a cell with a potentiometer.",
  "formula": "r = R (l₁ − l₂) / l₂",
  "given": [
   [
    "Gradient of the wire",
    "2.50 mV/cm"
   ]
  ],
  "ins": [
   "Wire of the potentiometer, least count 0.1 cm"
  ],
  "steps": [
   "K₂ open: balance the cell alone. This length l₁ stands for its EMF.",
   "Close K₂. The cell now drives a current through R, and its voltage falls. Balance again: l₂.",
   "Repeat for several R."
  ],
  "once": [
   [
    "Balance length l₁, K₂ open",
    "604.0 cm"
   ]
  ],
  "cols": [
   "No.",
   "R (Ω)",
   "l₂, K₂ closed (cm)",
   "r (Ω)"
  ],
  "rows": [
   [
    "1",
    "2",
    "439.3",
    "0.750"
   ],
   [
    "2",
    "4",
    "508.6",
    "0.750"
   ],
   [
    "3",
    "6",
    "537.0",
    "0.749"
   ],
   [
    "4",
    "8",
    "552.2",
    "0.750"
   ]
  ],
  "calc": [
   "l₁ = 604.0 cm",
   "Mean r of 4 rows = 0.750 Ω"
  ],
  "result": "Internal resistance r = 0.74980 ± 0.00056 Ω",
  "viva": [
   [
    "Why does the terminal voltage fall under load?",
    "A part of the EMF is used inside the cell: V = E − I r."
   ],
   [
    "What does r depend on?",
    "On the electrolyte, the size and distance of the plates, the temperature and the age."
   ],
   [
    "Why does a car battery need a small r?",
    "The starter takes some hundred ampere."
   ]
  ]
 },
 {
  "id": "ohms-law",
  "group": "Electricity",
  "for": [
   "10"
  ],
  "name": "Ohm's law: V–I graph of a resistor",
  "note": "See how the potential difference across a resistor depends on the current, and find the resistance from the graph.",
  "formula": "V = I R, R = slope of V against I",
  "given": [
   [
    "Battery",
    "3 cells, 4.5 V"
   ]
  ],
  "ins": [
   "Voltmeter, least count 0.05 V",
   "Ammeter, least count 0.01 A"
  ],
  "steps": [
   "Join battery, key, rheostat, ammeter and resistor in one loop. Put the voltmeter across the resistor.",
   "With the key open, look whether the ammeter stands on zero.",
   "Close the key, read V and I, and move the rheostat. Take five or six pairs.",
   "Draw V against I. The points lie on a straight line through zero, and its slope is R."
  ],
  "once": [
   [
    "Ammeter without current",
    "0.03 A"
   ]
  ],
  "cols": [
   "No.",
   "V (V)",
   "I (A)",
   "I corrected (A)",
   "V / I (Ω)"
  ],
  "rows": [
   [
    "1",
    "0.80",
    "0.13",
    "0.100",
    "8.00"
   ],
   [
    "2",
    "1.40",
    "0.21",
    "0.180",
    "7.78"
   ],
   [
    "3",
    "2.00",
    "0.29",
    "0.260",
    "7.69"
   ],
   [
    "4",
    "2.60",
    "0.37",
    "0.340",
    "7.65"
   ],
   [
    "5",
    "3.25",
    "0.45",
    "0.420",
    "7.74"
   ],
   [
    "6",
    "4.00",
    "0.55",
    "0.520",
    "7.69"
   ]
  ],
  "calc": [
   "V / I stays almost the same: 8.0, 7.8, 7.7, 7.6, 7.7, 7.7 Ω",
   "R = slope of V against I = 7.639 Ω"
  ],
  "result": "Resistance R = 7.64 ± 0.13 Ω",
  "viva": [
   [
    "State Ohm's law.",
    "At constant temperature the current through a conductor is proportional to the potential difference across its ends."
   ],
   [
    "Why is the ammeter in series and the voltmeter in parallel?",
    "The whole current must pass through the ammeter. The voltmeter must touch both ends of the resistor."
   ],
   [
    "What does the slope mean if I is drawn against V?",
    "Then the slope is 1/R."
   ],
   [
    "Why is the key opened between readings?",
    "A long current warms the resistor, and its resistance changes."
   ]
  ]
 },
 {
  "id": "resistors-in-series",
  "group": "Electricity",
  "for": [
   "10"
  ],
  "name": "Two resistors in series",
  "note": "Measure two resistors and then both in series, and compare with the sum.",
  "formula": "R_s = R₁ + R₂",
  "given": [
   [
    "Battery",
    "3 cells, 4.5 V"
   ]
  ],
  "ins": [
   "Voltmeter, least count 0.05 V",
   "Ammeter, least count 0.01 A"
  ],
  "steps": [
   "Read the ammeter with the key open.",
   "Put R₁ between the nodes, close the key, read V and I.",
   "Do the same with R₂, then with both one behind the other.",
   "Calculate each R and compare the last with R₁ + R₂."
  ],
  "once": [
   [
    "Ammeter without current",
    "0.02 A"
   ]
  ],
  "cols": [
   "What",
   "V (V)",
   "I (A)",
   "I corrected (A)",
   "R = V / I (Ω)"
  ],
  "rows": [
   [
    "R₁ alone",
    "3.60",
    "0.90",
    "0.880",
    "4.09"
   ],
   [
    "R₂ alone",
    "4.10",
    "0.43",
    "0.410",
    "10.00"
   ],
   [
    "in series",
    "4.20",
    "0.32",
    "0.300",
    "14.00"
   ]
  ],
  "calc": [
   "R₁ = 4.09 Ω, R₂ = 10.00 Ω",
   "Measured in series: 14.00 Ω",
   "Calculated R₁ + R₂ = 14.09 Ω"
  ],
  "result": "Resistance in series Rₛ = 14.00 ± 0.34 Ω",
  "viva": [
   [
    "What is equal in both resistors in series?",
    "The current. The potential differences add up."
   ],
   [
    "Is the total larger or smaller than each resistor?",
    "Larger than the largest of them."
   ],
   [
    "What happens when one of them breaks?",
    "The current stops everywhere, as in an old chain of lights."
   ]
  ]
 },
 {
  "id": "resistors-in-parallel",
  "group": "Electricity",
  "for": [
   "10"
  ],
  "name": "Two resistors in parallel",
  "note": "Measure two resistors and then both in parallel, and compare with the law.",
  "formula": "1/R_p = 1/R₁ + 1/R₂",
  "given": [
   [
    "Battery",
    "3 cells, 4.5 V"
   ]
  ],
  "ins": [
   "Voltmeter, least count 0.05 V",
   "Ammeter, least count 0.01 A"
  ],
  "steps": [
   "Read the ammeter with the key open.",
   "Put R₁ between the nodes, close the key, read V and I.",
   "Do the same with R₂, then with both side by side.",
   "Calculate each R and compare the last with the law."
  ],
  "once": [
   [
    "Ammeter without current",
    "−0.03 A"
   ]
  ],
  "cols": [
   "What",
   "V (V)",
   "I (A)",
   "I corrected (A)",
   "R = V / I (Ω)"
  ],
  "rows": [
   [
    "R₁ alone",
    "3.60",
    "0.85",
    "0.880",
    "4.09"
   ],
   [
    "R₂ alone",
    "4.05",
    "0.40",
    "0.430",
    "9.42"
   ],
   [
    "in parallel",
    "2.65",
    "0.90",
    "0.930",
    "2.85"
   ]
  ],
  "calc": [
   "R₁ = 4.09 Ω, R₂ = 9.42 Ω",
   "Measured in parallel: 2.85 Ω",
   "Calculated R₁R₂ / (R₁ + R₂) = 2.85 Ω"
  ],
  "result": "Resistance in parallel Rₚ = 2.849 ± 0.035 Ω",
  "viva": [
   [
    "What is equal at both resistors in parallel?",
    "The potential difference. The currents add up."
   ],
   [
    "Is the total larger or smaller than each resistor?",
    "Smaller than the smallest of them, because the current has two ways."
   ],
   [
    "How are the lamps at home connected?",
    "In parallel. Each gets the full voltage and has its own switch."
   ]
  ]
 },
 {
  "id": "pn-junction",
  "group": "Semiconductors and modern physics",
  "for": [
   "BT201 6",
   "12"
  ],
  "name": "V-I characteristic of a PN junction",
  "note": "Draw the forward characteristic of a diode and find the knee voltage and the dynamic resistance.",
  "formula": "Knee voltage: the straight part of the curve, extended down to I = 0",
  "given": [],
  "ins": [
   "Voltmeter across the diode, least count 0.001 V",
   "Milliammeter, least count 0.5 mA"
  ],
  "steps": [
   "With the supply at 0, look at the voltmeter: is it really zero?",
   "Raise the supply in small steps and read V and I each time.",
   "Take the readings close together where the current starts to rise.",
   "Extend the straight upper part down to the axis."
  ],
  "once": [
   [
    "Voltmeter at 0 V",
    "−0.010 V"
   ]
  ],
  "cols": [
   "No.",
   "Reading V (V)",
   "I (mA)",
   "V (V)"
  ],
  "rows": [
   [
    "1",
    "0.572",
    "0.5",
    "0.582"
   ],
   [
    "2",
    "0.589",
    "1.0",
    "0.599"
   ],
   [
    "3",
    "0.610",
    "2.0",
    "0.620"
   ],
   [
    "4",
    "0.638",
    "4.0",
    "0.648"
   ],
   [
    "5",
    "0.670",
    "7.0",
    "0.680"
   ],
   [
    "6",
    "0.695",
    "10.0",
    "0.705"
   ],
   [
    "7",
    "0.720",
    "14.0",
    "0.730"
   ],
   [
    "8",
    "0.746",
    "18.0",
    "0.756"
   ],
   [
    "9",
    "0.765",
    "22.0",
    "0.775"
   ],
   [
    "10",
    "0.780",
    "25.0",
    "0.790"
   ]
  ],
  "calc": [
   "Straight part from 10 mA on: slope 175.5 mA/V",
   "It meets I = 0 at 0.650 V. This is the knee voltage.",
   "Dynamic resistance r = ΔV/ΔI = 5.698 Ω"
  ],
  "result": "Knee voltage = 0.6498 ± 0.0024 V",
  "viva": [
   [
    "Why does no current flow below about 0.5 V?",
    "The barrier at the junction stops the carriers. Forward voltage lowers it."
   ],
   [
    "What is the dynamic resistance?",
    "ΔV/ΔI at one point of the curve. It gets smaller when the current rises."
   ],
   [
    "What is the knee voltage of germanium?",
    "About 0.3 V. Silicon has about 0.7 V."
   ],
   [
    "Why is a resistor in series?",
    "Beyond the knee the current would rise without a limit and destroy the diode."
   ]
  ]
 },
 {
  "id": "zener",
  "group": "Semiconductors and modern physics",
  "for": [
   "Module 3",
   "12"
  ],
  "name": "Zener diode: breakdown voltage",
  "note": "Draw the reverse characteristic of a Zener diode and find its breakdown voltage.",
  "formula": "V_Z: the voltage at which the reverse current rises steeply",
  "given": [],
  "ins": [
   "Voltmeter, least count 0.02 V",
   "Milliammeter, least count 0.5 mA"
  ],
  "steps": [
   "The diode is connected in reverse.",
   "Raise the supply step by step and read V and I.",
   "Below V_Z there is almost no current. At V_Z it rises, but V stays almost constant.",
   "Extend the steep part down to I = 0."
  ],
  "once": [],
  "cols": [
   "No.",
   "Supply (V)",
   "V (V)",
   "I (mA)"
  ],
  "rows": [
   [
    "1",
    "2.0",
    "2.00",
    "0.0"
   ],
   [
    "2",
    "4.0",
    "4.00",
    "0.0"
   ],
   [
    "3",
    "7.5",
    "6.80",
    "3.0"
   ],
   [
    "4",
    "8.3",
    "6.86",
    "6.5"
   ],
   [
    "5",
    "9.3",
    "6.90",
    "11.0"
   ],
   [
    "6",
    "10.3",
    "6.96",
    "15.0"
   ],
   [
    "7",
    "11.3",
    "7.00",
    "19.5"
   ],
   [
    "8",
    "12.2",
    "7.06",
    "23.5"
   ]
  ],
  "calc": [
   "Steep part (I from 3 mA): V = 6.77 V + 12.21 Ω × I",
   "Extended down to I = 0: V_Z = 6.77 V"
  ],
  "result": "Breakdown voltage = 6.7703 ± 0.0089 V",
  "viva": [
   [
    "What is Zener breakdown?",
    "A strong field in a thin, highly doped junction pulls electrons out of their bonds."
   ],
   [
    "And avalanche breakdown?",
    "Fast carriers knock out new ones. It rules above about 6 V."
   ],
   [
    "What is a Zener diode used for?",
    "To keep a voltage constant while supply or load change."
   ]
  ]
 },
 {
  "id": "solar-cell",
  "group": "Semiconductors and modern physics",
  "for": [
   "Module 3"
  ],
  "name": "Solar cell: power and fill factor",
  "note": "Draw the V-I curve of a solar cell and find its largest power and the fill factor.",
  "formula": "P = V I, FF = P_max / (V_oc I_sc)",
  "given": [
   [
    "Light on the cell",
    "600 W/m²"
   ],
   [
    "Area of the cell",
    "25 cm²"
   ]
  ],
  "ins": [
   "Voltmeter, least count 0.001 V",
   "Milliammeter, least count 1 mA"
  ],
  "steps": [
   "Load at 0: the cell is short-circuited. Read I_sc.",
   "Load at 100: open circuit. Read V_oc.",
   "Take about ten points in between, closer together where the curve bends.",
   "P = V I has its largest value at the bend."
  ],
  "once": [],
  "cols": [
   "No.",
   "V (V)",
   "I (mA)",
   "P (mW)"
  ],
  "rows": [
   [
    "1",
    "0.002",
    "495",
    "1.0"
   ],
   [
    "2",
    "0.069",
    "496",
    "34.2"
   ],
   [
    "3",
    "0.140",
    "495",
    "69.3"
   ],
   [
    "4",
    "0.195",
    "495",
    "96.5"
   ],
   [
    "5",
    "0.242",
    "494",
    "119.5"
   ],
   [
    "6",
    "0.295",
    "492",
    "145.1"
   ],
   [
    "7",
    "0.356",
    "481",
    "171.2"
   ],
   [
    "8",
    "0.405",
    "445",
    "180.2"
   ],
   [
    "9",
    "0.445",
    "371",
    "165.1"
   ],
   [
    "10",
    "0.483",
    "264",
    "127.5"
   ],
   [
    "11",
    "0.513",
    "141",
    "72.3"
   ],
   [
    "12",
    "0.532",
    "49",
    "26.1"
   ],
   [
    "13",
    "0.542",
    "−1",
    "−0.5"
   ]
  ],
  "calc": [
   "Largest product: 0.405 V × 445 mA = 180.2 mW",
   "V_oc = 0.542 V, I_sc = 496 mA",
   "Fill factor = 0.67"
  ],
  "result": "Largest power = 180.23 ± 0.30 mW",
  "viva": [
   [
    "What is the fill factor?",
    "How rectangular the curve is: largest power divided by V_oc I_sc. Good silicon cells reach about 0.8."
   ],
   [
    "What happens with more light?",
    "I_sc grows in proportion, V_oc only a little."
   ],
   [
    "And when the cell gets hot?",
    "V_oc falls by about 2 mV for each degree, so the power falls."
   ]
  ]
 },
 {
  "id": "planck",
  "group": "Semiconductors and modern physics",
  "for": [
   "BT201 8",
   "12"
  ],
  "name": "Planck's constant with a photocell",
  "note": "Measure the stopping voltage for light of different colours and find Planck's constant.",
  "formula": "e V₀ = h ν − φ, so the slope of V₀ against ν is h / e",
  "given": [
   [
    "Charge of the electron e",
    "1.602 × 10⁻¹⁹ C"
   ],
   [
    "Speed of light c",
    "2.998 × 10⁸ m/s"
   ]
  ],
  "ins": [
   "Voltmeter, least count 0.001 V",
   "Nanoammeter, least count 0.5 nA"
  ],
  "steps": [
   "Choose a filter. The nanoammeter shows the photocurrent.",
   "Raise the stopping voltage until the current just reaches zero. Not farther.",
   "Read the voltage and take the next filter.",
   "Draw V₀ against ν. The slope times e is h."
  ],
  "once": [],
  "cols": [
   "No.",
   "Filter λ (nm)",
   "V₀ at I = 0 (V)",
   "ν (10¹⁴ Hz)"
  ],
  "rows": [
   [
    "1",
    "365",
    "1.875",
    "8.213"
   ],
   [
    "2",
    "405",
    "1.545",
    "7.402"
   ],
   [
    "3",
    "436",
    "1.324",
    "6.876"
   ],
   [
    "4",
    "546",
    "0.752",
    "5.491"
   ],
   [
    "5",
    "577",
    "0.627",
    "5.196"
   ]
  ],
  "calc": [
   "Slope of V₀ against ν = 0.4137 × 10⁻¹⁴ V s",
   "h = e × slope = 1.602 × 10⁻¹⁹ × 0.4137 × 10⁻¹⁴ = 6.628 × 10⁻³⁴ J s",
   "Work function φ = 1.52 eV"
  ],
  "result": "Planck's constant h = (6.6282 ± 0.0031) × 10⁻³⁴ J s",
  "viva": [
   [
    "What does the stopping voltage tell?",
    "The energy of the fastest electrons: e V₀."
   ],
   [
    "Does more light raise it?",
    "No. More light gives more electrons, not faster ones. This could not be explained by waves."
   ],
   [
    "What is the work function?",
    "The energy that an electron needs to leave the metal."
   ],
   [
    "What is the threshold frequency?",
    "ν₀ = φ/h. Below it no electron comes out, however bright the light."
   ]
  ]
 },
 {
  "id": "hall-effect",
  "group": "Semiconductors and modern physics",
  "for": [
   "BT201 9"
  ],
  "name": "Hall effect in a semiconductor",
  "note": "Measure the Hall voltage for several currents and find the Hall coefficient and the density of the carriers.",
  "formula": "V_H = R_H I B / t, n = 1 / (e R_H)",
  "given": [
   [
    "Thickness of the crystal t",
    "0.5 mm"
   ]
  ],
  "ins": [
   "Gaussmeter, least count 0.001 T",
   "Hall voltage, least count 0.1 mV"
  ],
  "steps": [
   "Set the electromagnet to 2.0 A and read the field B.",
   "Set a current I. Read the voltage at +2.0 A, then at −2.0 A.",
   "Half the difference is the Hall voltage. The rest comes from contacts that don't stand exactly opposite.",
   "Repeat for six currents."
  ],
  "once": [
   [
    "Field B at 2.0 A",
    "0.206 T"
   ]
  ],
  "cols": [
   "No.",
   "I (mA)",
   "V at +2.0 A (mV)",
   "V at −2.0 A (mV)",
   "V_H (mV)"
  ],
  "rows": [
   [
    "1",
    "1.0",
    "9.8",
    "−3.5",
    "6.65"
   ],
   [
    "2",
    "2.0",
    "18.8",
    "−7.4",
    "13.10"
   ],
   [
    "3",
    "3.0",
    "28.3",
    "−11.2",
    "19.75"
   ],
   [
    "4",
    "4.0",
    "38.1",
    "−15.1",
    "26.60"
   ],
   [
    "5",
    "5.0",
    "47.6",
    "−18.6",
    "33.10"
   ],
   [
    "6",
    "6.0",
    "57.2",
    "−22.5",
    "39.85"
   ]
  ],
  "calc": [
   "Slope of V_H against I = 6.653 V/A",
   "R_H = slope × t / B = 6.653 × 0.5 × 10⁻³ m / 0.206 T = 0.01615 m³/C",
   "Carriers: n = 1 / (e R_H) = 3.87 × 10²⁰ per m³"
  ],
  "result": "Hall coefficient R_H = 16148 ± 44 cm³/C",
  "viva": [
   [
    "Where does the Hall voltage come from?",
    "The magnetic force pushes the moving carriers to one side until the electric field balances it."
   ],
   [
    "What does its sign tell?",
    "Whether electrons or holes carry the current."
   ],
   [
    "Why is the Hall voltage of a metal so small?",
    "A metal has very many carriers, and V_H ∝ 1/n."
   ],
   [
    "Why must the field be reversed?",
    "The voltage of misaligned contacts keeps its sign, the Hall voltage changes it."
   ]
  ]
 },
 {
  "id": "band-gap",
  "group": "Semiconductors and modern physics",
  "for": [
   "BT201 11"
  ],
  "name": "Band gap from the reverse saturation current",
  "note": "Measure the reverse current of a germanium diode at different temperatures and find the band gap.",
  "formula": "I₀ ∝ e^(−E_g / kT), so ln I₀ against 1/T has the slope −E_g / k",
  "given": [
   [
    "Boltzmann constant k",
    "8.617 × 10⁻⁵ eV/K"
   ],
   [
    "Reverse voltage",
    "1.5 V"
   ]
  ],
  "ins": [
   "Thermometer, least count 0.5 °C",
   "Microammeter, least count 0.5 µA"
  ],
  "steps": [
   "Heat the oven to about 45 °C, wait and read both instruments.",
   "Go up in steps of 5 °C to 80 °C.",
   "Below 40 °C the pointer hardly moves, so its reading is not exact.",
   "Draw ln I₀ against 1/T with T in kelvin."
  ],
  "once": [],
  "cols": [
   "No.",
   "Temperature (°C)",
   "I₀ (µA)",
   "1000/T (1/K)",
   "ln I₀"
  ],
  "rows": [
   [
    "1",
    "45.0",
    "4.0",
    "3.1432",
    "1.386"
   ],
   [
    "2",
    "50.0",
    "6.0",
    "3.0945",
    "1.792"
   ],
   [
    "3",
    "55.0",
    "8.5",
    "3.0474",
    "2.140"
   ],
   [
    "4",
    "60.0",
    "12.5",
    "3.0017",
    "2.526"
   ],
   [
    "5",
    "65.0",
    "18.0",
    "2.9573",
    "2.890"
   ],
   [
    "6",
    "70.0",
    "25.5",
    "2.9142",
    "3.239"
   ],
   [
    "7",
    "75.0",
    "36.0",
    "2.8723",
    "3.584"
   ],
   [
    "8",
    "80.0",
    "50.0",
    "2.8317",
    "3.912"
   ]
  ],
  "calc": [
   "Slope of ln I₀ against 1000/T = -8.110, so against 1/T: -8110 K",
   "E_g = −slope × k = 8110 × 8.617 × 10⁻⁵ = 0.6988 eV"
  ],
  "result": "Band gap E_g = 0.699 ± 0.013 eV",
  "viva": [
   [
    "Why does the reverse current grow with temperature?",
    "Heat breaks more bonds, so there are more electron-hole pairs."
   ],
   [
    "What is the band gap of silicon?",
    "About 1.12 eV. Germanium has about 0.67 eV."
   ],
   [
    "Why is a germanium diode used?",
    "Its reverse current is a thousand times larger than that of silicon, and easy to measure."
   ]
  ]
 },
 {
  "id": "vernier-calipers",
  "group": "Length and mass",
  "for": [
   "11"
  ],
  "name": "Volume of a cylinder with vernier calipers",
  "note": "Measure diameter and height of a cylinder and calculate its volume.",
  "formula": "V = π d² h / 4",
  "given": [],
  "ins": [
   "Vernier calipers, least count 0.1 mm"
  ],
  "steps": [
   "Close the jaws and read the zero error.",
   "Measure the diameter at three places.",
   "Measure the height at three places.",
   "Subtract the zero error, with its sign."
  ],
  "once": [
   [
    "Jaws closed (zero error)",
    "−0.2 mm"
   ]
  ],
  "cols": [
   "No.",
   "Diameter (mm)",
   "Height (mm)"
  ],
  "rows": [
   [
    "1",
    "19.4",
    "36.5"
   ],
   [
    "2",
    "19.4",
    "36.5"
   ],
   [
    "3",
    "19.4",
    "36.5"
   ]
  ],
  "calc": [
   "d = 19.40 − (-0.2) = 19.60 mm",
   "h = 36.50 − (-0.2) = 36.70 mm",
   "V = π × 1.960² × 3.670 / 4 cm³"
  ],
  "result": "Volume = 11.073 ± 0.079 cm³",
  "viva": [
   [
    "What is the least count?",
    "One main division divided by the number of vernier divisions: 1 mm / 10 = 0.1 mm."
   ],
   [
    "What is a negative zero error?",
    "With closed jaws the vernier zero lies left of the main zero. The correction is then added."
   ],
   [
    "Which reading matters more here?",
    "The diameter, because it is squared."
   ]
  ]
 },
 {
  "id": "screw-gauge",
  "group": "Length and mass",
  "for": [
   "11"
  ],
  "name": "Diameter of a wire with a screw gauge",
  "note": "Measure the diameter of a wire in two directions at several places.",
  "formula": "d = straight scale + round scale × least count − zero error",
  "given": [],
  "ins": [
   "Screw gauge, least count 0.01 mm"
  ],
  "steps": [
   "Close the empty gauge with the ratchet and note the zero error.",
   "Put the wire in and turn the ratchet until it clicks.",
   "Read. Then turn the wire by 90° and read again.",
   "Repeat at four places."
  ],
  "once": [
   [
    "Gauge closed (zero error)",
    "0.04 mm"
   ]
  ],
  "cols": [
   "No.",
   "One way (mm)",
   "Turned by 90° (mm)"
  ],
  "rows": [
   [
    "1",
    "1.30",
    "1.28"
   ],
   [
    "2",
    "1.30",
    "1.29"
   ],
   [
    "3",
    "1.29",
    "1.29"
   ],
   [
    "4",
    "1.28",
    "1.28"
   ]
  ],
  "calc": [
   "Mean of 8 readings = 1.289 mm",
   "d = 1.289 − (0.04) = 1.249 mm"
  ],
  "result": "Diameter = 1.2487 ± 0.0053 mm",
  "viva": [
   [
    "Why is the ratchet used?",
    "It always presses with the same force and doesn't squeeze the wire."
   ],
   [
    "What is backlash?",
    "The play of the screw in its nut. Turn only in one direction for a reading."
   ],
   [
    "Why two directions at each place?",
    "No wire is perfectly round."
   ]
  ]
 },
 {
  "id": "spherometer",
  "group": "Length and mass",
  "for": [
   "11",
   "12"
  ],
  "name": "Radius of a curved surface with a spherometer",
  "note": "Measure the height of a spherical surface over the plane of the three legs.",
  "formula": "R = l² / 6h + h / 2",
  "given": [
   [
    "Mean distance of the legs l",
    "3.68 cm"
   ]
  ],
  "ins": [
   "Spherometer, least count 0.01 mm"
  ],
  "steps": [
   "Stand the spherometer on the flat plate, turn the screw until the tip just touches, and read.",
   "Stand it on the curved surface and read again at four places.",
   "h is the difference.",
   "R follows from h and the distance l of the legs."
  ],
  "once": [
   [
    "Reading on the flat plate",
    "0.13 mm"
   ]
  ],
  "cols": [
   "No.",
   "Reading on the surface (mm)",
   "h (mm)"
  ],
  "rows": [
   [
    "1",
    "1.65",
    "1.520"
   ],
   [
    "2",
    "1.65",
    "1.520"
   ],
   [
    "3",
    "1.64",
    "1.510"
   ],
   [
    "4",
    "1.63",
    "1.500"
   ]
  ],
  "calc": [
   "Mean h = 1.512 mm = 0.1512 cm",
   "R = 3.68² / (6 × 0.1512) + 0.1512 / 2 cm"
  ],
  "result": "Radius of curvature R = 14.998 ± 0.055 cm",
  "viva": [
   [
    "How do you see that the tip just touches?",
    "The tip and its mirror image in the glass meet, and the instrument begins to turn on its middle leg."
   ],
   [
    "Which error matters most?",
    "The one of h. It is small, so 0.01 mm can change R by one percent."
   ],
   [
    "What is the focal length of this mirror?",
    "Half of R."
   ]
  ]
 },
 {
  "id": "lamina",
  "group": "Length and mass",
  "for": [
   "11"
  ],
  "name": "Volume of an irregular sheet with a screw gauge",
  "note": "Measure the thickness of an irregular sheet, find its area on squared paper, and calculate the volume.",
  "formula": "V = thickness × (whole squares + squares that are at least half covered)",
  "given": [
   [
    "One square of the paper",
    "1 cm × 1 cm"
   ]
  ],
  "ins": [
   "Screw gauge, least count 0.01 mm"
  ],
  "steps": [
   "Close the empty gauge and note the zero error.",
   "Measure the thickness at five places.",
   "Count the whole squares inside the outline.",
   "Count the squares at the edge that are at least half covered, and leave out the others."
  ],
  "once": [
   [
    "Gauge closed (zero error)",
    "0.04 mm"
   ],
   [
    "Whole squares",
    "28 "
   ],
   [
    "Squares at least half covered",
    "12 "
   ]
  ],
  "cols": [
   "No.",
   "Thickness, reading (mm)"
  ],
  "rows": [
   [
    "1",
    "1.66"
   ],
   [
    "2",
    "1.67"
   ],
   [
    "3",
    "1.65"
   ],
   [
    "4",
    "1.64"
   ],
   [
    "5",
    "1.65"
   ]
  ],
  "calc": [
   "Thickness = 1.654 − (0.04) = 1.614 mm",
   "Area = 28 + 12 = 40 cm²",
   "V = 40 × 0.1614 cm³"
  ],
  "result": "Volume = 6.456 ± 0.022 cm³",
  "viva": [
   [
    "Why are squares with less than a half left out?",
    "What is lost there is about what is counted too much in the others."
   ],
   [
    "How does the area become more exact?",
    "With smaller squares, such as millimetre paper."
   ],
   [
    "How else can the volume be found?",
    "By the water that the sheet displaces, or from mass and density."
   ]
  ]
 },
 {
  "id": "beam-balance",
  "group": "Length and mass",
  "for": [
   "11"
  ],
  "name": "Mass of two objects with a beam balance",
  "note": "Weigh two objects on both pans, so that unequal arms of the balance don't matter.",
  "formula": "m = √(m₁ m₂), with the weights m₁ and m₂ for the object on the left and on the right",
  "given": [],
  "ins": [
   "Weights on the pan, least count 0.01 g"
  ],
  "steps": [
   "Object 1 on the left pan. Put weights on the right pan until the pointer stands in the middle.",
   "Change the pans: the object on the right, the weights on the left. The arms are not equally long, so you need another weight.",
   "Do the same with object 2.",
   "The mass is the root of the product of both readings."
  ],
  "once": [],
  "cols": [
   "What",
   "Weights, object on the left (g)",
   "Weights, object on the right (g)",
   "m (g)"
  ],
  "rows": [
   [
    "Object 1",
    "84.97",
    "88.83",
    "86.879"
   ],
   [
    "Object 2",
    "97.94",
    "102.39",
    "100.140"
   ]
  ],
  "calc": [
   "Object 1: √(84.97 × 88.83) = 86.879 g",
   "Object 2: √(97.94 × 102.39) = 100.140 g"
  ],
  "result": "Mass of object 1 = 86.8786 ± 0.0035 g",
  "viva": [
   [
    "Does a beam balance measure mass or weight?",
    "It compares masses. On the moon it would show the same."
   ],
   [
    "Why does the root of the product remove the error of the arms?",
    "On one side the ratio of the arms multiplies, on the other side it divides."
   ],
   [
    "Why are the weights held with forceps?",
    "Sweat and dirt of the fingers change their mass."
   ]
  ]
 },
 {
  "id": "beaker",
  "group": "Length and mass",
  "for": [
   "11"
  ],
  "name": "Volume of a beaker: inner diameter and depth",
  "note": "Measure the inner diameter and the depth of a beaker with vernier calipers and calculate its volume.",
  "formula": "V = π D² h / 4",
  "given": [],
  "ins": [
   "Vernier calipers, least count 0.1 mm"
  ],
  "steps": [
   "Close the calipers and read the zero error.",
   "Put the small upper jaws inside the mouth, open them until they touch the glass, and read. Repeat at three places.",
   "Stand the end of the scale on the rim, push the depth rod down to the bottom, and read. Repeat at three places.",
   "Subtract the zero error from both and calculate the volume."
  ],
  "once": [
   [
    "Jaws closed (zero error)",
    "0.2 mm"
   ]
  ],
  "cols": [
   "No.",
   "Inner diameter (mm)",
   "Depth (mm)"
  ],
  "rows": [
   [
    "1",
    "49.4",
    "89.7"
   ],
   [
    "2",
    "49.4",
    "89.7"
   ],
   [
    "3",
    "49.4",
    "89.7"
   ]
  ],
  "calc": [
   "D = 49.40 − (0.2) = 49.20 mm",
   "h = 89.70 − (0.2) = 89.50 mm",
   "V = π × 4.920² × 8.950 / 4 cm³"
  ],
  "result": "Volume up to the rim = 170.15 ± 0.49 cm³",
  "viva": [
   [
    "Why not use the large jaws?",
    "They measure the outside. The wall counts twice, and the diameter is squared in the formula."
   ],
   [
    "Why does the measured volume differ from the number printed on the beaker?",
    "The number is for the mark, not for the rim, and beakers are only roughly calibrated."
   ],
   [
    "How can you check the result?",
    "Fill the beaker to the rim and pour the water into a measuring cylinder."
   ]
  ]
 },
 {
  "id": "vectors",
  "group": "Forces",
  "for": [
   "11"
  ],
  "name": "Weight of a body by the parallelogram of forces",
  "note": "Find an unknown weight from two known ones and the angle between the strings.",
  "formula": "S = √(P² + Q² + 2 P Q cos θ)",
  "given": [],
  "ins": [
   "Protractor, least count 0.5 °"
  ],
  "steps": [
   "Choose P and Q so that the body hangs at rest.",
   "The protractor lies with its zero on string P. Turn the pointer onto string Q and read θ.",
   "Calculate S. Repeat with other weights."
  ],
  "once": [],
  "cols": [
   "No.",
   "P (g)",
   "Q (g)",
   "θ (°)",
   "S (N)"
  ],
  "rows": [
   [
    "1",
    "150",
    "150",
    "76.5",
    "2.311"
   ],
   [
    "2",
    "150",
    "180",
    "89.5",
    "2.308"
   ],
   [
    "3",
    "180",
    "160",
    "93.0",
    "2.300"
   ],
   [
    "4",
    "200",
    "150",
    "97.0",
    "2.305"
   ]
  ],
  "calc": [
   "S = √(P² + Q² + 2PQ cos θ) in each row, with g = 9.81 m/s²",
   "Mean of 4 rows = 2.306 N"
  ],
  "result": "Weight of the body = 2.3061 ± 0.0025 N",
  "viva": [
   [
    "What does the law say?",
    "Two forces act together like the diagonal of the parallelogram that they form."
   ],
   [
    "Why must the board be vertical and the pulleys free?",
    "Friction of the pulleys would change P and Q."
   ],
   [
    "When is S largest?",
    "When both strings are parallel: S = P + Q."
   ]
  ]
 },
 {
  "id": "friction",
  "group": "Forces",
  "for": [
   "11"
  ],
  "name": "Coefficient of friction on a flat surface",
  "note": "Find the force at which a block just starts to slide, for several loads.",
  "formula": "F = μ N, slope of F against N",
  "given": [
   [
    "Mass of the block",
    "200 g"
   ],
   [
    "Mass of the pan",
    "20 g"
   ]
  ],
  "ins": [
   "Weights in the pan, least count 1 g"
  ],
  "steps": [
   "Put weights into the pan until the block just begins to slide.",
   "Near the end add only one gram at a time.",
   "Repeat with a larger load on the block.",
   "N includes the block, F includes the pan."
  ],
  "once": [],
  "cols": [
   "No.",
   "Load (g)",
   "Weights when it just slides (g)",
   "N (N)",
   "F (N)"
  ],
  "rows": [
   [
    "1",
    "0",
    "33",
    "1.962",
    "0.520"
   ],
   [
    "2",
    "200",
    "86",
    "3.924",
    "1.040"
   ],
   [
    "3",
    "400",
    "141",
    "5.886",
    "1.579"
   ],
   [
    "4",
    "600",
    "193",
    "7.848",
    "2.090"
   ],
   [
    "5",
    "800",
    "245",
    "9.810",
    "2.600"
   ]
  ],
  "calc": [
   "Slope of F against N = 0.266 = μ",
   "Angle of friction = arctan μ = 14.9°"
  ],
  "result": "Coefficient of friction μ = 0.26550 ± 0.00079",
  "viva": [
   [
    "Does the area of contact matter?",
    "Hardly. Friction depends on the force N and on the two surfaces."
   ],
   [
    "What is the difference between static and kinetic friction?",
    "Once the body moves, the friction is a little smaller."
   ],
   [
    "Why does the line pass through the origin?",
    "Without a normal force there is no friction. If yours doesn't, look whether you forgot the pan or the block."
   ]
  ]
 },
 {
  "id": "inclined-plane",
  "group": "Forces",
  "for": [
   "11"
  ],
  "name": "Force along an inclined plane",
  "note": "Show that the force down the slope grows with sin θ, and find the weight of the roller.",
  "formula": "F = m g sin θ, slope of F against sin θ",
  "given": [
   [
    "Mass of the pan",
    "30 g"
   ]
  ],
  "ins": [
   "Weights in the pan, least count 1 g"
  ],
  "steps": [
   "Set the angle.",
   "Take weights away until the roller just rolls down, and note them.",
   "Add weights until it just rolls up, and note them.",
   "The mean removes the friction. Repeat for five angles."
  ],
  "once": [],
  "cols": [
   "No.",
   "θ (°)",
   "Weights: just rolls down (g)",
   "Weights: just rolls up (g)",
   "sin θ",
   "F (N)"
  ],
  "rows": [
   [
    "1",
    "15",
    "51",
    "67",
    "0.2588",
    "0.873"
   ],
   [
    "2",
    "20",
    "80",
    "96",
    "0.3420",
    "1.158"
   ],
   [
    "3",
    "25",
    "108",
    "122",
    "0.4226",
    "1.422"
   ],
   [
    "4",
    "30",
    "136",
    "150",
    "0.5000",
    "1.697"
   ],
   [
    "5",
    "35",
    "162",
    "176",
    "0.5736",
    "1.952"
   ],
   [
    "6",
    "45",
    "208",
    "220",
    "0.7071",
    "2.394"
   ]
  ],
  "calc": [
   "Slope of F against sin θ = 3.403 N = m g",
   "Mass of the roller = 346.9 g"
  ],
  "result": "Weight of the roller = 3.4026 ± 0.0096 N",
  "viva": [
   [
    "Why is the mean of up and down taken?",
    "Friction helps once and hinders once. In the mean it cancels."
   ],
   [
    "What force presses the roller on the plane?",
    "m g cos θ."
   ],
   [
    "What is the force at 90°?",
    "The full weight m g."
   ]
  ]
 },
 {
  "id": "youngs-modulus",
  "group": "Elasticity and liquids",
  "for": [
   "11"
  ],
  "name": "Young's modulus with Searle's apparatus",
  "note": "Measure the extension of a wire under load and find Young's modulus.",
  "formula": "Y = 4 g L / (π d² · slope of extension against load)",
  "given": [
   [
    "Length of the wire L",
    "2.14 m"
   ]
  ],
  "ins": [
   "Screw gauge, least count 0.01 mm",
   "Micrometer of the frame, least count 0.01 mm"
  ],
  "steps": [
   "Measure the diameter of the wire, with the zero error of the gauge.",
   "Load the wire with 1 kg to make it straight.",
   "Add loads of 1 kg. Each time the bubble is brought back to the middle, read the micrometer.",
   "The slope of the readings against the load gives Y."
  ],
  "once": [
   [
    "Screw gauge closed",
    "0.02 mm"
   ],
   [
    "Reading on the wire",
    "0.52 mm"
   ]
  ],
  "cols": [
   "No.",
   "Load (kg)",
   "Micrometer, bubble level (mm)"
  ],
  "rows": [
   [
    "1",
    "1.0",
    "3.41"
   ],
   [
    "2",
    "2.0",
    "4.26"
   ],
   [
    "3",
    "3.0",
    "5.13"
   ],
   [
    "4",
    "4.0",
    "5.99"
   ],
   [
    "5",
    "5.0",
    "6.85"
   ],
   [
    "6",
    "6.0",
    "7.71"
   ]
  ],
  "calc": [
   "Slope = 0.8609 mm for each kg",
   "d = 0.52 − (0.02) = 0.50 mm",
   "Y = 4 × 9.81 × 2.14 / (π × (0.50 × 10⁻³)² × 0.8609 × 10⁻³) = 1.242 × 10¹¹ N/m²"
  ],
  "result": "Young's modulus Y = (1.242 ± 0.035) × 10¹¹ N/m²",
  "viva": [
   [
    "Why is there a second wire?",
    "It gets the same changes of temperature and the same yielding of the ceiling. Only the extension by the load is left."
   ],
   [
    "Which reading matters most?",
    "The diameter: it is small and it is squared."
   ],
   [
    "What is Hooke's law?",
    "The strain grows in proportion to the stress, below the elastic limit."
   ]
  ]
 },
 {
  "id": "spring-constant",
  "group": "Elasticity and liquids",
  "for": [
   "11"
  ],
  "name": "Force constant of a helical spring",
  "note": "Load a spring and find its force constant from the graph.",
  "formula": "F = k x, slope of load against extension",
  "given": [
   [
    "Mass of the hanger",
    "50 g"
   ]
  ],
  "ins": [
   "Scale beside the spring, least count 0.05 cm"
  ],
  "steps": [
   "Bring your eye to the height of the pointer (0 cm), else you read with parallax.",
   "Read the pointer without weights.",
   "Add 100 g at a time and read each time.",
   "The slope of load against extension is k."
  ],
  "once": [],
  "cols": [
   "No.",
   "Weights (g)",
   "Pointer at (cm)",
   "Load (N)"
  ],
  "rows": [
   [
    "1",
    "0",
    "17.15",
    "0.000"
   ],
   [
    "2",
    "100",
    "21.40",
    "0.981"
   ],
   [
    "3",
    "200",
    "25.55",
    "1.962"
   ],
   [
    "4",
    "300",
    "29.70",
    "2.943"
   ],
   [
    "5",
    "400",
    "33.90",
    "3.924"
   ],
   [
    "6",
    "500",
    "38.05",
    "4.905"
   ]
  ],
  "calc": [
   "Slope of load against pointer = 0.2349 N/cm",
   "k = 23.49 N/m. The hanger shifts all points equally and doesn't matter."
  ],
  "result": "Force constant k = 23.493 ± 0.034 N/m",
  "viva": [
   [
    "Does the mass of the hanger matter?",
    "No. It shifts every reading by the same amount."
   ],
   [
    "What is k of two equal springs in series?",
    "Half. In parallel it is twice."
   ],
   [
    "What is the time period of a mass on this spring?",
    "T = 2π √(m/k)."
   ]
  ]
 },
 {
  "id": "boyle",
  "group": "Elasticity and liquids",
  "for": [
   "11"
  ],
  "name": "Boyle's law and the pressure of the air",
  "note": "Change the volume of a gas with a mercury column and find the pressure of the air from the graph.",
  "formula": "(H + h) V = constant, so h against 1/V has the intercept −H",
  "given": [],
  "ins": [
   "Volume of the closed tube, least count 0.1 cm³",
   "Difference of the levels h, least count 0.05 cm"
  ],
  "steps": [
   "Move the open tube. The volume of the closed gas changes.",
   "Read the difference of the levels h, negative when the open side is lower.",
   "Read the volume V.",
   "Take seven positions. Extend the line of h against 1/V down to 1/V = 0."
  ],
  "once": [],
  "cols": [
   "No.",
   "h (cm Hg)",
   "V (cm³)",
   "1/V (1/cm³)"
  ],
  "rows": [
   [
    "1",
    "−30.05",
    "42.2",
    "0.02370"
   ],
   [
    "2",
    "−15.00",
    "31.8",
    "0.03145"
   ],
   [
    "3",
    "0.00",
    "25.7",
    "0.03891"
   ],
   [
    "4",
    "12.00",
    "22.3",
    "0.04484"
   ],
   [
    "5",
    "23.95",
    "19.6",
    "0.05102"
   ],
   [
    "6",
    "36.00",
    "17.6",
    "0.05682"
   ],
   [
    "7",
    "45.00",
    "16.3",
    "0.06135"
   ]
  ],
  "calc": [
   "h = 1996 × (1/V) − 77.59",
   "At 1/V = 0 the pressure H + h is zero, so H = 77.59 cm Hg",
   "(H + h) V = 2006",
   "(H + h) V = 1990",
   "(H + h) V = 1994",
   "(H + h) V = 1998",
   "(H + h) V = 1990",
   "(H + h) V = 1999",
   "(H + h) V = 1998"
  ],
  "result": "Pressure of the air H = 77.59 ± 0.26 cm Hg",
  "viva": [
   [
    "When is Boyle's law valid?",
    "At constant temperature and not too high pressure."
   ],
   [
    "Why must you wait a little after each change?",
    "Compressing warms the gas. It must come back to room temperature."
   ],
   [
    "What does the intercept mean?",
    "At 1/V = 0 the gas pressure H + h would be zero. So h = −H."
   ]
  ]
 },
 {
  "id": "capillary",
  "group": "Elasticity and liquids",
  "for": [
   "11"
  ],
  "name": "Surface tension of water by capillary rise",
  "note": "Measure how high water rises in a narrow tube and find the surface tension.",
  "formula": "S = r (h + r/3) ρ g / 2",
  "given": [
   [
    "Temperature of the water",
    "30 °C"
   ],
   [
    "Density ρ",
    "1000 kg/m³"
   ]
  ],
  "ins": [
   "Vertical vernier, least count 0.01 mm",
   "Horizontal vernier, least count 0.01 mm"
  ],
  "steps": [
   "Look up and down: put the cross-wire on the tip of the pin that just touches the water, and read.",
   "Go up to the water in the tube and take the lowest point of its curved surface.",
   "Turn the microscope to the opening of the tube and read its left and right edge, several times.",
   "r is half of the difference."
  ],
  "once": [
   [
    "Tip of the pin at the water level",
    "11.40 mm"
   ],
   [
    "Lower edge of the water in the tube",
    "67.08 mm"
   ]
  ],
  "cols": [
   "No.",
   "Left edge of the hole (mm)",
   "Right edge (mm)",
   "r (mm)"
  ],
  "rows": [
   [
    "1",
    "11.58",
    "12.11",
    "0.265"
   ],
   [
    "2",
    "11.59",
    "12.11",
    "0.260"
   ],
   [
    "3",
    "11.59",
    "12.11",
    "0.260"
   ],
   [
    "4",
    "11.60",
    "12.11",
    "0.255"
   ]
  ],
  "calc": [
   "h = 67.08 − 11.40 = 55.68 mm, r = 0.260 mm",
   "S = 0.260 × 10⁻³ × 55.77 × 10⁻³ × 1000 × 9.81 / 2 N/m"
  ],
  "result": "Surface tension S = (71.12 ± 0.48) × 10⁻³ N/m",
  "viva": [
   [
    "Why does water rise in glass?",
    "Water sticks to glass more strongly than to itself, so the surface pulls it up."
   ],
   [
    "And mercury?",
    "It sinks, because it holds together more strongly."
   ],
   [
    "What happens with soap?",
    "The surface tension falls to less than a half, and so does the height."
   ],
   [
    "Why is the bore measured and not taken from the label?",
    "The result is proportional to r, and a narrow tube is never exact."
   ]
  ]
 },
 {
  "id": "stokes",
  "group": "Elasticity and liquids",
  "for": [
   "11"
  ],
  "name": "Viscosity of a liquid by Stokes' method",
  "note": "Let small balls fall through glycerine and find the viscosity from their constant speed.",
  "formula": "η = 2 r² (ρ − σ) g / (9 v), slope of v against r²",
  "given": [
   [
    "Density of the balls ρ",
    "7800 kg/m³"
   ],
   [
    "Density of the liquid σ",
    "1260 kg/m³"
   ],
   [
    "Distance of the marks",
    "40.0 cm"
   ]
  ],
  "ins": [
   "Stopwatch, least count 0.01 s"
  ],
  "steps": [
   "Choose a ball and let it fall.",
   "Start the watch when it passes the upper mark. There it already has a constant speed.",
   "Stop at the lower mark.",
   "Repeat for all five balls. The speed grows with r²."
  ],
  "once": [],
  "cols": [
   "No.",
   "r (mm)",
   "Time for 40 cm (s)",
   "r² (mm²)",
   "v (cm/s)"
  ],
  "rows": [
   [
    "1",
    "1.00",
    "32.30",
    "1.000",
    "1.238"
   ],
   [
    "2",
    "1.25",
    "20.66",
    "1.563",
    "1.936"
   ],
   [
    "3",
    "1.50",
    "14.29",
    "2.250",
    "2.799"
   ],
   [
    "4",
    "1.75",
    "10.59",
    "3.063",
    "3.777"
   ],
   [
    "5",
    "2.00",
    "8.04",
    "4.000",
    "4.975"
   ]
  ],
  "calc": [
   "Slope of v against r² = 1.242 cm/s for each mm² = 12420 1/(m s)",
   "η = 2 (7800 − 1260) × 9.81 / (9 × 12420) = 1.148 Pa s"
  ],
  "result": "Viscosity η = 1.14769 ± 0.00085 Pa s",
  "viva": [
   [
    "What is terminal velocity?",
    "The constant speed when weight, buoyancy and drag balance."
   ],
   [
    "Why is the upper mark not at the surface?",
    "The ball first speeds up. Near the surface its speed is not constant."
   ],
   [
    "How does viscosity change with temperature?",
    "In liquids it falls, in gases it rises."
   ]
  ]
 },
 {
  "id": "pendulum",
  "group": "Oscillations and sound",
  "for": [
   "11"
  ],
  "name": "g with a simple pendulum",
  "note": "Measure the time of 20 oscillations for several lengths and find g.",
  "formula": "T = 2π √(L / g), slope of T² against L is 4π² / g",
  "given": [
   [
    "Diameter of the bob",
    "2.76 cm"
   ]
  ],
  "ins": [
   "Stopwatch, least count 0.01 s"
  ],
  "steps": [
   "Set the length of the string and a small amplitude.",
   "Start the watch when the bob passes the middle, and count \"zero\".",
   "Stop it after 20 full oscillations: there and back is one.",
   "Repeat for five lengths. Use L = string + radius of the bob.",
   "Keep one length and change the bob: brass, iron, wood. The period stays the same."
  ],
  "once": [],
  "cols": [
   "No.",
   "String (cm)",
   "Oscillations",
   "Time (s)",
   "L (m)",
   "T (s)",
   "T² (s²)"
  ],
  "rows": [
   [
    "1",
    "60",
    "20",
    "31.51",
    "0.6138",
    "1.5755",
    "2.4822"
   ],
   [
    "2",
    "70",
    "20",
    "33.96",
    "0.7138",
    "1.6980",
    "2.8832"
   ],
   [
    "3",
    "80",
    "20",
    "36.21",
    "0.8138",
    "1.8105",
    "3.2779"
   ],
   [
    "4",
    "90",
    "20",
    "38.44",
    "0.9138",
    "1.9220",
    "3.6941"
   ],
   [
    "5",
    "100",
    "20",
    "40.47",
    "1.0138",
    "2.0235",
    "4.0946"
   ],
   [
    "6",
    "110",
    "20",
    "42.37",
    "1.1138",
    "2.1185",
    "4.4880"
   ]
  ],
  "calc": [
   "L = string + radius of the bob",
   "Slope of T² against L = 4.023 s²/m",
   "g = 4π² / 4.023 = 9.814 m/s²"
  ],
  "result": "Acceleration g = 9.8139 ± 0.0054 m/s²",
  "viva": [
   [
    "Why 20 oscillations and not one?",
    "The error of your reaction, about 0.1 s, is then divided by 20."
   ],
   [
    "Does the mass of the bob matter?",
    "No. Force and inertia grow together."
   ],
   [
    "What is a seconds pendulum?",
    "One with T = 2 s. It is about 99.4 cm long."
   ],
   [
    "Why must the amplitude be small?",
    "Only then sin θ ≈ θ. At 40° the period is 3 % longer."
   ]
  ]
 },
 {
  "id": "bar-pendulum",
  "group": "Oscillations and sound",
  "for": [
   "11",
   "B.Sc."
  ],
  "name": "g with a bar pendulum",
  "note": "Hang a bar with holes at different points, measure the period and find g and the radius of gyration.",
  "formula": "T² h = (4π²/g) (h² + k²): slope of T² h against h² is 4π² / g",
  "given": [
   [
    "Length of the bar",
    "100 cm, holes every 5 cm"
   ]
  ],
  "ins": [
   "Stopwatch, least count 0.01 s"
  ],
  "steps": [
   "Choose a hole and let the bar swing with a small amplitude.",
   "Measure the time of 20 oscillations.",
   "Repeat for at least six holes.",
   "Draw T² h against h². The slope gives g, the intercept gives k."
  ],
  "once": [],
  "cols": [
   "No.",
   "h (cm)",
   "Oscillations",
   "Time (s)",
   "T (s)",
   "h² (m²)",
   "T² h (s² m)"
  ],
  "rows": [
   [
    "1",
    "10",
    "20",
    "39.47",
    "1.9735",
    "0.0100",
    "0.3895"
   ],
   [
    "2",
    "15",
    "20",
    "34.22",
    "1.7110",
    "0.0225",
    "0.4391"
   ],
   [
    "3",
    "20",
    "20",
    "31.89",
    "1.5945",
    "0.0400",
    "0.5085"
   ],
   [
    "4",
    "25",
    "20",
    "31.00",
    "1.5500",
    "0.0625",
    "0.6006"
   ],
   [
    "5",
    "30",
    "20",
    "30.83",
    "1.5415",
    "0.0900",
    "0.7129"
   ],
   [
    "6",
    "35",
    "20",
    "31.00",
    "1.5500",
    "0.1225",
    "0.8409"
   ],
   [
    "7",
    "40",
    "20",
    "31.48",
    "1.5740",
    "0.1600",
    "0.9910"
   ],
   [
    "8",
    "45",
    "20",
    "32.20",
    "1.6100",
    "0.2025",
    "1.1664"
   ]
  ],
  "calc": [
   "Slope = 4.030 s²/m, so g = 4π² / slope = 9.795 m/s²",
   "k² = intercept / slope, so k = 29.4 cm"
  ],
  "result": "Acceleration g = 9.7954 ± 0.0037 m/s²",
  "viva": [
   [
    "Why does the period become large near the centre?",
    "The turning moment h m g becomes small, but the bar keeps its inertia."
   ],
   [
    "Where is the period smallest?",
    "At h = k."
   ],
   [
    "Why is this better than a simple pendulum?",
    "There is no string that stretches, and no bob whose centre must be guessed."
   ]
  ]
 },
 {
  "id": "sonometer",
  "group": "Oscillations and sound",
  "for": [
   "11"
  ],
  "name": "Frequency and length with a sonometer",
  "note": "Tune a wire to forks of different frequency and test f L = constant.",
  "formula": "f = (1 / 2L) √(T / m), slope of f against 1/L is ½ √(T / m)",
  "given": [
   [
    "Tension",
    "weights + hanger of 0.50 kg"
   ]
  ],
  "ins": [
   "Scale of the sonometer, least count 0.05 cm"
  ],
  "steps": [
   "Choose the weights and keep them for the whole experiment.",
   "Strike a fork, put it on the box and change the length until the paper rider jumps off.",
   "Read L. Repeat with all forks.",
   "Draw f against 1/L."
  ],
  "once": [],
  "cols": [
   "No.",
   "Weights (kg)",
   "Fork (Hz)",
   "L (cm)",
   "1/L (1/m)"
  ],
  "rows": [
   [
    "1",
    "4.0",
    "256",
    "17.20",
    "5.814"
   ],
   [
    "2",
    "4.0",
    "288",
    "15.30",
    "6.536"
   ],
   [
    "3",
    "4.0",
    "320",
    "13.70",
    "7.299"
   ],
   [
    "4",
    "4.0",
    "384",
    "11.45",
    "8.734"
   ],
   [
    "5",
    "4.0",
    "480",
    "9.15",
    "10.929"
   ],
   [
    "6",
    "4.0",
    "512",
    "8.60",
    "11.628"
   ]
  ],
  "calc": [
   "Slope of f against 1/L (line through the origin) = 43.97 Hz m",
   "Tension T = (4 + 0.50) × 9.81 = 44.15 N",
   "m = T / (4 × slope²) = 5.708 g/m"
  ],
  "result": "Mass per length of the wire = 5.708 ± 0.023 g/m",
  "viva": [
   [
    "What are the laws of a vibrating string?",
    "f ∝ 1/L, f ∝ √T and f ∝ 1/√m."
   ],
   [
    "Why does the rider jump in the middle?",
    "There the fundamental has its antinode."
   ],
   [
    "Why is the box hollow with holes?",
    "The air inside swings with it and makes the sound louder."
   ]
  ]
 },
 {
  "id": "resonance-tube",
  "group": "Oscillations and sound",
  "for": [
   "11"
  ],
  "name": "Speed of sound with a resonance tube",
  "note": "Find two resonance lengths of an air column and calculate the speed of sound.",
  "formula": "v = 2 f (l₂ − l₁), end correction e = (l₂ − 3 l₁) / 2",
  "given": [
   [
    "Temperature of the room",
    "23 °C"
   ]
  ],
  "ins": [
   "Scale of the tube, least count 0.1 cm"
  ],
  "steps": [
   "Strike the fork and hold it over the tube. Press \"Sound on\" to hear it.",
   "Lower the water slowly until the sound is loudest: l₁.",
   "Go on to about three times this length and find the second one: l₂.",
   "Repeat with other forks."
  ],
  "once": [],
  "cols": [
   "No.",
   "Fork (Hz)",
   "First resonance l₁ (cm)",
   "Second resonance l₂ (cm)",
   "v (m/s)",
   "e (cm)"
  ],
  "rows": [
   [
    "1",
    "512",
    "15.5",
    "49.2",
    "345.1",
    "1.35"
   ],
   [
    "2",
    "480",
    "16.7",
    "52.6",
    "344.6",
    "1.25"
   ],
   [
    "3",
    "426",
    "19.0",
    "59.3",
    "343.4",
    "1.15"
   ],
   [
    "4",
    "384",
    "21.3",
    "66.1",
    "344.1",
    "1.10"
   ],
   [
    "5",
    "341",
    "23.9",
    "74.4",
    "344.4",
    "1.35"
   ]
  ],
  "calc": [
   "Mean v of 5 forks = 344.3 m/s",
   "Mean end correction e = 1.24 cm, about 0.3 × the diameter"
  ],
  "result": "Speed of sound at room temperature = 344.31 ± 0.27 m/s",
  "viva": [
   [
    "Why are two resonances used?",
    "The antinode lies a little above the opening. In l₂ − l₁ this end correction cancels."
   ],
   [
    "Where is the node?",
    "At the water surface. The air can't move there."
   ],
   [
    "Does the pressure of the air matter?",
    "No. Temperature and moisture do: about 0.6 m/s for each degree."
   ]
  ]
 },
 {
  "id": "cooling",
  "group": "Heat",
  "for": [
   "11"
  ],
  "name": "Newton's law of cooling",
  "note": "Follow the temperature of hot water and test Newton's law of cooling.",
  "formula": "ln(θ − θ₀) = −k t + constant",
  "given": [],
  "ins": [
   "Thermometer, least count 0.5 °C"
  ],
  "steps": [
   "Read the temperature of the room first.",
   "Put the thermometer into the hot water and start the time. One second here is one minute.",
   "Read the temperature every two or three minutes, for about 30 minutes.",
   "Draw ln(θ − θ₀) against t. A straight line proves the law."
  ],
  "once": [
   [
    "Room temperature θ₀",
    "27.0 °C"
   ]
  ],
  "cols": [
   "No.",
   "t (min)",
   "θ (°C)",
   "θ − θ₀ (°C)",
   "ln(θ − θ₀)"
  ],
  "rows": [
   [
    "1",
    "0.00",
    "82.0",
    "55.0",
    "4.007"
   ],
   [
    "2",
    "3.00",
    "75.0",
    "48.0",
    "3.871"
   ],
   [
    "3",
    "6.00",
    "69.0",
    "42.0",
    "3.738"
   ],
   [
    "4",
    "9.00",
    "63.5",
    "36.5",
    "3.597"
   ],
   [
    "5",
    "12.00",
    "59.0",
    "32.0",
    "3.466"
   ],
   [
    "6",
    "16.00",
    "53.5",
    "26.5",
    "3.277"
   ],
   [
    "7",
    "20.00",
    "49.0",
    "22.0",
    "3.091"
   ],
   [
    "8",
    "25.00",
    "44.5",
    "17.5",
    "2.862"
   ],
   [
    "9",
    "30.00",
    "41.0",
    "14.0",
    "2.639"
   ]
  ],
  "calc": [
   "Slope of ln(θ − θ₀) against t = -0.0458 per minute",
   "k = 0.0458 per minute. The excess temperature halves in 15.1 minutes."
  ],
  "result": "Cooling constant k = 0.04577 ± 0.00062 1/min",
  "viva": [
   [
    "What does Newton's law say?",
    "The rate of cooling is proportional to the difference between body and surroundings."
   ],
   [
    "When does it fail?",
    "At large differences, above about 40 °C, because radiation grows faster."
   ],
   [
    "Why is the water stirred?",
    "So that the thermometer shows the temperature of all of it."
   ]
  ]
 },
 {
  "id": "specific-heat",
  "group": "Heat",
  "for": [
   "11"
  ],
  "name": "Specific heat of a solid by the method of mixtures",
  "note": "Put a hot solid into cold water and find its specific heat from the final temperature.",
  "formula": "mₛ c (θₛ − θ) = (m_w c_w + m_c c_c)(θ − θ₁)",
  "given": [
   [
    "Specific heat of water",
    "4186 J/(kg K)"
   ],
   [
    "Specific heat of the copper calorimeter",
    "390 J/(kg K)"
   ]
  ],
  "ins": [
   "Balance, least count 0.1 g",
   "Thermometer, least count 0.1 °C"
  ],
  "steps": [
   "Weigh the empty calorimeter, then with water, then the solid.",
   "Read the temperature of the cold water and of the solid in the steam.",
   "Drop the solid into the water, stir, and read the highest temperature.",
   "Repeat three times."
  ],
  "once": [
   [
    "Empty calorimeter",
    "87.5 g"
   ],
   [
    "Calorimeter with water",
    "182.6 g"
   ],
   [
    "Solid",
    "231.1 g"
   ]
  ],
  "cols": [
   "What",
   "Cold water θ₁ (°C)",
   "Hot solid θₛ (°C)",
   "Mixture θ (°C)"
  ],
  "rows": [
   [
    "Trial 1",
    "27.4",
    "98.0",
    "39.5"
   ],
   [
    "Trial 2",
    "27.4",
    "98.0",
    "39.5"
   ],
   [
    "Trial 3",
    "27.4",
    "98.0",
    "39.5"
   ]
  ],
  "calc": [
   "Water: 182.6 − 87.5 = 95.1 g",
   "Trial 1: c = 387 J/(kg K)",
   "Trial 2: c = 387 J/(kg K)",
   "Trial 3: c = 387 J/(kg K)",
   "Mean = 387 J/(kg K)"
  ],
  "result": "Specific heat c = 386.8 ± 1.5 J/(kg K)",
  "viva": [
   [
    "Which principle is used?",
    "Heat lost by the hot body = heat gained by water and calorimeter."
   ],
   [
    "Why is the highest temperature taken?",
    "After it the mixture only loses heat to the room."
   ],
   [
    "Why is water used as a coolant?",
    "Its specific heat is very large, so it takes much heat for a small rise."
   ]
  ]
 },
 {
  "id": "d-vernier",
  "group": "Read the scale",
  "name": "Read a vernier calipers, 0.1 mm",
  "note": "Read the vernier calipers. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-micro",
  "group": "Read the scale",
  "name": "Read a travelling microscope, 0.01 mm",
  "note": "Read the travelling microscope. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-screw",
  "group": "Read the scale",
  "name": "Read a screw gauge, 0.01 mm",
  "note": "Read the screw gauge. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-spherometer",
  "group": "Read the scale",
  "name": "Read a spherometer, pitch 1 mm",
  "note": "Read the spherometer. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-spectrometer",
  "group": "Read the scale",
  "name": "Read a spectrometer, 1 minute",
  "note": "Read the spectrometer. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-ammeter",
  "group": "Read the scale",
  "name": "Read an ammeter with 0.02 A divisions",
  "note": "Read the ammeter. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-voltmeter",
  "group": "Read the scale",
  "name": "Read a voltmeter with 0.1 V divisions",
  "note": "Read the voltmeter. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-zero",
  "group": "Read the scale",
  "name": "Zero error of a screw gauge, with its sign",
  "note": "The gauge is closed and empty. Which zero error does it have? Below zero means minus."
 },
 {
  "id": "c-newton-rings",
  "group": "Find the wrong number",
  "name": "Wavelength of sodium light with Newton's rings",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-newton-rings-count",
  "group": "Find the wrong number",
  "name": "Wavelength of sodium light with Newton's rings",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-double-slit",
  "group": "Find the wrong number",
  "name": "Young's double slit",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-single-slit",
  "group": "Find the wrong number",
  "name": "Laser wavelength with a single slit",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-laser-grating",
  "group": "Find the wrong number",
  "name": "Laser wavelength with a grating",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-mercury-grating",
  "group": "Find the wrong number",
  "name": "Lines of mercury with a grating",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-resistivity",
  "group": "Find the wrong number",
  "name": "Resistivity of a wire",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-metre-bridge",
  "group": "Find the wrong number",
  "name": "Unknown resistance with a metre bridge",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-half-deflection",
  "group": "Find the wrong number",
  "name": "Resistance and figure of merit of a galvanometer",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-band-gap",
  "group": "Find the wrong number",
  "name": "Band gap from the reverse saturation current",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-planck",
  "group": "Find the wrong number",
  "name": "Planck's constant with a photocell",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-hall-effect",
  "group": "Find the wrong number",
  "name": "Hall effect in a semiconductor",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-youngs-modulus",
  "group": "Find the wrong number",
  "name": "Young's modulus with Searle's apparatus",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-spring-constant",
  "group": "Find the wrong number",
  "name": "Force constant of a helical spring",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-pendulum",
  "group": "Find the wrong number",
  "name": "g with a simple pendulum",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-resonance-tube",
  "group": "Find the wrong number",
  "name": "Speed of sound with a resonance tube",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-cooling",
  "group": "Find the wrong number",
  "name": "Newton's law of cooling",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-convex-lens",
  "group": "Find the wrong number",
  "name": "Focal length of a convex lens (u–v method)",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-stokes",
  "group": "Find the wrong number",
  "name": "Viscosity of a liquid by Stokes' method",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-inclined-plane",
  "group": "Find the wrong number",
  "name": "Force along an inclined plane",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "l-youngs-modulus",
  "group": "Where does the error come from?",
  "name": "Young's modulus with Searle's apparatus",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-resistivity",
  "group": "Where does the error come from?",
  "name": "Resistivity of a wire",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-capillary",
  "group": "Where does the error come from?",
  "name": "Surface tension of water by capillary rise",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-pn-junction",
  "group": "Where does the error come from?",
  "name": "V-I characteristic of a PN junction",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-band-gap",
  "group": "Where does the error come from?",
  "name": "Band gap from the reverse saturation current",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-specific-heat",
  "group": "Where does the error come from?",
  "name": "Specific heat of a solid by the method of mixtures",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-galvanometer-voltmeter",
  "group": "Where does the error come from?",
  "name": "From galvanometer to voltmeter",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-boyle",
  "group": "Where does the error come from?",
  "name": "Boyle's law and the pressure of the air",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 }
];
