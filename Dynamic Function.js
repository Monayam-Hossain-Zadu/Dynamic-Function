var name = function(){
    return "Dynamic Function";
}

console.log(name());

var name1 = function(nameValue){
    return nameValue;
}

console.log("\n",name1("Monayam Hossain"));

var name2 = function(...values){
    return values;
}

console.log("\n",name2(1,1,1,12,23,34,55));