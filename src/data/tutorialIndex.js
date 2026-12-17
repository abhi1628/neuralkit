// src/data/tutorialIndex.js — every tutorial series with its landing text and full parts.
// Used by the build-time prerender (scripts/prerender.js) so each chapter ships as a real HTML page.
// Order of `parts` follows the series file. Add a new chapter here and it is prerendered + in the sitemap.

import mlFoundationsSeries from "../posts/ml-foundations-series";
import mlFoundationsLanding from "../posts/ml-foundations-landing";
import mlFoundationsP1 from "../posts/ml-foundations-part-1";
import mlFoundationsP2 from "../posts/ml-foundations-part-2";
import mlFoundationsP3 from "../posts/ml-foundations-part-3";
import mlFoundationsP4 from "../posts/ml-foundations-part-4";
import pythonUnlockedSeries from "../posts/python-unlocked-series";
import pythonUnlockedLanding from "../posts/python-unlocked-landing";
import pythonUnlockedP1 from "../posts/python-unlocked-part-1";
import pythonUnlockedP2 from "../posts/python-unlocked-part-2";
import pythonUnlockedP3 from "../posts/python-unlocked-part-3";
import pythonUnlockedP4 from "../posts/python-unlocked-part-4";
import pythonUnlockedP5 from "../posts/python-unlocked-part-5";
import pythonUnlockedP6 from "../posts/python-unlocked-part-6";
import pythonUnlockedP7 from "../posts/python-unlocked-part-7";
import pythonUnlockedP8 from "../posts/python-unlocked-part-8";
import pythonUnlockedP9 from "../posts/python-unlocked-part-9";
import pythonUnlockedP10 from "../posts/python-unlocked-part-10";
import pythonUnlockedP11 from "../posts/python-unlocked-part-11";
import pythonUnlockedP12 from "../posts/python-unlocked-part-12";
import pythonUnlockedP13 from "../posts/python-unlocked-part-13";
import pythonUnlockedP14 from "../posts/python-unlocked-part-14";
import pythonUnlockedP15 from "../posts/python-unlocked-part-15";
import pythonUnlockedP16 from "../posts/python-unlocked-part-16";
import pythonUnlockedP17 from "../posts/python-unlocked-part-17";
import pythonUnlockedP18 from "../posts/python-unlocked-part-18";
import pythonUnlockedP19 from "../posts/python-unlocked-part-19";
import pythonUnlockedP20 from "../posts/python-unlocked-part-20";
import pythonUnlockedP21 from "../posts/python-unlocked-part-21";
import pythonUnlockedP22 from "../posts/python-unlocked-part-22";
import pythonUnlockedP23 from "../posts/python-unlocked-part-23";
import pythonUnlockedP24 from "../posts/python-unlocked-part-24";
import pythonUnlockedP25 from "../posts/python-unlocked-part-25";
import pythonUnlockedP26 from "../posts/python-unlocked-part-26";
import pythonUnlockedP27 from "../posts/python-unlocked-part-27";
import pythonUnlockedP28 from "../posts/python-unlocked-part-28";
import pythonUnlockedP29 from "../posts/python-unlocked-part-29";
import pythonUnlockedP30 from "../posts/python-unlocked-part-30";
import oopCppMasterySeries from "../posts/oop-cpp-mastery-series";
import oopCppMasteryLanding from "../posts/oop-cpp-mastery-landing";
import oopCppMasteryP1 from "../posts/oop-cpp-mastery-part-1";
import oopCppMasteryP2 from "../posts/oop-cpp-mastery-part-2";
import oopCppMasteryP3 from "../posts/oop-cpp-mastery-part-3";
import oopCppMasteryP4 from "../posts/oop-cpp-mastery-part-4";
import oopCppMasteryP5 from "../posts/oop-cpp-mastery-part-5";
import oopCppMasteryP6 from "../posts/oop-cpp-mastery-part-6";
import mlExamMasterySeries from "../posts/ml-exam-mastery-series";
import mlExamMasteryLanding from "../posts/ml-exam-mastery-landing";
import mlExamMasteryP1 from "../posts/ml-exam-mastery-part-1";
import mlExamMasteryP2 from "../posts/ml-exam-mastery-part-2";
import mlExamMasteryP3 from "../posts/ml-exam-mastery-part-3";
import mlExamMasteryP4 from "../posts/ml-exam-mastery-part-4";
import mlExamMasteryP5 from "../posts/ml-exam-mastery-part-5";

export const TUTORIAL_SERIES = [
  { series: mlFoundationsSeries, landing: mlFoundationsLanding, parts: [mlFoundationsP1, mlFoundationsP2, mlFoundationsP3, mlFoundationsP4] },
  { series: pythonUnlockedSeries, landing: pythonUnlockedLanding, parts: [pythonUnlockedP1, pythonUnlockedP2, pythonUnlockedP3, pythonUnlockedP4, pythonUnlockedP5, pythonUnlockedP6, pythonUnlockedP7, pythonUnlockedP8, pythonUnlockedP9, pythonUnlockedP10, pythonUnlockedP11, pythonUnlockedP12, pythonUnlockedP13, pythonUnlockedP14, pythonUnlockedP15, pythonUnlockedP16, pythonUnlockedP17, pythonUnlockedP18, pythonUnlockedP19, pythonUnlockedP20, pythonUnlockedP21, pythonUnlockedP22, pythonUnlockedP23, pythonUnlockedP24, pythonUnlockedP25, pythonUnlockedP26, pythonUnlockedP27, pythonUnlockedP28, pythonUnlockedP29, pythonUnlockedP30] },
  { series: oopCppMasterySeries, landing: oopCppMasteryLanding, parts: [oopCppMasteryP1, oopCppMasteryP2, oopCppMasteryP3, oopCppMasteryP4, oopCppMasteryP5, oopCppMasteryP6] },
  { series: mlExamMasterySeries, landing: mlExamMasteryLanding, parts: [mlExamMasteryP1, mlExamMasteryP2, mlExamMasteryP3, mlExamMasteryP4, mlExamMasteryP5] },
];
