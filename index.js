import LinkedList from "./LinkedList.js";

const list = new LinkedList();

console.log("Initial size:", list.size()); // 0

list.append("A");
console.log("After append A:");
console.log("head:", list.head()); // A
console.log("tail:", list.tail()); // A
console.log("size:", list.size()); // 1

list.append("B");
console.log("After append B:");
console.log("head:", list.head()); // A
console.log("tail:", list.tail()); // B
console.log("size:", list.size()); // 2

list.prepend("Start");
console.log("After prepend Start:");
console.log("head:", list.head()); // Start
console.log("tail:", list.tail()); // B
console.log("size:", list.size()); // 3








