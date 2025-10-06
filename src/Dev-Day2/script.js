//This is with using the Closure
function createCounter() {
  let count = 0;
  return {
    increment: function () {
      count++;
      return count;
    },
    decrement: function () {
      count--;
      return count;
    },
    getCount: function () {
      return count;
    },
  };
}

const counter = createCounter();

console.log(counter.increment()); //count =1;
console.log(counter.increment()); //count=2;
console.log(counter.increment()); //count=3;
console.log(counter.decrement()); //count=2;
console.log(counter.getCount()); //count=2;

//This is without using the Closure
let count1 = 0;

function increment1() {
  count1++;
  return count1;
}

function decrement1() {
  count1--;
  return count1;
}

function getCount1() {
  return count1;
}

console.log(increment1()); //count1=1;
console.log(increment1()); //count1=2;
console.log(increment1()); //count1=3;
console.log(decrement1()); //count1=2;
console.log(getCount1()); //count1=2;
