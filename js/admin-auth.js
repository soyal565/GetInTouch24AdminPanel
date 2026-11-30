(function () {

    const token = localStorage.getItem("adminToken");

    if (!token) {
        window.top.location.href = "index.html";
    }

})();