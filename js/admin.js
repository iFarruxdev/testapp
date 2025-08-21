let form = document.querySelector("form");
let input = document.querySelector(".request");
let variantA = document.querySelector(".variantA");
let variantB = document.querySelector(".variantB");
let variantC = document.querySelector(".variantC");
let trueSavol = document.querySelector(".trueSavol");
let category = document.querySelector(".category");

let lowed = JSON.parse(localStorage.getItem("savol")) || [];
let medium = JSON.parse(localStorage.getItem("savol2")) || [];
let hard = JSON.parse(localStorage.getItem("savol3")) || [];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let categoryValue = category.value;
  let inputValue = `${input.value} ?`;
  console.log(categoryValue);
  if (categoryValue === "Oson") {
    lowed.push({
      savol: inputValue,
      variant1: variantA.value,
      variant2: variantB.value,
      variant3: variantC.value,
      trueSav: trueSavol.value,
    });
    localStorage.setItem("savol", JSON.stringify(lowed));
  }
  if (categoryValue === "O'rtacha") {
    medium.push({
      savol: inputValue,
      variant1: variantA.value,
      variant2: variantB.value,
      variant3: variantC.value,
      trueSav: trueSavol.value,
    });
    localStorage.setItem("savol2", JSON.stringify(medium));
  }
  if (categoryValue === "Qiyin") {
    hard.push({
      savol: inputValue,
      variant1: variantA.value,
      variant2: variantB.value,
      variant3: variantC.value,
      trueSav: trueSavol.value,
    });
    localStorage.setItem("savol3", JSON.stringify(hard));
  }
  form.reset();
});
