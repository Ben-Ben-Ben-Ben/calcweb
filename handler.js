const display = document.getElementById("Display")

let mode = "+"
let changingMode = false
let previousKeyed = 0

function OnEqualsClick(){
    if (mode === "-"){
        previousKeyed -= Number(display.value)
        display.value = previousKeyed
    } else if (mode === "+"){
        previousKeyed += Number(display.value)
        display.value = previousKeyed
    }
}

function OnClearClick(){
    display.value = "0"
    previousKeyed = 0
}

function OnNumberClick(numberString){
    if (display.value === "0" || changingMode) {
        display.value = ""
        changingMode = false
    }
    display.value += numberString
}

function OnModeClick(operation){
    OnEqualsClick() // updates current tally BEFORE new operation

    mode = operation
    changingMode = true

    display.value = previousKeyed
}