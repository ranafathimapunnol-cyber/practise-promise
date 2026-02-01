// 1

const promise = new Promise((resolve, reject) => {
  let isDone = true;

  if (isDone) {
    resolve("Work finished ✅");
  } else {
    reject("Work failed ❌");
  }
});

promise
  .then(msg => console.log(msg))
  .catch(err => console.log(err));

  // 2

  const delayedPromise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Resolved after 2 seconds ⏳");
  }, 2000);
});

delayedPromise.then(result => console.log(result));

// 3
const errorPromise = new Promise((resolve, reject) => {
  reject("Something went wrong!");
});

errorPromise.catch(err => console.log(err));

// 4
const numberPromise = new Promise((resolve) => {
  resolve(10);
});

numberPromise
  .then(num => num * 2)
  .then(result => result + 5)
  .then(final => console.log(final)); 

  // 5
  fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then(response => response.json())
  .then(data => console.log(data.name))
  .catch(error => console.log("Error:", error));

  // 6
function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve("Allowed to vote");
    } else {
      reject("Not allowed to vote");
    }
  });
}

checkAge(20)
  .then(msg => console.log(msg))
  .catch(err => console.log(err));

