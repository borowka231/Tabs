const buttons = document.querySelectorAll(".buttons");
const contents = document.querySelectorAll(".content");

buttons.forEach((button, i) => {
  button.addEventListener("click", () => {
   
    buttons.forEach(singleButton => singleButton.style = "color: gray; border-bottom: none;");
    contents.forEach(singleContent => singleContent.style.display = "none");

    button.style = "color: black; border-bottom: 2px solid black;";
    contents[i].style.display = "flex";
  });
});

buttons[0].click();
