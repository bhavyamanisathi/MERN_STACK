const fs = require('fs');

// The content to be added
const techStack = "HTML, CSS, JavaScript, TypeScript, MongoDB, Express.js, React.js, Node.js";

// fs.writeFile(filename, data, callback)
fs.writeFile('tech_list.txt', techStack, (err) => {
    if (err) {
        console.error("Failed to write file:", err);
    } else {
        console.log("-----------------------------------------");
        console.log("Success! 'tech_list.txt' has been created.");
        console.log("Content added: " + techStack);
        console.log("-----------------------------------------");
    }
});