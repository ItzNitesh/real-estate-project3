const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(btn => {
    btn.addEventListener("click", () => {

        // remove active from all
        tabs.forEach(b => b.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

        // add active to clicked
        btn.classList.add("active");

        // show related content
        document.getElementById(btn.dataset.tab).classList.add("active");
    });
});