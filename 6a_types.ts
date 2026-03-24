// 6a: Simple & Special Types, Selection and Return Types
let username: string = "Admin"; // Simple Type
let loginAttempts: number = 3;  // Simple Type
let extraData: any = "Can be anything"; // Special Type: any

function checkAccess(attempts: number): string {
    // Selection logic based on input parameter
    if (attempts <= 3) {
        return "Access Granted"; // Return type: string
    } else {
        return "Account Locked"; // Return type: string
    }
}

// Special Type: void (returns nothing)
function notify(message: string): void {
    console.log("System Alert: " + message);
}

let resultStatus = checkAccess(loginAttempts);
notify(resultStatus);