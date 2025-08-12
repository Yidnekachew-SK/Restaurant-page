import {content, createDiv, createParagraph} from "./home-page.js";

function createAboutPage(argument){
	const contentHeader = document.createElement("h2");
	contentHeader.className = "content-header"
	contentHeader.textContent = "About";
	content.append(contentHeader);

	const div = createDiv();
	div.className = "aboutPage-content"
	content.append(div);

	const about = createParagraph();
	about.className = "description";
	about.textContent = "This is where the description about the restaurant is displayed";
	div.append(about);

	const list = document.createElement("ul");
	list.className = "work-hours"
	list.textContent = "working hours";
	for (let i = 0; i <= 6; i++) {
		const listedItems = document.createElement("li");
		list.append(listedItems);
	}
	div.append(list);
}

export {createAboutPage};