// ch=9-11 USER INPUT & CONDITIONAL STATEMENT
// 1)
var city = prompt("Enter your city");
if(city.toLowerCase() === "karachi"){
    alert("Welcome to city of lights");
}
else{
    alert("wellcome");
};
// 2)
var userGender = prompt("Enter your gender");
var message;

if (userGender.toLowerCase() == "male") {
  message = " Good Morning Sir.";
} else if (userGender == "female") {
  message = " Good Morning Ma’am.";
} else {
  message = "incorrect input..";
}
alert(message);
// 3)
var  roadTraffic = prompt("Enter the color of the traffic signal (red, yellow, or green):");
var   signalColor;
if (roadTraffic.toLowerCase()== "red"){
signalColor="Must Stop ";
}else if (roadTraffic =="yellow"){
signalColor="Ready to move ";
}else if (roadTraffic =="green"){
signalColor="Move now ";
}else{
    signalColor="Invalid input. Please enter 'red', 'yellow', or 'green'. ";
}
alert(signalColor);
// 4)
var remainingFuel=+prompt("Enter the remaining fuel in your car (in litres):");
var remainingFuelString = parseFloat(remainingFuel);
if (remainingFuel<0.25){
    alert("Please refill the fuel in your car");
}else{
    alert("you can go");
};
// 5)
var a = 4; 
if (++a === 5){ 
alert("given condition for variable a is true"); 
} 
 var b = 82; 
if (b++ === 83){ 
alert("given condition for variable b is true"); 
} 
 var c = 12; 
if (c++ === 13){ 
alert("condition 1 is true"); 
} 
if (c === 13){ 
alert("condition 2 is true"); 
} 
if (++c < 14){ 
alert("condition 3 is true"); 
} 
if(c === 14){ 
alert("condition 4 is true"); 
}
 var materialCost = 20000; 
var laborCost = 2000; 
var totalCost = materialCost + laborCost; 
if (totalCost === laborCost + materialCost){ 
alert("The cost equals"); 
} 
 if (true){ 
alert("True"); 
} 
if (false){ 
alert("False"); 
} 
 if("car" < "cat"){ 
alert("car is smaller than cat"); 
} ;
// 6)

var subject1Marks=+prompt("Enter marks for subject 1");
var subject2Marks=+prompt("Enter marks for subject 2");
var subject3Marks=+prompt("Enter marks for subject 3");
var totalPosssibleMarks=+prompt("Enter total posssible marks");

var totalObtaineMarks= subject1Marks+subject2Marks+subject3Marks;
var persentage=(totalObtaineMarks/totalPosssibleMarks)*100;
var grade;
var remarks;

if(persentage>=80){
    grade = "A-one";
    remarks = "Excellent";
}else if(persentage>=70){
    grade = "A";
    remarks = "Good";
}else if(persentage>=60){
    grade = "B";
    remarks = "You need to improve";
}else{
     grade = "Fail";
    remarks = "Sorry";
};

document.write(
    "<h1>Marks Sheet</h1><p>Total marks :"+totalPosssibleMarks+"</p><p> Marks obtained :"
    +totalObtaineMarks+"</p><p>Percentage :"+persentage.toFixed(2)+"%</p><p>Grade :"+grade+"</p><p>Remarks "+
    remarks+"</p>"
);
// 7)
var secretNumber =6;
var userGuess =+prompt("Guess the secret number (between 1 and 10):");
if (userGuess===secretNumber){
    alert("Bingo! Correct answer");
}else if (userGuess + 1 === secretNumber){
   alert("Close enough to the correct answer");
}else {
  alert("Incorrect guess. The secret number was " + secretNumber + ".");
};
// 8)
var numberCheck=9;
var answer;
if (numberCheck % 3 ===0){
  answer=numberCheck ,"is divided by 3";
}else{
      answer=numberCheck ,"is not divided by 3";
};
alert(answer);
// 9)
var userInput=+prompt("Enet a number");
var number;
if (userInput % 2 ===0){
 number=numberCheck ,"is an even number .";
}else{
      number=userInput ,"is an even number .";
};
alert(number);
// 10)
var temperature=+prompt("Enter the temperature");
var result;
if(temperature>40){
    result = "It is too hot outside.";
   
}else if(temperature>30){
   result = "The Weather today is Normal.";
}else if(temperature>20){
   result = "Today’s Weather is cool.";
}else if(temperature>10){
   result = "OMG! Today’s weather is so Cool.";
}else{
    result = "The temperature is very low.";
};
document.write("<br><br>"+result);
// 11)
var num1 =+prompt("Enter 1st number");
var operator=+prompt("Enter the operation (+, -, *, /, %):");
var num2=+prompt("Enter 2nd number");
var calculated;

if (operator === "+"){
    calculated=num1+num2;
}else if (operator === "-"){
    calculated=num1-num2;
}else if (operator === "*"){
    calculated=num1*num2;
}else if (operator === "/"){
   if (num2 === 0) {
        result = "Error: Division by zero is not allowed.";
    } else {
        result = num1 / num2;
    }
}else if (operator === "%"){
    calculated=num1%num2;
}else {
    result = "Error: Invalid operator.";
};
alert("Resulte :"+result);

// ch=12-13 IF…ELSE & ELSE IF STATEMENT, TESTING SET OF CONDITIONS
// 1)
var inputchar ="H"; 
var charCode = inputchar .charCodeAt(72);
 
if (charCode >= 48 && charCode <= 57){
     console.log(inputchar + " is a number.");
}else if (charCode >= 65 && charCode <= 90){
    console.log(inputchar + "is an uppercase letter.");
}else if (charCode >= 97 && charCode <= 122){
    console.log(inputchar + " is a lowercase letter.");
}else {
    console.log(inputchar + " is a special character or not a single character.");
};
// 2)

var num1=+prompt("Enter the 1st integer:");
var num2=+prompt("Enter the 1st integer:");

if (num1 > num2){
     console.log("The larger number is: " + num1);
}else if (num2 > num1){
    console.log("The larger number is: " + num2);
}else {
    console.log("The two integers are equal: " + num1);
};

// 3)
var userNum=+prompt("Enter a number :");

if (userNum>0){
    console.log("The number is positive.");
}else if (userNum < 0){
    console.log("The number is negative.");
}else {
     console.log("The number is zero.");
};

// 4)

var charCheck="A";
 var isVowel;
 var lowerCase=charCheck.toLowerCase();
 if (lowerCase ==="a" || lowerCase ==="e" ||lowerCase ==="i" ||lowerCase ==="o" ||lowerCase ==="u" ){
    isVowel=true;
}else {
    isVowel=false;
}
 console.log( isVowel);

// 5)

var correctPassword="secert password12345";
var  userPassword =+prompt("Enter password ");

if ( userPassword === null){
    alert("Please enter your password");
}else{
    if (userPassword === correctPassword){
        alert("Correct! The password you entered matches the original password");
    }else{
         alert("Incorrect password");
    }
};

// 6)

var greeting; 
var hour = 13; 
if (hour < 18) { 
greeting = "Good day"; 
}else {
greeting = "Good evening"; 
} 

// 7)
