const memories = [
    {
        image: "assets/kitchen.jpg",
        text: "It was 12am, and we kept our voices to a whisper."
    },
    {
        image: "assets/ice.jpg",
        text: "''Your breasts are getting bigger! Have you thought about wearing a bra?,'' said my grandma."
    },
    {
        image: "assets/fridge.jpg",
        text: "I got ice for her water, being as quiet as possible."
    },
    {
      image: "assets/grandpa.jpg",
        text: "My grandpa got ready for bed in the other room. \n\nWhy was I so terrified he could hear us?"
    },
];

let currentMemory = 0;

window.addEventListener("DOMContentLoaded", function() {
    document.getElementById("memoryPhoto").src = memories[0].image;
    document.getElementById("memoryText").textContent = memories[0].text;
});

const photo = document.getElementById("memoryPhoto");
const text = document.getElementById("memoryText");
photo.src = memories[0].image;
text.textContent = memories[0].text;
const nextButton = document.getElementById("nextMemory");

nextButton.addEventListener("click", function() {

    if (currentMemory >= memories.length) {
        currentMemory = 0;

} else {
    currentMemory++;
}

    photo.src = memories[currentMemory].image;
    text.textContent = memories[currentMemory].text;
    
    if (currentMemory === memories.length -1) {
        nextButton.textContent = "replay";
    } else {
        nextButton.textContent = "continue";
    }

});