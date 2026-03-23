document.addEventListener(
  "click",
  function (e) {
    if (e.target.closest(".btn-primary")) {
      e.stopPropagation();

      if (e.target.closest(".not-own")) {
        e.preventDefault(); // prevent jumping to "#"

        // Find the hidden link inside
        const link = e.target.querySelector(".evaluation-link");
        if (link) {
          const url = link.textContent.trim();

          navigator.clipboard
            .writeText(url)
            .then(() => {
              e.target.textContent = "Lien copié !";
              setTimeout(() => {
                e.target.parentElement.parentElement.style.display = "none";
              }, 2000);
            })
            .catch((err) => {
              console.error("Erreur de copie :", err);
            });
        }
      }
    }
  },
  true,
);

jQuery(window).on("elementor/popup/show", function (_, popupId) {
  const password = document.getElementById("form-field-register_password");
  if (password == null) {
    return;
  }
  const passwordConfirm = document.getElementById(
    "form-field-password_confirm",
  );
  const phone = document.getElementById("form-field-phone");
  phone.title =
    "Un numero de Téléphone doit être composé de entre 9 et 10 chiffres !";
  phone.pattern = "\\d{9,10}";
  password.title = "Votre mot de passe doit contenir au moins 6 caractères !";
  password.pattern = ".{7,}";
  password.addEventListener("input", function () {
    // Escape special characters for regex safety
    const escapedPassword = password.value.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&",
    );

    // Update pattern on confirm field
    passwordConfirm.pattern = escapedPassword;
  });
  passwordConfirm.title = "Veuillez renseigner le même mot de passe.";
});

const password = document.getElementById("form-field-password");
const passwordConfirm = document.getElementById("form-field-password_confirm");
password.title = "Votre mot de passe doit contenir au moins 6 caractères !";
password.pattern = ".{7,}";
password.addEventListener("input", function () {
  // Escape special characters for regex safety
  const escapedPassword = password.value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  // Update pattern on confirm field
  passwordConfirm.pattern = escapedPassword;
});
passwordConfirm.title = "Veuillez renseigner le même mot de passe.";

document.addEventListener("DOMContentLoaded", () => {
  const openMenu = document.querySelector("#mobile-menu-oppener");
  if (openMenu) {
    openMenu.addEventListener("click", (e) => {
      e.preventDefault();
      const menuWrapper = document.querySelector("#mobile-menu-wrapper");
      if (menuWrapper) {
        menuWrapper.classList.remove("hidden");
      }
    });
  }
  const closeMenu = document.querySelector("#mobile-menu-closer");
  if (closeMenu) {
    closeMenu.addEventListener("click", (e) => {
      e.preventDefault();
      const menuWrapper = document.querySelector("#mobile-menu-wrapper");
      if (menuWrapper) {
        menuWrapper.classList.add("hidden");
      }
    });
  }
});

async function handleCredentialResponse(response) {
  const idToken = response.credential;
  if (!idToken) return;

  try {
    const body = new URLSearchParams({
      action: "triplan_google_signin",
      credential: idToken,
    });

    const res = await fetch("/wp-admin/admin-ajax.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body,
      credentials: "same-origin",
    });

    const data = await res.json();
    console.log("Server response:", data);
  } catch (err) {
    console.error("Google signin failed:", err);
  }
}
const nav = document.querySelector("#mobile-nav-menu");
let last = nav.scrollLeft;
const OFFSET = 10; // px before triggering

nav.addEventListener("scroll", () => {
  const diff = last - nav.scrollLeft;

  if (diff > OFFSET) {
    document.querySelector("#mobile-menu-wrapper").classList.add("hidden");
    last = nav.scrollLeft; // reset after trigger
    return;
  }

  last = nav.scrollLeft;
});

function getFacebookCookies() {
  const cookies = document.cookie.split(";").reduce((acc, cookie) => {
    const [name, value] = cookie.trim().split("=");
    acc[name] = value;
    return acc;
  }, {});
  return {
    fbp: cookies._fbp || null,
    fbc: cookies._fbc || null,
  };
}

function sendAddToCartEvent() {
  const { fbp, fbc } = getFacebookCookies();

  fbq("track", "AddToCart", {
    content_name: productTitle,
    content_ids: [productId],
    content_type: "product",
    value: productPrice,
    currency: "MAD",
    fbp: fbp,
    fbc: fbc,
  });
  // add this before event code to all pages where PII data postback is expected and appropriate

  ttq.track("AddToCart", {
    contents: [
      {
        content_id: productId, // string. ID of the product. Example: "1077218".
        content_name: productTitle, // string. The name of the page or product. Example: "shirt".
      },
    ],
    value: productPrice, // number. Value of the order or items sold. Example: 100.
    currency: "MAD", // string. The 4217 currency code. Example: "USD".
  });  
}
function getTikTokCookies() {
  const cookies = document.cookie.split(';').reduce((acc, cookie) => {
    const [name, value] = cookie.trim().split('=');
    acc[name] = value;
    return acc;
  }, {});
  return {
    ttp: cookies._ttp || null,
    ttclid: cookies.ttclid || null
  };
}
function storeTtclid() {
  const urlParams = new URLSearchParams(window.location.search);
  const ttclid = urlParams.get('ttclid');
  if (ttclid) {
    document.cookie = `ttclid=${ttclid}; path=/; max-age=2592000`; // 30 days
  }
}
storeTtclid();
