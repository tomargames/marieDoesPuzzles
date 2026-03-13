function displayLinks() {
	let div = document.getElementById("app");
	let headingTable = document.createElement("table");
	headingTable.style.width = "100%";
	headingTable.style.backgroundColor = "purple";
	div.appendChild(headingTable);
	// console.log("start of displayLinks");
	let bannerRow = headingTable.insertRow();
	bannerRow.className = "banner";
	let tomargamesButton = imgButton("tomargames.png", "https://tomargames.xyz", "ToMarGames menu (Google login)");
	addTDtoRow(tomargamesButton, bannerRow);
	let heading = document.createElement("span");
	heading.className = "banner";
	heading.innerText = "marieDoesPuzzles Archive";
	heading.style.fontSize = "2em";
	addTDtoRow(heading, bannerRow);
	let discordButton = imgButton("marieDoesPuzzles.png", "https://discord.gg/ReG2pAPWpP", "Private Discord server (Discord login)");
	addTDtoRow(discordButton, bannerRow);
	let pageTable = document.createElement("table");
	pageTable.style.color = "purple";
	pageTable.style.width = "100%";
	pageTable.style.fontSize = "1em";
	div.appendChild(pageTable);
	let gameRow = pageTable.insertRow();
	let games = Object.keys(tree);
	const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
	games.forEach(game => {
		let gameTable = document.createElement("table");
		gameTable.style.width = "100%";
		addTableHeading(game, gameTable, 1.75);
		addTDtoRow(gameTable, gameRow);
		let diffs = Object.keys(tree[game]);
		let diffRow = gameTable.insertRow();
		diffs.forEach(diff => {
			let diffTable = document.createElement("table");
  			addTableHeading(diff, diffTable, 1.5);
			addTDtoRow(diffTable, diffRow);
			let currentMonth = "";
			let monthDetail = null;
			let ul = null;
			tree[game][diff].forEach(vid => {
				// console.log(vid, tree[game][diff][idx]);
				let displayDate = vid.substring(7,15);
				let newLink = document.createElement("A");
				newLink.href = `${game}/${diff}/${vid}.mp4`;
				newLink.textContent = displayDate;
				let month = displayDate.substring(3,5);		// each month will have a row in the table
				let year = displayDate.substring(0,2);		// year will be on summary
				let newMonth = `${year}${month}`;
				let linkRow = diffTable.insertRow();
				// console.log(`${year} and ${month} = ${newMonth} becomes ${months[parseInt(month) - 1]} ${year}`);
				if (newMonth != currentMonth) {		// this generates a table row
					ul = document.createElement("ul");; 
					monthDetail = document.createElement("details");
					summary = document.createElement("summary");
					addTDtoRow(monthDetail, linkRow);
					summary.textContent = `${months[parseInt(month) - 1]} ${year}`;
					monthDetail.append(summary);
					monthDetail.appendChild(ul);
					currentMonth = newMonth;
				} 
				let li = document.createElement("li");
				li.appendChild(newLink);
				ul.appendChild(li);
			});
		});			// for each diff
	});				// for each game
}
function imgButton(img, href, title) {
	// return a container div with button and hover text
	let button;
	button = document.createElement("img");
	button.setAttribute("src", img);
	button.setAttribute("height", "50");
	button.setAttribute("width", "50");
	button.setAttribute("title", title);
	button.addEventListener("click", (event) => {
			openTo(href);
	}); 
	return button;
}

function addTableHeading(content, table, em) {
	let row = table.insertRow();
	let td = document.createElement("TH");
	td.style.border = "1px solid #888";
	td.setAttribute("colspan", 5);
	td.style.fontSize = `${em}em`;
	td.innerHTML = content;
	row.appendChild(td);
}
function addTDtoRow(content, row) {
	let td = document.createElement("TD");
	// td.innerHTML = content;
	td.appendChild(content);
	row.appendChild(td);
	return td;
}
// testing: give it a tree to traverse
// const tree = {
//     "cluesBySam": {
//         "easy": [
//             "marie2026-02-23-13-56-37",
//             "marie2026-02-16-13-48-48"
//         ],
//         "evil": [],
//         "hard": [
//             "marie2026-02-21-19-45-13"
//         ],
//         "medium": [
//             "marie2026-02-24-11-10-47"
//         ],
//         "tricky": [
//             "marie2026-02-19-20-18-31",
//             "marie2026-02-18-15-24-25"
//         ]
//     },
//     "sudoku": {
//         "easy": [
//             "marie2026-02-22-11-44-24",
//             "marie2026-02-21-16-40-56",
//             "marie2026-02-20-15-40-21"
//         ],
//         "hard": [],
//         "medium": [
//             "2026-02-14 16-52-12",
//             "2026-02-13 12-30-51"
//         ]
//     }
// }
// displayLinks();