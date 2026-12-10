const search = document.querySelector("#project-search");
const status = document.querySelector("#search-status");
const repositories = Array.from(document.querySelectorAll(".repo-list li"));

search.closest(".search").hidden = false;
status.hidden = false;

search.addEventListener("input", () => {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let matches = 0;

  for (const repository of repositories) {
    const content = repository.textContent.toLowerCase();
    const visible = terms.every((term) => content.includes(term));
    repository.hidden = !visible;
    matches += Number(visible);
  }

  status.textContent = search.value.trim()
    ? (matches ? `${matches} matching ${matches === 1 ? "repository" : "repositories"}` : "No matching repositories.")
    : "";
});
