document.addEventListener("DOMContentLoaded", function () {


    // =========================================
    // NEWS PAGINATION
    // =========================================

    const newsCards = document.querySelectorAll(".news-card");

    const prevBtn = document.getElementById("prevPage");

    const nextBtn = document.getElementById("nextPage");

    const pageNumbers = document.getElementById("pageNumbers");

    const newsSection = document.getElementById("international-news");

    let currentPage = 1;

    let itemsPerPage = 6;


    function getItemsPerPage() {

        if (window.innerWidth <= 768) {

            return 2;

        }

        else if (window.innerWidth <= 1024) {

            return 4;

        }

        else {

            return 6;

        }

    }


    function getTotalPages() {

        return Math.ceil(newsCards.length / itemsPerPage);

    }


    function showPage(page) {

        itemsPerPage = getItemsPerPage();

        const totalPages = getTotalPages();

        currentPage = Math.max(1, Math.min(page, totalPages));

        const startIndex = (currentPage - 1) * itemsPerPage;

        const endIndex = startIndex + itemsPerPage;


        newsCards.forEach((card, index) => {

            if (index >= startIndex && index < endIndex) {

                card.classList.remove("hidden");

            }

            else {

                card.classList.add("hidden");

            }

        });


        updatePagination();

    }


    function updatePagination() {

        const totalPages = getTotalPages();

        pageNumbers.innerHTML = "";


        for (let i = 1; i <= totalPages; i++) {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "page-number";

            button.textContent = i;


            if (i === currentPage) {

                button.classList.add("active");

            }


            button.addEventListener("click", function () {

                showPage(i);

                scrollToNews();

            });


            pageNumbers.appendChild(button);

        }


        prevBtn.disabled = currentPage === 1;

        nextBtn.disabled = currentPage === totalPages;

    }


    function scrollToNews() {

        newsSection.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    prevBtn.addEventListener("click", function () {

        if (currentPage > 1) {

            showPage(currentPage - 1);

            scrollToNews();

        }

    });


    nextBtn.addEventListener("click", function () {

        if (currentPage < getTotalPages()) {

            showPage(currentPage + 1);

            scrollToNews();

        }

    });


    let resizeTimer;

    window.addEventListener("resize", function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {

            showPage(1);

        }, 200);

    });


    if (newsCards.length > 0) {

        showPage(1);

    }



    // =========================================
    // NEWS LIGHTBOX
    // =========================================

    const lightbox = document.getElementById("news-lightbox");

    const closeBtn = document.getElementById("news-lightbox-close");

    const lightboxImg = document.getElementById("news-lightbox-img");

    const lightboxTitle = document.getElementById("news-lightbox-title");

    const lightboxDate = document.getElementById("news-lightbox-date");

    const lightboxCategory = document.getElementById("news-lightbox-category");

    const lightboxSource = document.getElementById("news-lightbox-source");

    const lightboxDescription = document.getElementById("news-lightbox-description");


    // =========================================
    // OPEN LIGHTBOX
    // =========================================

    newsCards.forEach(card => {

        card.addEventListener("click", function () {

            const image = card.querySelector(".news-image img");

            const description = card.querySelector(".news-full-description");

            const title = card.dataset.title;

            const date = card.dataset.date;

            const category = card.dataset.category;

            const source = card.dataset.source;


            lightboxImg.src = image.src;

            lightboxImg.alt = image.alt;

            lightboxTitle.textContent = title;

            lightboxDate.innerHTML =
                '<i class="fa-regular fa-calendar"></i> ' + date;

            lightboxCategory.innerHTML =
                '<i class="fa-solid fa-tag"></i> ' + category;

            lightboxSource.innerHTML =
                '<i class="fa-solid fa-globe"></i> ' + source;


            if (description) {

                lightboxDescription.innerHTML = description.innerHTML;

            }


            lightbox.classList.add("show");

            document.body.style.overflow = "hidden";

        });


        // Keyboard accessibility

        card.setAttribute("tabindex", "0");

        card.setAttribute("role", "button");

        card.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                card.click();

            }

        });

    });



    // =========================================
    // CLOSE LIGHTBOX
    // =========================================

    function closeLightbox() {

        lightbox.classList.remove("show");

        document.body.style.overflow = "";

    }


    closeBtn.addEventListener("click", closeLightbox);


    // Хар хэсэг дээр дарахад хаах

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    // ESC товчоор хаах
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });
});