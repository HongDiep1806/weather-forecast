var highTemperatures = [55, 57, 53, 47, 56, 50];
var lowTemperatures = [33, 30, 29, 35, 31, 32];

let highestTemp = highTemperatures[0];
for (let i = 1; i < highTemperatures.length; i++) {
  if (highTemperatures[i] > highestTemp) {
    highestTemp = highTemperatures[i];
  }
}
console.log("The highest temperature is: ", highestTemp);

let lowestTemp = lowTemperatures[0];
for (let i = 1; i < lowTemperatures.length; i++) {
  if (lowTemperatures[i] < lowestTemp) {
    lowestTemp = lowTemperatures[i];
  }
}
console.log("The lowest temperature is: ", lowestTemp);

let sumHighTemp = 0;
for (let i = 0; i < highTemperatures.length; i++) {
  sumHighTemp += highTemperatures[i];
}
let avgHighTemp = sumHighTemp / highTemperatures.length;
console.log("The average high temperature is: ", avgHighTemp);

let sumLowTemp = 0;
for (let i = 0; i < lowTemperatures.length; i++) {
  sumLowTemp += lowTemperatures[i];
}
let avgLowTemp = sumLowTemp / lowTemperatures.length;
console.log("The average low temperature is: ", avgLowTemp);

highTemperatures.sort((a, b) => a - b);
// console.log("Sorted high temperatures: ", highTemperatures);
let medianHighTemp;
if (highTemperatures.length % 2 === 0) {
  medianHighTemp =
    highTemperatures[highTemperatures.length / 2] +
    highTemperatures[highTemperatures.length / 2 - 1];
  medianHighTemp = medianHighTemp / 2;
} else {
  medianHighTemp = highTemperatures[highTemperatures.length / 2];
}
console.log("The median high temperature is: ", medianHighTemp);

lowTemperatures.sort((a, b) => a - b);
// console.log("Sorted low temperatures: ", lowTemperatures);
let medianLowTemp;
if (lowTemperatures.length % 2 === 0) {
  medianLowTemp =
    lowTemperatures[lowTemperatures.length / 2] +
    lowTemperatures[lowTemperatures.length / 2 - 1];
  medianLowTemp = medianLowTemp / 2;
} else {
  medianLowTemp = lowTemperatures[lowTemperatures.length / 2];
}

console.log("The median low temperature is: ", medianLowTemp);
