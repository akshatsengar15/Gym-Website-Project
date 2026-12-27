

const enquiryTable = document.getElementById("enquiryTable");
const totalEnquiries = document.getElementById("totalEnquiries");

let allEnquiries = [];

async function loadEnquiries() {
    try {
        const response = await fetch("http://localhost:3000/api/enquiries");

        if (!response.ok) {
            throw new Error("Failed to fetch enquiries");
        }

        allEnquiries = await response.json();

        totalEnquiries.textContent = allEnquiries.length;

        filterEnquiries();

    } catch (error) {
        console.log(error);

        enquiryTable.innerHTML =
            '<tr><td colspan="6">Unable to load enquiries.</td></tr>';
    }
}

function displayEnquiries(enquiries) {
    enquiryTable.innerHTML = "";

    if (enquiries.length === 0) {
        enquiryTable.innerHTML =
            '<tr><td colspan="6">No enquiries found.</td></tr>';
        return;
    }

    enquiries.forEach(enquiry => {
        const row = document.createElement("tr");

        const values = [
            enquiry.name,
            enquiry.email,
            enquiry.phone,
            enquiry.plan,
            enquiry.message || "-",
            new Date(enquiry.createdAt).toLocaleDateString()
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteEnquiry(enquiry._id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        enquiryTable.appendChild(row);
    });
}

async function deleteEnquiry(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch(
            `http://localhost:3000/api/enquiries/${id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        alert("Enquiry deleted successfully!");

        await loadEnquiries();
        filterEnquiries();

    } catch (error) {
        console.log(error);
        alert("Unable to delete enquiry.");
    }


}


const searchInput = document.getElementById("searchInput");
const planFilter = document.getElementById("planFilter");

function filterEnquiries() {
    const searchText = searchInput.value.toLowerCase();
    const selectedPlan = planFilter.value;


    const filteredEnquiries = allEnquiries.filter(enquiry => {

        const matchesSearch =
            String(enquiry.name || "").toLowerCase().includes(searchText) ||
            String(enquiry.email || "").toLowerCase().includes(searchText) ||
            String(enquiry.phone || "").includes(searchText);

        const matchesPlan =
            selectedPlan === "all" ||
            enquiry.plan === selectedPlan;

        return matchesSearch && matchesPlan;
    });

    displayEnquiries(filteredEnquiries);
}

searchInput.addEventListener("input", filterEnquiries);
planFilter.addEventListener("change", filterEnquiries);

loadEnquiries();