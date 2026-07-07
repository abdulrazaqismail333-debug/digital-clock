function updateClock(){

const now = new Date();

let hours = now.getHours();
let minutes = now.getMinutes();
let seconds = now.getSeconds();

let greeting = "";

if(hours < 12){
greeting = "🌅 Good Morning";
}
else if(hours < 18){
greeting = "☀️ Good Afternoon";
}
else{
greeting = "🌙 Good Evening";
}

const ampm = hours >= 12 ? "PM" : "AM";

hours = hours % 12;
hours = hours ? hours : 12;

hours = String(hours).padStart(2,'0');
minutes = String(minutes).padStart(2,'0');
seconds = String(seconds).padStart(2,'0');

document.getElementById("clock").innerHTML =
`${hours}:${minutes}:${seconds} ${ampm}`;

document.getElementById("greeting").innerHTML = greeting;

const options = {
weekday:"long",
year:"numeric",
month:"long",
day:"numeric"
};

document.getElementById("date").innerHTML =
now.toLocaleDateString("en-US",options);

}

updateClock();

setInterval(updateClock,1000);
