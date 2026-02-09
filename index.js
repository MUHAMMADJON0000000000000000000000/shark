const grid = document.getElementById("grid");
const sharkIndex = Math.floor(Math.random() * 9);

for (let i = 0; i < 9; i++) {
  const block = document.createElement("div");
  block.classList.add("block");

  block.addEventListener("click", () => {
    if (i === sharkIndex) {
      block.textContent = "🦈";
      alert("Yutding! Akulani topding ");
    } else {
      block.textContent = "X";
      alert("Yutqazding  Akula boshqa joyda edi");
    }

    document.querySelectorAll(".block").forEach((b) => {
      b.classList.add("disabled");
    });
  });

  grid.appendChild(block);
}
