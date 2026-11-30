function constructArchiveList() {
	const list = document.getElementById("archive-list");

	const LOCAL_URL = "music/archive/manifest.json";
	const MANIFEST_URL = "https://raw.githubusercontent.com/tavro/tavro.se/main/explore/music/archive/manifest.json";
	const load = url => fetch(url).then(res => {
		if (!res.ok) throw new Error(`${url}: ${res.status}`);
		return res.json();
	});
	load(LOCAL_URL)
		.catch(() => load(MANIFEST_URL))
		.then(entries => {
			entries.forEach(entry => {
				const li = document.createElement("li");
				const a = document.createElement("a");

				a.href = `music/archive/${entry.year}/${entry.month}/index.html`;
				a.textContent = entry.date;

				li.appendChild(a);
				list.appendChild(li);
			});
		})
		.catch(err => {
			console.error("Failed to load archive manifest:", err);
		});
}

document.addEventListener("DOMContentLoaded", () => {
	const toggle = document.getElementById("archive-toggle");
	if (!toggle) {
		return;
	}
	toggle.addEventListener("click", function () {
		const list = document.getElementById("archive-list");
		const isVisible = list.style.display === "block";
		list.style.display = isVisible ? "none" : "block";

		this.textContent = isVisible
		? "‣ see what i listened to previously"
		: "▾ see what i listened to previously";
	});

	constructArchiveList();
});

document.addEventListener("DOMContentLoaded", () => {
	const rows = [...document.querySelectorAll(".history li")];
	const plays = rows.map(row => parseInt(row.querySelector(".plays").textContent, 10));
	const max = Math.max(...plays);

	rows.forEach((row, i) => {
		row.querySelector(".bar").style.width = `${(plays[i] / max) * 100}%`;
	});
});
