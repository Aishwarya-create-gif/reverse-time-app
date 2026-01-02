var timerText = document.querySelector('#timerText')
var timerinput = document.querySelector('#timerinput')
var btnStart = document.querySelector('#btnStart')
var btnStop = document.querySelector('#btnStop')
var statusText = document.querySelector('#statusText')


timerText.innerHTML = "00 : 00"
statusText.innerHTML = "Timer is ready."
  
btnStart.addEventListener('click',()=>{
    if(timerinput.value === ""){
        alert("Time is required!")
        return
    }
    totalSeconds = Number.parseInt(timerinput.value) * 60
    timerObj = setInterval(()=>{
        totalSeconds -=1

        if(totalSeconds <= 0){
            clearInterval(timerObj)
            statusText.textContent = "Timer is stopped."
        }
        
        let minutes = Math.floor(totalSeconds / 60)
        let seconds = totalSeconds % 60

        let mDisplay = minutes < 10 ? "0" + minutes : minutes
        let sDisplay = seconds < 10 ? "0" + seconds : seconds
        timerText.innerHTML = mDisplay + " : " + sDisplay
    },1000)


    statusText.innerHTML = "Timer is running."

})

btnStop.addEventListener('click',()=>{
    totalSeconds = 0

    clearInterval(timerObj)
    statusText.textContent = "Timer is stopped."
})