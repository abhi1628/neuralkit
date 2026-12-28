// Made by build.mjs: the list of antennas, experiments and exercises for the website
export const labs = [
 {
  "id": "dipole",
  "ant": 1,
  "group": "One wire",
  "name": "Half-wave dipole",
  "note": "The mother of all antennas. Two rods, fed in the middle.",
  "set": [
   [
    "Frequency",
    "300 MHz"
   ],
   [
    "Length",
    "47.6 cm"
   ],
   [
    "Thickness of the rod",
    "4 mm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "300 MHz"
   ],
   [
    "Wavelength",
    "99.9 cm"
   ],
   [
    "Gain",
    "2.1 dBi"
   ],
   [
    "Beamwidth, all around",
    "78.4°"
   ],
   [
    "Impedance",
    "74.3 + j6.6 Ω"
   ]
  ],
  "parts": [
   [
    "dipole",
    "47.6 cm",
    "0.476 λ"
   ]
  ]
 },
 {
  "id": "long-dipole",
  "ant": 1,
  "group": "One wire",
  "name": "Dipole of any length",
  "note": "From very short to two wavelengths. Watch when side lobes are born.",
  "set": [
   [
    "Length in wavelengths",
    "1.25 λ"
   ]
  ],
  "res": [
   [
    "Frequency",
    "299.8 MHz"
   ],
   [
    "Wavelength",
    "100.0 cm"
   ],
   [
    "Gain",
    "5.0 dBi"
   ],
   [
    "Beamwidth, all around",
    "31.4°"
   ],
   [
    "Highest side lobe",
    "−8.1 dB at 123°"
   ],
   [
    "Impedance",
    "106.3 − j422.1 Ω"
   ]
  ],
  "parts": [
   [
    "dipole",
    "125.0 cm",
    "1.250 λ"
   ]
  ]
 },
 {
  "id": "folded",
  "ant": 1,
  "group": "One wire",
  "name": "Folded dipole",
  "note": "Two dipoles side by side, joined at the ends. Four times the resistance.",
  "set": [
   [
    "Frequency",
    "300 MHz"
   ],
   [
    "Length",
    "46.6 cm"
   ],
   [
    "Distance of the rods",
    "2 cm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "300 MHz"
   ],
   [
    "Wavelength",
    "99.9 cm"
   ],
   [
    "Gain",
    "2.4 dBi"
   ],
   [
    "Beamwidth, all around",
    "78.1°"
   ],
   [
    "Impedance",
    "317.4 + j41.8 Ω"
   ]
  ],
  "parts": [
   [
    "folded dipole",
    "97.2 cm",
    "0.973 λ"
   ]
  ]
 },
 {
  "id": "monopole",
  "ant": 1,
  "group": "One wire",
  "name": "Monopole on a ground plane",
  "note": "Half a dipole. The metal below is the mirror that shows the other half.",
  "set": [
   [
    "Frequency",
    "300 MHz"
   ],
   [
    "Height",
    "23.8 cm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "300 MHz"
   ],
   [
    "Wavelength",
    "99.9 cm"
   ],
   [
    "Gain",
    "5.2 dBi"
   ],
   [
    "Beamwidth, up and down",
    "39.2°"
   ],
   [
    "Impedance",
    "37.2 + j3.4 Ω"
   ]
  ],
  "parts": [
   [
    "monopole",
    "23.8 cm",
    "0.238 λ"
   ]
  ]
 },
 {
  "id": "whip",
  "ant": 1,
  "group": "One wire",
  "name": "Short whip with a coil",
  "note": "Too short for its wavelength, as on a car or a radio. A coil at the foot takes the capacitance away.",
  "set": [
   [
    "Frequency",
    "100 MHz"
   ],
   [
    "Height",
    "40 cm"
   ],
   [
    "Reactance of the coil",
    "0 Ω"
   ]
  ],
  "res": [
   [
    "Frequency",
    "100 MHz"
   ],
   [
    "Wavelength",
    "299.8 cm"
   ],
   [
    "Gain",
    "4.9 dBi"
   ],
   [
    "Beamwidth, up and down",
    "43.3°"
   ],
   [
    "Impedance",
    "7.3 − j233.6 Ω"
   ]
  ],
  "parts": [
   [
    "whip",
    "40.0 cm",
    "0.133 λ"
   ]
  ]
 },
 {
  "id": "inverted-v",
  "ant": 1,
  "group": "One wire",
  "name": "Inverted V",
  "note": "A dipole whose arms hang down from one mast.",
  "set": [
   [
    "Frequency",
    "150 MHz"
   ],
   [
    "Length of one arm",
    "48.4 cm"
   ],
   [
    "Angle between the arms",
    "110 °"
   ]
  ],
  "res": [
   [
    "Frequency",
    "150 MHz"
   ],
   [
    "Wavelength",
    "199.9 cm"
   ],
   [
    "Gain",
    "1.9 dBi"
   ],
   [
    "Beamwidth, all around",
    "87.0°"
   ],
   [
    "Impedance",
    "51.8 − j6.5 Ω"
   ]
  ],
  "parts": [
   [
    "wire",
    "96.8 cm",
    "0.484 λ"
   ]
  ]
 },
 {
  "id": "over-ground",
  "ant": 1,
  "group": "One wire",
  "name": "Dipole above the ground",
  "note": "The ground sends back a second wave. The height decides at which angle both agree.",
  "set": [
   [
    "Height in wavelengths",
    "0.5 λ"
   ]
  ],
  "res": [
   [
    "Frequency",
    "299.8 MHz"
   ],
   [
    "Wavelength",
    "100.0 cm"
   ],
   [
    "Gain",
    "8.4 dBi"
   ],
   [
    "Beamwidth, up and down",
    "34.1°"
   ],
   [
    "Impedance",
    "63.0 − j27.2 Ω"
   ]
  ],
  "parts": [
   [
    "dipole",
    "47.0 cm",
    "0.470 λ"
   ]
  ]
 },
 {
  "id": "square-loop",
  "ant": 1,
  "group": "Loops",
  "name": "Square loop",
  "note": "With one wavelength around it shines through the opening, with much less it shines along its plane.",
  "set": [
   [
    "Length around in wavelengths",
    "1.06 λ"
   ]
  ],
  "res": [
   [
    "Frequency",
    "299.8 MHz"
   ],
   [
    "Wavelength",
    "100.0 cm"
   ],
   [
    "Gain",
    "3.3 dBi"
   ],
   [
    "Beamwidth, all around",
    "84.6°"
   ],
   [
    "Beamwidth, up and down",
    "144.5°"
   ],
   [
    "Impedance",
    "117.7 − j53.8 Ω"
   ]
  ],
  "parts": [
   [
    "loop",
    "106.0 cm",
    "1.060 λ"
   ]
  ]
 },
 {
  "id": "quad",
  "ant": 1,
  "group": "Loops",
  "name": "Cubical quad, two loops",
  "note": "A driven loop with a slightly larger one behind it.",
  "set": [
   [
    "Frequency",
    "300 MHz"
   ],
   [
    "Reflector, length around",
    "112 cm"
   ],
   [
    "Driven loop, length around",
    "104 cm"
   ],
   [
    "Distance",
    "17 cm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "300 MHz"
   ],
   [
    "Wavelength",
    "99.9 cm"
   ],
   [
    "Gain",
    "7.1 dBi"
   ],
   [
    "Beamwidth, all around",
    "75.8°"
   ],
   [
    "Beamwidth, up and down",
    "98.7°"
   ],
   [
    "Highest side lobe",
    "−16.4 dB at −122°"
   ],
   [
    "Impedance",
    "156.4 + j21.4 Ω"
   ]
  ],
  "parts": [
   [
    "reflector loop",
    "112.0 cm",
    "1.121 λ"
   ],
   [
    "driven loop",
    "104.0 cm",
    "1.041 λ"
   ]
  ]
 },
 {
  "id": "helix",
  "ant": 1,
  "group": "Loops",
  "name": "Helix in axial mode",
  "note": "A spiral of one wavelength per turn. Its wave turns like a screw: circular polarization. The plate behind it is taken as endless.",
  "set": [
   [
    "Frequency",
    "1000 MHz"
   ],
   [
    "Diameter",
    "9.6 cm"
   ],
   [
    "Distance of the turns",
    "7.2 cm"
   ],
   [
    "Number of turns",
    "5"
   ]
  ],
  "res": [
   [
    "Frequency",
    "1 GHz"
   ],
   [
    "Wavelength",
    "30.0 cm"
   ],
   [
    "Gain",
    "9.4 dBi"
   ],
   [
    "Beamwidth, all around",
    "63.6°"
   ],
   [
    "Beamwidth, up and down",
    "63.7°"
   ],
   [
    "Highest side lobe",
    "−8.9 dB at −65°"
   ],
   [
    "Impedance",
    "145.7 − j65.2 Ω"
   ]
  ],
  "parts": [
   [
    "helix",
    "309.1 cm",
    "10.311 λ"
   ]
  ]
 },
 {
  "id": "yagi3",
  "ant": 1,
  "group": "Beams",
  "name": "Yagi with 3 elements",
  "note": "Only one element is fed. The others take their current from the field, and their length decides the phase.",
  "set": [
   [
    "Frequency",
    "500 MHz"
   ],
   [
    "Reflector",
    "29 cm"
   ],
   [
    "Driven element",
    "27.6 cm"
   ],
   [
    "Director",
    "25.6 cm"
   ],
   [
    "Reflector to driven",
    "12 cm"
   ],
   [
    "Driven to director",
    "11 cm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "500 MHz"
   ],
   [
    "Wavelength",
    "60.0 cm"
   ],
   [
    "Gain",
    "8.9 dBi"
   ],
   [
    "Beamwidth, all around",
    "59.9°"
   ],
   [
    "Beamwidth, up and down",
    "88.2°"
   ],
   [
    "Highest side lobe",
    "−16.3 dB at 180°"
   ],
   [
    "Impedance",
    "21.2 + j9.0 Ω"
   ]
  ],
  "parts": [
   [
    "reflector",
    "29.0 cm",
    "0.484 λ"
   ],
   [
    "driven element",
    "27.6 cm",
    "0.460 λ"
   ],
   [
    "director",
    "25.6 cm",
    "0.427 λ"
   ]
  ]
 },
 {
  "id": "yagi4",
  "ant": 1,
  "group": "Beams",
  "name": "Yagi with 4 elements",
  "note": "One more director, a little more gain.",
  "set": [
   [
    "Frequency",
    "500 MHz"
   ],
   [
    "Reflector",
    "29 cm"
   ],
   [
    "Driven element",
    "27.6 cm"
   ],
   [
    "Director 1",
    "25.6 cm"
   ],
   [
    "Director 2",
    "25.2 cm"
   ],
   [
    "Reflector to driven",
    "12 cm"
   ],
   [
    "Driven to director",
    "9 cm"
   ],
   [
    "Director 1 to 2",
    "13 cm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "500 MHz"
   ],
   [
    "Wavelength",
    "60.0 cm"
   ],
   [
    "Gain",
    "9.6 dBi"
   ],
   [
    "Beamwidth, all around",
    "56.4°"
   ],
   [
    "Beamwidth, up and down",
    "76.5°"
   ],
   [
    "Highest side lobe",
    "−11.1 dB at 180°"
   ],
   [
    "Impedance",
    "60.7 − j0.7 Ω"
   ]
  ],
  "parts": [
   [
    "reflector",
    "29.0 cm",
    "0.484 λ"
   ],
   [
    "driven element",
    "27.6 cm",
    "0.460 λ"
   ],
   [
    "director 1",
    "25.6 cm",
    "0.427 λ"
   ],
   [
    "director 2",
    "25.2 cm",
    "0.420 λ"
   ]
  ]
 },
 {
  "id": "yagi6",
  "ant": 1,
  "group": "Beams",
  "name": "Yagi with 6 elements",
  "note": "A television antenna. The directors hand the wave forward.",
  "set": [
   [
    "Frequency",
    "500 MHz"
   ],
   [
    "Reflector",
    "29 cm"
   ],
   [
    "Driven element",
    "27.4 cm"
   ],
   [
    "Director 1",
    "25.8 cm"
   ],
   [
    "Director 2",
    "25.4 cm"
   ],
   [
    "Director 3",
    "25.2 cm"
   ],
   [
    "Director 4",
    "24.8 cm"
   ],
   [
    "Reflector to driven",
    "12 cm"
   ],
   [
    "Driven to director",
    "6 cm"
   ],
   [
    "Director 1 to 2",
    "12 cm"
   ],
   [
    "Director 2 to 3",
    "14 cm"
   ],
   [
    "Director 3 to 4",
    "16 cm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "500 MHz"
   ],
   [
    "Wavelength",
    "60.0 cm"
   ],
   [
    "Gain",
    "11.4 dBi"
   ],
   [
    "Beamwidth, all around",
    "47.6°"
   ],
   [
    "Beamwidth, up and down",
    "57.2°"
   ],
   [
    "Highest side lobe",
    "−12.6 dB at 180°"
   ],
   [
    "Impedance",
    "42.2 − j31.2 Ω"
   ]
  ],
  "parts": [
   [
    "reflector",
    "29.0 cm",
    "0.484 λ"
   ],
   [
    "driven element",
    "27.4 cm",
    "0.457 λ"
   ],
   [
    "director 1",
    "25.8 cm",
    "0.430 λ"
   ],
   [
    "director 2",
    "25.4 cm",
    "0.424 λ"
   ],
   [
    "director 3",
    "25.2 cm",
    "0.420 λ"
   ],
   [
    "director 4",
    "24.8 cm",
    "0.414 λ"
   ]
  ]
 },
 {
  "id": "log-periodic",
  "ant": 1,
  "group": "Beams",
  "name": "Log-periodic antenna",
  "note": "Many dipoles on a crossed line. At each frequency others do the work, so it works over a wide band.",
  "set": [
   [
    "Frequency",
    "600 MHz"
   ],
   [
    "Ratio τ from rod to rod",
    "0.87"
   ],
   [
    "Spacing σ",
    "0.14"
   ],
   [
    "Number of rods",
    "10"
   ]
  ],
  "res": [
   [
    "Frequency",
    "600 MHz"
   ],
   [
    "Wavelength",
    "50.0 cm"
   ],
   [
    "Gain",
    "8.3 dBi"
   ],
   [
    "Beamwidth, all around",
    "63.2°"
   ],
   [
    "Beamwidth, up and down",
    "97.2°"
   ],
   [
    "Highest side lobe",
    "−22.8 dB at 180°"
   ],
   [
    "Impedance",
    "75.1 − j11.4 Ω"
   ]
  ],
  "parts": [
   [
    "rod 1",
    "38.5 cm",
    "0.771 λ"
   ],
   [
    "rod 2",
    "33.5 cm",
    "0.670 λ"
   ],
   [
    "rod 3",
    "29.1 cm",
    "0.583 λ"
   ],
   [
    "rod 4",
    "25.4 cm",
    "0.507 λ"
   ],
   [
    "rod 5",
    "22.1 cm",
    "0.441 λ"
   ],
   [
    "rod 6",
    "19.2 cm",
    "0.384 λ"
   ],
   [
    "rod 7",
    "16.7 cm",
    "0.334 λ"
   ],
   [
    "rod 8",
    "14.5 cm",
    "0.291 λ"
   ],
   [
    "rod 9",
    "12.6 cm",
    "0.253 λ"
   ],
   [
    "rod 10",
    "11.0 cm",
    "0.220 λ"
   ]
  ]
 },
 {
  "id": "corner",
  "ant": 1,
  "group": "Beams",
  "name": "Corner reflector",
  "note": "Two walls of rods behind a dipole. A 90° corner shows three mirror images.",
  "set": [
   [
    "Frequency",
    "600 MHz"
   ],
   [
    "Dipole in front of the corner",
    "24 cm"
   ],
   [
    "Angle of the corner",
    "90 °"
   ]
  ],
  "res": [
   [
    "Frequency",
    "600 MHz"
   ],
   [
    "Wavelength",
    "50.0 cm"
   ],
   [
    "Gain",
    "9.4 dBi"
   ],
   [
    "Beamwidth, all around",
    "55.4°"
   ],
   [
    "Beamwidth, up and down",
    "73.4°"
   ],
   [
    "Highest side lobe",
    "−25.1 dB at 180°"
   ],
   [
    "Impedance",
    "124.0 − j11.0 Ω"
   ]
  ],
  "parts": []
 },
 {
  "id": "array2",
  "ant": 1,
  "group": "Arrays",
  "name": "Two masts",
  "note": "Distance and phase between two equal antennas. The smallest array already steers.",
  "set": [
   [
    "Distance in wavelengths",
    "0.25 λ"
   ],
   [
    "Phase of mast 2",
    "-90 °"
   ],
   [
    "Current of mast 2",
    "1"
   ]
  ],
  "res": [
   [
    "Frequency",
    "299.8 MHz"
   ],
   [
    "Wavelength",
    "100.0 cm"
   ],
   [
    "Gain",
    "5.3 dBi"
   ],
   [
    "Beamwidth, all around",
    "176.1°"
   ],
   [
    "Beamwidth, up and down",
    "76.7°"
   ],
   [
    "Highest side lobe",
    "−26.9 dB at 180°"
   ],
   [
    "Impedance",
    "35.0 − j46.5 Ω"
   ]
  ],
  "parts": [
   [
    "mast 1",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "mast 2",
    "47.0 cm",
    "0.470 λ"
   ]
  ]
 },
 {
  "id": "array",
  "ant": 1,
  "group": "Arrays",
  "name": "Phased array",
  "note": "A row of antennas. The phase step turns the beam without moving anything.",
  "set": [
   [
    "Number of antennas",
    "6"
   ],
   [
    "Distance in wavelengths",
    "0.5 λ"
   ],
   [
    "Phase step",
    "0 °"
   ],
   [
    "Weaker at the edges",
    "0"
   ]
  ],
  "res": [
   [
    "Frequency",
    "299.8 MHz"
   ],
   [
    "Wavelength",
    "100.0 cm"
   ],
   [
    "Gain",
    "11.0 dBi"
   ],
   [
    "Beamwidth, all around",
    "17.1°"
   ],
   [
    "Beamwidth, up and down",
    "79.3°"
   ],
   [
    "Highest side lobe",
    "−12.4 dB at −151°"
   ],
   [
    "Impedance",
    "56.5 − j33.4 Ω"
   ]
  ],
  "parts": [
   [
    "antenna 1",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "antenna 2",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "antenna 3",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "antenna 4",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "antenna 5",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "antenna 6",
    "47.0 cm",
    "0.470 λ"
   ]
  ]
 },
 {
  "id": "broadside",
  "ant": 1,
  "group": "Arrays",
  "name": "Broadside array",
  "note": "Equal phase, so the beam stands at right angles to the row. Rods behind it can close the back.",
  "set": [
   [
    "Number of dipoles",
    "4"
   ],
   [
    "Distance in wavelengths",
    "0.5 λ"
   ],
   [
    "Reflector rods",
    "1"
   ]
  ],
  "res": [
   [
    "Frequency",
    "299.8 MHz"
   ],
   [
    "Wavelength",
    "100.0 cm"
   ],
   [
    "Gain",
    "12.5 dBi"
   ],
   [
    "Beamwidth, all around",
    "26.7°"
   ],
   [
    "Beamwidth, up and down",
    "73.8°"
   ],
   [
    "Highest side lobe",
    "−13.2 dB at −47°"
   ],
   [
    "Impedance",
    "78.0 − j23.6 Ω"
   ]
  ],
  "parts": [
   [
    "dipole 1",
    "46.0 cm",
    "0.460 λ"
   ],
   [
    "dipole 2",
    "46.0 cm",
    "0.460 λ"
   ],
   [
    "dipole 3",
    "46.0 cm",
    "0.460 λ"
   ],
   [
    "dipole 4",
    "46.0 cm",
    "0.460 λ"
   ],
   [
    "reflector 1",
    "50.0 cm",
    "0.500 λ"
   ],
   [
    "reflector 2",
    "50.0 cm",
    "0.500 λ"
   ],
   [
    "reflector 3",
    "50.0 cm",
    "0.500 λ"
   ],
   [
    "reflector 4",
    "50.0 cm",
    "0.500 λ"
   ]
  ]
 },
 {
  "id": "collinear",
  "ant": 1,
  "group": "Arrays",
  "name": "Collinear antenna",
  "note": "Dipoles above each other, all in phase. The doughnut becomes flat: more to the horizon, less to the sky.",
  "set": [
   [
    "Number of dipoles",
    "4"
   ],
   [
    "Distance of the centres in wavelengths",
    "0.7 λ"
   ]
  ],
  "res": [
   [
    "Frequency",
    "299.8 MHz"
   ],
   [
    "Wavelength",
    "100.0 cm"
   ],
   [
    "Gain",
    "7.6 dBi"
   ],
   [
    "Beamwidth, up and down",
    "18.2°"
   ],
   [
    "Highest side lobe",
    "−13.1 dB at −149°"
   ],
   [
    "Impedance",
    "72.4 − j20.3 Ω"
   ]
  ],
  "parts": [
   [
    "dipole 1",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "dipole 2",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "dipole 3",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "dipole 4",
    "47.0 cm",
    "0.470 λ"
   ]
  ]
 },
 {
  "id": "turnstile",
  "ant": 1,
  "group": "Arrays",
  "name": "Turnstile, equal all around",
  "note": "Two crossed dipoles with a quarter turn of phase. Horizontal waves, and nearly equal in all directions.",
  "set": [
   [
    "Phase of the second dipole",
    "90 °"
   ]
  ],
  "res": [
   [
    "Frequency",
    "299.8 MHz"
   ],
   [
    "Wavelength",
    "100.0 cm"
   ],
   [
    "Gain",
    "2.1 dBi"
   ],
   [
    "Impedance",
    "68.7 − j11.4 Ω"
   ]
  ],
  "parts": [
   [
    "dipole 1",
    "47.0 cm",
    "0.470 λ"
   ],
   [
    "dipole 2",
    "47.0 cm",
    "0.470 λ"
   ]
  ]
 },
 {
  "id": "patch",
  "ant": 1,
  "group": "Surfaces",
  "name": "Microstrip patch",
  "note": "A copper square on a board, as in phones and GPS. Two of its edges shine. The board is taken as endless, so little goes back.",
  "set": [
   [
    "Frequency",
    "2450 MHz"
   ],
   [
    "Length",
    "29.2 mm"
   ],
   [
    "Width",
    "38 mm"
   ],
   [
    "Dielectric constant",
    "4.4"
   ],
   [
    "Thickness of the board",
    "1.6 mm"
   ],
   [
    "Feed point from the edge",
    "9.5 mm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "2.45 GHz"
   ],
   [
    "Wavelength",
    "12.2 cm"
   ],
   [
    "Gain",
    "4.7 dBi"
   ],
   [
    "Beamwidth, all around",
    "86.4°"
   ],
   [
    "Beamwidth, up and down",
    "98.3°"
   ],
   [
    "Impedance",
    "33.7 − j20.8 Ω"
   ]
  ],
  "parts": []
 },
 {
  "id": "horn",
  "ant": 1,
  "group": "Surfaces",
  "name": "Horn antenna",
  "note": "A waveguide that opens slowly. Too short a horn has a curved wave front and loses gain.",
  "set": [
   [
    "Frequency",
    "10 GHz"
   ],
   [
    "Width of the opening",
    "12 cm"
   ],
   [
    "Height of the opening",
    "9 cm"
   ],
   [
    "Length of the horn",
    "20 cm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "10 GHz"
   ],
   [
    "Wavelength",
    "30.0 mm"
   ],
   [
    "Gain",
    "19.9 dBi"
   ],
   [
    "Beamwidth, all around",
    "18.4°"
   ],
   [
    "Beamwidth, up and down",
    "17.3°"
   ],
   [
    "Highest side lobe",
    "−36.8 dB at 70°"
   ]
  ],
  "parts": []
 },
 {
  "id": "dish",
  "ant": 1,
  "group": "Surfaces",
  "name": "Parabolic dish",
  "note": "The dish makes the ways of all rays equal. How the feed lights it decides over side lobes.",
  "set": [
   [
    "Frequency",
    "10 GHz"
   ],
   [
    "Diameter",
    "60 cm"
   ],
   [
    "Light at the edge",
    "-10 dB"
   ],
   [
    "Shadow of the feed",
    "8 cm"
   ],
   [
    "Feed out of focus",
    "0 cm"
   ]
  ],
  "res": [
   [
    "Frequency",
    "10 GHz"
   ],
   [
    "Wavelength",
    "30.0 mm"
   ],
   [
    "Gain",
    "34.4 dBi"
   ],
   [
    "Beamwidth, all around",
    "3.2°"
   ],
   [
    "Beamwidth, up and down",
    "3.2°"
   ],
   [
    "Highest side lobe",
    "−28.6 dB at −11°"
   ]
  ],
  "parts": []
 },
 {
  "id": "guide-wavelength",
  "group": "Slotted line",
  "for": [
   "EC804"
  ],
  "name": "Frequency and guide wavelength",
  "note": "Measure the distance of the minima in a short-circuited waveguide and calculate the frequency.",
  "formula": "1/λ₀² = 1/λ_g² + 1/(2a)², f = c / λ₀",
  "given": [
   [
    "Broad side a of the guide",
    "22.86 mm"
   ]
  ],
  "ins": [
   "Vernier of the slotted line, least count 0.1 mm",
   "Meter of the probe, least count 0.5 "
  ],
  "steps": [
   "Close the line with the short circuit.",
   "Move the probe until the meter shows a sharp minimum, and read the vernier.",
   "Go on over one, two or three minima and read again.",
   "Two neighbouring minima are half a guide wavelength apart."
  ],
  "once": [],
  "cols": [
   "No.",
   "First minimum (mm)",
   "Minima further on",
   "Last minimum (mm)",
   "λ_g (mm)",
   "f (GHz)"
  ],
  "rows": [
   [
    "1",
    "78.3",
    "4",
    "156.6",
    "39.15",
    "10.081"
   ],
   [
    "2",
    "78.3",
    "3",
    "137.1",
    "39.20",
    "10.074"
   ],
   [
    "3",
    "97.9",
    "3",
    "156.6",
    "39.13",
    "10.084"
   ]
  ],
  "calc": [
   "λ_g = 2 × distance / number of minima",
   "1/λ₀² = 1/λ_g² + 1/(45.72 mm)² in each row",
   "Mean f = 10.080 GHz, cut-off of this guide: 6.557 GHz"
  ],
  "result": "Frequency f = 10.0797 ± 0.0037 GHz",
  "viva": [
   [
    "Why are minima used and not maxima?",
    "They are sharper, and the probe disturbs the field less there."
   ],
   [
    "Why is the guide wavelength longer than that in air?",
    "The wave runs in zigzag between the walls. The pattern along the guide is stretched."
   ],
   [
    "What happens below the cut-off?",
    "No wave travels. The field dies out after a short way."
   ],
   [
    "Which wave travels here?",
    "TE₁₀, with half a sine across the broad side."
   ]
  ]
 },
 {
  "id": "vswr",
  "group": "Slotted line",
  "for": [
   "EC804"
  ],
  "name": "Standing wave ratio of several loads",
  "note": "Measure largest and smallest signal on the slotted line and compare loads.",
  "formula": "S = √(I_max / I_min), because the detector shows power",
  "given": [],
  "ins": [
   "Meter of the probe, least count 0.5 µA"
  ],
  "steps": [
   "Put the load on the line.",
   "Move the probe to the largest reading, then to the smallest.",
   "Take the root of the ratio: the detector follows the square of the field.",
   "Repeat with the other loads."
  ],
  "once": [],
  "cols": [
   "What",
   "I_max (µA)",
   "I_min (µA)",
   "S",
   "|Γ|"
  ],
  "rows": [
   [
    "Matched load",
    "22.0",
    "20.0",
    "1.049",
    "0.024"
   ],
   [
    "Horn",
    "27.0",
    "16.0",
    "1.299",
    "0.130"
   ],
   [
    "Iris",
    "43.0",
    "7.0",
    "2.478",
    "0.425"
   ]
  ],
  "calc": [
   "Matched load: S = √(22.0 / 20.0) = 1.049, |Γ| = 0.024, 0.1 % of the power comes back",
   "Horn: S = √(27.0 / 16.0) = 1.299, |Γ| = 0.130, 1.7 % of the power comes back",
   "Iris: S = √(43.0 / 7.0) = 2.478, |Γ| = 0.425, 18.1 % of the power comes back"
  ],
  "result": "VSWR of the horn = 1.299 ± 0.012",
  "viva": [
   [
    "What is the VSWR of a perfect load?",
    "1. Nothing comes back, so the field is equal everywhere."
   ],
   [
    "And of a short circuit?",
    "Infinite."
   ],
   [
    "How much power is reflected at S = 2?",
    "Γ = 1/3, so 11 %."
   ],
   [
    "Why is a high VSWR bad?",
    "Power is lost, the line gets hot and high voltages arise."
   ]
  ]
 },
 {
  "id": "double-minimum",
  "group": "Slotted line",
  "for": [
   "EC804"
  ],
  "name": "High VSWR by the double minimum method",
  "note": "Measure a VSWR that is too high for the ratio of maximum and minimum.",
  "formula": "S = λ_g / (π (d₁ − d₂)), with the places of twice the smallest power",
  "given": [],
  "ins": [
   "Vernier with a dial, slotted line, least count 0.01 mm",
   "Power above the minimum, least count 0.01 dB"
  ],
  "steps": [
   "With the short circuit find two neighbouring minima. Their distance is λ_g/2.",
   "Put on the unknown load and find the minimum. Here the meter shows 0 dB.",
   "Go to the left until the meter shows 3.01 dB, and read. Then to the right.",
   "The narrower the minimum, the higher the VSWR."
  ],
  "once": [
   [
    "Short circuit: one minimum",
    "93.60 mm"
   ],
   [
    "Short circuit: the next minimum",
    "112.32 mm"
   ]
  ],
  "cols": [
   "No.",
   "Left, 3.01 dB above (mm)",
   "Right, 3.01 dB above (mm)",
   "d₁ − d₂ (mm)"
  ],
  "rows": [
   [
    "1",
    "88.29",
    "89.01",
    "0.72"
   ],
   [
    "2",
    "107.00",
    "107.74",
    "0.74"
   ],
   [
    "3",
    "125.73",
    "126.44",
    "0.71"
   ]
  ],
  "calc": [
   "λ_g = 2 × 18.72 = 37.44 mm",
   "d₁ − d₂ = 0.723 mm",
   "S = 37.44 / (π × 0.723) = 16.48"
  ],
  "result": "VSWR = 16.476 ± 0.093",
  "viva": [
   [
    "Why not simply divide maximum by minimum?",
    "The probe would have to stay linear over a range of 100 and more, and at the maximum it disturbs the field."
   ],
   [
    "Where does 3 dB come from?",
    "Twice the power is 10 log 2 = 3.01 dB."
   ],
   [
    "When is this formula good?",
    "For S above about 6."
   ]
  ]
 },
 {
  "id": "impedance",
  "group": "Slotted line",
  "for": [
   "EC804"
  ],
  "name": "Unknown impedance with the Smith chart",
  "note": "Find the impedance of a load from the VSWR and the shift of the minimum.",
  "formula": "z = (1 − j S tan βΔ) / (S − j tan βΔ), Δ = shift of the minimum towards the load",
  "given": [],
  "ins": [
   "Vernier of the slotted line, least count 0.1 mm",
   "Meter of the probe, least count 0.1 µA"
  ],
  "steps": [
   "Short circuit: read two neighbouring minima. The first one is the reference.",
   "Put on the load. Read the largest and the smallest signal.",
   "Read where the minimum has moved to.",
   "The shift and the VSWR give the impedance."
  ],
  "once": [
   [
    "Short circuit: a minimum (reference)",
    "96.1 mm"
   ],
   [
    "Short circuit: the next minimum",
    "120.2 mm"
   ],
   [
    "Load: I_max",
    "26.8 µA"
   ],
   [
    "Load: I_min",
    "3.1 µA"
   ]
  ],
  "cols": [
   "No.",
   "Load: place of a minimum (mm)"
  ],
  "rows": [
   [
    "1",
    "86.1"
   ],
   [
    "2",
    "110.2"
   ],
   [
    "3",
    "134.2"
   ]
  ],
  "calc": [
   "λ_g = 48.20 mm, S = √(26.8 / 3.1) = 2.940",
   "Shift towards the load Δ = 10.03 mm = 0.2082 λ_g",
   "z = 1.939 − j 1.265, capacitive",
   "On the Smith chart: start at the smallest resistance 1/S and go Δ/λ_g towards the load."
  ],
  "result": "Size of the impedance |z| = 2.315 ± 0.024",
  "viva": [
   [
    "Why is a short circuit used as the reference?",
    "Its minimum lies exactly at the plane of the load, and again every half guide wavelength."
   ],
   [
    "What does one turn on the Smith chart mean?",
    "Half a wavelength."
   ],
   [
    "Where are the capacitive loads?",
    "In the lower half."
   ],
   [
    "What is normalized impedance?",
    "The impedance divided by that of the line."
   ]
  ]
 },
 {
  "id": "dielectric",
  "group": "Slotted line",
  "for": [
   "EC804"
  ],
  "name": "Dielectric constant of a solid",
  "note": "Put a small block before the short circuit and find its dielectric constant from the shift of the minimum.",
  "formula": "tan X / X = tan β(D_R − D + l) / (β l), ε_r = ((X/2πl)² + (1/2a)²) λ₀²",
  "given": [
   [
    "Length l of the block",
    "3.80 mm"
   ],
   [
    "Frequency",
    "9.30 GHz"
   ],
   [
    "Broad side a",
    "22.86 mm"
   ]
  ],
  "ins": [
   "Vernier of the slotted line, least count 0.1 mm",
   "Meter of the probe, least count 0.5 "
  ],
  "steps": [
   "Empty guide: read a minimum.",
   "Put the block directly before the short circuit. The minimum moves towards the load. Read it.",
   "Repeat at two other minima.",
   "The equation has several solutions. The lab takes the first one, which is right for a short block."
  ],
  "once": [
   [
    "The next minimum, empty",
    "90.9 mm"
   ]
  ],
  "cols": [
   "No.",
   "Minimum D_R, empty (mm)",
   "Minimum D, with block (mm)"
  ],
  "rows": [
   [
    "1",
    "90.9",
    "89.5"
   ],
   [
    "2",
    "113.6",
    "112.2"
   ],
   [
    "3",
    "136.4",
    "134.9"
   ]
  ],
  "calc": [
   "λ₀ = 32.24 mm, λ_g = 45.46 mm",
   "Shift D_R − D = 1.43 mm",
   "tan X / X = 1.681, so X = 1.0590",
   "ε_r = 2.542"
  ],
  "result": "Dielectric constant ε_r = 2.542 ± 0.031",
  "viva": [
   [
    "Why does the minimum move?",
    "The wave is slower in the block, so the way to the short circuit looks longer."
   ],
   [
    "Why must the block fit exactly?",
    "A gap of air at the broad side makes the result too small."
   ],
   [
    "How can you decide between the solutions?",
    "Measure a second block of another length. Only the true value fits both."
   ]
  ]
 },
 {
  "id": "klystron",
  "group": "Sources and detectors",
  "for": [
   "EC804"
  ],
  "name": "Modes of a reflex klystron",
  "note": "Find the repeller voltages at which the klystron gives most power, and from them the numbers of the modes.",
  "formula": "(V₀ + V_R1) / (V₀ + V_R2) = N₂ / N₁, with N₂ = N₁ + 1 and N = n + ¾",
  "given": [
   [
    "Beam voltage V₀",
    "300 V"
   ]
  ],
  "ins": [
   "Voltmeter, repeller, least count 1 V",
   "Power meter, least count 0.5 mW"
  ],
  "steps": [
   "Begin at the highest repeller voltage and lower it slowly.",
   "The power rises, passes a peak and falls to zero. Read the voltage at the peak.",
   "Find the next two peaks.",
   "The ratio of V₀ + V_R of two neighbours gives the number of cycles."
  ],
  "once": [],
  "cols": [
   "What",
   "|V_R| at the peak (V)",
   "Power (mW)"
  ],
  "rows": [
   [
    "First peak, highest |V_R|",
    "305",
    "34.0"
   ],
   [
    "Second peak",
    "144",
    "26.0"
   ],
   [
    "Third peak",
    "51",
    "14.0"
   ]
  ],
  "calc": [
   "First and second peak: 605 / 444 = 1.3626 = 1 + 1/N₁, so N₁ = 2.76",
   "Second and third peak: N₂ = 3.77, so N₁ = 2.77",
   "Mean N₁ = 2.77, near n + ¾ with n = 2"
  ],
  "result": "Transit time of the first mode, in cycles = 2.766 ± 0.014",
  "viva": [
   [
    "Why does it oscillate only at some voltages?",
    "The electrons must come back to the cavity when its field slows them down, after n + ¾ cycles."
   ],
   [
    "Which mode gives most power?",
    "One with few cycles, but it needs a high repeller voltage."
   ],
   [
    "What is electronic tuning?",
    "Within a mode the repeller voltage shifts the frequency a little."
   ],
   [
    "What has replaced the klystron on the bench?",
    "The Gunn diode, which needs only about 10 V."
   ]
  ]
 },
 {
  "id": "gunn",
  "group": "Sources and detectors",
  "for": [
   "EC804"
  ],
  "name": "V-I characteristic of a Gunn diode",
  "note": "Find the voltage at which the current of a Gunn diode stops rising, and see where it oscillates.",
  "formula": "Threshold: the largest current. Beyond it the resistance is negative.",
  "given": [],
  "ins": [
   "Voltmeter, least count 0.01 V",
   "Milliammeter, least count 1 mA",
   "Power meter, least count 0.25 mW"
  ],
  "steps": [
   "Raise the bias in steps and read voltage and current.",
   "Near the largest current take steps of 0.2 V.",
   "Go on to 9 V. The current falls, and microwaves appear.",
   "Never go beyond 10 V."
  ],
  "once": [],
  "cols": [
   "No.",
   "V (V)",
   "I (mA)",
   "Power (mW)"
  ],
  "rows": [
   [
    "1",
    "1.00",
    "300",
    "0.0"
   ],
   [
    "2",
    "2.00",
    "564",
    "0.0"
   ],
   [
    "3",
    "3.63",
    "822",
    "0.0"
   ],
   [
    "4",
    "4.07",
    "840",
    "0.0"
   ],
   [
    "5",
    "4.57",
    "824",
    "0.0"
   ],
   [
    "6",
    "5.32",
    "790",
    "0.0"
   ],
   [
    "7",
    "6.32",
    "758",
    "3.3"
   ],
   [
    "8",
    "8.00",
    "716",
    "16.0"
   ],
   [
    "9",
    "9.01",
    "697",
    "14.5"
   ]
  ],
  "calc": [
   "Largest current 840 mA at 4.11 V, from a parabola through the three highest points",
   "Beyond it the current falls although the voltage rises: negative resistance"
  ],
  "result": "Threshold voltage = 4.1137 ± 0.0061 V",
  "viva": [
   [
    "Why does the current fall?",
    "In a strong field the electrons of gallium arsenide jump into a valley where they are slower."
   ],
   [
    "Is a Gunn diode a PN junction?",
    "No. It is one piece of n-type material. Only its bulk works."
   ],
   [
    "What sets the frequency?",
    "The time a domain needs through the layer, and the cavity."
   ]
  ]
 },
 {
  "id": "square-law",
  "group": "Sources and detectors",
  "for": [
   "EC804"
  ],
  "name": "Law of the crystal detector",
  "note": "Test whether the output of a detector is proportional to the power, that is to the square of the field.",
  "formula": "I ∝ Eⁿ, slope of log I against the field in dB / 20",
  "given": [],
  "ins": [
   "Microammeter, least count 0.1 µA"
  ],
  "steps": [
   "Switch the source off and read the zero of the meter.",
   "Switch it on. Raise the attenuation in steps of 3 dB and read the current.",
   "Draw log I against log E.",
   "A slope of 2 means square law."
  ],
  "once": [
   [
    "Reading with the source off",
    "−0.5 µA"
   ]
  ],
  "cols": [
   "No.",
   "Attenuation (dB)",
   "I (µA)",
   "log E",
   "log I"
  ],
  "rows": [
   [
    "1",
    "0.0",
    "81.5",
    "0.000",
    "1.914"
   ],
   [
    "2",
    "3.0",
    "40.3",
    "−0.150",
    "1.611"
   ],
   [
    "3",
    "6.0",
    "20.0",
    "−0.300",
    "1.312"
   ],
   [
    "4",
    "9.0",
    "9.5",
    "−0.450",
    "1.000"
   ],
   [
    "5",
    "12.0",
    "4.5",
    "−0.600",
    "0.699"
   ],
   [
    "6",
    "15.0",
    "2.0",
    "−0.750",
    "0.398"
   ]
  ],
  "calc": [
   "Slope of log I against log E = 2.024",
   "n is close to 2: the detector shows power"
  ],
  "result": "Exponent n = 2.024 ± 0.014",
  "viva": [
   [
    "Why does this matter?",
    "The standing wave ratio is a ratio of fields. With a square-law detector it is the root of the ratio of the currents."
   ],
   [
    "When does the law fail?",
    "With much power, above about 10 µW. Then the exponent falls towards 1."
   ]
  ]
 },
 {
  "id": "coupler",
  "group": "Waveguide parts",
  "for": [
   "EC804"
  ],
  "name": "Directional coupler",
  "note": "Measure coupling, insertion loss and directivity of a directional coupler.",
  "formula": "C = P₁ − P₄, insertion loss = P₁ − P₂, directivity D = P₄ − P₄ reversed (all in dBm)",
  "given": [],
  "ins": [
   "Power meter, least count 0.01 dBm"
  ],
  "steps": [
   "Measure the power of the source without the coupler.",
   "Put in the coupler. Measure the main arm. The coupled arm ends with a matched load.",
   "Change places: detector at the coupled arm, load at the main arm.",
   "Turn the coupler round and measure the coupled arm again."
  ],
  "once": [],
  "cols": [
   "What",
   "Power (dBm)"
  ],
  "rows": [
   [
    "Input P₁, without coupler",
    "9.78"
   ],
   [
    "Main arm P₂",
    "9.56"
   ],
   [
    "Coupled arm P₄",
    "−9.96"
   ],
   [
    "Coupled arm, coupler reversed",
    "−40.51"
   ]
  ],
  "calc": [
   "Coupling C = 9.78 − (-9.96) = 19.74 dB",
   "Insertion loss = 0.22 dB",
   "Directivity D = -9.96 − (-40.51) = 30.5 dB",
   "Isolation = C + D = 50.3 dB"
  ],
  "result": "Coupling C = 19.7400 ± 0.0071 dB",
  "viva": [
   [
    "What is directivity?",
    "How well the coupler separates the wave going forward from the one coming back."
   ],
   [
    "How do two holes give a direction?",
    "They are a quarter guide wavelength apart. Backwards the two parts differ by half a wave and cancel."
   ],
   [
    "Why must the free arm be matched?",
    "Otherwise its reflected wave is coupled too and looks like bad directivity."
   ],
   [
    "How much power does a 20 dB coupler take?",
    "One percent."
   ]
  ]
 },
 {
  "id": "magic-tee",
  "group": "Waveguide parts",
  "for": [
   "EC804"
  ],
  "name": "Magic tee",
  "note": "Show how a magic tee divides power, and measure the isolation of its two arms.",
  "formula": "Isolation = P₃ − P₄, each side arm gets P₃ − 3 dB",
  "given": [],
  "ins": [
   "Power meter, least count 0.01 dBm"
  ],
  "steps": [
   "Measure the power of the source.",
   "Feed the H arm. Close the unused arms with matched loads.",
   "Measure arm 1, arm 2 and the E arm.",
   "Arms 1 and 2 share the power, and almost nothing reaches the E arm."
  ],
  "once": [],
  "cols": [
   "What",
   "Power (dBm)"
  ],
  "rows": [
   [
    "Input P₃",
    "9.88"
   ],
   [
    "Arm 1",
    "6.90"
   ],
   [
    "Arm 2",
    "6.74"
   ],
   [
    "E arm P₄",
    "−16.61"
   ]
  ],
  "calc": [
   "Arm 1: 2.98 dB below the input, arm 2: 3.14 dB. Half the power is 3.01 dB.",
   "Isolation = 9.88 − (-16.61) = 26.5 dB"
  ],
  "result": "Isolation between H arm and E arm = 26.4900 ± 0.0071 dB",
  "viva": [
   [
    "Why does nothing arrive in the E arm?",
    "The wave from the H arm is symmetric, the E arm accepts only the antisymmetric one."
   ],
   [
    "What happens when both side arms are fed equally?",
    "The sum leaves at the H arm, the difference at the E arm."
   ],
   [
    "Where is it used?",
    "In mixers, in bridges and in radar, where transmitter and receiver share an antenna."
   ]
  ]
 },
 {
  "id": "isolator",
  "group": "Waveguide parts",
  "for": [
   "EC804"
  ],
  "name": "Isolator and circulator",
  "note": "Measure how a ferrite part lets waves pass in one direction only.",
  "formula": "Insertion loss = P_in − P_forward, isolation = P_in − P_backward",
  "given": [],
  "ins": [
   "Power meter, least count 0.01 dBm"
  ],
  "steps": [
   "Measure without the isolator.",
   "Put it in with the arrow away from the source and measure.",
   "Turn it round and measure again."
  ],
  "once": [],
  "cols": [
   "What",
   "Power (dBm)"
  ],
  "rows": [
   [
    "Input, without the part",
    "10.99"
   ],
   [
    "Forward",
    "10.81"
   ],
   [
    "Backward",
    "−9.59"
   ]
  ],
  "calc": [
   "Insertion loss = 0.18 dB",
   "Isolation = 10.99 − (-9.59) = 20.58 dB",
   "Backwards only 0.87 % of the power pass"
  ],
  "result": "Isolation = 20.5800 ± 0.0071 dB",
  "viva": [
   [
    "Which effect is used?",
    "Faraday rotation: a magnetized ferrite turns the plane of the wave always in the same sense."
   ],
   [
    "What is an isolator for?",
    "It protects the source from waves that come back."
   ],
   [
    "How does a circulator differ?",
    "It has three or more arms, and power always goes to the next one."
   ]
  ]
 },
 {
  "id": "divider",
  "group": "Microstrip",
  "for": [
   "EC804"
  ],
  "name": "3 dB power divider in microstrip",
  "note": "Measure the S-parameters of a Wilkinson divider and find the frequency of the best isolation.",
  "formula": "S₂₁ = S₃₁ = −3 dB, S₂₃ → 0 where the arms are λ/4 long",
  "given": [
   [
    "Lines",
    "√2 × 50 Ω = 70.7 Ω, with 100 Ω between the outputs"
   ]
  ],
  "ins": [
   "Network analyzer, least count 0.01 dB"
  ],
  "steps": [
   "Join the two cables and read their loss.",
   "Connect ports 1 and 2, then 1 and 3, then 2 and 3 at each frequency. The free port gets a 50 Ω load.",
   "Take steps of 0.1 to 0.2 GHz around the best isolation.",
   "Look at S₂₁ and S₃₁ there: −3 dB each."
  ],
  "once": [
   [
    "Cables alone",
    "−1.04 dB"
   ]
  ],
  "cols": [
   "No.",
   "f (GHz)",
   "S₂₁ (dB)",
   "S₃₁ (dB)",
   "S₂₃ (dB)",
   "S₂₃ corrected (dB)"
  ],
  "rows": [
   [
    "1",
    "1.74",
    "−4.30",
    "−4.27",
    "−18.03",
    "−16.99"
   ],
   [
    "2",
    "1.98",
    "−4.26",
    "−4.24",
    "−22.43",
    "−21.39"
   ],
   [
    "3",
    "2.16",
    "−4.24",
    "−4.20",
    "−28.48",
    "−27.44"
   ],
   [
    "4",
    "2.28",
    "−4.21",
    "−4.22",
    "−38.00",
    "−36.96"
   ],
   [
    "5",
    "2.40",
    "−4.20",
    "−4.24",
    "−37.99",
    "−36.95"
   ],
   [
    "6",
    "2.52",
    "−4.24",
    "−4.21",
    "−28.46",
    "−27.42"
   ],
   [
    "7",
    "2.70",
    "−4.25",
    "−4.26",
    "−22.42",
    "−21.38"
   ],
   [
    "8",
    "2.94",
    "−4.29",
    "−4.29",
    "−18.01",
    "−16.97"
   ]
  ],
  "calc": [
   "The isolation is best near 2.340 GHz",
   "There S₂₁ = -3.17 dB and S₃₁ = -3.18 dB: each output gets half of the power"
  ],
  "result": "Centre frequency = 2.339931 ± 0.000049 GHz",
  "viva": [
   [
    "What is the resistor for?",
    "It takes up what comes back at one output, so that nothing reaches the other one. In normal work it gets no power."
   ],
   [
    "Why 70.7 Ω?",
    "Each arm is a quarter-wave transformer from 100 Ω to 50 Ω: √(100 × 50)."
   ],
   [
    "Why −3 dB?",
    "Half of the power."
   ],
   [
    "Can the parts be put together again?",
    "Yes. Used backwards it is a combiner."
   ]
  ]
 },
 {
  "id": "ring",
  "group": "Microstrip",
  "for": [
   "EC804"
  ],
  "name": "Effective dielectric constant with a ring resonator",
  "note": "Find the resonances of a microstrip ring and calculate the effective dielectric constant.",
  "formula": "2π r = n λ_g, so ε_eff = (n c / (2π r f))²",
  "given": [
   [
    "Mean radius r of the ring",
    "18.4 mm"
   ]
  ],
  "ins": [
   "Frequency counter, least count 0.001 GHz",
   "Transmitted signal, least count 0.5 "
  ],
  "steps": [
   "Raise the frequency slowly until the signal has a sharp peak.",
   "Read the counter: this is n = 1.",
   "Go on to the next peaks, near two and three times this frequency.",
   "Each one gives a value of ε_eff."
  ],
  "once": [],
  "cols": [
   "No.",
   "Resonance n",
   "f at the peak (GHz)",
   "ε_eff"
  ],
  "rows": [
   [
    "1",
    "1",
    "1.521",
    "2.9066"
   ],
   [
    "2",
    "2",
    "3.039",
    "2.9124"
   ],
   [
    "3",
    "3",
    "4.560",
    "2.9104"
   ]
  ],
  "calc": [
   "ε_eff = (n c / (2π r f))² in each row",
   "Mean = 2.910",
   "It lies between 1 and that of the board, because a part of the field runs in air."
  ],
  "result": "Effective dielectric constant ε_eff = 2.90980 ± 0.00074",
  "viva": [
   [
    "Why a ring and not a straight line?",
    "A ring has no open ends, so no end correction is needed."
   ],
   [
    "Why is ε_eff smaller than ε_r?",
    "A part of the field runs in the air above the board."
   ],
   [
    "What does the width of the peak tell?",
    "The losses: Q = f / Δf."
   ]
  ]
 },
 {
  "id": "horn-gain",
  "group": "Antennas on the bench",
  "for": [
   "EC804"
  ],
  "name": "Gain of a horn with two equal antennas",
  "note": "Find the gain of a horn with Friis' formula from two equal horns.",
  "formula": "P_r = P_t + 2G − 20 log(4πR/λ₀), so G = (P_r − P_t + 20 log(4πR/λ₀)) / 2",
  "given": [
   [
    "Frequency",
    "10.30 GHz"
   ],
   [
    "Longest side of the opening D",
    "9 cm"
   ]
  ],
  "ins": [
   "Power meter, least count 0.01 dBm"
  ],
  "steps": [
   "Measure the power at the transmitter.",
   "Set the receiving horn to the same polarization (0°).",
   "Stay beyond 2D²/λ₀ and read the power at five distances.",
   "Each distance gives a value for G. They must agree."
  ],
  "once": [
   [
    "Transmitted power P_t",
    "13.70 dBm"
   ]
  ],
  "cols": [
   "No.",
   "R (cm)",
   "P_r (dBm)",
   "G (dBi)"
  ],
  "rows": [
   [
    "1",
    "140",
    "−7.97",
    "16.98"
   ],
   [
    "2",
    "180",
    "−10.17",
    "16.97"
   ],
   [
    "3",
    "220",
    "−11.82",
    "17.02"
   ],
   [
    "4",
    "260",
    "−13.34",
    "16.98"
   ],
   [
    "5",
    "300",
    "−14.45",
    "17.05"
   ]
  ],
  "calc": [
   "λ₀ = 29.11 mm, P_t = 13.70 dBm",
   "Mean G of 5 distances = 17.00 dBi = 50 times"
  ],
  "result": "Gain G = 16.9991 ± 0.0027 dBi",
  "viva": [
   [
    "Why does the received power fall with 1/R²?",
    "The wave spreads over a larger and larger sphere."
   ],
   [
    "What is the far field?",
    "The region where the wave front is flat enough: beyond 2D²/λ."
   ],
   [
    "What if the two horns are different?",
    "Then three antennas are measured in pairs, and three equations are solved."
   ]
  ]
 },
 {
  "id": "polarization",
  "group": "Antennas on the bench",
  "for": [
   "EC804"
  ],
  "name": "Polarization loss",
  "note": "Turn one of two horns around the line of sight and test the cos² law.",
  "formula": "P = P₀ cos² θ",
  "given": [],
  "ins": [
   "Dial, least count 1 °",
   "Power meter, least count 0.01 dBm"
  ],
  "steps": [
   "Find the dial position with the largest power and write it down.",
   "Turn the horn in steps to about 65° from there and read the power.",
   "Beyond 80° the reading is spoiled by reflections, so leave it out.",
   "Draw the power in dB against 10 log cos θ. The slope is n."
  ],
  "once": [
   [
    "Dial at the largest power",
    "−5 °"
   ]
  ],
  "cols": [
   "No.",
   "Dial (°)",
   "Power (dBm)",
   "10 log cos θ"
  ],
  "rows": [
   [
    "1",
    "10",
    "−9.68",
    "−0.151"
   ],
   [
    "2",
    "25",
    "−10.65",
    "−0.625"
   ],
   [
    "3",
    "35",
    "−11.70",
    "−1.157"
   ],
   [
    "4",
    "45",
    "−13.21",
    "−1.919"
   ],
   [
    "5",
    "55",
    "−15.41",
    "−3.010"
   ],
   [
    "6",
    "63",
    "−17.90",
    "−4.264"
   ]
  ],
  "calc": [
   "Slope of P against 10 log cos θ = 1.997, so P ∝ cos^2.00 θ"
  ],
  "result": "Exponent n in P ∝ cosⁿ θ = 1.997 ± 0.040",
  "viva": [
   [
    "Why cos² and not cos?",
    "The antenna takes the part of the field along its own direction, E cos θ. The power is its square."
   ],
   [
    "What does a circular antenna receive from a linear one?",
    "Always half, 3 dB less, at every angle."
   ]
  ]
 },
 {
  "id": "p-dipole",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a half-wave dipole",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. It shines equally to both sides and not along its own rods.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 12° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−53",
    "67.3"
   ],
   [
    "2",
    "−45",
    "69.3"
   ],
   [
    "3",
    "−37",
    "70.6"
   ],
   [
    "4",
    "−27",
    "72.0"
   ],
   [
    "5",
    "−14",
    "73.1"
   ],
   [
    "6",
    "0",
    "73.7"
   ],
   [
    "7",
    "14",
    "73.3"
   ],
   [
    "8",
    "27",
    "72.6"
   ],
   [
    "9",
    "37",
    "71.6"
   ],
   [
    "10",
    "45",
    "70.1"
   ],
   [
    "11",
    "53",
    "68.7"
   ],
   [
    "12",
    "60",
    "67.0"
   ],
   [
    "13",
    "75",
    "61.7"
   ],
   [
    "14",
    "90",
    "45.6"
   ],
   [
    "15",
    "105",
    "58.3"
   ],
   [
    "16",
    "120",
    "65.3"
   ],
   [
    "17",
    "135",
    "69.1"
   ],
   [
    "18",
    "150",
    "71.6"
   ],
   [
    "19",
    "165",
    "73.1"
   ],
   [
    "20",
    "180",
    "73.7"
   ],
   [
    "21",
    "−165",
    "73.3"
   ],
   [
    "22",
    "−150",
    "72.3"
   ],
   [
    "23",
    "−135",
    "70.5"
   ],
   [
    "24",
    "−120",
    "67.2"
   ],
   [
    "25",
    "−105",
    "61.5"
   ],
   [
    "26",
    "−90",
    "45.3"
   ],
   [
    "27",
    "−75",
    "58.3"
   ],
   [
    "28",
    "−60",
    "65.5"
   ]
  ],
  "calc": [
   "Highest level 73.7 dBµV near 0°",
   "3 dB less at -36.3° and at 41.8°, found between the readings",
   "Front-to-back ratio = 73.7 − 73.7 = 0.0 dB"
  ],
  "result": "Half-power beamwidth = 78.15 ± 0.74 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "Which plane shows the figure of eight?",
    "The one that contains the dipole. In the other plane the pattern is a circle."
   ],
   [
    "What is the gain of a half-wave dipole?",
    "2.15 dBi, or 0 dBd."
   ]
  ]
 },
 {
  "id": "p-folded",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a folded dipole",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. The pattern is that of a simple dipole. Only the resistance is four times as large.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 12° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−53",
    "65.2"
   ],
   [
    "2",
    "−45",
    "66.8"
   ],
   [
    "3",
    "−37",
    "67.9"
   ],
   [
    "4",
    "−28",
    "68.9"
   ],
   [
    "5",
    "−14",
    "69.8"
   ],
   [
    "6",
    "0",
    "70.0"
   ],
   [
    "7",
    "14",
    "69.3"
   ],
   [
    "8",
    "28",
    "68.1"
   ],
   [
    "9",
    "37",
    "66.9"
   ],
   [
    "10",
    "45",
    "65.3"
   ],
   [
    "11",
    "53",
    "63.6"
   ],
   [
    "12",
    "60",
    "61.5"
   ],
   [
    "13",
    "75",
    "54.6"
   ],
   [
    "14",
    "90",
    "47.7"
   ],
   [
    "15",
    "105",
    "58.5"
   ],
   [
    "16",
    "120",
    "63.5"
   ],
   [
    "17",
    "135",
    "66.6"
   ],
   [
    "18",
    "150",
    "68.6"
   ],
   [
    "19",
    "165",
    "69.8"
   ],
   [
    "20",
    "180",
    "70.0"
   ],
   [
    "21",
    "−165",
    "69.2"
   ],
   [
    "22",
    "−150",
    "67.9"
   ],
   [
    "23",
    "−135",
    "65.6"
   ],
   [
    "24",
    "−120",
    "61.6"
   ],
   [
    "25",
    "−105",
    "54.4"
   ],
   [
    "26",
    "−90",
    "47.3"
   ],
   [
    "27",
    "−75",
    "58.5"
   ],
   [
    "28",
    "−60",
    "63.7"
   ]
  ],
  "calc": [
   "Highest level 70.0 dBµV near 0°",
   "3 dB less at -43.4° and at 36.1°, found between the readings",
   "Front-to-back ratio = 70.0 − 70.0 = 0.0 dB"
  ],
  "result": "Half-power beamwidth = 79.43 ± 0.85 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "Why is it used in a Yagi?",
    "The other elements lower the resistance. The fold raises it again."
   ],
   [
    "Why four times?",
    "The same power flows with half the current in the feed point."
   ]
  ]
 },
 {
  "id": "p-loop",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a square loop",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. With one wavelength around it, it shines at right angles to its plane.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 12° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−58",
    "68.1"
   ],
   [
    "2",
    "−49",
    "70.4"
   ],
   [
    "3",
    "−40",
    "72.1"
   ],
   [
    "4",
    "−30",
    "73.6"
   ],
   [
    "5",
    "−15",
    "74.9"
   ],
   [
    "6",
    "0",
    "75.5"
   ],
   [
    "7",
    "15",
    "75.4"
   ],
   [
    "8",
    "30",
    "74.7"
   ],
   [
    "9",
    "40",
    "73.9"
   ],
   [
    "10",
    "49",
    "72.5"
   ],
   [
    "11",
    "58",
    "70.8"
   ],
   [
    "12",
    "75",
    "66.4"
   ],
   [
    "13",
    "90",
    "58.5"
   ],
   [
    "14",
    "105",
    "60.3"
   ],
   [
    "15",
    "120",
    "67.3"
   ],
   [
    "16",
    "135",
    "71.1"
   ],
   [
    "17",
    "150",
    "73.5"
   ],
   [
    "18",
    "165",
    "75.0"
   ],
   [
    "19",
    "180",
    "75.5"
   ],
   [
    "20",
    "−165",
    "75.4"
   ],
   [
    "21",
    "−150",
    "74.8"
   ],
   [
    "22",
    "−135",
    "73.4"
   ],
   [
    "23",
    "−120",
    "70.7"
   ],
   [
    "24",
    "−105",
    "66.2"
   ],
   [
    "25",
    "−90",
    "58.1"
   ],
   [
    "26",
    "−75",
    "60.4"
   ]
  ],
  "calc": [
   "Highest level 75.5 dBµV near 0°",
   "3 dB less at -37.1° and at 48.8°, found between the readings",
   "Front-to-back ratio = 75.5 − 75.5 = 0.0 dB"
  ],
  "result": "Half-power beamwidth = 85.88 ± 0.73 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "And a very small loop?",
    "It shines in its own plane and has a null at right angles to it. That is why small loops are used to find a direction."
   ]
  ]
 },
 {
  "id": "p-yagi3",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a 3-element Yagi",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. The reflector is longer than the driven element, the director shorter.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 10° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−40",
    "68.6"
   ],
   [
    "2",
    "−34",
    "70.3"
   ],
   [
    "3",
    "−28",
    "71.5"
   ],
   [
    "4",
    "−21",
    "72.6"
   ],
   [
    "5",
    "−10",
    "73.8"
   ],
   [
    "6",
    "0",
    "74.1"
   ],
   [
    "7",
    "10",
    "73.8"
   ],
   [
    "8",
    "21",
    "72.5"
   ],
   [
    "9",
    "28",
    "71.3"
   ],
   [
    "10",
    "34",
    "69.9"
   ],
   [
    "11",
    "40",
    "68.3"
   ],
   [
    "12",
    "60",
    "59.6"
   ],
   [
    "13",
    "75",
    "48.4"
   ],
   [
    "14",
    "90",
    "16.2"
   ],
   [
    "15",
    "105",
    "42.5"
   ],
   [
    "16",
    "120",
    "45.5"
   ],
   [
    "17",
    "135",
    "42.2"
   ],
   [
    "18",
    "150",
    "52.8"
   ],
   [
    "19",
    "165",
    "58.5"
   ],
   [
    "20",
    "180",
    "60.0"
   ],
   [
    "21",
    "−165",
    "58.0"
   ],
   [
    "22",
    "−150",
    "52.1"
   ],
   [
    "23",
    "−135",
    "42.3"
   ],
   [
    "24",
    "−120",
    "45.7"
   ],
   [
    "25",
    "−105",
    "41.6"
   ],
   [
    "26",
    "−90",
    "16.2"
   ],
   [
    "27",
    "−75",
    "49.6"
   ],
   [
    "28",
    "−60",
    "60.4"
   ]
  ],
  "calc": [
   "Highest level 74.1 dBµV near 0°",
   "3 dB less at -30.1° and at 28.9°, found between the readings",
   "Front-to-back ratio = 74.1 − 60.0 = 14.1 dB"
  ],
  "result": "Half-power beamwidth = 58.95 ± 0.53 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "Why does the longer rod reflect?",
    "It is inductive. This sets the phase of its current so that its wave adds to the front and cancels behind it."
   ],
   [
    "How is front-to-back ratio read?",
    "Level at 0° minus level at 180°."
   ]
  ]
 },
 {
  "id": "p-yagi4",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a 4-element Yagi",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. A second director makes the beam narrower.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 10° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−39",
    "65.2"
   ],
   [
    "2",
    "−33",
    "66.9"
   ],
   [
    "3",
    "−27",
    "68.6"
   ],
   [
    "4",
    "−20",
    "70.0"
   ],
   [
    "5",
    "−10",
    "71.2"
   ],
   [
    "6",
    "0",
    "71.8"
   ],
   [
    "7",
    "10",
    "71.8"
   ],
   [
    "8",
    "20",
    "71.0"
   ],
   [
    "9",
    "27",
    "70.0"
   ],
   [
    "10",
    "33",
    "68.7"
   ],
   [
    "11",
    "39",
    "67.1"
   ],
   [
    "12",
    "60",
    "58.2"
   ],
   [
    "13",
    "75",
    "44.9"
   ],
   [
    "14",
    "90",
    "18.3"
   ],
   [
    "15",
    "105",
    "39.8"
   ],
   [
    "16",
    "120",
    "47.8"
   ],
   [
    "17",
    "135",
    "51.0"
   ],
   [
    "18",
    "150",
    "54.7"
   ],
   [
    "19",
    "165",
    "58.1"
   ],
   [
    "20",
    "180",
    "59.5"
   ],
   [
    "21",
    "−165",
    "58.9"
   ],
   [
    "22",
    "−150",
    "56.5"
   ],
   [
    "23",
    "−135",
    "52.8"
   ],
   [
    "24",
    "−120",
    "49.6"
   ],
   [
    "25",
    "−105",
    "44.5"
   ],
   [
    "26",
    "−90",
    "25.4"
   ],
   [
    "27",
    "−75",
    "33.1"
   ],
   [
    "28",
    "−60",
    "53.5"
   ]
  ],
  "calc": [
   "Highest level 71.9 dBµV near 0°",
   "3 dB less at -25.7° and at 32.2°, found between the readings",
   "Front-to-back ratio = 71.8 − 59.5 = 12.3 dB"
  ],
  "result": "Half-power beamwidth = 57.92 ± 0.78 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "How much gain does each further director add?",
    "Less and less: about 1 dB for the first ones."
   ]
  ]
 },
 {
  "id": "p-logper",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a log-periodic antenna",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. Only the rods near half a wavelength carry much current: the active region.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 12° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−43",
    "74.8"
   ],
   [
    "2",
    "−36",
    "76.9"
   ],
   [
    "3",
    "−30",
    "78.5"
   ],
   [
    "4",
    "−22",
    "79.9"
   ],
   [
    "5",
    "−11",
    "81.4"
   ],
   [
    "6",
    "0",
    "81.9"
   ],
   [
    "7",
    "11",
    "81.9"
   ],
   [
    "8",
    "22",
    "81.1"
   ],
   [
    "9",
    "30",
    "80.1"
   ],
   [
    "10",
    "36",
    "78.9"
   ],
   [
    "11",
    "43",
    "77.4"
   ],
   [
    "12",
    "60",
    "72.2"
   ],
   [
    "13",
    "75",
    "64.3"
   ],
   [
    "14",
    "90",
    "47.0"
   ],
   [
    "15",
    "105",
    "46.1"
   ],
   [
    "16",
    "120",
    "47.2"
   ],
   [
    "17",
    "135",
    "48.3"
   ],
   [
    "18",
    "150",
    "53.3"
   ],
   [
    "19",
    "165",
    "57.6"
   ],
   [
    "20",
    "180",
    "59.1"
   ],
   [
    "21",
    "−165",
    "58.7"
   ],
   [
    "22",
    "−150",
    "56.4"
   ],
   [
    "23",
    "−135",
    "51.5"
   ],
   [
    "24",
    "−120",
    "47.9"
   ],
   [
    "25",
    "−105",
    "47.0"
   ],
   [
    "26",
    "−90",
    "42.2"
   ],
   [
    "27",
    "−75",
    "55.5"
   ],
   [
    "28",
    "−60",
    "67.7"
   ]
  ],
  "calc": [
   "Highest level 82.0 dBµV near 0°",
   "3 dB less at -27.4° and at 35.7°, found between the readings",
   "Front-to-back ratio = 81.9 − 59.1 = 22.8 dB"
  ],
  "result": "Half-power beamwidth = 63.15 ± 0.98 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "Why is the line crossed between the rods?",
    "It turns the phase, so that the beam goes to the short end."
   ],
   [
    "What stays constant over the band?",
    "Gain, beamwidth and resistance, nearly."
   ]
  ]
 },
 {
  "id": "p-broadside",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a broadside array",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. All dipoles are fed in phase, so the beam stands at right angles to the row.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 6° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−16",
    "71.0"
   ],
   [
    "2",
    "−14",
    "72.8"
   ],
   [
    "3",
    "−12",
    "74.1"
   ],
   [
    "4",
    "−9",
    "75.8"
   ],
   [
    "5",
    "−4",
    "77.4"
   ],
   [
    "6",
    "0",
    "77.9"
   ],
   [
    "7",
    "4",
    "78.1"
   ],
   [
    "8",
    "9",
    "77.1"
   ],
   [
    "9",
    "12",
    "75.7"
   ],
   [
    "10",
    "14",
    "74.7"
   ],
   [
    "11",
    "16",
    "74.0"
   ],
   [
    "12",
    "60",
    "55.5"
   ],
   [
    "13",
    "75",
    "53.2"
   ],
   [
    "14",
    "90",
    "56.7"
   ],
   [
    "15",
    "105",
    "51.4"
   ],
   [
    "16",
    "120",
    "42.0"
   ],
   [
    "17",
    "135",
    "52.9"
   ],
   [
    "18",
    "150",
    "52.3"
   ],
   [
    "19",
    "165",
    "49.2"
   ],
   [
    "20",
    "180",
    "53.9"
   ],
   [
    "21",
    "−165",
    "49.9"
   ],
   [
    "22",
    "−150",
    "51.8"
   ],
   [
    "23",
    "−135",
    "53.5"
   ],
   [
    "24",
    "−120",
    "47.2"
   ],
   [
    "25",
    "−105",
    "48.6"
   ],
   [
    "26",
    "−90",
    "55.9"
   ],
   [
    "27",
    "−75",
    "55.0"
   ],
   [
    "28",
    "−60",
    "49.7"
   ]
  ],
  "calc": [
   "Highest level 78.1 dBµV near 4°",
   "3 dB less at -10.3° and at 13.2°, found between the readings",
   "Front-to-back ratio = 77.9 − 53.9 = 24.0 dB"
  ],
  "result": "Half-power beamwidth = 23.47 ± 0.21 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "What makes the beam narrower?",
    "A longer row."
   ],
   [
    "When does a second main beam appear?",
    "When the distance comes near one wavelength."
   ]
  ]
 },
 {
  "id": "p-collinear",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a collinear antenna",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. Seen from above it is a circle. Here it is measured up and down.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "vertical, up and down"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 4° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−18",
    "72.5"
   ],
   [
    "2",
    "−15",
    "74.1"
   ],
   [
    "3",
    "−12",
    "75.4"
   ],
   [
    "4",
    "−9",
    "76.4"
   ],
   [
    "5",
    "−5",
    "77.1"
   ],
   [
    "6",
    "0",
    "77.1"
   ],
   [
    "7",
    "5",
    "76.3"
   ],
   [
    "8",
    "9",
    "75.3"
   ],
   [
    "9",
    "12",
    "73.6"
   ],
   [
    "10",
    "15",
    "71.8"
   ],
   [
    "11",
    "18",
    "69.6"
   ],
   [
    "12",
    "60",
    "57.7"
   ],
   [
    "13",
    "75",
    "43.8"
   ],
   [
    "14",
    "90",
    "22.4"
   ],
   [
    "15",
    "105",
    "48.4"
   ],
   [
    "16",
    "120",
    "59.9"
   ],
   [
    "17",
    "135",
    "62.9"
   ],
   [
    "18",
    "150",
    "56.1"
   ],
   [
    "19",
    "165",
    "74.2"
   ],
   [
    "20",
    "180",
    "77.1"
   ],
   [
    "21",
    "−165",
    "71.7"
   ],
   [
    "22",
    "−150",
    "47.7"
   ],
   [
    "23",
    "−135",
    "63.4"
   ],
   [
    "24",
    "−120",
    "57.8"
   ],
   [
    "25",
    "−105",
    "43.6"
   ],
   [
    "26",
    "−90",
    "22.0"
   ],
   [
    "27",
    "−75",
    "48.4"
   ],
   [
    "28",
    "−60",
    "60.0"
   ]
  ],
  "calc": [
   "Highest level 77.1 dBµV near -5°",
   "3 dB less at -15.0° and at 11.1°, found between the readings",
   "Front-to-back ratio = 77.1 − 77.1 = 0.0 dB"
  ],
  "result": "Half-power beamwidth = 26.16 ± 0.61 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "Why do base stations use it?",
    "All users are near the horizon. Power that goes to the sky is wasted."
   ],
   [
    "What is an omnidirectional antenna?",
    "One that is equal in all horizontal directions."
   ]
  ]
 },
 {
  "id": "p-patch",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a microstrip patch",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. It shines only into the half-space above the board.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 14° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−58",
    "68.9"
   ],
   [
    "2",
    "−50",
    "70.1"
   ],
   [
    "3",
    "−41",
    "71.5"
   ],
   [
    "4",
    "−30",
    "73.0"
   ],
   [
    "5",
    "−15",
    "74.3"
   ],
   [
    "6",
    "0",
    "75.0"
   ],
   [
    "7",
    "15",
    "74.9"
   ],
   [
    "8",
    "30",
    "74.1"
   ],
   [
    "9",
    "41",
    "73.0"
   ],
   [
    "10",
    "50",
    "72.1"
   ],
   [
    "11",
    "58",
    "70.6"
   ],
   [
    "12",
    "75",
    "67.9"
   ],
   [
    "13",
    "90",
    "64.7"
   ],
   [
    "14",
    "105",
    "55.7"
   ],
   [
    "15",
    "120",
    "54.2"
   ],
   [
    "16",
    "135",
    "52.8"
   ],
   [
    "17",
    "150",
    "51.3"
   ],
   [
    "18",
    "165",
    "50.0"
   ],
   [
    "19",
    "180",
    "49.1"
   ],
   [
    "20",
    "−165",
    "49.1"
   ],
   [
    "21",
    "−150",
    "50.3"
   ],
   [
    "22",
    "−135",
    "51.9"
   ],
   [
    "23",
    "−120",
    "53.3"
   ],
   [
    "24",
    "−105",
    "54.4"
   ],
   [
    "25",
    "−90",
    "55.8"
   ],
   [
    "26",
    "−75",
    "65.2"
   ]
  ],
  "calc": [
   "Highest level 75.1 dBµV near 0°",
   "3 dB less at -37.0° and at 50.3°, found between the readings",
   "Front-to-back ratio = 75.0 − 49.1 = 25.9 dB"
  ],
  "result": "Half-power beamwidth = 87.28 ± 0.69 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "Which parts shine?",
    "The two edges at the ends of its length."
   ],
   [
    "What are its weak points?",
    "A small bandwidth, and losses in the board."
   ]
  ]
 },
 {
  "id": "p-horn",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a horn",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. A wider opening makes a narrower beam.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 4° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Read 180° as well: this gives the front-to-back ratio.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−11",
    "82.2"
   ],
   [
    "2",
    "−9",
    "83.8"
   ],
   [
    "3",
    "−8",
    "84.4"
   ],
   [
    "4",
    "−6",
    "85.6"
   ],
   [
    "5",
    "−3",
    "86.8"
   ],
   [
    "6",
    "0",
    "86.9"
   ],
   [
    "7",
    "3",
    "86.2"
   ],
   [
    "8",
    "6",
    "85.2"
   ],
   [
    "9",
    "8",
    "83.8"
   ],
   [
    "10",
    "9",
    "83.1"
   ],
   [
    "11",
    "11",
    "81.1"
   ],
   [
    "12",
    "60",
    "51.4"
   ],
   [
    "13",
    "75",
    "43.8"
   ],
   [
    "14",
    "90",
    "39.7"
   ],
   [
    "15",
    "105",
    "39.5"
   ],
   [
    "16",
    "120",
    "41.8"
   ],
   [
    "17",
    "135",
    "41.4"
   ],
   [
    "18",
    "150",
    "42.4"
   ],
   [
    "19",
    "165",
    "42.4"
   ],
   [
    "20",
    "180",
    "7.9"
   ],
   [
    "21",
    "−165",
    "42.5"
   ],
   [
    "22",
    "−150",
    "41.9"
   ],
   [
    "23",
    "−135",
    "41.1"
   ],
   [
    "24",
    "−120",
    "42.2"
   ],
   [
    "25",
    "−105",
    "39.1"
   ],
   [
    "26",
    "−90",
    "39.5"
   ],
   [
    "27",
    "−75",
    "44.3"
   ],
   [
    "28",
    "−60",
    "51.7"
   ]
  ],
  "calc": [
   "Highest level 87.0 dBµV near 0°",
   "3 dB less at -8.8° and at 7.8°, found between the readings",
   "Front-to-back ratio = 86.9 − 7.9 = 79.0 dB"
  ],
  "result": "Half-power beamwidth = 16.55 ± 0.17 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "Why are its side lobes low in this plane?",
    "The field falls to zero at the side walls."
   ],
   [
    "What is a horn used for?",
    "As a feed of dishes and as a standard for gain."
   ]
  ]
 },
 {
  "id": "p-dish",
  "group": "Radiation patterns",
  "for": [
   "EC804",
   "Antenna"
  ],
  "name": "Radiation pattern of a parabolic dish",
  "note": "Turn the antenna on the table, read the level at each angle and find the width of the main beam. The beam is only a few degrees wide, so the turntable must move in small steps.",
  "formula": "Beamwidth: angle between the two directions with 3 dB less than the maximum",
  "given": [
   [
    "Plane",
    "horizontal"
   ],
   [
    "Receiving antenna",
    "a dipole, far away"
   ]
  ],
  "ins": [
   "Level meter, least count 0.1 dBµV"
  ],
  "steps": [
   "Set the receiving dipole to the same polarization. The level jumps up.",
   "Turn the table in steps of about 0.6° on both sides and read the level.",
   "Take closer steps where the level is 3 dB below the maximum.",
   "Turn far enough to see the first side lobe.",
   "The table may be set up slightly turned. The width doesn't mind."
  ],
  "once": [],
  "cols": [
   "No.",
   "Angle (°)",
   "Level (dBµV)"
  ],
  "rows": [
   [
    "1",
    "−3.0",
    "100.8"
   ],
   [
    "2",
    "−2.4",
    "102.9"
   ],
   [
    "3",
    "−2.0",
    "103.8"
   ],
   [
    "4",
    "−1.6",
    "104.8"
   ],
   [
    "5",
    "−0.8",
    "105.6"
   ],
   [
    "6",
    "0.0",
    "105.4"
   ],
   [
    "7",
    "0.8",
    "104.7"
   ],
   [
    "8",
    "1.6",
    "103.4"
   ],
   [
    "9",
    "2.0",
    "102.3"
   ],
   [
    "10",
    "2.4",
    "100.6"
   ],
   [
    "11",
    "3.0",
    "97.7"
   ]
  ],
  "calc": [
   "Highest level 105.6 dBµV near -0.8°",
   "3 dB less at -2.5° and at 1.9°, found between the readings"
  ],
  "result": "Half-power beamwidth = 4.354 ± 0.036 °",
  "viva": [
   [
    "What is the half-power beamwidth?",
    "The angle between the directions in which the power is half, 3 dB less."
   ],
   [
    "What is the rule for the beamwidth?",
    "About 70 λ/D degrees."
   ],
   [
    "Why isn't the whole dish used?",
    "Bright edges give side lobes and send power past the dish."
   ]
  ]
 },
 {
  "id": "p-resonance",
  "group": "Radiation patterns",
  "for": [
   "EC804"
  ],
  "name": "Resonance and matching of a dipole",
  "note": "Measure the VSWR of a dipole over the frequency and find how much shorter than half a wavelength it must be.",
  "formula": "Resonance: smallest VSWR. Shortening factor = L / (λ/2)",
  "given": [
   [
    "Length of the dipole L",
    "26.2 cm"
   ],
   [
    "Resistance of the line",
    "75 Ω"
   ]
  ],
  "ins": [
   "VSWR meter, least count 0.01 "
  ],
  "steps": [
   "Set the generator far below the resonance and read the VSWR.",
   "Go up in steps of about 10 MHz. The VSWR falls and rises again.",
   "Take smaller steps near the lowest value.",
   "The middle between two equal values on both sides is the resonance."
  ],
  "once": [],
  "cols": [
   "No.",
   "f (MHz)",
   "VSWR"
  ],
  "rows": [
   [
    "1",
    "469",
    "3.16"
   ],
   [
    "2",
    "485",
    "2.30"
   ],
   [
    "3",
    "501",
    "1.70"
   ],
   [
    "4",
    "511",
    "1.44"
   ],
   [
    "5",
    "522",
    "1.20"
   ],
   [
    "6",
    "533",
    "1.01"
   ],
   [
    "7",
    "543",
    "1.18"
   ],
   [
    "8",
    "554",
    "1.37"
   ],
   [
    "9",
    "565",
    "1.57"
   ],
   [
    "10",
    "581",
    "1.89"
   ],
   [
    "11",
    "597",
    "2.26"
   ]
  ],
  "calc": [
   "Middle between equal values on both sides: 534.5 MHz",
   "Half a wavelength there = 28.0 cm",
   "Shortening factor = 26.2 / 28.0 = 0.934"
  ],
  "result": "Resonance frequency = 534.49 ± 0.13 MHz",
  "viva": [
   [
    "Why is the dipole shorter than half a wavelength?",
    "The electric field at the ends makes it look longer. A thicker rod must be shorter still."
   ],
   [
    "What is the impedance above resonance?",
    "Inductive. Below resonance it is capacitive."
   ],
   [
    "What is the bandwidth?",
    "The range in which the VSWR stays below a limit, often 2."
   ]
  ]
 },
 {
  "id": "g-dipole300",
  "group": "Tune the antenna",
  "name": "Cut a dipole to resonance",
  "note": "The dipole is too long for 300 MHz. Shorten it until the reactance is gone."
 },
 {
  "id": "g-fold",
  "group": "Tune the antenna",
  "name": "A folded dipole on 300 Ω",
  "note": "Match the folded dipole to a 300 Ω line."
 },
 {
  "id": "g-mono",
  "group": "Tune the antenna",
  "name": "A quarter-wave for 433 MHz",
  "note": "Make the monopole resonant at 433 MHz."
 },
 {
  "id": "g-whip",
  "group": "Tune the antenna",
  "name": "A coil for a short whip",
  "note": "The whip is only 40 cm long at 100 MHz. Take its capacitance away with the coil."
 },
 {
  "id": "g-longd",
  "group": "Tune the antenna",
  "name": "The longest dipole without side lobes",
  "note": "Find the length with the highest gain that still sends its main beam to 0°."
 },
 {
  "id": "g-height",
  "group": "Tune the antenna",
  "name": "A low angle for far stations",
  "note": "For long distances the wave must leave flat. Hang the dipole so high that the lowest lobe points to 14° or less."
 },
 {
  "id": "g-zenith",
  "group": "Tune the antenna",
  "name": "Straight up for near stations",
  "note": "For nearby stations the wave should go straight up and come back from the ionosphere."
 },
 {
  "id": "g-cardioid",
  "group": "Tune the antenna",
  "name": "A heart-shaped pattern",
  "note": "Two masts must send to the front (0°) and nothing to the back."
 },
 {
  "id": "g-null",
  "group": "Tune the antenna",
  "name": "Protect a neighbour",
  "note": "Another station stands at 60°. Give it a null, without moving the masts (distance 0.5 λ)."
 },
 {
  "id": "g-steer",
  "group": "Tune the antenna",
  "name": "Turn the beam without moving anything",
  "note": "Six antennas, half a wavelength apart. Turn the beam to 30° with the phase step."
 },
 {
  "id": "g-grating",
  "group": "Tune the antenna",
  "name": "No second beam",
  "note": "The beam is steered to 40°, and a second one has appeared. Keep the direction and get rid of it."
 },
 {
  "id": "g-taper",
  "group": "Tune the antenna",
  "name": "Quiet side lobes",
  "note": "Eight antennas in phase. Bring the side lobes below −22 dB. The beam may become a little wider."
 },
 {
  "id": "g-broad",
  "group": "Tune the antenna",
  "name": "A narrow fan",
  "note": "Get a beam narrower than 22° with at most six dipoles, without strong side lobes."
 },
 {
  "id": "g-colli",
  "group": "Tune the antenna",
  "name": "More to the horizon",
  "note": "Press the doughnut flat: at least 7.5 dBi at the horizon with four dipoles."
 },
 {
  "id": "g-yagifb",
  "group": "Tune the antenna",
  "name": "A quiet back",
  "note": "Tune the 3-element Yagi for a front-to-back ratio of 20 dB, and keep 7.5 dBi."
 },
 {
  "id": "g-yagigain",
  "group": "Tune the antenna",
  "name": "As much as three rods can give",
  "note": "Reach 9.3 dBi with three elements."
 },
 {
  "id": "g-yagi4sw",
  "group": "Tune the antenna",
  "name": "Gain and matching together",
  "note": "The 4-element Yagi must have 9 dBi, 14 dB front-to-back ratio, and a VSWR below 1.5 on 50 Ω."
 },
 {
  "id": "g-lpda",
  "group": "Tune the antenna",
  "name": "One antenna for a whole band",
  "note": "The log-periodic antenna must stay below VSWR 1.3 on 75 Ω at 450, 600 and 800 MHz."
 },
 {
  "id": "g-corner",
  "group": "Tune the antenna",
  "name": "In front of the corner",
  "note": "Find the distance of the dipole that gives at least 9.4 dBi with the 90° corner."
 },
 {
  "id": "g-helix",
  "group": "Tune the antenna",
  "name": "Enough turns",
  "note": "A satellite link needs at least 10.5 dBi from the helix at 1 GHz."
 },
 {
  "id": "g-patch",
  "group": "Tune the antenna",
  "name": "A patch for Wi-Fi",
  "note": "The patch resonates at the wrong place. Bring it to 2450 MHz on 50 Ω."
 },
 {
  "id": "g-horn",
  "group": "Tune the antenna",
  "name": "The best opening for a short horn",
  "note": "The horn may be only 20 cm long. Reach 20 dBi at 10 GHz."
 },
 {
  "id": "g-dish",
  "group": "Tune the antenna",
  "name": "A clean dish",
  "note": "The 60 cm dish must have side lobes below −26 dB and at least 33 dBi at 10 GHz."
 },
 {
  "id": "f-yagi3-0",
  "group": "Find the faulty part",
  "name": "A Yagi that shines backwards",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "f-yagi3-2",
  "group": "Find the faulty part",
  "name": "A Yagi with too little gain",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "f-yagi4-3",
  "group": "Find the faulty part",
  "name": "A Yagi after a storm",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "f-yagi6-3",
  "group": "Find the faulty part",
  "name": "A six-element Yagi with side lobes",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "f-array-1",
  "group": "Find the faulty part",
  "name": "A phased array, one part silent",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "f-array-3",
  "group": "Find the faulty part",
  "name": "A phased array with a hole in its beam",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "f-broadside-0",
  "group": "Find the faulty part",
  "name": "A broadside array that squints",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "f-broadside-5",
  "group": "Find the faulty part",
  "name": "A broadside array with a leak behind",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "f-collinear-1",
  "group": "Find the faulty part",
  "name": "A mast that shines to the sky",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "f-quad-0",
  "group": "Find the faulty part",
  "name": "A quad without a front",
  "note": "This antenna was built, and one part of it is wrong. You see the measured pattern (red) and the one it should have (dashed). Suspect a part and a fault, and compare."
 },
 {
  "id": "c-guide-wavelength",
  "group": "Find the wrong number",
  "name": "Frequency and guide wavelength",
  "note": "Another student did this measurement. All readings are right except one. Find it."
 },
 {
  "id": "c-guide-wavelengthv",
  "group": "Find the wrong number",
  "name": "Frequency and guide wavelength",
  "note": "Another student did this measurement. All readings are right except one. Find it."
 },
 {
  "id": "c-square-law",
  "group": "Find the wrong number",
  "name": "Law of the crystal detector",
  "note": "Another student did this measurement. All readings are right except one. Find it."
 },
 {
  "id": "c-horn-gain",
  "group": "Find the wrong number",
  "name": "Gain of a horn with two equal antennas",
  "note": "Another student did this measurement. All readings are right except one. Find it."
 },
 {
  "id": "c-polarization",
  "group": "Find the wrong number",
  "name": "Polarization loss",
  "note": "Another student did this measurement. All readings are right except one. Find it."
 },
 {
  "id": "c-divider",
  "group": "Find the wrong number",
  "name": "3 dB power divider in microstrip",
  "note": "Another student did this measurement. All readings are right except one. Find it."
 },
 {
  "id": "c-ring",
  "group": "Find the wrong number",
  "name": "Effective dielectric constant with a ring resonator",
  "note": "Another student did this measurement. All readings are right except one. Find it."
 },
 {
  "id": "c-p-yagi3",
  "group": "Find the wrong number",
  "name": "Radiation pattern of a 3-element Yagi",
  "note": "Another student did this measurement. All readings are right except one. Find it."
 },
 {
  "id": "c-p-resonance",
  "group": "Find the wrong number",
  "name": "Resonance and matching of a dipole",
  "note": "Another student did this measurement. All readings are right except one. Find it."
 },
 {
  "id": "d-slotted",
  "group": "Read the scale",
  "name": "Read the vernier of a slotted line, 0.1 mm",
  "note": "Read the vernier of the slotted line. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-dial",
  "group": "Read the scale",
  "name": "Read a fine vernier, 0.01 mm",
  "note": "Read the fine vernier. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-micro",
  "group": "Read the scale",
  "name": "Read a microammeter",
  "note": "Read the microammeter. Five right answers in a row finish the exercise."
 }
];
