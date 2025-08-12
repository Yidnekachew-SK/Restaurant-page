const content = document.querySelector("#content");

function createHomePage(){
	const header = document.createElement("h2");
	header.className = "content-header"
	header.textContent = "Home";
	content.append(header);

	const div = createDiv();
	div.className = "homePage-content"
	content.append(div);

	const description = createParagraph();
	description.className = "home-page";
	description.textContent = "WELCOME TO OUR RESTAURANT!";
	div.append(description);
}

const createDiv = function(){
	return document.createElement("div");
}

const createParagraph = function(){
	return document.createElement("p");
}

export {content, createHomePage ,createDiv, createParagraph};