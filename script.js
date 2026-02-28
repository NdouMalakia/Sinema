let finalTotal = 0;

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let movie = document.getElementById("movie");
    let moviePrice = parseInt(movie.value);
    let movieName = movie.options[movie.selectedIndex].text;
    let time = document.getElementById("time").value;
    let tickets = parseInt(document.getElementById("tickets").value);
    let extras = document.querySelectorAll(".extras:checked");

    if (!name || !moviePrice || !time || !tickets) {
        document.getElementById("totalPrice").style.color = "red";
        document.getElementById("totalPrice").textContent = "Please fill all fields correctly.";
        return;
    }

    let total = moviePrice * tickets;

    extras.forEach(item => {
        total += parseInt(item.value);
    });

    finalTotal = total;

    document.getElementById("totalPrice").style.color = "green";
    document.getElementById("totalPrice").textContent = "Total Amount: $" + total;

    document.getElementById("payBtn").style.display = "block";
});

document.getElementById("payBtn").addEventListener("click", function() {

    let name = document.getElementById("name").value;
    let movie = document.getElementById("movie");
    let movieName = movie.options[movie.selectedIndex].text;
    let time = document.getElementById("time").value;
    let tickets = document.getElementById("tickets").value;

    let receiptHTML = `
        <p><strong>Customer:</strong> ${name}</p>
        <p><strong>Movie:</strong> ${movieName}</p>
        <p><strong>Show Time:</strong> ${time}</p>
        <p><strong>Tickets:</strong> ${tickets}</p>
        <p><strong>Total Paid:</strong> $${finalTotal}</p>
        <hr>
        <p><strong>Payment Status:</strong> Successful</p>
        <hr>
        <p><strong>Contact Information</strong></p>
        <p>Name: Malakia</p>
        <p>Phone: 0728655824</p>
        <p>Email: malakiandou14@gmail.com</p>
        <p>Enjoy your movie!</p>
    `;

    document.getElementById("receipt").innerHTML = receiptHTML;
    document.getElementById("receiptSection").style.display = "block";
});

function printReceipt() {
    window.print();
}