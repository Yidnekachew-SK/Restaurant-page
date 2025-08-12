import {content, createDiv, createParagraph} from "./home-page.js";

function createMenuPage(){
	const header2 = document.createElement("h2");
	header2.className = "content-header"
	header2.textContent = "Menu";
	content.append(header2);

	const div = createDiv();
	div.className = "menuPage-content"
	content.append(div);

	for (let i = 0; i < 9; i++) {
		const menuItem = createDiv();
		menuItem.className = "menu-items";
		div.append(menuItem);
		menuItem.addEventListener("mouseover", () => menuItem.style.boxShadow = 'none');
		menuItem.addEventListener("mouseout", () => menuItem.style.boxShadow = '2px 3px 5px green');

		const itemName = createParagraph();
		itemName.className = "item-name"
		itemName.textContent = `ITEM ${i + 1}`;
		menuItem.append(itemName);

		const itemDescription = createParagraph();
		itemDescription.className = "item-description"
		itemDescription.textContent = "Description of item";
		menuItem.append(itemDescription);
	}
}

export {createMenuPage};