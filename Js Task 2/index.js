// Task 1
var studentName = "Aravindh" ;
let age = 23 ;
const course = "java";
let mark = 80 ;

console.log("studentName :",studentName);
console.log("age :", age);
console.log("course :", course);
console.log("mark :", mark);


// Task 2
var name = "Enter The Name" ;
var age = "Enter The Age" ;

console.log(prompt(name));
alert(prompt(age));

// Task 2

var Name = prompt("Enter the name");
let age = prompt("Enter the age");

console.log("Name :", Name);
alert("age :"+ age)

// Task 3

var name = "Aravindh";
var age = 23 ;
let isStudent = true ;
let studentName ;
let studentAge = null


console.log("name :",typeof name);
console.log("age :" ,typeof age);
console.log("isStudent :", typeof isStudent);
console.log("studentName :", typeof studentName );
console.log("studentAge :", typeof studentAge);

//Task 4

let products = [ "shirt","pant","shoes","watch","bag","cap"] ;

console.log(products[0]);
console.log(products[3])
console.log(products[products.length-1]);
console.log(products);

// Task 5

let employee ={
    name : "Aravindh",
    age : 23,
    role : "java developer",
    salary : 20000
}

console.log(employee.name);
console.log(employee.age);
console.log(employee.role);
console.log(employee.salary);

// Task 6

let productprice =500
let quanity = 3

let totalprice = productprice * quanity ;
let discount = 100;
let finalamount = totalprice - 100

console.log("totalprice :",totalprice);
console.log("discount :",discount);
console.log("finalamount",finalamount);


// Task 7

console.log(25 > 20); // true
console.log(15 < 10);  //false
console.log(50 == "50");  //true
console.log(50 === "50");  //false
console.log(100 != "100"); // false
console.log(100 !== "100"); // true


// Task 8

console.log(10 > 5 && 20 > 15 || 5 > 10);  // true

console.log(10 < 5 || 20 >= 20 && 5 == "5"); // true

console.log(15 === "15" || 10 > 5 && 8 < 3); // false

console.log(20 >= 20 && 5 !== "5" || 10 < 5); // true

console.log(25 < 20 || 30 == "30" && 10 >= 10); // true



// Task 9

let passwordCorrect = false;

let password =passwordCorrect ? "login successfull" : "invailed password" ;

console.log(password);


//Task 10

let mark1 = "80";
let mark2 = "70";

let newmark1 = Number(mark1);
console.log(newmark1);

let newmark2 = Number(mark2);
console.log(newmark2);

let totalmark = newmark1+newmark2 ;
console.log(totalmark);
console.log(typeof totalmark)
 
// Task 10

let mark1 = "80";
let mark2 = "70";

let total = Number(mark1) + Number(mark2);

console.log(total);


// Task 11

let age = 18;

if (age > 18) {

    console.log("You can vote");
}

else {
    console.log("You cannot vote");
    
}


// Task 12

let mark = 101 ;

if (mark >=90 && mark <= 100) {
    console.log( "A GRADE");
     
}

else if (mark >=75 && mark <=89){
    console.log( "B GRADE");
}

else if (mark >=50 && mark<=74){
    console.log( "C GRADE");
}

else if (mark >=0 && mark <=49){
    console.log( "FAIL");
}

else{
    console.log( "INVAILD MARK");
}


// Task 13

let time = 25;

if (time >=1 && time <=6) {
    console.log("Early Morning");
    
}

else if (time >=7 && time<=12){
        console.log("Good Morning");
}

else if (time >=13 && time<=15){
    console.log("good afternoon");
    
}
else if (time >=16 && time <=19){
     console.log("good evening");
}
else if (time >=20 && time <=24){
     console.log("good night");
}

else{
     console.log("Invaild Time");
}

// task 14
let age = prompt("Enter you age");
let height = prompt("Enter your height");
let weight = prompt("Enter ypur weight");

if (age >=21) {
    if (height>= 170) {
        if (weight >=70) {
            alert("all is eligible");
            
            
        }else {
            alert(`your weight is ${weight}kg old only but wants 70 above`);
            
        }
        
    }
    else {
        alert(`your height is ${height}cm old only but wants 170 above`);
        
    }

}else{
    alert(`your age is ${age} old only, but wants 21 above`);
    
}

// task 15

let trfficlight = "yellow";

switch (trfficlight) {
    case "red" :console.log("STOP");break;
    case "green" : console.log("GO"); break;
    case "yellow" :console.log("READY");break;

    default: console.log("invaild light");break;
}

/////////////////////////////////////////////////////////////////////////////////////////




