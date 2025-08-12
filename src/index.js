import "./styles.css";
import {createHomePage} from "./home-page.js";
import {createMenuPage} from "./menu-page.js";
import {createAboutPage} from "./about-page.js";

createHomePage();

function removeContent(){
	const contentDisplay = document.querySelector("#content");
	contentDisplay.innerHTML = "";
}

const homeButton = document.querySelector(".home-button");
homeButton.addEventListener("click", () => {
	removeContent();
	createHomePage();
})

const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
	removeContent();
	createMenuPage();
})

const aboutButton = document.querySelector(".about-button");
aboutButton.addEventListener("click", () => {
	removeContent();
	createAboutPage();
})