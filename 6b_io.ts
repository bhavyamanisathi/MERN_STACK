// 1. Function with Input (number) and Return (number)
function calculateCircleArea(radius: number): number {
    const PI: number = 3.14159;
    return PI * (radius * radius); 
}

// 2. Function with Input (number) and Return (string)
function formatResultMessage(area: number): string {
    return "The calculated area is: " + area.toFixed(2);
}

// 3. Execution using specific types
let myRadius: number = 10;
let areaResult: number = calculateCircleArea(myRadius);
let finalOutput: string = formatResultMessage(areaResult);

console.log(finalOutput);