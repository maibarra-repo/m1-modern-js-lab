import { users } from "./data.js";

const findUserById = (id) => {
  const user = users.find((u) => u.id === id);

  if (user) {
    const { id: userId, name, email } = user;
    return `User Found: ${name} (ID: ${userId}) | Email: ${email}`;
  }

  return "Error: User not found";
};

// Test cases
console.log(findUserById(2));    // valid ID
console.log(findUserById(99));   // invalid ID