function sayMyName() {
  console.log("S");
  console.log("U");
  console.log("S");
  console.log("H");
  console.log("M");
  console.log("A");
}
// sayMyName();
// parameters;
// function addTwoNumbers(num1, num2) {
//   console.log(num1 + num2);
//   return num1 + num2;
// }

// function addTwoNumbers(num1, num2) {
//   let result = num1 + num2;
//   console.log("This line will never be executed");
//   return result;

//   return num1 + num2;
// }
//arguments
// const result = addTwoNumbers(3, 5);
// console.log("Result: ", result);

// function loginUserMessage(username = "sam") {
//   if (username === undefined) {
//     console.log("Please enter a username");
//     return;
//   }
//   return `${username} just logged in`;
// }
// console.log(loginUserMessage("Sushma"));
// console.log(loginUserMessage("sushma"));

//rest operator
function calculateCartPrice(VAL1, VAL2, ...num1) {
  return num1;
}

// console.log(calculateCartPrice(200, 400, 500, 29999));

const user = {
  username: "Sushma",
  prices: 299,
};

function handleObject(anyobject) {
  return `Username is ${anyobject.username} and price is ${anyobject.price}`;
}

// console.log(handleObject(user));
handleObject({
  username: "Hitesh",
  price: 999,
});

const newArray = [100, 200, 300, 400];

function returnSecondValue(getArray) {
  return getArray[1];
}

// console.log(returnSecondValue(newArray));
console.log(returnSecondValue([111, 222, 333]));
