/* Volume 2 · Lesson 4.2 — Solve Equations Using the Distributive Property
   Every question and number below is taken from the book pages. */
var E = {
  lesson: "Volume 2 · Lesson 4.2",
  title: "Solve Equations Using the Distributive Property",
  essential: "How can the distributive property help us solve real-life problems that involve groups and total costs?",
  objectives: [
    "Apply the distributive property to remove parentheses in equations.",
    "Solve two-step equations that include the distributive property.",
    "Check the solution by substituting it back into the original equation."
  ],
  vocab: [
    { w: "Distributive property", d: "Multiply the number outside the parentheses by every term inside.", eg: "3(2x − 5) = 6x − 15" },
    { w: "Variable", d: "A letter that stands for the unknown value.", eg: "the x in 3(2x − 5) = 45" },
    { w: "Term", d: "A part of the expression, added or subtracted.", eg: "6x and −15 are two terms" },
    { w: "Group", d: "One bundle, box or package, written inside the parentheses.", eg: "one group: 2x − 5" },
    { w: "Coefficient", d: "The number multiplying the variable.", eg: "the 6 in 6x after distributing" }
  ],
  concepts: []
};
E.concepts.push({
  id: "write", title: "Writing Equations Using the Distributive Property",
  blurb: "Concept 1 · one group inside the parentheses, then the number of groups",
  idea: "When a situation repeats the same group again and again, write one group inside parentheses and multiply by the number of groups. One group holds the items and its own fee or discount, and the total goes after the equal sign.",
  rules: [
    { name: "Step 1 · name the unknown", text: "A variable represents the unknown value: let x be the price of one item." },
    { name: "Step 2 · one group", text: "Write an expression inside parentheses to show one group: 3x + 12 for three items and a 12-riyal fee." },
    { name: "Step 3 · number of groups", text: "Multiply the expression by the number of groups: 2(3x + 12) for two coffee sets." },
    { name: "Step 4 · fees and discounts", text: "Add or subtract fees or discounts inside the parentheses, because each group pays them." },
    { name: "Step 5 · the total", text: "Write the total after the equal sign: 2(3x + 12) = 120." }
  ],
  examples: [
    { title: "Example 1", prompt: "A customer buys 2 Saudi coffee sets. Each set includes 3 items and has a service fee of 12 Saudi riyals. The total cost is 120 Saudi riyals. Write an equation.",
      steps: ["Let x represent the price of one item.", "Write one group: 3x + 12", "Multiply by number of groups: 2(3x + 12)", "Write the equation: 2(3x + 12) = 120"],
      why: "The service fee belongs to each set, so it stays inside the parentheses and is multiplied by 2 as well." },
    { title: "Example 2", prompt: "A customer buys 3 bundles. Each bundle includes 2 items and a discount of 5 Saudi riyals. The total cost is 45 Saudi riyals. Write an equation.",
      steps: ["Let x represent the price of one item.", "Write one group: 2x − 5", "Multiply by number of groups: 3(2x − 5)", "Write the equation: 3(2x − 5) = 45"],
      why: "The discount is taken off every bundle, so it is subtracted inside the group and then multiplied by 3." },
    { title: "Example 3", prompt: "A customer buys 2 packages. Each package includes 4 items that cost 0.5x Saudi riyals each, and a fee of 3 Saudi riyals. The total is 30 Saudi riyals. Write an equation.",
      steps: ["Multiply inside the group: 4(0.5x) = 2x", "Write one group: 2x + 3", "Multiply by number of groups: 2(2x + 3)", "Write the equation: 2(2x + 3) = 30"],
      why: "4 items at 0.5x each make 2x, so one package is 2x + 3 and two packages are 2(2x + 3)." }
  ],
  questions: [
    { src: "Give It a Go · Q1", type: "mc", prompt: "A customer buys 2 bundles. Each bundle includes 5 items and a fee of 6 Saudi riyals. The total cost is 56 Saudi riyals. Write an equation to represent this situation.",
      options: ["2(5x + 6) = 56", "2(5x − 6) = 56", "5(2x + 6) = 56", "2(5x) + 6 = 56"], ans: 0,
      steps: ["One bundle: 5x + 6", "Two bundles: 2(5x + 6)", "Total 56: 2(5x + 6) = 56"],
      why: "The fee is inside the group, so both the items and the fee are multiplied by 2. 2(5x) + 6 would pay the fee only once." },
    { src: "Give It a Go · Q2", type: "mc", prompt: "A customer buys 4 bundles. Each bundle includes 2 items and a discount of 3 Saudi riyals. The total cost is 52 Saudi riyals. Write an equation to represent this situation.",
      options: ["4(2x + 3) = 52", "4(2x − 3) = 52", "2(4x − 3) = 52", "4(2x) − 3 = 52"], ans: 1,
      steps: ["One bundle: 2x − 3", "Four bundles: 4(2x − 3)", "Total 52: 4(2x − 3) = 52"],
      why: "A discount is subtracted inside the group; the 4 belongs to the number of bundles, not to the items." },
    { src: "Extra practice", type: "mc", prompt: "A customer buys 3 bundles. Each bundle includes 4 items and a fee of 5 Saudi riyals. The total cost is 75 Saudi riyals. Write an equation.",
      options: ["3(4x + 5) = 75", "3(4x − 5) = 75", "4(3x + 5) = 75", "3(4x) + 5 = 75"], ans: 0,
      steps: ["One bundle: 4x + 5", "Three bundles: 3(4x + 5)", "Total 75: 3(4x + 5) = 75"],
      why: "Number of items inside, number of bundles outside, fee inside with the items." },
    { src: "Extra practice", type: "mc", prompt: "A customer buys 2 boxes. Each box includes 6 items and a discount of 2 Saudi riyals. The total cost is 40 Saudi riyals. Write an equation.",
      options: ["2(6x + 2) = 40", "2(6x − 2) = 40", "6(2x − 2) = 40", "2(6x) − 2 = 40"], ans: 1,
      steps: ["One box: 6x − 2", "Two boxes: 2(6x − 2)", "Total 40: 2(6x − 2) = 40"],
      why: "The discount applies to every box, so it sits inside the parentheses." },
    { src: "Extra practice", type: "mc", prompt: "A customer buys 5 packages. Each package includes 3 items and a fee of 7 Saudi riyals. The total cost is 110 Saudi riyals. Write an equation.",
      options: ["5(3x + 7) = 110", "3(5x + 7) = 110", "5(3x) + 7 = 110", "5(3x − 7) = 110"], ans: 0,
      steps: ["One package: 3x + 7", "Five packages: 5(3x + 7)", "Total 110: 5(3x + 7) = 110"],
      why: "One group is 3x + 7, and there are five identical groups." }
  ]
});
E.concepts.push({
  id: "solve", title: "Solving Equations Using the Distributive Property",
  blurb: "Concept 2 · distribute first, then undo the two operations",
  idea: "To solve an equation with parentheses, first use the distributive property to remove them, then solve step by step: remove the constant term and divide by the coefficient. Check the answer by substituting it into the original equation, parentheses and all.",
  rules: [
    { name: "Distribute", text: "Multiply the number outside by every term inside: 2(3x + 4) = 6x + 8. Multiply both terms, not only the first one." },
    { name: "Simplify", text: "Combine like terms if the expanded expression has any: 6x + 2x + 8 becomes 8x + 8." },
    { name: "Undo the constant", text: "Add or subtract to remove the constant term: 6x + 8 = 40 becomes 6x = 32." },
    { name: "Isolate the variable", text: "Multiply or divide on both sides: x = 32 ÷ 6 = 16/3." },
    { name: "Check", text: "Substitute the value into the original equation with the parentheses: 2(3 · 16/3 + 4) = 2(20) = 40 ✔" }
  ],
  examples: [
    { title: "Example 1", prompt: "Solve: 2(3x + 4) = 40",
      steps: ["Distribute: 6x + 8 = 40", "Subtract 8 from both sides: 6x = 32", "Divide both sides by 6: x = 32/6 = 16/3"],
      why: "Distributing first turns the equation into the two-step form you already know.",
      check: "Check: 2(3 · 16/3 + 4) = 2(16 + 4) = 2(20) = 40 ✔" },
    { title: "Example 2", prompt: "Solve: 3(2x − 5) = 45",
      steps: ["Distribute: 6x − 15 = 45", "Add 15 to both sides: 6x = 60", "Divide both sides by 6: x = 10"],
      why: "The inside term is subtracted, so distributing gives −15, and adding 15 undoes it.",
      check: "Check: 3(2(10) − 5) = 3(20 − 5) = 3(15) = 45 ✔" },
    { title: "Example 3", prompt: "Solve: 2(2x + 3) = 30",
      steps: ["Distribute: 4x + 6 = 30", "Subtract 6 from both sides: 4x = 24", "Divide both sides by 4: x = 6"],
      why: "2 × 2x = 4x and 2 × 3 = 6. Both terms inside are multiplied by 2.",
      check: "Check: 2(2(6) + 3) = 2(12 + 3) = 2(15) = 30 ✔" }
  ],
  questions: [
    { src: "Give It a Go · Q1", type: "num", prompt: "Solve the equation 2(4x + 5) = 50.", ans: 5,
      steps: ["Distribute: 8x + 10 = 50", "Subtract 10 from both sides: 8x = 40", "Divide both sides by 8: x = 5"],
      why: "Multiply both terms inside by 2 before undoing anything.", check: "Check: 2(4(5) + 5) = 2(20 + 5) = 2(25) = 50 ✔" },
    { src: "Extra practice", type: "num", prompt: "Solve the equation 3(2x + 4) = 36.", ans: 4,
      steps: ["Distribute: 6x + 12 = 36", "Subtract 12 from both sides: 6x = 24", "Divide both sides by 6: x = 4"],
      why: "3 × 2x = 6x and 3 × 4 = 12, then the two-step steps follow.", check: "Check: 3(2(4) + 4) = 3(8 + 4) = 3(12) = 36 ✔" },
    { src: "Extra practice", type: "num", prompt: "Solve the equation 5(2x − 3) = 25.", ans: 4,
      steps: ["Distribute: 10x − 15 = 25", "Add 15 to both sides: 10x = 40", "Divide both sides by 10: x = 4"],
      why: "5 × (−3) = −15, so the constant is negative and is undone by adding.", check: "Check: 5(2(4) − 3) = 5(8 − 3) = 5(5) = 25 ✔" },
    { src: "Extra practice", type: "num", prompt: "Solve the equation 2(3x − 4) = 22.", ans: 5,
      steps: ["Distribute: 6x − 8 = 22", "Add 8 to both sides: 6x = 30", "Divide both sides by 6: x = 5"],
      why: "Distribute first, then undo the −8, then divide by 6.", check: "Check: 2(3(5) − 4) = 2(15 − 4) = 2(11) = 22 ✔" }
  ]
});
E.concepts.push({
  id: "revisit", title: "Activate Your Mind — Revisited",
  blurb: "Concept 3 · back to the ticket situation from the start",
  idea: "Now that you have learned how to solve equations using the distributive property, let's return to the situation from the beginning of the lesson. Two groups of three tickets and a 5-riyal fee cost 41 riyals. Let x be the price of one ticket: 2(3x + 5) = 41.",
  rules: [
    { name: "The equation", text: "2(3x + 5) = 41: two groups, each with three tickets at x riyals and a 5-riyal fee." },
    { name: "Distribute", text: "2(3x + 5) = 6x + 10, so the equation becomes 6x + 10 = 41." },
    { name: "Solve", text: "Subtract 10 from both sides: 6x = 31. Divide both sides by 6: x = 31/6, so x ≈ 5.17." },
    { name: "Answer in words", text: "The price of one ticket is 31/6 Saudi riyals, or about ﷼5.17 to the nearest hundredth." }
  ],
  examples: [
    { title: "Worked example", prompt: "Let x be the price of one ticket. Write the equation 2(3x + 5) = 41 and solve it.",
      steps: ["Write the equation: 2(3x + 5) = 41", "Use the distributive property: 6x + 10 = 41", "Subtract 10 from both sides: 6x = 31", "Divide both sides by 6: x = 31/6, so x = 5.17 (to the nearest hundredth)", "The price of one ticket is 31/6 Saudi riyals, or about ﷼5.17."],
      why: "The answer is not a whole number this time, so the exact fraction 31/6 is the real answer and 5.17 is its rounded form.",
      check: "Check: 2(3 × 5.17 + 5) ≈ 2(15.5 + 5) = 2(20.5) = 41 ✔" }
  ],
  questions: [
    { src: "Concept 3", type: "mc", prompt: "In the equation 2(3x + 5) = 41, what do you get after using the distributive property?",
      options: ["6x + 5 = 41", "6x + 10 = 41", "3x + 10 = 41", "6x + 15 = 41"], ans: 1,
      steps: ["Multiply the 2 by both terms inside: 2 × 3x = 6x and 2 × 5 = 10.", "So 2(3x + 5) = 6x + 10."],
      why: "The most common mistake is multiplying only the first term: 6x + 5 forgets to double the 5." },
    { src: "Concept 3", type: "mc", prompt: "What is the solution of 2(3x + 5) = 41?",
      options: ["x = 31/6, about 5.17", "x = 31/10 = 3.1", "x = 41/6, about 6.83", "x = 5"], ans: 0,
      steps: ["6x + 10 = 41", "Subtract 10: 6x = 31", "Divide by 6: x = 31/6 ≈ 5.17"],
      why: "31 divided by 6 is 5.166…, so 5.17 to the nearest hundredth. It is not a whole number." },
    { src: "Extra practice", type: "num", prompt: "Solve the equation 2(4x + 5) = 42.", ans: 4,
      steps: ["Distribute: 8x + 10 = 42", "Subtract 10 from both sides: 8x = 32", "Divide both sides by 8: x = 4"],
      why: "Same pattern as the lesson: distribute, remove the constant, divide.", check: "Check: 2(4(4) + 5) = 2(16 + 5) = 2(21) = 42 ✔" }
  ]
});
E.concepts.push({
  id: "mcq1", title: "Independent Practice · Multiple Choice",
  blurb: "Brandon, Olivia, Adam and Sara: the first step, and the equation",
  idea: "These four questions test one idea: what the distributive property does to an equation. Distributing means multiplying every term inside the parentheses by the number outside, so 3(2x − 5) becomes 6x − 15, not 6x − 5.",
  rules: [
    { name: "Multiply every term", text: "3(2x − 5): 3 × 2x = 6x and 3 × (−5) = −15, so 6x − 15." },
    { name: "Watch the sign", text: "A negative number outside changes the sign of every term inside: −4(3x + 2) = −12x − 8." },
    { name: "A group is one unit", text: "In a situation, one bundle or box is the group inside the parentheses, and the number of groups multiplies the whole group." }
  ],
  examples: [
    { title: "Example · the next step", prompt: "Brandon is solving 2(3x + 4) = 32. Which step should he do next?",
      steps: ["The parentheses must go first.", "Multiply the 2 by both terms inside: 2 × 3x = 6x and 2 × 4 = 8.", "The next step is 6x + 8 = 32."],
      why: "6x + 4 = 32 only doubles the x term; 2x + 8 = 32 halves the x term instead of doubling it." },
    { title: "Example · the situation", prompt: "Adam buys 2 bundles. Each bundle has 4 items and a fee of ﷼3. The total is ﷼30. Which equation represents the situation?",
      steps: ["One bundle: 4x + 3", "Two bundles: 2(4x + 3)", "Total 30: 2(4x + 3) = 30"],
      why: "The fee is part of each bundle, so it goes inside the parentheses." }
  ],
  questions: [
    { src: "Independent Practice · 1", type: "mc", prompt: "Brandon is solving the equation 2(3x + 4) = 32. Which step should he do next?",
      options: ["3x + 4 = 32", "6x + 4 = 32", "6x + 8 = 32", "2x + 8 = 32"], ans: 2,
      steps: ["Use the distributive property: multiply 2 by both terms inside.", "2 × 3x = 6x and 2 × 4 = 8.", "So the next step is 6x + 8 = 32."],
      why: "Only 6x + 8 = 32 doubles both terms. The others leave one term unchanged or halve it." },
    { src: "Independent Practice · 2", type: "mc", prompt: "Olivia is solving the equation 3(2x − 5) = 21. After using the distributive property, which equation should she get?",
      options: ["6x − 5 = 21", "6x − 15 = 21", "5x − 6 = 21", "6x + 15 = 21"], ans: 1,
      steps: ["3 × 2x = 6x", "3 × (−5) = −15", "So 6x − 15 = 21."],
      why: "Both terms are multiplied by 3, and the minus sign stays with the 5." },
    { src: "Independent Practice · 3", type: "mc", prompt: "Adam is modelling this situation: he buys 2 bundles. Each bundle has 4 items and a fee of ﷼3. The total cost is ﷼30. Which equation correctly represents the situation?",
      options: ["2(4x + 3) = 30", "4(2x + 3) = 30", "2(4x) + 3 = 30", "4x + 3 = 30"], ans: 0,
      steps: ["One bundle: 4 items at x riyals plus the 3-riyal fee: 4x + 3.", "Two bundles: 2(4x + 3).", "Total 30: 2(4x + 3) = 30."],
      why: "The 2 counts bundles and the 4 counts items; swapping them, or paying the fee once, gives the wrong equation." },
    { src: "Independent Practice · 4", type: "mc", prompt: "Sara is solving the equation 2(2x + 3) = 18 and finds x = 3. Which step shows that she correctly used the distributive property?",
      options: ["2x + 3 = 18", "4x + 3 = 18", "4x + 6 = 18", "2x + 6 = 18"], ans: 2,
      steps: ["2 × 2x = 4x", "2 × 3 = 6", "So the distributed equation is 4x + 6 = 18, which gives x = 3."],
      why: "Check: 4(3) + 6 = 12 + 6 = 18, so her answer works only with the correctly distributed equation." },
    { src: "Extra practice", type: "mc", prompt: "After using the distributive property, what does 3(2x + 5) = 33 become?",
      options: ["6x + 5 = 33", "6x + 15 = 33", "6x + 8 = 33", "3x + 15 = 33"], ans: 1,
      steps: ["3 × 2x = 6x", "3 × 5 = 15", "So 6x + 15 = 33."],
      why: "Every term inside is multiplied by 3, including the constant." },
    { src: "Extra practice", type: "mc", prompt: "Which equation represents: a customer buys 4 boxes, each box has 5 items costing x riyals each and a fee of ﷼2, and the total is ﷼88?",
      options: ["4(5x + 2) = 88", "5(4x + 2) = 88", "4(5x) + 2 = 88", "4(5x − 2) = 88"], ans: 0,
      steps: ["One box: 5x + 2", "Four boxes: 4(5x + 2)", "Total 88: 4(5x + 2) = 88"],
      why: "The 4 counts the boxes and the 5 counts the items in each box." }
  ]
});
E.concepts.push({
  id: "mcq2", title: "Multiple-Choice Practice · set 2",
  blurb: "Equivalent expressions, and reading a solution back to a situation",
  idea: "This set mixes three skills: expanding an expression, solving an equation after expanding, and recognising which real-life situation an equation describes. Expanding and factoring are opposites, and solving is the same two steps as before once the parentheses are gone.",
  rules: [
    { name: "Expand", text: "3(4x + 7) = 12x + 21. Multiply both terms; the numbers add, they do not multiply." },
    { name: "Solve after expanding", text: "5(2x − 3) = 25 → 10x − 15 = 25 → 10x = 40 → x = 4." },
    { name: "Read it backwards", text: "3(2x + 5) = 45 means 3 groups, each with 2 items at x riyals and a fee of 5." }
  ],
  examples: [
    { title: "Example · fractional outside", prompt: "Solve 1/2(8x − 6) = 9.",
      steps: ["Distribute: 1/2 × 8x = 4x and 1/2 × (−6) = −3, so 4x − 3 = 9", "Add 3 to both sides: 4x = 12", "Divide both sides by 4: x = 3"],
      why: "A fraction outside multiplies every term too: half of 8x is 4x and half of −6 is −3.",
      check: "Check: 1/2(8(3) − 6) = 1/2(24 − 6) = 1/2(18) = 9 ✔" }
  ],
  questions: [
    { src: "Multiple-Choice Practice · 1", type: "mc", prompt: "Which expression is equivalent to 3(4x + 7) after applying the distributive property?",
      options: ["12x + 7", "12x + 21", "7x + 12", "4x + 21"], ans: 1,
      steps: ["3 × 4x = 12x", "3 × 7 = 21", "So 12x + 21."],
      why: "12x + 7 multiplies only the x term, and 7x + 12 adds instead of multiplying." },
    { src: "Multiple-Choice Practice · 2", type: "mc", prompt: "Solve the equation 5(2x − 3) = 25.",
      options: ["x = 4", "x = 5", "x = 3", "x = 2"], ans: 0,
      steps: ["Distribute: 10x − 15 = 25", "Add 15 to both sides: 10x = 40", "Divide both sides by 10: x = 4"],
      why: "Check: 5(2(4) − 3) = 5(8 − 3) = 5(5) = 25 ✔" },
    { src: "Multiple-Choice Practice · 3", type: "mc", prompt: "Which equation is equivalent to −4(3x + 2) = 20 after applying the distributive property?",
      options: ["−12x + 2 = 20", "−12x − 8 = 20", "−7x − 8 = 20", "−12x + 8 = 20"], ans: 1,
      steps: ["−4 × 3x = −12x", "−4 × 2 = −8", "So −12x − 8 = 20."],
      why: "A negative number outside makes both terms negative: −4 × +2 is −8." },
    { src: "Multiple-Choice Practice · 4", type: "mc", prompt: "Solve the equation 1/2(8x − 6) = 9.",
      options: ["x = 2", "x = 4", "x = 3", "x = 5"], ans: 2,
      steps: ["Distribute: 4x − 3 = 9", "Add 3 to both sides: 4x = 12", "Divide both sides by 4: x = 3"],
      why: "Check: 1/2(8(3) − 6) = 1/2(18) = 9 ✔" },
    { src: "Multiple-Choice Practice · 5", type: "mc", prompt: "Which situation matches the equation 3(2x + 5) = 45?",
      options: ["3 groups, each with 2 items costing x and a fee of 5", "2 groups, each with 3 items costing x and a fee of 5", "3 items cost x and a fee of 10", "5 groups of 2 items costing x"], ans: 0,
      steps: ["The 3 outside is the number of groups.", "Inside, 2x + 5 is one group: 2 items at x riyals and a 5-riyal fee.", "So: 3 groups of 2 items with a fee of 5 each."],
      why: "Reading the outside number as the groups and the inside as one group is the key to matching equations with situations." }
  ]
});
E.concepts.push({
  id: "solve56", title: "Solve · 5 and 6",
  blurb: "Negative groups, fractions outside, and decimals",
  idea: "These equations put harder numbers in front of the parentheses: negative groups, a fraction outside, and decimals inside. The steps never change: distribute, remove the constant, divide by the coefficient, then check.",
  rules: [
    { name: "Negative group", text: "−2(3x − 5) = −6x + 10. A negative outside flips both signs inside." },
    { name: "Fraction outside", text: "4(x − 1/2) = 4x − 2. Multiply each term by 4, including the fraction." },
    { name: "Fraction answer", text: "2/3(9x − 3) = 12 gives 6x − 2 = 12, so 6x = 14 and x = 14/6 = 7/3 ≈ 2.33." },
    { name: "Negative answer", text: "−3(5x − 6) = 27 gives −15x + 18 = 27, so −15x = 9 and x = −0.6." }
  ],
  examples: [
    { title: "Worked example · negative group", prompt: "Solve −2(3x − 5) = 28.",
      steps: ["Distribute: −6x + 10 = 28", "Subtract 10 from both sides: −6x = 18", "Divide both sides by −6: x = −3"],
      why: "Both terms change sign when the group is multiplied by −2.",
      check: "Check: −2(3(−3) − 5) = −2(−9 − 5) = −2(−14) = 28 ✔" },
    { title: "Worked example · fraction outside", prompt: "Solve 4(x − 1/2) = −12.",
      steps: ["Distribute: 4x − 2 = −12", "Add 2 to both sides: 4x = −10", "Divide both sides by 4: x = −2.5"],
      why: "4 × 1/2 = 2, so the constant is −2 and the answer is a decimal.",
      check: "Check: 4(−2.5 − 0.5) = 4(−3) = −12 ✔" },
    { title: "Worked example · fraction inside", prompt: "Solve −8(1/2 x − 5) = 24.",
      steps: ["Distribute: −4x + 40 = 24", "Subtract 40 from both sides: −4x = −16", "Divide both sides by −4: x = 4"],
      why: "−8 × 1/2 = −4 and −8 × (−5) = +40, so the signs change inside.",
      check: "Check: −8(1/2(4) − 5) = −8(2 − 5) = −8(−3) = 24 ✔" }
  ],
  questions: [
    { src: "Solve · 5a", type: "num", prompt: "Solve each equation. Check your solution: −2(3x − 5) = 28", ans: -3,
      steps: ["Distribute: −6x + 10 = 28", "Subtract 10 from both sides: −6x = 18", "Divide both sides by −6: x = −3"],
      why: "A positive divided by a negative gives a negative answer.", check: "Check: −2(3(−3) − 5) = −2(−14) = 28 ✔" },
    { src: "Solve · 5b", type: "num", prompt: "Solve each equation. Check your solution: 4(x − 1/2) = −12", ans: -2.5,
      steps: ["Distribute: 4x − 2 = −12", "Add 2 to both sides: 4x = −10", "Divide both sides by 4: x = −2.5"],
      why: "4 × 1/2 = 2, so the constant term is 2 and the answer is negative.", check: "Check: 4(−2.5 − 0.5) = 4(−3) = −12 ✔" },
    { src: "Solve · 6a", type: "num", prompt: "Solve each of the following questions. Check your answer: 7(2x + 4) = 70", ans: 3,
      steps: ["Distribute: 14x + 28 = 70", "Subtract 28 from both sides: 14x = 42", "Divide both sides by 14: x = 3"],
      why: "7 × 2x = 14x and 7 × 4 = 28.", check: "Check: 7(2(3) + 4) = 7(6 + 4) = 7(10) = 70 ✔" },
    { src: "Solve · 6b", type: "num", prompt: "Solve each of the following questions. Check your answer: −3(5x − 6) = 27", ans: -0.6,
      steps: ["Distribute: −15x + 18 = 27", "Subtract 18 from both sides: −15x = 9", "Divide both sides by −15: x = −0.6"],
      why: "9 ÷ −15 = −0.6. The answer is between −1 and 0.", check: "Check: −3(5(−0.6) − 6) = −3(−3 − 6) = −3(−9) = 27 ✔" },
    { src: "Solve · 6c", type: "num", prompt: "Solve each of the following questions. Check your answer: 4(x + 3/4) = 19", ans: 4,
      steps: ["Distribute: 4x + 3 = 19", "Subtract 3 from both sides: 4x = 16", "Divide both sides by 4: x = 4"],
      why: "4 × 3/4 = 3, so the constant term is a whole number.", check: "Check: 4(4 + 0.75) = 4(4.75) = 19 ✔" },
    { src: "Solve · 6d", type: "num", prompt: "Solve each of the following questions. Check your answer: −6(2x + 1) = 30", ans: -3,
      steps: ["Distribute: −12x − 6 = 30", "Add 6 to both sides: −12x = 36", "Divide both sides by −12: x = −3"],
      why: "−6 × 2x = −12x and −6 × 1 = −6. Both terms are negative.", check: "Check: −6(2(−3) + 1) = −6(−6 + 1) = −6(−5) = 30 ✔" },
    { src: "Solve · 6e", type: "num", prompt: "Solve each of the following questions. Check your answer: 2/3(9x − 3) = 12", ans: 2.333333, tol: 0.006,
      steps: ["Distribute: 6x − 2 = 12", "Add 2 to both sides: 6x = 14", "Divide both sides by 6: x = 14/6 = 7/3 ≈ 2.33"],
      why: "The answer is a fraction, so 2.33 is the rounded form of 7/3.", check: "Check: 2/3(9 × 2.33 − 3) ≈ 2/3(21 − 3) = 2/3(18) = 12 ✔" },
    { src: "Solve · 6f", type: "num", prompt: "Solve each of the following questions. Check your answer: 5(1.2x + 2) = 16", ans: 1,
      steps: ["Distribute: 6x + 10 = 16", "Subtract 10 from both sides: 6x = 6", "Divide both sides by 6: x = 1"],
      why: "5 × 1.2x = 6x, because 5 × 1.2 = 6.", check: "Check: 5(1.2(1) + 2) = 5(3.2) = 16 ✔" },
    { src: "Solve · 6g", type: "num", prompt: "Solve each of the following questions. Check your answer: −8(1/2 x − 5) = 24", ans: 4,
      steps: ["Distribute: −4x + 40 = 24", "Subtract 40 from both sides: −4x = −16", "Divide both sides by −4: x = 4"],
      why: "−8 × 1/2 = −4 and −8 × (−5) = +40.", check: "Check: −8(1/2(4) − 5) = −8(−3) = 24 ✔" }
  ]
});
E.concepts.push({
  id: "word", title: "Word problems · 7 to 12",
  blurb: "Cupcakes, packages, notebooks, a mistake to fix, and a situation to write",
  idea: "These questions use the same equation in a real shop: a group with items and a fee, repeated several times. Write the group first, multiply by the number of groups, then solve. Two of them ask you to judge someone else's work or invent a situation of your own.",
  rules: [
    { name: "Write before you solve", text: "Name the group (items plus fee or discount), multiply by the number of groups, and put the total after the equal sign." },
    { name: "Negative groups", text: "−6(3x − 2) = 60: distribute to −18x + 12 = 60, so −18x = 48 and x = −8/3 ≈ −2.67." },
    { name: "Spot the mistake", text: "In 3(4x + 5) = 51, writing 12x + 5 = 51 forgets to multiply the 5 by 3. It should be 12x + 15 = 51, so x = 3." },
    { name: "Explain your answer", text: "A number alone does not answer a word problem; say what it is: the price of one cupcake, one notebook, one item." }
  ],
  examples: [
    { title: "Worked example · cupcakes", prompt: "A bakery sells boxes of cupcakes. Each box contains 6 cupcakes, and each box has a packaging fee of ﷼4. A customer buys 3 boxes and pays ﷼66. Write the equation and solve for the price of one cupcake.",
      steps: ["One box: 6x + 4", "Three boxes: 3(6x + 4) = 66", "Distribute: 18x + 12 = 66", "Subtract 12: 18x = 54", "Divide by 18: x = 3, so one cupcake costs ﷼3."],
      why: "The packaging fee is paid on every box, so it is inside the group.",
      check: "Check: 3(6(3) + 4) = 3(18 + 4) = 3(22) = 66 ✔" },
    { title: "Worked example · Amir's mistake", prompt: "Amir solves 3(4x + 5) = 51. Step 1: 12x + 5 = 51. Step 2: 12x = 46. Step 3: x = 46/12. Identify the mistake and correct it.",
      steps: ["The mistake is in Step 1: 3 × 4x = 12x is right, but 3 × 5 must also be done, and it was left as 5.", "Correct Step 1: 12x + 15 = 51", "Correct Step 2: 12x = 36", "Correct Step 3: x = 3"],
      why: "The distributive property multiplies every term inside the parentheses, not only the first one.",
      check: "Check: 3(4(3) + 5) = 3(12 + 5) = 3(17) = 51 ✔" }
  ],
  questions: [
    { src: "Word problems · 7a", type: "mc", prompt: "A bakery sells boxes of cupcakes. Each box contains 6 cupcakes, and each box has a packaging fee of ﷼4. A customer buys 3 boxes and pays ﷼66. Write the equation to represent the situation.",
      options: ["3(6x + 4) = 66", "3(6x − 4) = 66", "6(3x + 4) = 66", "3(6x) + 4 = 66"], ans: 0,
      steps: ["One box: 6 cupcakes at x riyals plus the 4-riyal packaging fee: 6x + 4.", "Three boxes: 3(6x + 4).", "Total 66: 3(6x + 4) = 66."],
      why: "The fee is charged per box, so it is inside the parentheses and multiplied by 3." },
    { src: "Word problems · 7b", type: "num", prompt: "A bakery sells boxes of cupcakes. Each box contains 6 cupcakes, and each box has a packaging fee of ﷼4. A customer buys 3 boxes and pays ﷼66. Solve for the price of one cupcake.",
      ans: 3, steps: ["3(6x + 4) = 66", "Distribute: 18x + 12 = 66", "Subtract 12 from both sides: 18x = 54", "Divide both sides by 18: x = 3, so one cupcake costs ﷼3."],
      why: "The answer is the price of one cupcake, so it is the value of x.", check: "Check: 3(6(3) + 4) = 3(22) = 66 ✔" },
    { src: "Word problems · 8a", type: "mc", prompt: "A delivery service sells packages. Each package includes 5 items costing x Saudi riyals each and a service fee of 6 Saudi riyals. A customer buys 2 packages and pays 82 Saudi riyals. Write the equation to represent the situation.",
      options: ["2(5x + 6) = 82", "5(2x + 6) = 82", "2(5x) + 6 = 82", "2(5x − 6) = 82"], ans: 0,
      steps: ["One package: 5x + 6", "Two packages: 2(5x + 6)", "Total 82: 2(5x + 6) = 82"],
      why: "The 2 counts packages and the 5 counts items; the service fee belongs to each package." },
    { src: "Word problems · 8b", type: "num", prompt: "A delivery service sells packages. Each package includes 5 items costing x Saudi riyals each and a service fee of 6 Saudi riyals. A customer buys 2 packages and pays 82 Saudi riyals. Solve the equation.",
      ans: 7, steps: ["2(5x + 6) = 82", "Distribute: 10x + 12 = 82", "Subtract 12 from both sides: 10x = 70", "Divide both sides by 10: x = 7"],
      why: "Each item costs ﷼7; the fee is paid per package, not per item.", check: "Check: 2(5(7) + 6) = 2(35 + 6) = 2(41) = 82 ✔" },
    { src: "Word problems · 9", type: "num", prompt: "A school buys bundles of notebooks. Each bundle contains 4 notebooks priced at x Saudi riyals each and an additional fee of 3 Saudi riyals. If the school buys 5 bundles and pays 115 Saudi riyals, find the price per notebook.",
      ans: 5, steps: ["One bundle: 4x + 3", "Five bundles: 5(4x + 3) = 115", "Distribute: 20x + 15 = 115", "Subtract 15: 20x = 100", "Divide by 20: x = 5, so one notebook costs ﷼5."],
      why: "The fee is added per bundle, so it is inside the group and multiplied by 5.", check: "Check: 5(4(5) + 3) = 5(20 + 3) = 5(23) = 115 ✔" },
    { src: "Word problems · 10", type: "num", prompt: "Solve the equation −6(3x − 2) = 60. Then check your solution by substitution.", ans: -2.666667, tol: 0.006,
      steps: ["Distribute: −18x + 12 = 60", "Subtract 12 from both sides: −18x = 48", "Divide both sides by −18: x = −48/18 = −8/3 ≈ −2.67"],
      why: "The answer is a negative fraction, so −2.67 is the rounded form of −8/3.", check: "Check: −6(3(−8/3) − 2) = −6(−8 − 2) = −6(−10) = 60 ✔" },
    { src: "Word problems · 11", type: "mc", prompt: "Amir solves the equation 3(4x + 5) = 51. Step 1: 12x + 5 = 51. Step 2: 12x = 46. Step 3: x = 46/12. Identify the mistake.",
      options: ["He forgot to multiply the 5 by 3 in Step 1; it should be 12x + 15 = 51, so x = 3", "He should have subtracted 5 before distributing", "He divided by the wrong number in Step 3", "There is no mistake"], ans: 0,
      steps: ["Step 1 should distribute 3 over both terms: 3 × 4x = 12x and 3 × 5 = 15.", "So 12x + 15 = 51, then 12x = 36 and x = 3."],
      why: "Check: 3(4(3) + 5) = 3(17) = 51, so x = 3 is correct; Amir's 46/12 is not." },
    { src: "Word problems · 12a", type: "mc", prompt: "Which real-life situation can be modelled by the equation 4(3x + 2) = 56?",
      options: ["4 bundles, each with 3 items costing x each and a fee of 2, total 56", "3 bundles, each with 4 items costing x each and a fee of 2, total 56", "4 items costing x each with a fee of 2, total 56", "4 bundles of 3 items with no fee, total 56"], ans: 0,
      steps: ["The 4 outside is the number of bundles.", "Inside, 3x + 2 is one bundle: 3 items at x riyals and a 2-riyal fee.", "The total 56 is what all four bundles cost together."],
      why: "Swapping the 4 and the 3, or dropping the fee, gives a different equation." },
    { src: "Word problems · 12b", type: "num", prompt: "Solve the equation 4(3x + 2) = 56.", ans: 4,
      steps: ["Distribute: 12x + 8 = 56", "Subtract 8 from both sides: 12x = 48", "Divide both sides by 12: x = 4"],
      why: "After distributing, it is the same two-step equation as always.", check: "Check: 4(3(4) + 2) = 4(12 + 2) = 4(14) = 56 ✔" }
  ]
});
window.D42 = E;
