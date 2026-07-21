document.getElementById("btn").onclick = function () {
    alert("Hello Abubakar!");
};

function addToDisplay(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    let result = eval(document.getElementById("display").value);
    document.getElementById("display").value = result;
}

function clearDisplay() {
    document.getElementById("display").value = "";
      }²
