document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("messageForm");
    const output = document.getElementById("output");
    const welcomeText = document.getElementById("welcomeText");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const dob = document.getElementById("dob").value;
        const gender = document.querySelector('input[name="gender"]:checked').value;
        const message = document.getElementById("messageText").value.trim();

        if (!name || !dob || !message) {
            alert("Semua field harus diisi!");
            return;
        }

        welcomeText.textContent = `Hi ${name}, Welcome To Website`;

        output.innerHTML = `
            <p><strong>Nama:</strong> ${name}</p>
            <p><strong>Tanggal Lahir:</strong> ${dob}</p>
            <p><strong>Jenis Kelamin:</strong> ${gender}</p>
            <p><strong>Pesan:</strong> ${message}</p>
        `;
    });
});
