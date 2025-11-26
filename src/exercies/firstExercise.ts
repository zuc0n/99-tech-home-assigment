// Exercise 1: Three unique ways to sum numbers

// function firstWayToSum(n: number) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     sum += i;
//   }
//   return sum;
// }
//
// function secondWayToSum(n: number) {
//   return (n * (n + 1)) / 2;
// }
//
// function thirdWayToSum(n: number) {
//   if (n <= 1) {
//     return n;
//   }
//   return n + thirdWayToSum(n - 1);
// }