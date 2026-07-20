let score = 0;

let username = prompt("What is your name?");

while (username === ""){
    username = prompt('Oops lets try again, what is your name?');
}

alert(`Awesome, welcome to the pop quiz ${username}!`);

let favoritecolor = prompt("What is Jennifers favorite color?\nRed\nBlue\nGreen");

while (favoritecolor!="Red" && favoritecolor!="Blue" && favoritecolor!="Green"){
    favoritecolor = prompt(`Oops your answer must be one of the options below.
        Red
        Blue
        Green`);    
}

if (favoritecolor==="Blue"){
    score = score + 1;
    alert(`Great job ${username}, Keep it Rolling!
        Score = ${score}`);
} else {
    alert(`Oops Missed That One, Keep Trying!
        Score = ${score}`);
}

let favoritecity = prompt("What is Jennifer's favorite city?\nBoston\nNew York\nTampa");

while (favoritecity!="Boston" && favoritecity!= "New York" && favoritecity!="Tampa"){
    favoritecity = prompt("Oops your answer must be one of the options below.\nBoston\nNew York\nTampa");
}

if (favoritecity==="New York"){
    score = score +1;
    alert (`Nailed it ${username}, keep going!
        Score = ${score}`);
}else {
    alert(`Oops Missed That One, Keep Trying!
        Score = ${score}`);
}

let favoriteanimal = prompt ("What is Jennifer's favorite animal?\nLions\nTigers\nBears");

while (favoriteanimal!="Lions" && favoriteanimal!="Tigers" && favoriteanimal!="Bears"){
    favoriteanimal = prompt("Oops your answer must be one of the options below.\nLions\nTigers\nBears");
} 

if(favoriteanimal==="Lions"){
    score = score +1;
    alert (`Well done ${username}, you're all done!
        Score = ${score}`);
}else{
    alert(`Oops Missed That One but you're all done, way to finish!
        Score = ${score}`);
}

if(score===3){
    alert ("You got them all right!");
}else if (score===2){
    alert ("66% correct!");
}else if (score===1){
    alert ("One right, better than no answers right!");
}else{
    alert("I think you should hang out with Jennifer more");
}
