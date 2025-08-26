import { mdConvert } from "md-converter";
console.log("app.js included");

const fileContainer = document.querySelector(".file-container");
const fileInput = fileContainer.querySelector(".overlapped");
const fileTitle = document.querySelector(".preview-title");
const fileText = document.querySelector(".preview-text");
const fileHtml = document.querySelector(".preview-html");
const previewImage = document.querySelector(".preview-image");

// открываем форму выбора файла.
fileContainer.addEventListener("click", () => {
  console.log("click!");
  fileInput.dispatchEvent(new MouseEvent("click"));
});

const displayTextContent = (e) => {
  console.log(e);
  fileText.textContent = e.target.result;
};

const displayMdContent = (e) => {
  console.log(e);
  fileHtml.innerHTML = mdConvert(e.target.result);
};

const displayImageContent = (e) => {
  previewImage.src = e.target.result;
};

fileInput.addEventListener("change", (e) => {
  //console.log(e);
  //console.dir(fileInput);
  //проверяем наличие файла.
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;
  //выводим имя файла.
  fileTitle.textContent = file.name;
  //читаем содержимое файла с исользование FileReader

  // const reader = new FileReader();
  //отображаем текстовый файл
  //reader.addEventListener("load", displayTextContent);
  //отображаем md file конвертируем в html.
  //reader.addEventListener("load", displayMdContent);
  //reader.readAsText(file);
  // reader.addEventListener('load', displayImageContent);
  // reader.readAsDataURL(file);

  //читаем файл с помощью object URL.
  const url = URL.createObjectURL(file);
  previewImage.src = url;
  setTimeout(() => URL.revokeObjectURL(url), 0);
  console.log(url);

  const link = document.createElement("a");
  link.href = url;
  link.rel = "noopener";
  link.download = file.name;
  link.click();
});

//drag end drop example.
const items = document.querySelector(".items");
const itemsElements = items.querySelector(".items-item");
let actualElement;

const onMouseOver = (e) => {
  console.log(e);
  actualElement.style.top = e.clientY + "px";
  actualElement.style.left = e.clientX + "px";
};

const onMouseUp = (e) => {
  const mouseUpItem = e.target;
  console.log(mouseUpItem);
  items.insertBefore(actualElement, mouseUpItem);
  actualElement.classList.remove("dragged");
  actualElement = undefined;
  document.documentElement.removeEventListener("mouseup", onMouseUp);
  document.documentElement.removeEventListener("mouseover", onMouseOver);
};

items.addEventListener("mousedown", (e) => {
  e.preventDefault();
  actualElement = e.target;
  actualElement.classList.add("dragged");
  document.documentElement.addEventListener("mouseup", onMouseUp);
  document.documentElement.addEventListener("mouseover", onMouseOver);
});

//Перетаскивание файла извне внутрь контейнера.
fileContainer.addEventListener("dragover", (e) => {
  e.preventDefault();
});
fileContainer.addEventListener("drop", (e) => {
  e.preventDefault();
  console.log("drop");
  console.log(e.dataTransfer.files && e.dataTransfer.files[0]);
  previewImage.src = URL.createObjectURL(
    e.dataTransfer.files && e.dataTransfer.files[0],
  );
});
