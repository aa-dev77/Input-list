let form = document.querySelector("form");
let input = document.querySelector("input");
let ul = document.querySelector("ul");
let body = document.querySelector("body");
ul.style.backgroundColor = "aqua";
ul.style.listStyle = "none";
ul.style.borderRadius = "5px";
ul.style.display = "flex"
ul.style.flexDirection = "column"
ul.style.gap = "5px"
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let li = document.createElement("li");
  let text = input.value;
  li.textContent = text;
  li.style.cursor = "pointer";
  li.addEventListener("click", () => {
    alert(`"${text}" so'zini o'chirmoqchimisiz? Unda chap sichqonchani bosing!`);
  });

  li.addEventListener("contextmenu", () => {
    li.remove();
  });

  ul.append(li);
  input.value = "";
});
let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Hammasini o'chirish (negr)";
body.append(deleteBtn);
deleteBtn.addEventListener("click", () => {
  ul.innerHTML = "";
});
