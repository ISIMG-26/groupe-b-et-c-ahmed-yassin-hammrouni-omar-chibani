document.addEventListener("DOMContentLoaded", function () {

    let count = Number(sessionStorage.getItem("cartCount")) || 0;
    let cartSpan = document.getElementById("cart-count");

    if (cartSpan) {
      cartSpan.innerHTML = '<img src="shoppingcart.png"> ' + count;
    }

    let productButtons = document.querySelectorAll(".product-card button");
    for (let i = 0; i < productButtons.length; i++) {
        productButtons[i].onclick = function () {
            count++;
            sessionStorage.setItem("cartCount", count);
            if (cartSpan) {
                cartSpan.innerHTML = '<img src="shoppingcart.png"> ' + count;
            }
            alert("Produit ajouté !");
        };
    }

    let search = document.getElementById("search-input");
    let items = document.querySelectorAll(".product-card");

    if (search) {
        search.onkeyup = function () {
            let input = search.value.toLowerCase();
            for (let i = 0; i < items.length; i++) {
                let title = items[i].querySelector("h2").textContent.toLowerCase();
                if (title.indexOf(input) > -1) {
                    items[i].style.display = "block";
                } else {
                    items[i].style.display = "none";
                }
            }
        };
    }

    let form = document.getElementById("signup-form");
    let statusBox = document.getElementById("signup-errors");

    if (form) {
        form.onsubmit = function (e) {
            e.preventDefault();

            let firstName = document.getElementById("prenom").value;
            let lastName = document.getElementById("nom").value;
            let emailAddr = document.getElementById("signup-email").value;
            let pwd = document.getElementById("password").value;
            let years = document.getElementById("age").value;
            
            let sex = "male";
            let femaleCheck = document.getElementById("female");
            if (femaleCheck && femaleCheck.checked) {
                sex = "female";
            }

            let request = new XMLHttpRequest();
            let query = "signup.php?prenom=" + firstName + "&nom=" + lastName + "&email=" + emailAddr + "&password=" + pwd + "&age=" + years + "&gender=" + sex;
            
            request.open("GET", query, true);

            request.onreadystatechange = function () {
                if (request.readyState === 4 && request.status === 200) {
                    statusBox.innerHTML = request.responseText;
                }
            };

            request.send();
        };
    }
});