// ----------------------------
// UPPGIFT 4 – variabler
// ----------------------------

// 1. Checkboxen
const checkbox = document.getElementById("divStyle");

// 2. Alla textfält (samling)
const textfields = document.getElementsByClassName("textfield");

// 3. Knappen
const button = document.querySelector("#removeBtn");

// 4. Div-elementet
const outputDiv = document.querySelector(".output");


// ----------------------------
// UPPGIFT 5 – funktion som eventlyssnare
// ----------------------------

function handleTextInput(e) {
  // skriv ut avsändaren i konsolen
  console.log("Event från:", e.target);

  // name-attributet
  const fieldName = e.target.name;

  // om det är content → skriv värdet i div:en
  if (fieldName === "content") {
    outputDiv.innerHTML = e.target.value;
  }
}


// ----------------------------
// UPPGIFT 6 – eventlyssnare
// ----------------------------

// 1) Checkboxen ändrar bakgrundsfärg på div:en
checkbox.addEventListener("change", function () {
  // färgen hämtas från första textfältet (color)
  const colorValue = textfields[0].value;
  outputDiv.style.backgroundColor = colorValue;
});

// 2) Textfälten använder handleTextInput
for (let i = 0; i < textfields.length; i++) {
  textfields[i].addEventListener("input", handleTextInput);
}

// 3) Knappen tar bort div-elementet helt
button.addEventListener("click", function () {
  outputDiv.remove();
});
