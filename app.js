function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}

console.log("Application started")
console.log("Addition:", add(10,20));
console.log("Subtraction:", subtract(20,10));

console.log("Testing GitHub Actions CI Pipeline");

module.exports = {add,subtract};