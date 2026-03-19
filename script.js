// 1. THE DATABASE (Global variable so all functions can see it)
const database = {
    "SWIFT123": { 
        status: "In Transit", 
        origin: "Lagos, Nigeria", 
        destination: "New York, USA", 
        date: "March 28, 2026" 
    },
    "SHIP789": { 
        status: "Delivered", 
        origin: "Accra, Ghana", 
        destination: "Berlin, Germany", 
        date: "March 15, 2026" 
    }
};

// 2. THE TRACKING FUNCTION (For Customers)
function trackPackage() {
    const input = document.getElementById('trackingInput').value.trim().toUpperCase();
    const resultArea = document.getElementById('resultArea');
    const plane = document.getElementById('plane');

    if (database[input]) {
        // Fill the UI with data from our database
        document.getElementById('statusText').innerText = database[input].status;
        document.getElementById('originText').innerText = database[input].origin;
        document.getElementById('destText').innerText = database[input].destination;
        document.getElementById('dateText').innerText = database[input].date;
        document.getElementById('trackingIDDisplay').innerText = "#" + input;

        // Show the result card
        resultArea.classList.remove('hidden');

        // Animation Logic: Reset plane first
        plane.style.left = "0%";
        document.getElementById('dot-dest').style.background = "#002d5b"; // Reset dot color

        // Wait a tiny bit to trigger the smooth CSS slide
        setTimeout(() => {
            const status = database[input].status;

            if (status === "Pending") {
                plane.style.left = "5%";
            } else if (status === "In Transit") {
                plane.style.left = "45%";
            } else if (status === "Delivered") {
                plane.style.left = "90%";
                document.getElementById('dot-dest').style.background = "#28a745"; // Success Green
            }
        }, 100);

    } else {
        alert("Tracking ID not found! Try SWIFT123 or a code you created below.");
    }
}

// 3. THE ADMIN FUNCTION (For You)
function addPackage() {
    const id = document.getElementById('newID').value.trim().toUpperCase();
    const origin = document.getElementById('newOrigin').value.trim();
    const dest = document.getElementById('newDest').value.trim();
    const status = document.getElementById('newStatus').value;

    // Validation: Don't allow empty fields
    if (id === "" || origin === "" || dest === "") {
        alert("Stop! Please fill in all the details first.");
        return;
    }

    // Get today's date automatically for a professional touch
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    // Save the new package into our database object
    database[id] = {
        status: status,
        origin: origin,
        destination: dest,
        date: formattedDate
    };

    alert("Success! Package #" + id + " is now in the system.");
    
    // Clear the admin boxes so you can add another one
    document.getElementById('newID').value = "";
    document.getElementById('newOrigin').value = "";
    document.getElementById('newDest').value = "";
}
function generateInvoice() {
    // This simply opens the device's print dialog
    // Because of our CSS above, it will only print the result card!
    window.print();
}
function showAdminLogin() {
    // Set your secret password here
    const secretKey = "admin123"; 
    
    const passwordAttempt = prompt("Enter Staff Access Code:");

    if (passwordAttempt === secretKey) {
        alert("Access Granted!");
        document.getElementById('adminPanel').classList.remove('hidden');
        // Scroll down to the panel automatically
        document.getElementById('adminPanel').scrollIntoView({ behavior: 'smooth' });
    } else {
        alert("Incorrect Code. Access Denied.");
    }
}
