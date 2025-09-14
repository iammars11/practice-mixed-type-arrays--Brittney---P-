
// Task 1: Create the Profile
let userProfile = [
  "Alex Johnson",    // User name
  28,                // Age
  true,              // Subscription status
  "New York, USA",   // User's location
  ["reading", "gaming"] // User's hobbies
];

// Task 2: Access and Log Profile Details
console.log("User's Name:", userProfile[0]);              // Access name
console.log("Second Hobby:", userProfile[4][1]);         // Access second hobby

// Task 3: Modify the Profile
userProfile[1] = 29;                 // Update age
userProfile[4].push("cycling");      // Add a new hobby

// Task 4: Display the Updated Profile
console.log("Updated Profile:", userProfile);
