console.log("External Javascript loaded successfully");
var externalVariable= " this is an external variable ";
var test=" test variable";
console.log(externalVariable);

/*let stu_name= "Marwa";
let age= 12;
console.log( 'Marwa');
console.log(`Name:${stu_name},Age: ${age}`);
age=13;
console.log(`Name......:${stu_name},Age.......: ${age}`)
const PI= 3.14;
console.log( `value of PI: ${PI}`);
let isTrue= true;
let isFalse= false;
console.log("stu_name:", typeof stu_name);
console.log( "age:", typeof age);
console.log( "true:",typeof isTrue);
console.log("false:",typeof isFalse);




let X;
let y=null;
let symbolvalue= Symbol("unique");
console.log(y);
const person={
    fullname: "Najla",
    age:23,
    lastname:"Noori",
}
console.log(`Name: ${person.fullname}, age:${person.age}, lastname:${person.lastname}`);
const arrName=["wajiha","Marwa", "Najla"];
console.log(` First Name: ${arrName[0]}, Second Name:${arrName[1]}, Third Name: ${arrName[2]}`);


const Arrnames= ["Ali","Ahamd",34,true,false]
console.log(Arrnames[0]);
console.log(Arrnames[1]);
console.log(Arrnames[2]);
console.log(Arrnames[3]);
console.log(Arrnames[4]);
console.log(`Arraylength: ${Arrnames.length}`);
function greet(){
    let city= "Kabul";
    console.log(`City:${city}`);
    
    console.log("Hello from the External Javascript File function!");
    console.log(`Name..:${stu_name},Age..: ${age}`);
}
greet();

/*let x1=10;
let y1=20;

let num1=10;
let num2=20;
let sum= num1+num2;
console.log(`sum: ${sum}`);
let difference= num2-num1;
console.log(`difference:${difference}`);
let product= num1*num2;
console.log(`product:${product}`);
let quotient= num2/num1;
console.log(`quotient:${quotient}`);
let reminder=num1%num2;
console.log(`remider:${reminder}`);
let exponentiation=num2 + num1;
console.log(`exponentiation:${exponentiation}`)
let increment= ++num1;
console.log(`increment:${increment}`);
let decrement= --num2;
console.log(`decrement:${decrement}`);

let a=5;
let b= 10;
a+=b;
a+=5;
console.log(`a after +=:${a}`);
a-=b;
console.log(`a after-=: ${a}`);
a*=b;
console.log(`a after *=:${a}`);
a/=b;
console.log(`a after/=:${a}`);
a**=b;
console.log(`a after **=:${a}`);
a%=b;
console.log(`a after%=:${a}`);

let x1=5;
let y1=10;

console.log(` x1==y1:${x1==y1}`);

console.log(` x1!=y1:${x1!=y1}`);
console.log(` x1>y1:${x1>y1}`);
console.log(` x1<y1:${x1<y1}`);
console.log(` x1>=y1:${x1>=y1}`);
console.log(` x1<=y1:${x1<=y1}`);
let a1=10;
let b1=15;
console.log(`a1===b1:${a1===b1}`);

console.log(`a1!==b1:${a1!==b1}`);
let Firstname="wajiah ";
let lastname="naizi";
let fullname= Firstname+""+ lastname;
console.log(`Fullname: ${fullname}`);
let greeting="what a very ";
greeting+="nice day";
console.log(`Greeting:${greeting}`);
let d="Hello";
let e= 5;
let f= d+e;
console.log(`f:${f}`);

let condition1= true;
let condition2= true;


console.log(`codition1 || condition2:${condition1 || condition2}`);
console.log(`codition1 && condition2:${condition1 && condition2}`);
let condition3= false;
let condition4= true;
console.log(`!condition1: ${!condition1}`);
console.log(`!condition3: ${!condition3}`);
console.log(`codition3 || condition4:${condition3 || condition4}`);
console.log(`codition3 && condition4:${condition3 && condition4}`);
let condition5= true;
let condition6= false;
console.log(`codition5 || condition6:${condition5 || condition6}`);
console.log(`codition5 && condition6:${condition5 && condition6}`);
let condition7= false;
let condition8= false;
console.log(`codition7 || condition8:${condition7 || condition8}`);

console.log(`condition7 && condition8:${condition7 && condition8}`);
let qoute="it's a beautiful day!";
console.log(qoute);
let massage= 'He said, "Hello!" ';
console.log(massage);
let fullname1= "hello, i'm "+Firstname+".";
let text= "Loren is good and magical. \nthis is another line.";

let text1= "Loren is good and magical. \"this is another line.\"";

console.log(text);
console.log(text1);
console.log(qoute.length);
 let stu_name1="ahamd";
 let stu_lastname="Noori";


 let Name3 = ` ${stu_name1} ${stu_lastname} `;
 

 let name
console.log(`Fullname:  ${Name3}`);
let temp=45;
if(temp>30) {
    console.log("it is a hot day!");

}


let temp2=25;
if(temp2>30) {
    console.log("it is a hot day!");

} else{
    console.log("it's a pleasant day!");

}

let score= 90;
let grade;
if (score>=90){
    grade="A";

}else if(score>=80){
    grade="B";

}
else if(score>=70){
    grade="C";
}
else if(score>=60){
    grade="D";
}
else {
grade="F";
}
console.log(`Score:${score}, Grade:${grade}`);
let age1=18;
if(age1>=18){
console.log(" you are an adult!");

if(age1>=21){
    console.log("you can drink alcohol!");

} else{
    console.log(" you cannot drink alcohol");
}
} 
let istrue=true;
let isfalse=false;
let x= 10; 
let y2 =5
let result= 10>5;
console.log(typeof result);

console.log(Boolean (x) );
let num=123;
console.log(`before casting: ${typeof num}`);

let num4 = num.toString()
console.log(`After casting: ${typeof num4}`);
console.log(typeof String(num));
let str_num=" 456";
console.log(typeof str_num);
console.log(typeof Number(str_num));
console.log(typeof parseInt(str_num));
let num5=5
let num6= +"5";
console.log(num5+num6);
'ust strict';
function sum1(a, a){
    return a+a
}
let result1= sum1(1,3)
console.log( "sum:",result1);
let day= 8;
let dayname;

switch(day){
    case 1:
        dayname="Monday"
    break;
    case 2:
        dayname="Tuesday"
    break;
    case 3:
        dayname="Wednesday"
       break
       case 4:
        dayname="Thursday"
        break
        case 5:
            dayname="Friday"
            break
            case 7 :case 8:
                dayname="weekend "
            default:
            dayname="invald day"
}
console.log(`Today is ${dayname}`);


let age4= 20;

let res= age4>=20? "your age is greater than 20": "your age less than 20"
console.log(res);
//condition ? "...true"  : "...false"*/
let Playername= prompt("welcome! What is your name");
let Playerage= prompt("how old are you?");
let favElement = prompt("Which element do you like most? (fire, water, earth, air)").toLowerCase();
alert(`welcome: ${Playername}! At:${Playerage}, you're just the right age to master the powers of:${favElement}`);

let potions = ['Healing Potion', 'Mana Elixir', 'Invisibility Draft', 'Fire Resistance']; 
let potionStock = { 
'Healing Potion': { quantity: 5, price: 10 }, 
'Mana Elixir': { quantity: 3, price: 15 }, 
'Invisibility Draft': { quantity: 2, price: 25 }, 
'Fire Resistance': { quantity: 4, price: 20 } 
}; 
let gold= 0;
let brewedPotions = 0; 
let customersHelped = 0; 


for(let i=0; i<3; i++){let customer = prompt("A customer is here! Take their order? (yes/no)").toLowerCase();
    for (let i = 0; i < 3; i++) {
    let customer = prompt("A customer is here! Take their order? (yes/no)").toLowerCase();

    if (customer === "yes") {
        // Show menu using map()
        let menu = potions.map((p, index) => `${index + 1}. ${p} (Stock: ${potionStock[p].quantity}, Price: ${potionStock[p].price} gold)`).join("\n");
        let order = prompt("Here is the potion menu:\n" + menu + "\nWhich potion do they want?");

        // Normalize input
        order = order.trim().toLowerCase();
        let chosenPotion = potions.find(p => p.toLowerCase() === order);

        if (chosenPotion) {
            if (potionStock[chosenPotion].quantity > 0) {
                potionStock[chosenPotion].quantity--;
                gold += potionStock[chosenPotion].price;
                customersHelped++;
                alert(`You sold one ${chosenPotion}! You now have ${gold} gold.`);
            } else {
                alert(`Sorry, the ${chosenPotion} is out of stock!`);
            }
        } else {
            alert("That potion doesn't exist!");
        }
    } else {
        alert("You let the customer leave without buying anything.");
    }
}


    if (customer === "yes") {
        // Show menu using map()
        let menu = potions.map((p, index) => `${index + 1}. ${p} (Stock: ${potionStock[p].quantity}, Price: ${potionStock[p].price} gold)`).join("\n");
        let order = prompt("Here is the potion menu:\n" + menu + "\nWhich potion do they want?");

        // Normalize input
        order = order.trim().toLowerCase();
        let chosenPotion = potions.find(p => p.toLowerCase() === order);

        if (chosenPotion) {
            if (potionStock[chosenPotion].quantity > 0) {
                potionStock[chosenPotion].quantity--;
                gold += potionStock[chosenPotion].price;
                customersHelped++;
                alert(`You sold one ${chosenPotion}! You now have ${gold} gold.`);
            } else {
                alert(`Sorry, the ${chosenPotion} is out of stock!`);
            }
        } else {
            alert("That potion doesn't exist!");
        }
    } else {
        alert("You let the customer leave without buying anything.");
    }
}

// ------------------------------
// 4. Brewing Potions
// ------------------------------
function brewPotion(potionName, amount) {
    if (potionStock[potionName]) {
        potionStock[potionName].quantity += amount;
        brewedPotions += amount;
        alert(`You brewed ${amount} ${potionName}(s)! Stock is now ${potionStock[potionName].quantity}.`);
    } else {
        alert("That potion does not exist in your recipe book!");
    }
}

let brewTimes = 0;
while (brewTimes < 2) {
    let wantBrew = prompt("Do you want to brew more potions? (yes/no)").toLowerCase();
    if (wantBrew === "yes") {
        let brewChoice = prompt("Which potion would you like to brew? (Healing Potion, Mana Elixir, Invisibility Draft, Fire Resistance)");
        let brewAmount = parseInt(prompt("How many would you like to brew?"));
        brewChoice = brewChoice.trim();

        brewPotion(brewChoice, brewAmount);
    }
    brewTimes++;
}
let stockReport = "Potion Stock:\n";
for (let potion in potionStock) {
    stockReport += `${potion}: ${potionStock[potion].quantity} left\n`;
}

alert(
    `${stockReport}\nYou earned ${gold} gold today.\n` +
    `Great job, ${playerName}! You brewed ${brewedPotions} potion(s) and helped ${customersHelped} customer(s) today!`
);