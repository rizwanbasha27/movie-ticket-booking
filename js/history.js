function display() {
    let b = JSON.parse(localStorage.getItem("bookings") || "[]");
    bookingTable.innerHTML = "";

    b.forEach((x, i) => {
        bookingTable.innerHTML += `
            <tr>
                <td>${x.movie}</td>
                <td>${x.date}</td>
                <td>${x.time}</td>
                <td>${x.tickets}</td>
                <td>₹${x.total}</td>
                <td>
                    <button class="delete-btn" onclick="del(${i})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function del(i) {
    let b = JSON.parse(localStorage.getItem("bookings"));
    b.splice(i, 1);
    localStorage.setItem("bookings", JSON.stringify(b));
    display();
}

function clearBookings() {
    localStorage.removeItem("bookings");
    display();
}

display();