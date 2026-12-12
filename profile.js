// profile.js- ჩემი პროფილი
const name = "თამარ მიკუტიშვილი"
const city = "თბილისი"
let age = 26
let completedLessons = 3
const isLearningJavaScript = true;

// Update the number of completed lessons
completedLessons = completedLessons + 1;

// Print profile card using template literals
console.log(`
===== MY PROFILE =====
Name: ${name}
City: ${city}
Age: ${age}
Completed lessons: ${completedLessons}
Learning JavaScript: ${isLearningJavaScript}
======================
`);

// Check variable types
console.log("Type of name:", typeof name);
console.log("Type of age:", typeof age);
console.log("Type of isLearningJavaScript:", typeof isLearningJavaScript);