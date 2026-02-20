"use strict";

const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btncloseModal = document.querySelector(".close-modal");
const btnopenModal = document.querySelectorAll(".show-modal");

const openBtn = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

const closeBtn = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
};

for (let i = 0; i < btnopenModal.length; i++)
  btnopenModal[i].addEventListener("click", function () {
    console.log("Button Clicked ");
    openBtn();
  });

btncloseModal.addEventListener("click", closeBtn);
overlay.addEventListener("click", closeBtn);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeBtn();
  }
});
