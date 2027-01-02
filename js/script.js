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

applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values from the form
    const company = document.getElementById("companyName").value;
    const position = document.getElementById("position").value;
    const date = document.getElementById("appliedDate").value;
    const status = document.getElementById("status").value;

    // Format the date
    const formattedDate = new Date(date + "T00:00:00")
        .toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    // Create a new table row
    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>${company}</td>
        <td>${position}</td>
        <td>${formattedDate}</td>
        <td>
            <span class="status ${status.toLowerCase()}">
                ${status}
            </span>
        </td>
    `;

    // Add row to the table
    tableBody.appendChild(newRow);

    // Reset form and close modal
    applicationForm.reset();
    applicationModal.style.display = "none";

    alert("Application added successfully!");

});