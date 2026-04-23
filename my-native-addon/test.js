// Load our addon
const myAddon = require('./js')

// Try the helloWorld function
const result = myAddon.helloWorld()

// Should print: "Hello from C++!👋"
console.log(result)
    