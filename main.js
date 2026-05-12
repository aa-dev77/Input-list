let form = document.querySelector("form");
let input = document.querySelector("input");
let ul = document.querySelector("ul");
let body = document.querySelector("body");
ul.style.listStyle = "none";
ul.style.padding = "0";
ul.style.display = "flex";
ul.style.flexDirection = "column";
ul.style.gap = "10px";
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value.trim() === "") return;
  let li = document.createElement("li");
  let text = input.value;
  li.textContent = text;
  li.style.backgroundColor = "yellow";
  li.style.borderRadius = "5px";
  li.style.padding = "10px";
  li.style.cursor = "pointer";
  li.style.transition = "0.3s";
  li.onmouseover = () => (li.style.filter = "brightness(90%)");
  li.onmouseout = () => (li.style.filter = "brightness(100%)");
  li.addEventListener("click", () => {
    alert(
      `"${text}" so'zini o'chirmoqchimisiz? Unda o'ng sichqonchani bosing!`,
    );
    console.log(
      `"${text}" so'zini o'chirmoqchimisiz? Unda o'ng sichqonchani bosing!`,
    );
  });
  li.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    li.remove();
  });
  ul.append(li);
  input.value = "";
});
let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Hammasini o'chirish";
body.append(deleteBtn);

deleteBtn.addEventListener("click", () => {
  ul.innerHTML = "";
});
