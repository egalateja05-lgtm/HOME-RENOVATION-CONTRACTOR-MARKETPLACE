// Sample contractor data for the academic project demo.
const contractors = [
  {name:"Oak & Stone", specialty:"Interior renovation", experience:"8 years", rating:"4.8 / 5", icon:"⌂", description:"Specialises in flooring, painting and lighting upgrades."},
  {name:"Blue Door Works", specialty:"Full-home renovation", experience:"10 years", rating:"4.7 / 5", icon:"▦", description:"Offers carpentry, premium materials and end-to-end renovation."},
  {name:"UrbanNest Studio", specialty:"Space planning & decor", experience:"6 years", rating:"4.6 / 5", icon:"✳", description:"Focuses on practical layouts, decor and lighting."}
];

const contractorGrid = document.getElementById("contractorGrid");
contractorGrid.innerHTML = contractors.map(contractor => `
  <article class="contractor">
    <div class="contractor-icon">${contractor.icon}</div>
    <h3>${contractor.name}</h3>
    <div class="specialty">${contractor.specialty}</div>
    <p>${contractor.description}</p>
    <div class="meta"><span>${contractor.experience} experience</span><b>${contractor.rating}</b></div>
  </article>
`).join("");

// Load a previously saved project brief from this browser.
const savedProject = localStorage.getItem("renovateHubProject");
if (savedProject) {
  const project = JSON.parse(savedProject);
  document.getElementById("projectMessage").textContent =
    `Saved project: ${project.name} · ${project.type} · ${project.location}`;
}

document.getElementById("projectForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const project = {
    name: document.getElementById("projectName").value.trim(),
    type: document.getElementById("projectType").value,
    location: document.getElementById("location").value.trim(),
    budget: Number(document.getElementById("budget").value),
    timeline: document.getElementById("timeline").value,
    requirements: document.getElementById("requirements").value.trim()
  };
  localStorage.setItem("renovateHubProject", JSON.stringify(project));
  document.getElementById("projectMessage").textContent =
    `✓ Your project brief "${project.name}" has been saved in this browser.`;
  this.reset();
});

// Proposal selection demo.
const previousChoice = localStorage.getItem("renovateHubSelected");
const status = document.getElementById("selectionStatus");
if (previousChoice) status.textContent = `Selected proposal: ${previousChoice}`;

document.querySelectorAll(".choose-btn").forEach(button => {
  if (button.dataset.choice === previousChoice) button.classList.add("selected");
  button.addEventListener("click", () => {
    const choice = button.dataset.choice;
    localStorage.setItem("renovateHubSelected", choice);
    document.querySelectorAll(".choose-btn").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    status.textContent = `✓ You selected ${choice}. You can change your selection any time.`;
  });
});
