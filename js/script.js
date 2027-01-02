console.log("Welcome to InternTrack!");
console.log("Project setup successful!");
// Select the Add Application button
const addButton = document.getElementById("addApplicationBtn");
const applicationModal = document.getElementById("applicationModal");

addButton.addEventListener("click", function() {
    applicationModal.style.display = "flex";
});
const closeButton = document.getElementById("closeModalBtn");

closeButton.addEventListener("click", function() {
    applicationModal.style.display = "none";
});
const applicationForm = document.getElementById("applicationForm");
const tableBody = document.getElementById("applicationsTableBody");

// Get previously saved applications
let applications = JSON.parse(
    localStorage.getItem("internTrackApplications")
) || [];


// Function to display an application
function displayApplication(application) {

    const newRow = document.createElement("tr");

    const formattedDate = new Date(application.date + "T00:00:00")
        .toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    newRow.innerHTML = `
        <td></td>
        <td></td>
        <td></td>
        <td><span class="status ${application.status.toLowerCase()}"></span></td>
    `;

    newRow.children[0].textContent = application.company;
    newRow.children[1].textContent = application.position;
    newRow.children[2].textContent = formattedDate;
    newRow.querySelector(".status").textContent = application.status;

    tableBody.appendChild(newRow);
}


// Display previously saved applications
applications.forEach(displayApplication);
updateStatistics();


// Save a new application
applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const company = document.getElementById("companyName").value;
    const position = document.getElementById("position").value;
    const date = document.getElementById("appliedDate").value;
    const status = document.getElementById("status").value;

    const newApplication = {
        company: company,
        position: position,
        date: date,
        status: status
    };

    // Add application to array
    applications.push(newApplication);

    // Save array in Local Storage
    localStorage.setItem(
        "internTrackApplications",
        JSON.stringify(applications)
    );

    // Display new application
    displayApplication(newApplication);
    updateStatistics();

    // Reset form and close modal
    applicationForm.reset();
    applicationModal.style.display = "none";

    alert("Application added successfully!");

});
function updateStatistics() {

  const rows = tableBody.querySelectorAll("tr");

  let total = 0;
  let interviews = 0;
  let offers = 0;
  let rejected = 0;

  rows.forEach(function(row) {

      total++;

      const status = row.querySelector(".status").textContent.trim();

      if (status === "Interview") {
          interviews++;
      }

      else if (status === "Selected") {
          offers++;
      }

      else if (status === "Rejected") {
          rejected++;
      }

  });

  document.getElementById("totalApplications").textContent = total;

  document.getElementById("totalInterviews").textContent = interviews;

  document.getElementById("totalOffers").textContent = offers;

  document.getElementById("totalRejected").textContent = rejected;
}