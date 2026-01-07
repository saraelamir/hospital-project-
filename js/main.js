    const menuToggle = document.getElementById("menuToggle");
    const navUl = document.querySelector(".navbar ul");

    menuToggle.addEventListener("click", () => {
        navUl.classList.toggle("active");
    });
