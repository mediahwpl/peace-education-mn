

    // ==== Reveal Animation ====

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                const cards = entry.target.querySelectorAll(".news-card");

                cards.forEach((card, index) => {

                    setTimeout(() => {

                        card.classList.add("active");

                    }, index * 120);

                });

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });


    document.querySelectorAll(".section-reveal").forEach(section => {

        revealObserver.observe(section);

    });

    document.addEventListener("DOMContentLoaded", function () {

    const newsCards = document.querySelectorAll(".news-card");

    const prevBtn = document.getElementById("prevPage");
    const nextBtn = document.getElementById("nextPage");

    const pageNumbers = document.getElementById("pageNumbers");

    const newsSection = document.getElementById("international-news");

    let currentPage = 1;
    let itemsPerPage = 6;


    // =========================================
    // ДЭЛГЭЦИЙН ХЭМЖЭЭГ ШАЛГАХ
    // =========================================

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


    // =========================================
    // НИЙТ ХУУДАСНЫ ТОО
    // =========================================

    function getTotalPages() {

        return Math.ceil(newsCards.length / itemsPerPage);

    }


    // =========================================
    // ХУУДАС ХАРУУЛАХ
    // =========================================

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


    // =========================================
    // ХУУДАСНЫ ДУГААР ҮҮСГЭХ
    // =========================================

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

                button.setAttribute("aria-current", "page");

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


    // =========================================
    // NEWS ХЭСЭГ РҮҮ БУЦАХ
    // =========================================

    function scrollToNews() {

        newsSection.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }


    // =========================================
    // PREVIOUS PAGE
    // =========================================

    prevBtn.addEventListener("click", function () {

        if (currentPage > 1) {

            showPage(currentPage - 1);

            scrollToNews();

        }

    });


    // =========================================
    // NEXT PAGE
    // =========================================

    nextBtn.addEventListener("click", function () {

        if (currentPage < getTotalPages()) {

            showPage(currentPage + 1);

            scrollToNews();

        }

    });


    // =========================================
    // ДЭЛГЭЦИЙН ХЭМЖЭЭ ӨӨРЧЛӨГДӨХӨД
    // =========================================

    let resizeTimer;

    window.addEventListener("resize", function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {

            showPage(1);

        }, 200);

    });


    // =========================================
    // АНХНЫ ХУУДАС
    // =========================================

    if (newsCards.length > 0) {

        showPage(1);

    }

    else {

        document.querySelector(".news-pagination").style.display = "none";

    }

});