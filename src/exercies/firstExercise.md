## Exercise 1: Three unique ways to sum numbers

## Solution 1: Iterative approach
Initializes sum to 0
Loops from 1 to n
Adds each value to sum
Returns the total

## Solution 2: Mathematical formula (Gauss's formula)
Uses the mathematical formula for the sum of the first n integers:

(n × (n + 1)) / 2

Returns the computed value

## Solution 3: Recursive approach
f n <= 1, returns n

Otherwise returns n + thirdWayToSum(n - 1)

See the firstExercise.js file for the code
