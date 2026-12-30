/* =========================================
   SARAH LUCKY PORTFOLIO
   REQUEST POPUP FUNCTIONALITY
========================================= */


/* =========================================
   POPUP ELEMENTS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const requestModal = document.getElementById("requestModal");

    const closeRequestModal = document.getElementById("closeRequestModal");

    const requestModalDescription = document.getElementById("requestModalDescription");

    const requestEmailLink = document.getElementById("requestEmailLink");

    const requestWhatsAppLink = document.getElementById("requestWhatsAppLink");


    if (
        !requestModal ||
        !closeRequestModal ||
        !requestEmailLink ||
        !requestWhatsAppLink
    ) {
        console.warn("Request popup elements were not found.");
        return;
    }


    /* =========================================
       OPEN REQUEST POPUP
    ========================================= */

    document.addEventListener("click", function (event) {

        const requestButton = event.target.closest(
            ".certificate-btn, .project-access-btn"
        );

        if (!requestButton) {
            return;
        }

        event.preventDefault();

        let requestTitle = "";
        let requestMessage = "";
        let requestType = requestButton.dataset.requestType;


        /* CERTIFICATE REQUEST */

        if (requestType === "certificate") {

            requestTitle = requestButton.dataset.requestName || "Data Analysis";

            requestMessage =
                "Hello Sarah, I am interested in receiving a copy of your " +
                requestTitle +
                " certificate. Kindly share it with me.";

            requestModalDescription.textContent =
                "How would you like to request the " +
                requestTitle +
                " certificate?";

        }


        /* PROJECT REQUEST */

        else if (requestType === "project") {

            const projectId = Number(requestButton.dataset.projectId);

            const selectedProject = projects.find(function (project) {

                return project.id === projectId;

            });

            if (!selectedProject) {
                console.warn("Requested project was not found.");
                return;
            }

            requestTitle = selectedProject.title;

            requestMessage = selectedProject.accessMessage;

            requestModalDescription.textContent =
                "How would you like to request access to " +
                requestTitle +
                "?";

        }


        else {
            return;
        }


        /* =========================================
           PREPARE GMAIL REQUEST
        ========================================= */

        const emailSubject = encodeURIComponent(
            "Request: " + requestTitle
        );

        const emailBody = encodeURIComponent(requestMessage);

        requestEmailLink.href =
            "mailto:" +
            projectContact.email +
            "?subject=" +
            emailSubject +
            "&body=" +
            emailBody;


        /* =========================================
           PREPARE WHATSAPP REQUEST
        ========================================= */

        requestWhatsAppLink.href =
            "https://wa.me/" +
            projectContact.whatsapp +
            "?text=" +
            encodeURIComponent(requestMessage);


        /* OPEN POPUP */

        requestModal.classList.add("active");

    });


    /* =========================================
       CLOSE POPUP
    ========================================= */

    closeRequestModal.addEventListener("click", function () {

        requestModal.classList.remove("active");

    });


    /* CLOSE WHEN CLICKING OUTSIDE POPUP */

    requestModal.addEventListener("click", function (event) {

        if (event.target === requestModal) {

            requestModal.classList.remove("active");

        }

    });


    /* CLOSE USING ESCAPE KEY */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            requestModal.classList.remove("active");

        }

    });

});