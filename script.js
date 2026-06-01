// Typing Effect

const text =
  "May your life be filled with happiness, success, love and endless smiles ❤️";

let index = 0;

function typeText(){

  if(index < text.length){

    document.querySelector(".typing").innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 60);
  }
}

typeText();


// Popup

const surpriseBtn = document.getElementById("surpriseBtn");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closeBtn");

surpriseBtn.onclick = () => {

  popup.style.display = "flex";

  // Confetti Effect

  confetti({
    particleCount: 200,
    spread: 120,
    origin: { y: 0.6 }
  });
};

closeBtn.onclick = () => {
  popup.style.display = "none";
};

window.onclick = (e) => {

  if(e.target == popup){
    popup.style.display = "none";
  }
};


// Automatic Confetti Every Few Seconds

setInterval(() => {

  confetti({
    particleCount: 80,
    spread: 100,
    origin: {
      x: Math.random(),
      y: Math.random() - 0.2
    }
  });

}, 4000);