let fruits = ["apple", "banana", "cherry"];
for (let i=0; i<fruits.length; i++){
    console.log(fruits[i]);
    
}
//////////////////////

let colors = ["red ", "green ", "blue "];
let outputPara = document.querySelector('#output');
for (let color of colors) {
            outputPara.innerHTML += color + " ,";
        }

/////////////////////

for(let i=1; i<=10; i++){
    console.log(i);
    
}

/////////////////////
let i=5
while (i>=1){
    console.log(i);
    i--
}

////////////////////

let namelist=["Ali", "Sara", "Ahmed"]
let divoutput =document.querySelector("#names")
for (let name of namelist){
    divoutput.innerHTML +=name + " ,"
}

/////////////////////////

function changeText() {
    document.querySelector('#status').innerHTML = 'Loading...';
}


////////////////////

function calculateSum() {
    let numbers = [5, 10, 15];
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    let result=document.querySelector('#sum')
    result.innerHTML = `Sum: ${total}`;
}

/////////////////////

function displayCities() {
    let place = ["Karachi", "Lahore", "Quetta"];
    let citiesString = "";

    for (let i = 0; i < place.length; i++) {
        citiesString += place[i]+ ", ";
        
    }

    document.querySelector('#cities').innerHTML = citiesString;
}

//////////////////////////

for (let i=0; i<=20; i++){
    if (i%2==0){
        console.log(i);
        
    }
}

////////////////////

// Create an array of numbers [45, 22, 89, 100], and use a loop to find and display the
// largest number in a paragraph with ID max.

function largestNumber(){
    let numbers= [45, 22, 89,101, 100];
    let highestNumber=0;

    for (let i=0; i<numbers.length; i++){
        if (numbers[i]>highestNumber){
            highestNumber =numbers[i]
        }
    }
    document.querySelector("#max").innerHTML= highestNumber;
}

//////////////////////

// Use document.querySelector to select a div with ID result and change its text to "Task Complete".

function task(){
    let sring= "Task Completed"
    document.querySelector("#result").innerHTML = sring;
}

////////////////////////////

// Given an array of temperatures [30, 35, 32, 40], use a loop to calculate the average and
// display it inside an element with ID averageTemp.
function averagetask(){
let temperatures =[30, 35, 32, 40];
let sum=0;
for(let i=0; i<temperatures.length; i++){
    sum +=temperatures[i];
}
let average = sum/temperatures.length;
console.log(average)
}

/////////////////////////////

// Create a loop that adds all the numbers from 1 to 100 and shows the total inside a
// paragraph with ID totalSum.

function total100(){
    var sum=0;
    for (let i=1; i<=100; i++){
        sum +=i;
    }
    document.querySelector("#totalsum").innerHTML = sum
}

// Use a loop to print all values of the array ["dog", "cat", "bird"] into a single paragraph with
// ID animals.

function animals(){
    let output = "";
    let animalsname= ["dog", "cat", "bird"];
    for (let i=0; i<animalsname.length; i++){
         output += animalsname[i];
    }
    document.querySelector("#animal").innerHTML = output
}

// Use document.querySelector to select a heading with ID title and change its text to
// "Welcome to JavaScript!".

document.querySelector("#title").innerHTML= "Welcome to JavaScript!"

// Create a loop that prints all numbers between 1 and 50 that are divisible by 5, and log
// them to the console.
 for (let i=0; i<50; i++){
    if (i%5==0){
        console.log(i)
    }
 }

//////////////////////
let check =0;
let scores = [80, 60, 90, 70];
for (let i=0;i<scores.length; i++){
    if (scores[i]>75){
       check = check +1;
    }
}

document.querySelector("#highscore").innerHTML = check;

//////////////////////

document.querySelector("#message").innerHTML = "Updated Successfully"

/////////////////////

let subjects= ["Math", "Science", "English"];
let outfinal="";
for (let i=0;i<subjects.length; i++){
    outfinal +=subjects[i];
}
document.querySelector("#subjectList").innerHTML = outfinal

//////////////////////
let num = [45, 67, 12, 89, 34]
let highestNumber= 0;
for (let i = 0; i<num.length; i++){
    if(highestNumber>num[i]){
        highestNumber=num[i]
    }
}
console.log(highestNumber);

////////////////////
       
let counter=0;
let even = [3, 8, 6, 1, 9, 2]
for (let i=0; i<even.length; i++){
    if (even[i]%2==0){
       counter = counter +1;
       
    }
}
 console.log(counter)

 /////////////////////
let sum1=0;
 let number1=[20, 30, 40, 50]
 for (let i=0;i<number1.length; i++){
    sum1 += number1[i]
 }
 let average =0;
 average= sum1/number1.length
 console.log(average);
 
 /////////////////////////
let newarray = []
 let oldarray= [2, 4, 6, 8, 10]
 for (let i=0;i<oldarray.length;i++){
    newarray.push(oldarray[i]*3)
 }
 console.log(newarray);

 //////////////////////


 let check1 = [1, 3, 5, 7, 9]
 let counter1 =0;
 for (let i=0; i<check1.length; i++){
    if (check1[i]>4){
        counter1 +=1
    }
 }
 console.log(counter1)

 /////////////////////
 let sum=0
 let addition = [10, 15, 20, 25, 30];
 for (let i=0; i<addition.length;i++){
    if (addition[i]%5==0){
        sum +=addition[i];
    }
 }
 console.log(sum);

 ////////////////////
let numCheck= [10, 20, 30, 40, 25]

 for (let i=0; i<numCheck.length;i++){
    if (numCheck[i]==25){
        console.log("Yes, 25 exist in this array")
        break;
    }
 }

 ////////////////////

 let juice1= [1, 2, 3]
 let juice2= [4, 5, 6]
 let jointarray=0
 for (let i=0; i<juice1.length;i++){
   jointarray.push(juice1[i]+juice2[i]) 
 }

  for (let i=0; i<juice1.length;i++){
    console.log(jointarray)
 }

 ///////////////////////////

 let secondlargest = [10, 99, 23, 87, 56];
 let big =0;
 let largest=0;
 for (let i=0; i<secondlargest.length; i++){
        if (secondlargest[i]>largest[i]){
            largest[i] = largest[i] 
            secondlargest[i]= largest[i]
        }
 }
 console.log(largest)

 ////////////////////////

//  let anyarray = [1, 2, 3, 4, 5];
//  for (let i=0;i<anyarray.length; i++){
//     let temp =anyarray[i];
//     anyarray[i]= anyarray[length]
        
//  }

//////////////////////////

for (let i=2; i<50; i++){
    console.log(i)
}

////////////////////////
let small =[11, 4, 99, 2, 47]
let biggest =0
let smallest=0

for (let i=0;i<small.length; i++){
        if(small[i]>biggest[i]){
            biggest[i]=small[i]
        }else{
            smallest[i]=small[i]
        }
        let difference = biggest[i]-smallest[i]
}

/////////////////////////

negativeArray = [0, -1, -5, 6, 8, -3];
let negative =0;
for (let i=0;i<negativeArray.length;i++){
    if (negativeArray[i]<=-1){
        negative +=negative
    }
}
console.log(negative);

/////////////////////////////

let array =[2, 2, 2, 2, 2]
let equal =0;
for (let i=0; i<array.length;i++){
    if(array[i]==array[i+1]){
        equal += equal; 
    }else {
        console.log("All the elements aren't equal")
        break;
    }
}
if (equal == array.length){
    console.log("All the elements are equal");
    
}



 


 