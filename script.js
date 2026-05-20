let count = 0;
let progress = document.querySelector(".progress-fill")
let percentageBox = document.querySelector("#Download");

let interv = setInterval(function(){
    if(count <= 99){
        count++;
        progress.style.width = `${count}%`
        percentage.textContent = `${count}%`
    }
    else{
        document.querySelector("#Download").textContent = "Download Successfully"
        clearInterval(interv);
    }
}, 100);