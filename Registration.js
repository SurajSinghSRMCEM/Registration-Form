const formData = document.querySelector("#form");

const submit = document.querySelector("button[type='submit']");
submit.addEventListener("click", (e) => {
    e.preventDefault(); // Prevent the default form submission
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    console.log(data);
    const sendmail = async () => {
        const response = await fetch("http://localhost:5000/send-mail", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            const result = await response.json();
            alert("Email sent successfully:");
        } else {
            alert("Error sending email");
        }
    };
    sendmail();
});



    
