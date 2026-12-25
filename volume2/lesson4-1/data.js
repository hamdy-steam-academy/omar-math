/* Volume 2 · Lesson 4.1 — Write and Solve Two-Step Equations
   Every question and every number below is taken from the book pages. */
window.D = {
  lesson: "Volume 2 · Lesson 4.1",
  title: "Write and Solve Two-Step Equations",
  essential: "How can we write and solve two-step equations to find unknown values in real-life situations?",
  objectives: [
    "Identify variables, coefficients, constants, and terms in an equation.",
    "Use inverse operations to solve two-step equations.",
    "Check the solution by substituting it back into the original equation."
  ],
  vocab: [
    { w: "Equation", d: "A sentence that says two expressions are equal.", eg: "3x + 6 = 30" },
    { w: "Variable", d: "A letter that stands for the unknown value.", eg: "the x in 3x + 6 = 30" },
    { w: "Constant", d: "A number on its own, with no variable.", eg: "the 6 and the 30" },
    { w: "Coefficient", d: "The number multiplying the variable.", eg: "the 3 in 3x" },
    { w: "Term", d: "A part of the expression, added or subtracted.", eg: "3x and 6 are two terms" }
  ],
  concepts: []
};
D.concepts.push({
  id: "write", title: "Writing Two-Step Equations",
  blurb: "Concept 1 · turn a real-life situation into an equation",
  idea: "A two-step equation describes a situation with two things happening: a number of equal items, then a fee or a discount. The variable is the price of one item. You multiply the variable by the number of items, then add the fee or subtract the discount, and the result equals the total.",
  rules: [
    { name: "Step 1 · name the unknown", text: "Let x represent the price of one item. That x is the variable; the 3 in 3x is the coefficient." },
    { name: "Step 2 · multiply", text: "Multiply the variable by the number of equal items: 3 items at x riyals each is 3x." },
    { name: "Step 3 · add or subtract the constant", text: "A fee is added (+6). A discount is subtracted (−4). This number is the constant term." },
    { name: "Step 4 · use an equal sign", text: "Write = and the total, so both sides have the same value: 3x + 6 = 30." }
  ],
  examples: [
    { title: "Example 1", prompt: "A customer buys 3 items and pays a fee of ﷼6. The total cost is ﷼30. Write an equation to represent this situation.",
      steps: ["Let x represent the price of one item.", "Multiply the price of one item by 3: 3x", "Add the fee: +6", "Write the equation: 3x + 6 = 30"],
      why: "3 items give the 3x. The fee is added because the customer pays it on top. The total 30 is on the other side of the equal sign." },
    { title: "Example 2", prompt: "A customer buys 2 items and gets a discount of ﷼4. The total cost is ﷼20. Write an equation to represent this situation.",
      steps: ["Let x represent the price of one item.", "Multiply the price of one item by 2: 2x", "Subtract the discount: −4", "Write the equation: 2x − 4 = 20"],
      why: "A discount takes money off, so it is subtracted. The customer really pays 20, so that is what the expression equals." },
    { title: "Example 3", prompt: "A customer buys 4 items. Each item costs 1/2 x Saudi riyals, and there is a delivery fee of 5 Saudi riyals. The total cost is 25 Saudi riyals. Write an equation.",
      steps: ["Let x represent the cost of one item.", "Multiply the cost of each item by 4: 4(1/2 x) = 2x", "Add the fee: 2x + 5", "Write the equation: 2x + 5 = 25"],
      why: "4 lots of 1/2 x is 2x, because 4 × 1/2 = 2. Simplifying first keeps the equation in the two-step form 2x + 5 = 25." }
  ],
  questions: [
    { src: "Give It a Go · Q1", type: "mc", prompt: "A customer buys 5 items and pays a fee of ﷼7. The total cost is ﷼42. Write an equation that represents this situation.",
      options: ["5x + 7 = 42", "5x − 7 = 42", "7x + 5 = 42", "5x = 42 + 7"], ans: 0,
      steps: ["5 items at x riyals each: 5x.", "The fee is paid on top, so add 7: 5x + 7.", "The total is 42: 5x + 7 = 42."],
      why: "The number of items (5) is the coefficient and the fee (7) is the constant. 7x + 5 = 42 would mean 7 items and a 5-riyal fee, which is not the situation." },
    { src: "Give It a Go · Q2", type: "mc", prompt: "A customer buys 3 items, gets a discount of ﷼6, and pays a total of ﷼33. Write an equation that represents this situation.",
      options: ["3x + 6 = 33", "3x − 6 = 33", "6x − 3 = 33", "3x = 33 − 6"], ans: 1,
      steps: ["3 items at x riyals each: 3x.", "A discount is taken off, so subtract 6: 3x − 6.", "The customer pays 33: 3x − 6 = 33."],
      why: "A discount lowers the price, so it is subtracted. Adding 6 would raise the price instead." },
    { src: "Guided Practice 1 · a", type: "mc", prompt: "A customer buys 3 items and pays a fee of ﷼5. The total cost is ﷼29. Write an equation.",
      options: ["3x + 5 = 29", "3x − 5 = 29", "5x + 3 = 29", "3x + 29 = 5"], ans: 0,
      steps: ["3 items: 3x.", "Fee added: +5.", "Total 29: 3x + 5 = 29."],
      why: "Coefficient 3 from the items, constant 5 from the fee, total on the right." },
    { src: "Guided Practice 1 · b", type: "mc", prompt: "A customer buys 2 items and gets a discount of ﷼4.5. The total cost is ﷼19.5. Write an equation.",
      options: ["2x + 4.5 = 19.5", "2x − 4.5 = 19.5", "4.5x − 2 = 19.5", "2x − 19.5 = 4.5"], ans: 1,
      steps: ["2 items: 2x.", "Discount subtracted: −4.5.", "Total 19.5: 2x − 4.5 = 19.5."],
      why: "The decimal stays as it is: the constant is 4.5, not 4 or 5." },
    { src: "Guided Practice 1 · c", type: "mc", prompt: "A customer buys 4 items and receives a discount of ﷼6. The total cost is ﷼34. Write an equation.",
      options: ["4x + 6 = 34", "4x − 6 = 34", "6x − 4 = 34", "4x − 34 = 6"], ans: 1,
      steps: ["4 items: 4x.", "Discount subtracted: −6.", "Total 34: 4x − 6 = 34."],
      why: "Discount means subtract. The 4 belongs to the items, the 6 to the discount." },
    { src: "Guided Practice 1 · d", type: "mc", prompt: "A customer buys 2 items. Each item costs 1/2 x Saudi riyals, and there is a fee of 3 Saudi riyals. The total cost is 15 Saudi riyals. Write an equation.",
      options: ["2x + 3 = 15", "x + 3 = 15", "1/2x + 3 = 15", "2x − 3 = 15"], ans: 1,
      steps: ["Each item costs 1/2 x, and there are 2 items: 2(1/2 x) = x.", "Add the fee: x + 3.", "Total 15: x + 3 = 15."],
      why: "Two items at 1/2 x each make exactly x, so the coefficient of x is 1, not 2." },
    { src: "Extra practice", type: "mc", prompt: "A customer buys 6 items and pays a fee of ﷼9. The total cost is ﷼63. Write an equation.",
      options: ["6x + 9 = 63", "6x − 9 = 63", "9x + 6 = 63", "6x = 63 + 9"], ans: 0,
      steps: ["6 items: 6x.", "Fee added: +9.", "Total 63: 6x + 9 = 63."],
      why: "Same two steps: multiply by the number of items, then add the fee." },
    { src: "Extra practice", type: "mc", prompt: "A customer buys 3 items and gets a discount of ﷼12. The customer pays ﷼45. Write an equation.",
      options: ["3x + 12 = 45", "3x − 12 = 45", "12x − 3 = 45", "3x = 45 + 12"], ans: 1,
      steps: ["3 items: 3x.", "Discount subtracted: −12.", "Pays 45: 3x − 12 = 45."],
      why: "Discount is always subtracted from the price of the items." },
    { src: "Extra practice", type: "mc", prompt: "A customer buys 5 items. Each item costs 1/5 x Saudi riyals, and there is a fee of 4 Saudi riyals. The total cost is 14 Saudi riyals. Write an equation.",
      options: ["5x + 4 = 14", "x + 4 = 14", "1/5x + 4 = 14", "5x − 4 = 14"], ans: 1,
      steps: ["5 items at 1/5 x each: 5(1/5 x) = x.", "Add the fee: x + 4.", "Total 14: x + 4 = 14."],
      why: "5 × 1/5 = 1, so the five items together cost one x." }
  ]
});
D.concepts.push({
  id: "solve", title: "Solving Two-Step Equations",
  blurb: "Concept 2 · undo the two operations, in reverse order",
  idea: "To solve a two-step equation, undo the two operations in reverse order: first remove the constant term, then undo the multiplication. Whatever you do to one side you do to the other, so the equation stays balanced. Then check by substituting your answer back into the original equation.",
  rules: [
    { name: "Inverse operations", text: "Adding and subtracting undo each other; multiplying and dividing undo each other. 3x + 6 has +6 and ×3, so undo +6 first, then undo ×3." },
    { name: "Keep it balanced", text: "Perform the same operation on both sides. If you subtract 6 from the left, subtract 6 from the right too." },
    { name: "Check by substitution", text: "Put your value back into the original equation. If both sides come out equal, the solution is correct." },
    { name: "The order matters", text: "Remove the constant first, then divide. Dividing first would give x + 2 = 10, which works but adds a step." }
  ],
  examples: [
    { title: "Example 1", prompt: "Solve: 3x + 6 = 30",
      steps: ["Subtract 6 from both sides: 3x = 24", "Divide both sides by 3: x = 8"],
      why: "The constant 6 is undone first by subtracting it, then the coefficient 3 is undone by dividing.", check: "Check: substitute x = 8 → 3(8) + 6 = 24 + 6 = 30 ✔" },
    { title: "Example 2", prompt: "Solve: 2x − 4 = 20",
      steps: ["Add 4 to both sides: 2x = 24", "Divide both sides by 2: x = 12"],
      why: "The constant is subtracted, so its inverse operation is adding 4 to both sides.", check: "Check: substitute x = 12 → 2(12) − 4 = 24 − 4 = 20 ✔" },
    { title: "Example 3", prompt: "Solve: 0.5x + 5 = 25",
      steps: ["Subtract 5 from both sides: 0.5x = 20", "Divide both sides by 0.5: x = 40"],
      why: "Dividing by 0.5 is the same as multiplying by 2, because 0.5 is one half.", check: "Check: substitute x = 40 → 0.5(40) + 5 = 20 + 5 = 25 ✔" }
  ],
  questions: [
    { src: "Give It a Go · Q1", type: "num", prompt: "Solve the equation 4x + 7 = 43.", ans: 9,
      steps: ["Subtract 7 from both sides: 4x = 36", "Divide both sides by 4: x = 9"],
      why: "The constant 7 is undone by subtracting 7, then the coefficient 4 is undone by dividing by 4.", check: "Check: 4(9) + 7 = 36 + 7 = 43 ✔" },
    { src: "Give It a Go · Q2", type: "num", prompt: "A customer buys 2 items and pays a fee of ﷼5. The total cost is ﷼29. Find the price of one item.",
      ans: 12, hint: "Write the equation first, then solve it. x =",
      steps: ["Write the equation: 2x + 5 = 29", "Subtract 5 from both sides: 2x = 24", "Divide both sides by 2: x = 12"],
      why: "The answer is the price of one item, so it is the value of x in the equation you wrote.", check: "Check: 2(12) + 5 = 24 + 5 = 29 ✔" },
    { src: "Guided Practice 2 · a", type: "num", prompt: "Solve each equation: 3x + 5 = 29", ans: 8,
      steps: ["Add or subtract to remove the constant term: 3x = 24", "Divide or multiply to isolate the variable: x = 8", "Write the value of x: x = 8"],
      why: "Subtracting 5 removes the constant; dividing by 3 isolates x.", check: "Check: 3(8) + 5 = 24 + 5 = 29 ✔" },
    { src: "Guided Practice 2 · b", type: "num", prompt: "Solve each equation: 2x − 4.5 = 19.5", ans: 12,
      steps: ["Add 4.5 to both sides: 2x = 24", "Divide both sides by 2: x = 12"],
      why: "The constant is subtracted, so add it to both sides. 19.5 + 4.5 = 24.", check: "Check: 2(12) − 4.5 = 24 − 4.5 = 19.5 ✔" },
    { src: "Guided Practice 2 · c", type: "num", prompt: "Solve each equation: 4x − 6 = 34", ans: 10,
      steps: ["Add 6 to both sides: 4x = 40", "Divide both sides by 4: x = 10"],
      why: "Undo the −6 with +6, then undo the ×4 with ÷4.", check: "Check: 4(10) − 6 = 40 − 6 = 34 ✔" },
    { src: "Guided Practice 2 · d", type: "num", prompt: "Solve each equation: 0.5x + 3 = 15", ans: 24,
      steps: ["Subtract 3 from both sides: 0.5x = 12", "Divide both sides by 0.5: x = 24"],
      why: "Dividing by 0.5 doubles the number, because 12 ÷ 0.5 = 24.", check: "Check: 0.5(24) + 3 = 12 + 3 = 15 ✔" },
    { src: "Extra practice", type: "num", prompt: "Solve the equation 5x + 8 = 43.", ans: 7,
      steps: ["Subtract 8 from both sides: 5x = 35", "Divide both sides by 5: x = 7"],
      why: "Remove the constant first, then divide by the coefficient.", check: "Check: 5(7) + 8 = 35 + 8 = 43 ✔" },
    { src: "Extra practice", type: "num", prompt: "Solve the equation 2x − 7 = 11.", ans: 9,
      steps: ["Add 7 to both sides: 2x = 18", "Divide both sides by 2: x = 9"],
      why: "The constant is negative, so its inverse operation is adding.", check: "Check: 2(9) − 7 = 18 − 7 = 11 ✔" },
    { src: "Extra practice", type: "num", prompt: "Solve the equation 0.5x + 6 = 20.", ans: 28,
      steps: ["Subtract 6 from both sides: 0.5x = 14", "Divide both sides by 0.5: x = 28"],
      why: "14 ÷ 0.5 = 28, because dividing by one half doubles the number.", check: "Check: 0.5(28) + 6 = 14 + 6 = 20 ✔" }
  ]
});
D.concepts.push({
  id: "revisit", title: "Activate Your Mind — Revisited",
  blurb: "Concept 3 · back to the t-shirt situation from the start",
  idea: "Now that you have learned how to write and solve two-step equations, let's return to the situation from the beginning of the lesson. Three t-shirts and an 8-riyal delivery fee cost 50 riyals. Let x be the price of one t-shirt: 3x + 8 = 50.",
  rules: [
    { name: "The equation", text: "3x + 8 = 50: three t-shirts at x riyals each, plus the 8-riyal fee, is 50 riyals." },
    { name: "Solve it", text: "Subtract 8 from both sides: 3x = 42. Then divide both sides by 3: x = 14." },
    { name: "Answer in words", text: "One t-shirt costs ﷼14. A number alone is not an answer to a word problem; say what it is." }
  ],
  examples: [
    { title: "Worked example", prompt: "Let x be the price of one t-shirt. Write the equation: 3x + 8 = 50. Solve it.",
      steps: ["Write the equation: 3x + 8 = 50", "Subtract 8 from both sides: 3x = 42", "Divide both sides by 3: x = 14", "One t-shirt costs ﷼14."],
      why: "The fee is the constant, so it is undone first; the 3 t-shirts are the coefficient, so dividing by 3 comes second.",
      check: "Check: 3(14) + 8 = 42 + 8 = 50 ✔" }
  ],
  questions: [
    { src: "Concept 3", type: "num", prompt: "Solve the equation from the lesson: 3x + 8 = 50.", ans: 14,
      steps: ["Subtract 8 from both sides: 3x = 42", "Divide both sides by 3: x = 14"],
      why: "Undo the +8 first, then undo the ×3.", check: "Check: 3(14) + 8 = 42 + 8 = 50 ✔" },
    { src: "Concept 3", type: "mc", prompt: "In the equation 3x + 8 = 50, what does x represent?",
      options: ["The number of t-shirts", "The price of one t-shirt", "The delivery fee", "The total cost"], ans: 1,
      steps: ["The 3 counts the t-shirts, so it is the coefficient.", "x is what you are asked to find: the price of one t-shirt.", "8 is the fee and 50 is the total."],
      why: "The variable is the unknown value you are looking for, and here that is the price of one t-shirt." },
    { src: "Concept 3", type: "mc", prompt: "Why do you subtract 8 first when solving 3x + 8 = 50?",
      options: ["Because 8 is the biggest number", "To remove the constant term and leave 3x alone", "To make the answer smaller", "Because 3x has to stay on the right"], ans: 1,
      steps: ["The two operations are +8 and ×3.", "Inverse operations undo them in reverse order: undo +8 with −8.", "That leaves 3x = 42, and then ÷3 finishes the job."],
      why: "You always remove the constant term first, because it is the operation furthest from x." },
    { src: "Extra practice", type: "num", prompt: "Four t-shirts and a ﷼12 delivery fee cost ﷼60. Let x be the price of one t-shirt: 4x + 12 = 60. Find x.", ans: 12,
      steps: ["Subtract 12 from both sides: 4x = 48", "Divide both sides by 4: x = 12", "One t-shirt costs ﷼12."],
      why: "Same two steps as the lesson: remove the fee, then divide by the number of t-shirts.", check: "Check: 4(12) + 12 = 48 + 12 = 60 ✔" }
  ]
});
D.concepts.push({
  id: "recall", title: "Time to Recall",
  blurb: "Simplifying expressions, then writing one for two identical purchases",
  idea: "Before the new lesson work, the book asks you to recall two older skills: collecting like terms to simplify an expression, and writing an expression for two identical purchases.",
  rules: [
    { name: "Like terms", text: "6x and −2x are like terms: 6x − 2x = 4x. The numbers 8 and 5 are like terms: 8 + 5 = 13." },
    { name: "Two identical purchases", text: "One purchase is 4x + 6, so two of them is 2(4x + 6), which multiplies out to 8x + 12." },
    { name: "Careful with the fee", text: "The service fee is paid for each purchase, so it is inside the parentheses and is also doubled." }
  ],
  examples: [
    { title: "Recall 1", prompt: "Simplify the expression 6x + 8 − 2x + 5.",
      steps: ["Collect the x terms: 6x − 2x = 4x", "Collect the numbers: 8 + 5 = 13", "Simplified: 4x + 13"],
      why: "Only like terms can be combined. x terms go with x terms, numbers with numbers." },
    { title: "Recall 2", prompt: "A snack shop sells smoothies for x Saudi riyals each. A customer buys 4 smoothies and pays a service fee of 6 Saudi riyals. Later, another customer makes the same purchase.",
      steps: ["One purchase: 4x + 6", "Two identical purchases: 2(4x + 6)", "Multiplied out: 8x + 12"],
      why: "Two of the same thing means multiply the whole expression by 2, including the fee." }
  ],
  questions: [
    { src: "Time to Recall · Q1", type: "mc", prompt: "Simplify the expression 6x + 8 − 2x + 5.",
      options: ["4x + 13", "8x + 13", "4x + 3", "4x − 13"], ans: 0,
      steps: ["6x − 2x = 4x", "8 + 5 = 13", "So 6x + 8 − 2x + 5 = 4x + 13"],
      why: "Add the x terms together and the numbers together; keep the two results separate." },
    { src: "Time to Recall · Q2a", type: "mc", prompt: "A snack shop sells smoothies for x Saudi riyals each. A customer buys 4 smoothies and pays a service fee of 6 Saudi riyals. Another customer makes the same purchase. Which expression represents the total cost of the two identical purchases?",
      options: ["4x + 6", "2(4x + 6)", "8x + 6", "2(4x + 12)"], ans: 1,
      steps: ["One purchase is 4 smoothies plus the fee: 4x + 6.", "Two identical purchases: 2(4x + 6)."],
      why: "8x + 6 pays the fee only once, and 2(4x + 12) doubles a fee that is not there." },
    { src: "Time to Recall · Q2b", type: "mc", prompt: "Simplify your expression 2(4x + 6).",
      options: ["8x + 12", "8x + 6", "4x + 12", "6x + 8"], ans: 0,
      steps: ["Multiply each term inside by 2: 2 × 4x = 8x", "2 × 6 = 12", "So 2(4x + 6) = 8x + 12"],
      why: "The 2 multiplies both terms inside the parentheses, not only the x term." },
    { src: "Extra practice", type: "mc", prompt: "Simplify the expression 7x + 3 − 4x + 9.",
      options: ["3x + 12", "11x + 12", "3x + 6", "3x − 12"], ans: 0,
      steps: ["7x − 4x = 3x", "3 + 9 = 12", "So the expression is 3x + 12"],
      why: "Collect like terms only: x with x, numbers with numbers." },
    { src: "Extra practice", type: "mc", prompt: "A shop sells notebooks for x riyals each. One order is 3 notebooks plus a 5-riyal delivery fee, and a second customer makes the same order. Which expression is the total for both orders?",
      options: ["3x + 5", "2(3x + 5)", "6x + 5", "2(3x + 10)"], ans: 1,
      steps: ["One order: 3x + 5.", "Two identical orders: 2(3x + 5), which is 6x + 10."],
      why: "Two identical orders means the whole order, delivery included, is doubled." }
  ]
});
D.concepts.push({
  id: "mcq", title: "Independent Practice · 1–4",
  blurb: "Multiple choice: choose the equation, or solve it",
  idea: "These four questions mix the two skills. Two ask you to pick the equation that matches a situation, and two ask you to solve an equation. Read the words slowly: the number of items is the coefficient, the fee or discount is the constant.",
  rules: [
    { name: "Reading a situation", text: "Number of items → coefficient. Fee or discount → constant. Total → the other side of the equal sign." },
    { name: "Solving", text: "Remove the constant, then divide by the coefficient. With a negative coefficient, dividing by a negative flips nothing else: −3x = −15 gives x = 5." },
    { name: "Check by substitution", text: "Put your answer into the equation you chose. If both sides match, the equation and the answer are both right." }
  ],
  examples: [
    { title: "Example A", prompt: "Which equation represents: 4 notebooks at x riyals each, with a 6-riyal delivery fee, total 38 riyals?",
      steps: ["4 notebooks: 4x", "Delivery fee added: +6", "Total 38: 4x + 6 = 38"],
      why: "The delivery fee is paid on top, so it is added. 4x − 6 = 38 would mean the shop takes 6 riyals off." },
    { title: "Example B", prompt: "Solve 3x − 5 = −20.",
      steps: ["Add 5 to both sides: 3x = −15", "Divide both sides by 3: x = −5"],
      why: "The total is negative, but the steps are the same: −20 + 5 = −15, then −15 ÷ 3 = −5." }
  ],
  questions: [
    { src: "Independent Practice · 1", type: "mc", prompt: "A customer buys 4 notebooks. Each notebook costs x Saudi riyals, and there is a delivery fee of 6 Saudi riyals. The total cost is 38 Saudi riyals. Which equation represents this situation?",
      options: ["4x − 6 = 38", "4x + 6 = 38", "x + 4 + 6 = 38", "6x + 4 = 38"], ans: 1,
      steps: ["4 notebooks at x riyals: 4x.", "Delivery fee added: +6.", "Total 38: 4x + 6 = 38."],
      why: "The fee is added, not subtracted, and the 4 belongs to the notebooks, not to the fee." },
    { src: "Independent Practice · 2", type: "mc", prompt: "Solve the equation 3x − 5 = −20.",
      options: ["x = 5", "x = 15", "x = −5", "x = 25"], ans: 2,
      steps: ["Add 5 to both sides: 3x = −15", "Divide both sides by 3: x = −5"],
      why: "−20 + 5 = −15 and −15 ÷ 3 = −5. Check: 3(−5) − 5 = −15 − 5 = −20 ✔" },
    { src: "Independent Practice · 3", type: "mc", prompt: "A person buys 2 items and gets a discount of ﷼4. The total cost is ﷼16. Which equation correctly represents the situation?",
      options: ["2x + 4 = 16", "2x − 4 = 16", "x − 2 + 4 = 16", "4x − 2 = 16"], ans: 1,
      steps: ["2 items at x riyals: 2x.", "Discount subtracted: −4.", "Total 16: 2x − 4 = 16."],
      why: "A discount lowers the total, so it is subtracted. 2x + 4 = 16 would make the price higher than the total." },
    { src: "Independent Practice · 4", type: "mc", prompt: "Which equation has a solution x = −1/2?",
      options: ["2x + 1 = 0", "4x − 2 = 0", "2x − 1 = 0", "x + 2 = 0"], ans: 0,
      steps: ["Substitute x = −1/2 into each equation.", "2(−1/2) + 1 = −1 + 1 = 0 ✔", "The others give 4(−1/2) − 2 = −4, 2(−1/2) − 1 = −2 and −1/2 + 2 = 1.5."],
      why: "Substituting is the fastest test: the equation that comes out true has −1/2 as its solution." },
    { src: "Extra practice", type: "mc", prompt: "A customer buys 3 items and pays a fee of ﷼7. The total cost is ﷼25. Which equation represents this situation?",
      options: ["3x + 7 = 25", "3x − 7 = 25", "7x + 3 = 25", "3x + 25 = 7"], ans: 0,
      steps: ["3 items: 3x.", "Fee added: +7.", "Total 25: 3x + 7 = 25."],
      why: "Coefficient from the items, constant from the fee, total on the right." },
    { src: "Extra practice", type: "mc", prompt: "Solve the equation 4x + 9 = 1.",
      options: ["x = 2", "x = −2", "x = 2.5", "x = −2.5"], ans: 1,
      steps: ["Subtract 9 from both sides: 4x = −8", "Divide both sides by 4: x = −2"],
      why: "1 − 9 = −8, then −8 ÷ 4 = −2. Check: 4(−2) + 9 = −8 + 9 = 1 ✔" },
    { src: "Extra practice", type: "mc", prompt: "Solve the equation 2x − 3 = −11.",
      options: ["x = −4", "x = 4", "x = −7", "x = 7"], ans: 0,
      steps: ["Add 3 to both sides: 2x = −8", "Divide both sides by 2: x = −4"],
      why: "−11 + 3 = −8, then −8 ÷ 2 = −4. Check: 2(−4) − 3 = −8 − 3 = −11 ✔" },
    { src: "Extra practice", type: "mc", prompt: "Which equation has a solution x = 3?",
      options: ["2x + 1 = 7", "2x − 1 = 7", "3x + 1 = 7", "x + 3 = 7"], ans: 0,
      steps: ["Substitute x = 3 into each one.", "2(3) + 1 = 6 + 1 = 7 ✔", "The others give 5, 10 and 6."],
      why: "Substituting is quicker than solving four equations." }
  ]
});
D.concepts.push({
  id: "solve5", title: "Solve · 5 and 6",
  blurb: "Ten equations to solve, then two situations to write as equations",
  idea: "Question 5 gives ten equations in the same two-step form, including decimals, fractions and negative coefficients. Question 6 goes the other way: read the situation, write the equation, then solve it. Every answer can be checked by substituting it back.",
  rules: [
    { name: "Decimal coefficients", text: "2.5x − 4 = 9: add 4 to get 2.5x = 13, then divide by 2.5. Dividing by 2.5 is the same as multiplying by 0.4, so x = 5.2." },
    { name: "Fraction coefficients", text: "2/3 x + 5 = 17: subtract 5 to get 2/3 x = 12, then divide by 2/3, which is multiplying by 3/2: x = 18." },
    { name: "Negative coefficients", text: "−2x + 5 = 21: subtract 5 to get −2x = 16, then divide by −2: x = −8. Dividing by a negative keeps the sign you get." },
    { name: "Always check", text: "Substitute the answer into the original equation and work out both sides. Equal means correct." }
  ],
  examples: [
    { title: "Worked example · decimals", prompt: "Solve 4x + 6.5 = 38.5.",
      steps: ["Subtract 6.5 from both sides: 4x = 32", "Divide both sides by 4: x = 8"],
      why: "38.5 − 6.5 = 32 exactly, so the rest is a simple division.", check: "Check: 4(8) + 6.5 = 32 + 6.5 = 38.5 ✔" },
    { title: "Worked example · fractions", prompt: "Solve 3/4 x + 2 = 11.",
      steps: ["Subtract 2 from both sides: 3/4 x = 9", "Divide both sides by 3/4: x = 9 × 4/3 = 12"],
      why: "Dividing by a fraction means multiplying by its reciprocal: ÷3/4 = ×4/3.", check: "Check: 3/4(12) + 2 = 9 + 2 = 11 ✔" },
    { title: "Worked example · negative coefficient", prompt: "Solve −4x + 3 = −13.",
      steps: ["Subtract 3 from both sides: −4x = −16", "Divide both sides by −4: x = 4"],
      why: "A negative divided by a negative is positive, so x is positive here.", check: "Check: −4(4) + 3 = −16 + 3 = −13 ✔" }
  ],
  questions: [
    { src: "Solve · 5a", type: "num", prompt: "Solve each equation. Check your solution: 4x + 6.5 = 38.5", ans: 8,
      steps: ["Subtract 6.5 from both sides: 4x = 32", "Divide both sides by 4: x = 8"],
      why: "Remove the decimal constant first, then divide by 4.", check: "Check: 4(8) + 6.5 = 32 + 6.5 = 38.5 ✔" },
    { src: "Solve · 5b", type: "num", prompt: "Solve each equation. Check your solution: −3x + 4 = −11", ans: 5,
      steps: ["Subtract 4 from both sides: −3x = −15", "Divide both sides by −3: x = 5"],
      why: "The coefficient is negative, so divide by −3. −15 ÷ −3 = 5.", check: "Check: −3(5) + 4 = −15 + 4 = −11 ✔" },
    { src: "Solve · 5c", type: "num", prompt: "Solve each equation. Check your solution: 1/2 x + 3 = 13", ans: 20,
      steps: ["Subtract 3 from both sides: 1/2 x = 10", "Divide both sides by 1/2: x = 10 × 2 = 20"],
      why: "Dividing by one half is the same as multiplying by 2.", check: "Check: 1/2(20) + 3 = 10 + 3 = 13 ✔" },
    { src: "Solve · 5d", type: "num", prompt: "Solve each equation. Check your solution: 5x − 7.5 = 42.5", ans: 10,
      steps: ["Add 7.5 to both sides: 5x = 50", "Divide both sides by 5: x = 10"],
      why: "42.5 + 7.5 = 50, then 50 ÷ 5 = 10.", check: "Check: 5(10) − 7.5 = 50 − 7.5 = 42.5 ✔" },
    { src: "Solve · 5e", type: "num", prompt: "Solve each equation. Check your solution: −2x + 5 = 21", ans: -8,
      steps: ["Subtract 5 from both sides: −2x = 16", "Divide both sides by −2: x = −8"],
      why: "A positive divided by a negative gives a negative answer.", check: "Check: −2(−8) + 5 = 16 + 5 = 21 ✔" }
  ]
});
D.concepts[D.concepts.length - 1].questions.push(
  { src: "Solve · 5f", type: "num", prompt: "Solve each equation. Check your solution: 3/4 x + 2 = 11", ans: 12,
    steps: ["Subtract 2 from both sides: 3/4 x = 9", "Divide both sides by 3/4: x = 9 × 4/3 = 12"],
    why: "Dividing by 3/4 means multiplying by 4/3.", check: "Check: 3/4(12) + 2 = 9 + 2 = 11 ✔" },
  { src: "Solve · 5g", type: "num", prompt: "Solve each equation. Check your solution: −0.5x + 6 = 1", ans: 10,
    steps: ["Subtract 6 from both sides: −0.5x = −5", "Divide both sides by −0.5: x = 10"],
    why: "−5 ÷ −0.5 = 10, because dividing by one half doubles the number and the signs cancel.", check: "Check: −0.5(10) + 6 = −5 + 6 = 1 ✔" },
  { src: "Solve · 5h", type: "num", prompt: "Solve each equation. Check your solution: 2.5x − 4 = 9", ans: 5.2,
    steps: ["Add 4 to both sides: 2.5x = 13", "Divide both sides by 2.5: x = 13 ÷ 2.5 = 5.2"],
    why: "13 ÷ 2.5 = 5.2, because 2.5 × 5.2 = 13.", check: "Check: 2.5(5.2) − 4 = 13 − 4 = 9 ✔" },
  { src: "Solve · 5i", type: "num", prompt: "Solve each equation. Check your solution: −4x + 3 = −13", ans: 4,
    steps: ["Subtract 3 from both sides: −4x = −16", "Divide both sides by −4: x = 4"],
    why: "Both sides are negative, so the answer is positive.", check: "Check: −4(4) + 3 = −16 + 3 = −13 ✔" },
  { src: "Solve · 5j", type: "num", prompt: "Solve each equation. Check your solution: 2/3 x + 5 = 17", ans: 18,
    steps: ["Subtract 5 from both sides: 2/3 x = 12", "Divide both sides by 2/3: x = 12 × 3/2 = 18"],
    why: "12 ÷ 2/3 = 12 × 3/2 = 18.", check: "Check: 2/3(18) + 5 = 12 + 5 = 17 ✔" },
  { src: "Solve · 6a", type: "mc", prompt: "For each situation, write a two-step equation. A customer buys 4 items. Each item costs x Saudi riyals, and there is a delivery fee of 6.5 Saudi riyals. The total cost is 46.5 Saudi riyals.",
    options: ["4x + 6.5 = 46.5", "4x − 6.5 = 46.5", "6.5x + 4 = 46.5", "4x + 46.5 = 6.5"], ans: 0,
    steps: ["4 items at x riyals: 4x.", "Delivery fee added: +6.5.", "Total 46.5: 4x + 6.5 = 46.5.", "Solving it: 4x = 40, so x = 10, and each item costs ﷼10."],
    why: "The fee is paid on top, so it is added. Check: 4(10) + 6.5 = 46.5 ✔" },
  { src: "Solve · 6b", type: "mc", prompt: "For each situation, write a two-step equation. A person returns 3 items. Each item costs x Saudi riyals, and the store keeps a ﷼4 return fee. The total refund is ﷼26.",
    options: ["3x + 4 = 26", "3x − 4 = 26", "4x − 3 = 26", "3x − 26 = 4"], ans: 1,
    steps: ["3 items at x riyals: 3x.", "The store keeps a 4-riyal fee, so it is subtracted: −4.", "The refund is 26: 3x − 4 = 26.", "Solving it: 3x = 30, so x = 10, and each item costs ﷼10."],
    why: "A fee the store keeps is taken out of the refund, so it is subtracted. Check: 3(10) − 4 = 26 ✔" },
  { src: "Extra practice", type: "num", prompt: "Solve the equation 3x − 2.5 = 11.", ans: 4.5,
    steps: ["Add 2.5 to both sides: 3x = 13.5", "Divide both sides by 3: x = 4.5"],
    why: "11 + 2.5 = 13.5, then 13.5 ÷ 3 = 4.5.", check: "Check: 3(4.5) − 2.5 = 13.5 − 2.5 = 11 ✔" },
  { src: "Extra practice", type: "num", prompt: "Solve the equation −5x + 3 = 28.", ans: -5,
    steps: ["Subtract 3 from both sides: −5x = 25", "Divide both sides by −5: x = −5"],
    why: "A positive divided by a negative gives a negative.", check: "Check: −5(−5) + 3 = 25 + 3 = 28 ✔" },
  { src: "Extra practice", type: "num", prompt: "Solve the equation 1/3 x + 4 = 10.", ans: 18,
    steps: ["Subtract 4 from both sides: 1/3 x = 6", "Divide both sides by 1/3: x = 6 × 3 = 18"],
    why: "Dividing by one third is the same as multiplying by 3.", check: "Check: 1/3(18) + 4 = 6 + 4 = 10 ✔" }
);

window.D41 = D;
