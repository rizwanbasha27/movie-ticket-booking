function bookMovie(movie, price) {
    localStorage.setItem("movieName", movie);
    localStorage.setItem("ticketPrice", price);
    location = "booking.html";
}