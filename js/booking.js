// Get selected movie details from localStorage
let m = localStorage.getItem("movieName");
let p = +localStorage.getItem("ticketPrice");

// Display movie name and price
movie.value = m;
price.value = p;

// Calculate total price
function calc() {
    total.textContent = (+tickets.value || 1) * p;
}

// Update total when ticket count changes
tickets.oninput = calc;

// Calculate total on page load
calc();

// Confirm Booking
function confirmBooking() {

    // Get existing bookings
    let b = JSON.parse(localStorage.getItem("bookings") || "[]");

    // Add new booking
    b.push({
        movie: m,
        date: date.value,
        time: time.value,
        tickets: tickets.value,
        total: total.textContent
    });

    // Save updated bookings
    localStorage.setItem("bookings", JSON.stringify(b));

    // Success message
    alert("Booking Successful");

    // Redirect to booking history
    location = "history.html";
}