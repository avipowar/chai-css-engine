console.log("engine loading");

const utilities = {
  p: "padding",
  m: "margin",
  bg: "backgroundColor",
  text: "color",
  fs: "fontSize",
  rounded: "borderRadius"
};

function applyStyle(element, utility, value) {

  const cssProperty = utilities[utility];

  if (!cssProperty) return;

  if (utility === "bg" || utility === "text") {
    element.style[cssProperty] = value;
  } else {
    element.style[cssProperty] = `${value}px`;
  }

}

function processClass(element, className) {

  if (!className.startsWith("chai-")) return;

  const parts = className.split("-");

  const utility = parts[1];
  const value = parts[2];

  applyStyle(element, utility, value);

}

function init() {

  const allElements = document.querySelectorAll("*");
  console.log("allElements: ", allElements)

  allElements.forEach((element) => {

    element.classList.forEach((className) => {
      processClass(element, className);
    });

  });

}

init();