const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const question = document.getElementById("question");
const gif = document.getElementById("gif");
const loader = document.getElementById("loader");
const subtext = document.getElementById("subtext");

// Tombol NO kabur
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Klik YES → loading → result
yesBtn.addEventListener("click", () => {
  // Sembunyikan awal
  question.style.display = "none";
  gif.style.display = "none";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";

  // Tampilkan loading
  loader.style.display = "block";

  setTimeout(() => {
    loader.style.display = "none";
    question.style.display = "block";
    gif.style.display = "block";

    question.innerText = "I knew it 😍💖";
    gif.src = "love.gif";
  }, 2000);
});