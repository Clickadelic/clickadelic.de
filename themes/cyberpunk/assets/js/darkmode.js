const KEY = "theme";
const media = window.matchMedia("(prefers-color-scheme: dark)");

function getChoice() {
	const stored = localStorage.getItem(KEY);
	return stored === "light" || stored === "dark" ? stored : "system";
}

function applyTheme() {
	const choice = getChoice();
	const theme = choice === "system" ? (media.matches ? "dark" : "light") : choice;
	document.documentElement.setAttribute("data-theme", theme);
	document.querySelectorAll("[data-theme-choice]").forEach(button => {
		button.setAttribute("aria-pressed", String(button.dataset.themeChoice === choice));
	});
}

function setChoice(choice) {
	if (choice === "system") {
		localStorage.removeItem(KEY);
	} else {
		localStorage.setItem(KEY, choice);
	}
	applyTheme();
}

export default function initTheme() {
	applyTheme();
	media.addEventListener("change", applyTheme);
	document.addEventListener("DOMContentLoaded", () => {
		document.querySelectorAll("[data-theme-choice]").forEach(button => {
			button.addEventListener("click", () => setChoice(button.dataset.themeChoice));
		});
		applyTheme();
	});
}
