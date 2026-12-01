function getMilk(money){

    console.log("Leave House");
    console.log("move right");
    console.log("move up");
    console.log("move right");

    var numberOfBottles = Math.floor(money/1.5);    // 1.5 is bottle of milk cost

    console.log("buy " + numberOfBottles + "bottles of milk");
    console.log("move left");
    console.log("move down");
    console.log("move left");
    console.log("Enter House");

    return money % 1.5;   // remainder after buying bottle, change the shopkeeper gives
}
var change = getMilk(10);
console.log(change + " Dollar remaining change after buying milk ");




