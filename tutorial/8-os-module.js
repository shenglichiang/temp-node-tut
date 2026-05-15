// const names = require("./4-names.js");
// // console.log(names);

// const sayHi = require("./5-utils.js");
// // console.log(sayHi);

// const data = require("./6-alternative-flavor.js");
// // console.log(data);

// require("./7-mind-grenade.js");

// sayHi("susan");
// sayHi(names.john);
// sayHi(names.peter);

const { log } = require("console");
const os = require("os");
const user = os.userInfo();

console.log(user);

console.log(`The system uptime is ${os.uptime} seconds`);

const currentOS = {
  name: os.type(),
  release: os.release(),
  totalMem: os.totalmem(),
  freeMem: os.freemem(),
};

console.log(currentOS);
