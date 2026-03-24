// 6a: Simple & Special Types, Selection and Return Types
var username = "Admin"; // Simple Type
var loginAttempts = 3; // Simple Type
var extraData = "Can be anything"; // Special Type: any
function checkAccess(attempts) {
    // Selection logic based on input parameter
    if (attempts <= 3) {
        return "Access Granted"; // Return type: string
    }
    else {
        return "Account Locked"; // Return type: string
    }
}
// Special Type: void (returns nothing)
function notify(message) {
    console.log("System Alert: " + message);
}
var resultStatus = checkAccess(loginAttempts);
notify(resultStatus);
