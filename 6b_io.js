// 1. Function with Input (number) and Return (number)
function calculateCircleArea(radius) {
    var PI = 3.14159;
    return PI * (radius * radius);
}
// 2. Function with Input (number) and Return (string)
function formatResultMessage(area) {
    return "The calculated area is: " + area.toFixed(2);
}
// 3. Execution using specific types
var myRadius = 10;
var areaResult = calculateCircleArea(myRadius);
var finalOutput = formatResultMessage(areaResult);
console.log(finalOutput);
