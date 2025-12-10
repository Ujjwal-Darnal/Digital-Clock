// select the html elements where we will display out hours,minutes,seconds and date
let hour = document.getElementById("hour");
let minute = document.getElementById("minute");
let second = document.getElementById("second");
let ampm = document.getElementById("ampm")
let date = document.getElementById("date");

//to update the clock every second
function updateClock(){

    //to get the current date and time
    let now = new Date();

    //to extract the current hours,minutes and seconds.
    let hr = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    //to find am or pm
    let period = "AM";
    if(hr>=12){
        period = "PM"
    }

    //to convert into 12 hour format
    if(hr>12){
        hr = hr - 12;
    }
    if(hr===0){
        hr = 12;
    }

    //adding leading zeros if hr,min and sec are less than 10.
    //using ternary operators
    hr = hr<10? "0" + hr: hr;
    min = min<10? "0" + min:min;
    sec= sec<10? "0" + sec:sec;

    //update the html elements with the current time
    hour.innerText = hr;
    minute.innerText = min;
    second.innerText = sec;
    ampm.innerText = period;

    //display the current date
    date.innerText = now.toDateString(); // it will return the date as a string value

    }
// run the updateClock function every 1 second
    setInterval(updateClock,1000);


    //run the clock immediately when the page loads
    updateClock();

