const container = document.getElementById("container");

container.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  const loveIcon = e.target.closest(".fa-heart");

  //   Copy functionality

  if (btn) {
    if (btn.innerText.includes("Copy")) {
      // console.log(btn.parentNode.parentNode.children[2].children[0].innerText);
      let textCopy =
        btn.parentNode.parentNode.children[2].children[0].innerText;

      navigator.clipboard
        .writeText(textCopy)
        .then(() => alert("Copied:" + textCopy))
        .catch((err) => console.error(err));

      const copy = document.getElementById("copy").innerText;
      const copyNum = Number(copy) + 1;
      document.getElementById("copy").innerText = copyNum;

      const dropCopy = document.getElementById("dropCopy").innerText;
      const dropCopyNum = Number(dropCopy) + 1;
      document.getElementById("dropCopy").innerText = dropCopyNum;
    }

    // call functionality
    else if (btn.innerText.includes("Call")) {
      const star = document.getElementById("star").innerText;
      if (Number(star < 20)) {
        alert("Insufficient Balance");
        return;
      }
      const newStarNum = Number(star) - 20;
      document.getElementById("star").innerText = newStarNum;

      const dropStar = document.getElementById("dropStar").innerText;
      const newDropNum = Number(dropStar) - 20;
      document.getElementById("dropStar").innerText = newDropNum;
      const number =
        btn.parentNode.parentNode.children[2].children[0].innerText;
      alert(`📞 Calling ${number}`);
      let textCopy =
        btn.parentNode.parentNode.children[1].children[0].innerText;

      let time = new Date().toLocaleTimeString();

      const historyContainer = document.getElementById("historyContainer");
      const newDiv = document.createElement("div");
      newDiv.innerHTML = ` <div
            class="flex justify-between items-center rounded-xl  p-6 bg-white mb-5"
          >
            <div>
              <p>${textCopy}</p>
              <p class="font-semibold">${number}</p>
            </div>
            <div>${time}</div>
          </div>`;

      historyContainer.appendChild(newDiv);
    }
  } else if (!loveIcon.classList.contains("text-red-500")) {
    const heart = document.getElementById("heart").innerText;
    const dropHeart = document.getElementById("dropHeart").innerText;
    loveIcon.classList.add("text-red-500");
    let numberIncrease = Number(heart) + 1;
    let numberIncreaseOfDrop = Number(dropHeart) + 1;

    document.getElementById("heart").innerText = numberIncrease;
    document.getElementById("dropHeart").innerText = numberIncreaseOfDrop;
  } else {
    return;
  }
});

document.getElementById("clearBtn").addEventListener("click", () => {
  document.getElementById("historyContainer").innerText = "";
});
