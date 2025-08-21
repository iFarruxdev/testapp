let reqt = document.querySelector("#sav");
let variant1 = document.querySelector(".respons1");
let variant2 = document.querySelector(".respons2");
let variant3 = document.querySelector(".respons3");
let form = document.querySelector(".form");
let restrat = document.querySelector(".restrat");
let modal = document.querySelector(".modalBackdrop");
let falseModal = document.querySelector(".backModal");
let section = document.querySelector('.section');

let lowed = JSON.parse(localStorage.getItem("savol2")) || [];
let number = JSON.parse(localStorage.getItem("number2")) || 0;
let falseNumber = JSON.parse(localStorage.getItem("falseNum2")) || 0;
let index = JSON.parse(localStorage.getItem("index2")) || 0;

let selected = "";

function myFunc(i) {
  if (i < lowed.length) {
    let item = lowed[i];
    reqt.textContent = item.savol;
    variant1.textContent = `A) ${item.variant1}`;
    variant2.textContent = `B) ${item.variant2}`;
    variant3.textContent = `C) ${item.variant3}`;
    selected = "";

    [variant1, variant2, variant3].forEach((btn) => {
      btn.style.backgroundColor = "white";
      btn.onclick = () => {
        variant1.style.backgroundColor = "white";
        variant2.style.backgroundColor = "white";
        variant3.style.backgroundColor = "white";
        btn.style.backgroundColor = "pink";
        selected = btn.textContent.slice(0, 2).trim();
      };
    });
    form["btn"].style.display = "block";
    form["btn"].style.marginLeft = "44px";
    restrat.style.display = "none";
  } else {
    reqt.textContent = "Test tugadi !";
    variant1.classList.add("whiteBtn");
    variant2.classList.add("whiteBtn");
    variant1.textContent = `Tog'ri javoblar ${number}`;
    variant2.textContent = `Notog'ri javoblar ${falseNumber}`;
    variant3.style.display = "none";
    restrat.textContent = "Qaytadan boshlash";
    form["btn"].style.display = "none";
    restrat.style.display = "block";
    restrat.style.marginLeft = "44px";
  }
}

myFunc(index);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  [variant1, variant2, variant3].forEach((btn) => {
    if (btn.style.backgroundColor === "pink") {
      let item = lowed[index];
      if (selected) {
        if (selected === item.trueSav.slice(0, 2).trim()) {
          number++;
          modal.style.display = "block";
          setTimeout(() => {
            modal.style.display = "none";
          }, 1100);
        } else {
          falseNumber++;
          falseModal.style.display = "block";
          setTimeout(() => {
            falseModal.style.display = "none";
          }, 1100);
        }
      }
      index++;
      localStorage.setItem("index2", JSON.stringify(index));
      localStorage.setItem("number2", JSON.stringify(number));
      localStorage.setItem("falseNum2", JSON.stringify(falseNumber));
      myFunc(index);
    }
    else if (btn.style.backgroundColor !== 'pink'){
      section.style.display = 'block';
      setTimeout(() => {
        section.style.display = "none";
      }, 1100);
    }
  });
});

restrat.addEventListener("click", () => {
  index = 0;
  number = 0;
  falseNumber = 0;
  localStorage.setItem("index2", JSON.stringify(index));
  localStorage.setItem("number2", JSON.stringify(number));
  variant1.classList.remove("whiteBtn");
  variant2.classList.remove("whiteBtn");
  localStorage.setItem("falseNum2", JSON.stringify(falseNumber));
  variant3.style.display = "block";
  myFunc(index);
});