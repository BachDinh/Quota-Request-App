// Load existing requests from local storage
function loadRequests() {
    const requests = JSON.parse(localStorage.getItem('requests')) || [];
    const tableBody = document.getElementById('requestTable').getElementsByTagName('tbody')[0];
    tableBody.innerHTML = ''; // Clear existing rows

    requests.forEach((request, index) => {
        const row = tableBody.insertRow();
        row.insertCell(0).textContent = new Date(request.date).toLocaleString(); // Request Date
        row.insertCell(1).textContent = request.customerName;
        row.insertCell(2).textContent = request.icmTicketNumber;
        row.insertCell(3).textContent = request.status || 'Pending';
        row.insertCell(4).innerHTML = `<button onclick="editRequest(${index})">Edit</button>`;
    });
}

// Handle form submission
document.getElementById('quotaRequestForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const requestData = {
        date: new Date(),
        customerName: document.getElementById('customerName').value,
        icmTicketNumber: document.getElementById('icmTicketNumber').value,
        issueDescription: document.getElementById('issueDescription').value,
        region: document.getElementById('region').value,
        subscriptionId: document.getElementById('subscriptionId').value,
        operatingSystem: document.getElementById('operatingSystem').value,
        skuSize: document.getElementById('skuSize').value,
        instanceCount: document.getElementById('instanceCount').value,
        zoneRedundancy: document.getElementById('zoneRedundancy').value,
        status: 'Pending'
    };

    // Save request to local storage
    const requests = JSON.parse(localStorage.getItem('requests')) || [];
    requests.push(requestData);
    localStorage.setItem('requests', JSON.stringify(requests));

    alert('Request submitted successfully!');
    loadRequests(); // Refresh the request table
    this.reset(); // Clear the form
});

// Edit request function
function editRequest(index) {
    const requests = JSON.parse(localStorage.getItem('requests'));
    const request = requests[index];
    document.getElementById('customerName').value = request.customerName;
    document.getElementById('icmTicketNumber').value = request.icmTicketNumber;
    document.getElementById('issueDescription').value = request.issueDescription;
    document.getElementById('region').value = request.region;
    document.getElementById('subscriptionId').value = request.subscriptionId;
    document.getElementById('operatingSystem').value = request.operatingSystem;
    document.getElementById('skuSize').value = request.skuSize;
    document.getElementById('instanceCount').value = request.instanceCount;
    document.getElementById('zoneRedundancy').value = request.zoneRedundancy;
}

// Load requests on page load
loadRequests();

function generateEmail(request) {
    return `Hello ${request.customerName},

Thank you for contacting Microsoft Support. My name is [Your Name] from the Azure App Service team.

Please refer to the ticket number: ${request.icmTicketNumber} for your quota request.

Issue Description:
${request.issueDescription}

Action Plan:
For further progress, please provide the following details:
- Region: ${request.region}
- Subscription ID: ${request.subscriptionId}
- Operating System: ${request.operatingSystem}
- SKU and Size of VM: ${request.skuSize}
- Number of Instances: ${request.instanceCount}
- Zone Redundancy: ${request.zoneRedundancy}

Looking forward to hearing from you. Have a great day!`;
}

function notifyUser(message) {
    alert(message);
}

