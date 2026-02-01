let btn = document.querySelector(".control span")

btn.onclick = function(){
    let name = window.prompt("Write Your Name")
    console.log(name)

    let spanName = document.querySelector(".name span")
    if(name == null || name == ""){
        spanName.innerHTML = "Unknown"
    }else{
        spanName.innerHTML = name
    }

    document.querySelector(".control").style.display = "none"

}


let cards = Array.from(document.querySelectorAll(".game-block"))

// let orderRange = [...Array(cards.length).keys()]
let orderRange = Array.from(Array(cards.length).keys())

console.log(orderRange)
shuffle(orderRange)
console.log(orderRange)

cards.forEach(function(card,index){
    card.onclick = function(){
        // card.classList.toggle("rotate")
        flipBlock(card)
    }
    card.style.order = orderRange[index]
})

function flipBlock(selectedBlock){
        selectedBlock.classList.add('rotate')

        let allFlippedBlock = cards.filter(flippedBlock => flippedBlock.classList.contains("rotate"))
        if(allFlippedBlock.length === 2){
            // Stop Clicking Function
            stopClicking()
            // Check Matched Block Function
            checkMatch(allFlippedBlock[0], allFlippedBlock[1])
        }
}

function stopClicking(){
    document.querySelector(".container").classList.add("no-clicking")

    setTimeout(() => {
        document.querySelector(".container").classList.remove("no-clicking")
    }, 1000)
}

function checkMatch(first , secound){
    let triesSpan = document.querySelector(".tries span")

    if(first.dataset.game === secound.dataset.game){
        first.classList.remove("rotate")
        secound.classList.remove("rotate")

        first.classList.add("match")
        secound.classList.add("match")
    }else{
        triesSpan.innerHTML = Number(triesSpan.innerHTML) + 1

        setTimeout(() => {
            first.classList.remove("rotate")
            secound.classList.remove("rotate")
        }, 1000)
    }

    // Check Game Over
    setTimeout(() => {
        const winningMessege = "You Win"

    })

}

function shuffle(arrey){
    let current = arrey.length,
    temp,
    orderRangeRandom;

    while(current > 0){
        // Get Random Number
        orderRangeRandom = Math.floor((Math.random()*current))

        // Decrease Length By One
        current--;

        //[1] Save Current Element In Stash
        temp = arrey[current]

        //[2] Current Element = Random Element
        arrey[current] = arrey[orderRangeRandom];

        //[3] Random Element = Get Element From Stash
        arrey[orderRangeRandom] = temp ;
    }
    return arrey;
}
