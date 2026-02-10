const SITE_LOCKED = true; // change to false when ready

// wait for DOM (THIS fixes the white page)
document.addEventListener("DOMContentLoaded", () => {

  if (SITE_LOCKED) {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      flex-direction:column;
      font-family:Poppins,sans-serif;
      background:linear-gradient(135deg,#ffdde1,#ee9ca7);
      color:#333;
      text-align:center;
    ">
      <h1>🔒 Coming Soon</h1>
      <p>This page is not ready yet 😌</p>
    </div>
  `;
  return;
}

const password = prompt("Password please 😌");
if (password !== "love you jaan!") {
  document.body.innerHTML = "Access denied 😬";
  throw new Error("Blocked");
}
  const line1 = document.getElementById("line1");
  const line2 = document.getElementById("line2");
  const question = document.getElementById("question");
  const yesBtn = document.getElementById("yes");
  const noBtn = document.getElementById("no");
  const reveal = document.getElementById("reveal");
  const revealText = document.getElementById("revealText");
  const finalCard = document.getElementById("finalCard");
  const heartsContainer = document.querySelector(".hearts");

  // typing effect
  function typeText(element, text, delay, callback) {
    element.textContent = "";
    let i = 0;
    const interval = setInterval(() => {
      element.textContent += text[i];
      i++;
      if (i === text.length) {
        clearInterval(interval);
        if (callback) callback();
      }
    }, delay);
  }

  // intro sequence
  typeText(line1, "Hey you ❤️", 100, () => {
    setTimeout(() => {
      typeText(line2, "I've been meaning to ask you something...", 80, () => {
        setTimeout(() => {
          question.classList.remove("hidden");
        }, 600);
      });
    }, 500);
  });

  function confettiBlast(count = 120) {
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor =
      ["#ff4d6d", "#ffb703", "#ffd166", "#ef476f"][Math.floor(Math.random() * 4)];
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
    confetti.textContent = Math.random() > 0.5 ? "💖" : "";
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 3000);
  }
}

  // NO button runs away
  noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 80 + "%";
    noBtn.style.top = Math.random() * 80 + "%";
  });

  // YES click → reveal sequence
yesBtn.addEventListener("click", () => {
  question.style.display = "none";
  reveal.classList.remove("hidden");
  revealText.classList.remove("hidden");
  finalCard.classList.add("hidden");

  typeText(revealText, "Mujhe pata tha tum YES hi bologe 😌", 80, () => {
    setTimeout(() => {
      typeText(
        revealText,
        "Waise bhi mujhse bachke kaha jaathe tum...",
        80,
        () => {
          setTimeout(() => {
            typeText(
              revealText,
              "Wapas mere paas he tohh aana hai naa❤️",
              80,
              () => {
                setTimeout(() => {
                  revealText.classList.add("hidden");
                  finalCard.classList.remove("hidden");
                  confettiBlast(); // 🎉 BOOM
                }, 600);
              }
            );
          }, 700);
        }
      );
    }, 600);
  });
});

  // floating hearts
  setInterval(() => {
    const heart = document.createElement("span");
    heart.textContent = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }, 400);

});
