/* ====================================== */
/* FLIGHT BOOKING FUNCTION */
/* ====================================== */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const from =
            document.getElementById("from").value;

        const destination =
            document.getElementById("destination").value;

        const date =
            document.getElementById("date").value;

        if (from === destination) {

            alert("Please select different departure and destination cities.");

            return;

        }

        alert(

            "FLIGHT SEARCH DEMONSTRATION\n\n" +

            "From: " + from + "\n" +

            "To: " + destination + "\n" +

            "Departure Date: " + date + "\n\n" +

            "No actual flight booking has been made."

        );

    });

}


/* ====================================== */
/* CONTACT FORM FUNCTION */
/* ====================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert(

            "Your demonstration enquiry is complete.\n\n" +

            "No actual message has been sent or stored."

        );

        this.reset();

    });

}


/* ====================================== */
/* IMAGE BACKUP FUNCTION */
/* ====================================== */

document.querySelectorAll("img").forEach(function(img) {

    img.referrerPolicy = "no-referrer";

    function retryImage() {

        if (img.dataset.retried) {

            img.alt = "Image unavailable. Please check your internet connection.";

            return;

        }

        img.dataset.retried = "true";

        if (img.src.includes("images.unsplash.com")) {

            img.src = img.src.split("?")[0];

        } else if (img.src.includes("upload.wikimedia.org")) {

            const fileName = img.src.split("/").pop();

            img.src =

                "https://commons.wikimedia.org/wiki/Special:FilePath/" +

                fileName;

        }

    }

    img.addEventListener("error", retryImage);

    if (img.complete && img.naturalWidth === 0) {

        retryImage();

    }

});
