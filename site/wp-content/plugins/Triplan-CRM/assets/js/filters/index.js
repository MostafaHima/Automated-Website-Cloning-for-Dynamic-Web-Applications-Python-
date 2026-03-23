var destAct = 1.3;
var popu = 1.5;
var shop = 1.3;
if (window.innerWidth > 768) {
  destAct = 4.3;
  popu = 5;
  shop = 4.3;
}

const destinationContainer = document.querySelector("#loop-destination");
const activityContainer = document.querySelector("#loop-activity");

const clearAllContainer = document.getElementById("clear-all-container");
const clearAll = document.getElementById("clear-all");
const clearAllMobile = document.getElementById("clear-all-mobile");

const clearAllContainer2 = document.getElementById("clear-all-container2");
const clearAll2 = document.getElementById("clear-all2");
const clearAllMobile2 = document.getElementById("clear-all-mobile2");

const clearType = document.getElementById("reset-type");
const clearDifficulty = document.getElementById("reset-difficulty");
const clearActivity = document.getElementById("reset-activity");
const clearDate = document.getElementById("reset-date");
clearType.style.padding = "12px 0 12px 0";
clearDifficulty.style.padding = "12px 0 12px 0";
clearActivity.style.padding = "12px 0 12px 0";
clearDate.style.padding = "12px 0 12px 0";

const clearVille = document.getElementById("reset-ville");
const clearActivity2 = document.getElementById("reset-activity2");
clearVille.style.padding = "12px 0 12px 0";
clearActivity2.style.padding = "12px 0 12px 0";

const applyType = document.getElementById("apply-type");
const applyDifficulty = document.getElementById("apply-difficulty");
const applyActivity = document.getElementById("apply-activity");
const applyDate = document.getElementById("apply-date");

const applyVille = document.getElementById("apply-ville");
const applyActivity2 = document.getElementById("apply-activity2");

const voyageEnGroupButton = document.getElementById("voyage-en-groupe-button");
const voyageEnGroupSearchBar = document.getElementById(
  "voyage-de-groupe-search-bar"
);

const activiteButton = document.getElementById("activite-button");
const activiteSearchBar = document.getElementById("activite-search-bar");

const rechercheButton = document.getElementById("recherche-button");
const rechercheSearchBar = document.getElementById("recherche-search-bar");

var inActivities = false;
voyageEnGroupButton.addEventListener("click", function () {
  voyageEnGroupSearchBar.style.display = "flex";
  activiteSearchBar.style.display = "none";
  rechercheSearchBar.style.display = "none";
  voyageEnGroupButton.classList.add("active");
  activiteButton.classList.remove("active");
  rechercheButton.classList.remove("active");
  inActivities = false;
  applyFilter();
});

activiteButton.addEventListener("click", function () {
  voyageEnGroupSearchBar.style.display = "none";
  rechercheSearchBar.style.display = "none";
  activiteSearchBar.style.display = "flex";
  voyageEnGroupButton.classList.remove("active");
  rechercheButton.classList.remove("active");
  activiteButton.classList.add("active");
  inActivities = true;
  applyFilter();
});

rechercheButton.addEventListener("click", function () {
  voyageEnGroupSearchBar.style.display = "none";
  activiteSearchBar.style.display = "none";
  rechercheSearchBar.style.display = "flex";
  voyageEnGroupButton.classList.remove("active");
  activiteButton.classList.remove("active");
  rechercheButton.classList.add("active");
});

const createDynamicArray = () => {
  var items = [];

  return {
    add(item) {
      if (!items.includes(item)) {
        items.push(item);
      }
    },
    remove(item) {
      const index = items.indexOf(item);
      if (index !== -1) {
        items.splice(index, 1);
      }
    },
    getAll() {
      return [...items]; // Return a copy of the array
    },
    clear() {
      items = [];
    },
  };
};

// Create the arrays
const typeValues = createDynamicArray();
const difficultyValues = createDynamicArray();
const activityValues = createDynamicArray();
const dateValues = createDynamicArray();
const villeValues = createDynamicArray();
const activity2Values = createDynamicArray();

const typeLabels = createDynamicArray();
const difficultyLabels = createDynamicArray();
const activityLabels = createDynamicArray();
const dateLabels = createDynamicArray();
const villeLabels = createDynamicArray();
const activity2Labels = createDynamicArray();

clearAll.addEventListener("click", function () {
  const typeCheckboxes = document.querySelectorAll(".type-checkbox");
  const difficultyCheckboxes = document.querySelectorAll(
    ".difficulty-checkbox"
  );
  const activityCheckboxes = document.querySelectorAll(".activity-checkbox");
  const dateCheckboxes = document.querySelectorAll(".date-checkbox");
  typeCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  difficultyCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  activityCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  dateCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  typeValues.clear();
  typeLabels.clear();
  difficultyValues.clear();
  difficultyLabels.clear();
  activityValues.clear();
  activityLabels.clear();
  dateValues.clear();
  dateLabels.clear();

  loadTypes();
  loadDifficulties();
  loadSearchDates();
  loadActivities();

  toggleType(true);
  toggleDifficultyMenu(true);
  toggleActivity(true);
  toggleDate(true);
  updateTypeButton();
  updateDifficultyButton();
  updateActivityButton();
  updateDateButton();

  setupCheckboxListeners();

  applyFilter();
});

clearAllMobile.addEventListener("click", function () {
  const typeCheckboxes = document.querySelectorAll(".type-checkbox");
  const difficultyCheckboxes = document.querySelectorAll(
    ".difficulty-checkbox"
  );
  const activityCheckboxes = document.querySelectorAll(".activity-checkbox");
  const dateCheckboxes = document.querySelectorAll(".date-checkbox");
  typeCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  difficultyCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  activityCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  dateCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  typeValues.clear();
  typeLabels.clear();
  difficultyValues.clear();
  difficultyLabels.clear();
  activityValues.clear();
  activityLabels.clear();
  dateValues.clear();
  dateLabels.clear();

  loadTypes();
  loadDifficulties();
  loadSearchDates();
  loadActivities();

  toggleType(true);
  toggleDifficultyMenu(true);
  toggleActivity(true);
  toggleDate(true);
  updateTypeButton();
  updateDifficultyButton();
  updateActivityButton();
  updateDateButton();

  setupCheckboxListeners();

  applyFilter();
});

clearAll2.addEventListener("click", function () {
  const villeCheckboxes = document.querySelectorAll(".ville-checkbox");
  const activityCheckboxes = document.querySelectorAll(".activity2-checkbox");
  villeCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  activityCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  villeValues.clear();
  villeLabels.clear();
  activity2Values.clear();
  activity2Labels.clear();

  loadVilles();
  loadActivities2();

  toggleVille(true);
  toggleActivity2(true);
  updateVilleButton();
  updateActivity2Button();

  setupCheckboxListeners();

  applyFilter();
});

clearAllMobile2.addEventListener("click", function () {
  const villeCheckboxes = document.querySelectorAll(".ville-checkbox");
  const activityCheckboxes = document.querySelectorAll(".activity2-checkbox");
  villeCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  activityCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  villeValues.clear();
  villeLabels.clear();
  activity2Values.clear();
  activity2Labels.clear();

  loadVilles();
  loadActivities2();

  toggleVille(true);
  toggleActivity2(true);
  updateVilleButton();
  updateActivity2Button();

  setupCheckboxListeners();

  applyFilter();
});

clearType.addEventListener("click", function () {
  const typeCheckboxes = document.querySelectorAll(".type-checkbox");
  typeCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  typeValues.clear();
  typeLabels.clear();

  loadDifficulties();
  loadSearchDates();
  loadActivities();

  updateTypeButton();
  updateDifficultyButton();
  updateActivityButton();
  updateDateButton();

  setupCheckboxListeners();
});

clearDifficulty.addEventListener("click", function () {
  const difficultyCheckboxes = document.querySelectorAll(
    ".difficulty-checkbox"
  );
  difficultyCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  difficultyValues.clear();
  difficultyLabels.clear();

  loadTypes();
  loadSearchDates();
  loadActivities();

  updateTypeButton();
  updateDifficultyButton();
  updateActivityButton();
  updateDateButton();

  setupCheckboxListeners();
});

clearActivity.addEventListener("click", function () {
  const activityCheckboxes = document.querySelectorAll(".activity-checkbox");

  activityCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });

  activityValues.clear();
  activityLabels.clear();

  loadTypes();
  loadSearchDates();
  loadDifficulties();

  updateActivityButton();

  setupCheckboxListeners();
});

clearDate.addEventListener("click", function () {
  const dateCheckboxes = document.querySelectorAll(".date-checkbox");

  dateCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });

  dateValues.clear();
  dateLabels.clear();

  loadTypes();
  loadActivities();
  loadDifficulties();

  updateDateButton();

  setupCheckboxListeners();
});

clearVille.addEventListener("click", function () {
  const villeCheckboxes = document.querySelectorAll(".ville-checkbox");
  villeCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });
  villeValues.clear();
  villeLabels.clear();

  loadActivities2();

  updateVilleButton();

  setupCheckboxListeners();

  applyFilter();
});

clearActivity2.addEventListener("click", function () {
  const activityCheckboxes = document.querySelectorAll(".activity2-checkbox");
  activityCheckboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });

  activity2Values.clear();
  activity2Labels.clear();

  loadVilles();

  updateActivity2Button();

  setupCheckboxListeners();

  applyFilter();
});

const typeMenu = document.querySelector(".type-menu");
const difficultyMenu = document.querySelector(".difficulty-menu");
const activityMenu = document.querySelector(".activity-menu");
const dateMenu = document.querySelector(".date-menu");
const villeMenu = document.querySelector(".ville-menu");
const activity2Menu = document.querySelector(".activity2-menu");

const typeButton = document.querySelector("#type-button");
const difficultyButton = document.querySelector("#difficulty-button");
const activityButton = document.querySelector("#activity-button");
const dateButton = document.querySelector("#date-button");
const villeButton = document.querySelector("#ville-button");
const activity2Button = document.querySelector("#activity2-button");
const searchButton = document.querySelector("#search-button");
const searchButton2 = document.querySelector("#search-button2");

const typeArrow = typeButton.querySelector("i");
const difficultyArrow = difficultyButton.querySelector("i");
const activityArrow = activityButton.querySelector("i");
const dateArrow = dateButton.querySelector("i");
const villeArrow = villeButton.querySelector("i");
const activity2Arrow = activity2Button.querySelector("i");

const closeType = document.querySelector("#close-type");
const closeDifficulty = document.querySelector("#close-difficulty");
const closeActivity = document.querySelector("#close-activity");
const closeDate = document.querySelector("#close-date");
const closeVille = document.querySelector("#close-ville");
const closeActivity2 = document.querySelector("#close-activity2");

var typeVisible = false;
var difficultyVisible = false;
var activityVisible = false;
var dateVisible = false;
var villeVisible = false;
var activity2Visible = false;

typeButton.addEventListener("click", function () {
  toggleType();
  toggleDifficultyMenu(true);
  toggleActivity(true);
  toggleDate(true);
});
difficultyButton.addEventListener("click", function () {
  toggleDifficultyMenu();
  toggleType(true);
  toggleActivity(true);
  toggleDate(true);
});
activityButton.addEventListener("click", function () {
  toggleActivity();
  toggleDifficultyMenu(true);
  toggleType(true);
  toggleDate(true);
});
dateButton.addEventListener("click", function () {
  toggleDate();
  toggleDifficultyMenu(true);
  toggleActivity(true);
  toggleType(true);
});
villeButton.addEventListener("click", function () {
  toggleVille();
  toggleActivity2(true);
});
activity2Button.addEventListener("click", function () {
  toggleActivity2();
  toggleVille(true);
});
closeType.addEventListener("click", function () {
  toggleType();
});
closeDifficulty.addEventListener("click", function () {
  toggleDifficultyMenu();
});
closeActivity.addEventListener("click", function () {
  toggleActivity();
});
closeDate.addEventListener("click", function () {
  toggleDate();
});
closeVille.addEventListener("click", function () {
  toggleVille();
});
closeActivity2.addEventListener("click", function () {
  toggleActivity2();
});
function toggleType(force) {
  if (force) {
    typeMenu.style.display = "none";
    typeVisible = false;
    typeArrow.style.transform = "rotate(0deg)";
  } else if (typeVisible) {
    typeMenu.style.display = "none";
    typeVisible = false;
    typeArrow.style.transform = "rotate(0deg)";
    searchBar.classList.remove("active");
  } else {
    console.log("zbl ?");
    typeMenu.style.display = "initial";
    typeVisible = true;
    typeArrow.style.transform = "rotate(180deg)";
    searchBar.classList.add("active");
  }
}
function toggleDifficultyMenu(force) {
  if (force) {
    difficultyMenu.style.display = "none";
    difficultyVisible = false;
    difficultyArrow.style.transform = "rotate(0deg)";
  } else if (difficultyVisible) {
    difficultyMenu.style.display = "none";
    difficultyVisible = false;
    difficultyArrow.style.transform = "rotate(0deg)";
    searchBar.classList.remove("active");
  } else {
    difficultyMenu.style.display = "initial";
    difficultyVisible = true;
    difficultyArrow.style.transform = "rotate(180deg)";
    searchBar.classList.add("active");
  }
}
function toggleActivity(force) {
  if (force) {
    activityMenu.style.display = "none";
    activityVisible = false;
    activityArrow.style.transform = "rotate(0deg)";
  } else if (activityVisible) {
    activityMenu.style.display = "none";
    activityVisible = false;
    activityArrow.style.transform = "rotate(0deg)";
    searchBar.classList.remove("active");
  } else {
    activityMenu.style.display = "initial";
    activityVisible = true;
    activityArrow.style.transform = "rotate(180deg)";
    searchBar.classList.add("active");
  }
}
function toggleDate(force) {
  if (force) {
    dateMenu.style.display = "none";
    dateVisible = false;
    dateArrow.style.transform = "rotate(0deg)";
  } else if (dateVisible) {
    dateMenu.style.display = "none";
    dateVisible = false;
    dateArrow.style.transform = "rotate(0deg)";
    searchBar.classList.remove("active");
  } else {
    dateMenu.style.display = "initial";
    dateVisible = true;
    dateArrow.style.transform = "rotate(180deg)";
    searchBar.classList.add("active");
  }
}
function toggleVille(force) {
  if (force) {
    villeMenu.style.display = "none";
    villeVisible = false;
    villeArrow.style.transform = "rotate(0deg)";
  } else if (villeVisible) {
    villeMenu.style.display = "none";
    villeVisible = false;
    villeArrow.style.transform = "rotate(0deg)";
    searchBar.classList.remove("active");
  } else {
    villeMenu.style.display = "initial";
    villeVisible = true;
    villeArrow.style.transform = "rotate(180deg)";
    searchBar.classList.add("active");
  }
}
function toggleActivity2(force) {
  if (force) {
    activity2Menu.style.display = "none";
    activity2Visible = false;
    activity2Arrow.style.transform = "rotate(0deg)";
  } else if (activity2Visible) {
    activity2Menu.style.display = "none";
    activity2Visible = false;
    activity2Arrow.style.transform = "rotate(0deg)";
    searchBar.classList.remove("active");
  } else {
    activity2Menu.style.display = "initial";
    activity2Visible = true;
    activity2Arrow.style.transform = "rotate(180deg)";
    searchBar.classList.add("active");
  }
}
const typeButtonContainer = document.querySelector("#type-button-container");
const difficultyButtonContainer = document.querySelector(
  "#difficulty-button-container"
);
const activityButtonContainer = document.querySelector(
  "#activity-button-container"
);
const dateButtonContainer = document.querySelector("#date-button-container");

function toggleDifficulty(hidden) {
  if (hidden) {
    voyageEnGroupSearchBar.classList.add("hidden");
    typeButtonContainer.classList.add("hidden");
    difficultyButtonContainer.classList.add("hidden");
    activityButtonContainer.classList.add("hidden");
    dateButtonContainer.classList.add("hidden");
  } else {
    voyageEnGroupSearchBar.classList.remove("hidden");
    typeButtonContainer.classList.remove("hidden");
    difficultyButtonContainer.classList.remove("hidden");
    activityButtonContainer.classList.remove("hidden");
    dateButtonContainer.classList.remove("hidden");
  }
}

function setupCheckboxListeners() {
  if (activityMenu.querySelector('input[value="Randonnée"]') == null) {
    toggleDifficulty(true);
  } else {
    toggleDifficulty(false);
  }

  const typeCount = typeValues.getAll().length;
  const difficultyCount = difficultyValues.getAll().length;
  const activityCount = activityValues.getAll().length;
  const dateCount = dateValues.getAll().length;
  const filterCount = typeCount + activityCount + dateCount + difficultyCount;
  clearAll.querySelector(".elementor-button-text").innerHTML =
    "Effacer <br> tout (" + filterCount + ")";
  if (filterCount > 0) {
    clearAllContainer.style.left = "-60px";
    clearAllMobile.style.backgroundColor = "#E3262F";
    clearAllMobile.querySelector(".elementor-button-text").textContent =
      "Effacer tout (" + filterCount + ")";
  } else {
    clearAllContainer.style.left = "0px";
    clearAllMobile.querySelector(".elementor-button-text").innerHTML =
      '<i class="fa-solid fa-magnifying-glass"></i>';
    clearAllMobile.style.backgroundColor = "var( --e-global-color-primary )";
  }
  if (typeCount > 0) {
    clearType.querySelector(".elementor-button-text").textContent =
      "Effacer (" + typeCount + ")";
  } else {
    clearType.querySelector(".elementor-button-text").textContent = "Effacer";
  }
  if (difficultyCount > 0) {
    clearDifficulty.querySelector(".elementor-button-text").textContent =
      "Effacer (" + difficultyCount + ")";
  } else {
    clearType.querySelector(".elementor-button-text").textContent = "Effacer";
  }
  if (activityCount > 0) {
    clearActivity.querySelector(".elementor-button-text").textContent =
      "Effacer (" + activityCount + ")";
  } else {
    clearActivity.querySelector(".elementor-button-text").textContent =
      "Effacer";
  }
  if (dateCount > 0) {
    clearDate.querySelector(".elementor-button-text").textContent =
      "Effacer (" + dateCount + ")";
  } else {
    clearDate.querySelector(".elementor-button-text").textContent = "Effacer";
  }

  const villeCount = villeValues.getAll().length;
  const activity2Count = activity2Values.getAll().length;
  const filterCount2 = villeCount + activity2Count;
  clearAll2.querySelector(".elementor-button-text").innerHTML =
    "Effacer <br> tout (" + filterCount2 + ")";
  if (filterCount2 > 0) {
    clearAllContainer2.style.left = "-60px";
    clearAllMobile2.style.backgroundColor = "#E3262F";
    clearAllMobile2.querySelector(".elementor-button-text").textContent =
      "Effacer tout (" + filterCount2 + ")";
  } else {
    clearAllContainer2.style.left = "0px";
    clearAllMobile2.querySelector(".elementor-button-text").innerHTML =
      '<i class="fa-solid fa-magnifying-glass"></i>';
    clearAllMobile2.style.backgroundColor = "var( --e-global-color-primary )";
  }
  if (villeCount > 0) {
    clearVille.querySelector(".elementor-button-text").textContent =
      "Effacer (" + villeCount + ")";
  } else {
    clearVille.querySelector(".elementor-button-text").textContent = "Effacer";
  }
  if (activity2Count > 0) {
    clearActivity2.querySelector(".elementor-button-text").textContent =
      "Effacer (" + activity2Count + ")";
  } else {
    clearActivity2.querySelector(".elementor-button-text").textContent =
      "Effacer";
  }

  // Get all the checkboxes for types
  const typeCheckboxes = document.querySelectorAll(".type-checkbox");
  const difficultyCheckboxes = document.querySelectorAll(
    ".difficulty-checkbox"
  );
  const activityCheckboxes = document.querySelectorAll(".activity-checkbox");
  const dateCheckboxes = document.querySelectorAll(".date-checkbox");
  const villeCheckboxes = document.querySelectorAll(".ville-checkbox");
  const activity2Checkboxes = document.querySelectorAll(".activity2-checkbox");

  // Add a listener to each checkbox
  typeCheckboxes.forEach((checkbox) => {
    const newCheckbox = checkbox.cloneNode(true);
    newCheckbox.addEventListener("change", (event) => {
      const value = event.target.value;
      const label = event.target.parentElement.textContent.trim();

      if (event.target.checked) {
        // Add the value to the types array if checked
        typeValues.add(value);
        typeLabels.add(label);
        updateTypeButton();
      } else {
        // Remove the value from the types array if unchecked
        typeValues.remove(value);
        typeLabels.remove(label);
        updateTypeButton();
      }
      loadDifficulties();
      loadActivities();
      loadSearchDates();
    });
    checkbox.replaceWith(newCheckbox);
  });

  difficultyCheckboxes.forEach((checkbox) => {
    const newCheckbox = checkbox.cloneNode(true);
    newCheckbox.addEventListener("change", (event) => {
      const value = event.target.value;
      const label = event.target.parentElement.textContent.trim();

      if (event.target.checked) {
        // Add the value to the types array if checked
        difficultyValues.add(value);
        difficultyLabels.add(label);
        updateDifficultyButton();
      } else {
        // Remove the value from the types array if unchecked
        difficultyValues.remove(value);
        difficultyLabels.remove(label);
        updateDifficultyButton();
      }
      loadTypes();
      loadActivities();
      loadSearchDates();
    });
    checkbox.replaceWith(newCheckbox);
  });

  activityCheckboxes.forEach((checkbox) => {
    const newCheckbox = checkbox.cloneNode(true);
    newCheckbox.addEventListener("change", (event) => {
      const value = event.target.value;
      const label = event.target.parentElement.textContent.trim();

      if (event.target.checked) {
        // Add the value to the types array if checked
        activityValues.add(value);
        activityLabels.add(label);
        updateActivityButton();
      } else {
        // Remove the value from the types array if unchecked
        activityValues.remove(value);
        activityLabels.remove(label);
        updateActivityButton();
      }
      loadDifficulties();
      loadTypes();
      loadSearchDates();
    });
    checkbox.replaceWith(newCheckbox);
  });

  dateCheckboxes.forEach((checkbox) => {
    const newCheckbox = checkbox.cloneNode(true);
    newCheckbox.addEventListener("change", (event) => {
      const value = event.target.value;
      const label = event.target.parentElement.textContent.trim();

      if (event.target.checked) {
        // Add the value to the types array if checked
        dateValues.add(value);
        dateLabels.add(label);
        updateDateButton();
      } else {
        // Remove the value from the types array if unchecked
        dateValues.remove(value);
        dateLabels.remove(label);
        updateDateButton();
      }
      loadDifficulties();
      loadTypes();
      loadActivities();
    });
    checkbox.replaceWith(newCheckbox);
  });

  villeCheckboxes.forEach((checkbox) => {
    const newCheckbox = checkbox.cloneNode(true);
    newCheckbox.addEventListener("change", (event) => {
      const value = event.target.value;
      const label = event.target.parentElement.textContent.trim();

      if (event.target.checked) {
        // Add the value to the types array if checked
        villeValues.add(value);
        villeLabels.add(label);
        updateVilleButton();
      } else {
        // Remove the value from the types array if unchecked
        villeValues.remove(value);
        villeLabels.remove(label);
        updateVilleButton();
      }
      loadActivities2();
    });
    checkbox.replaceWith(newCheckbox);
  });

  activity2Checkboxes.forEach((checkbox) => {
    const newCheckbox = checkbox.cloneNode(true);
    newCheckbox.addEventListener("change", (event) => {
      const value = event.target.value;
      const label = event.target.parentElement.textContent.trim();

      if (event.target.checked) {
        // Add the value to the types array if checked
        activity2Values.add(value);
        activity2Labels.add(label);
        updateActivity2Button();
      } else {
        // Remove the value from the types array if unchecked
        activity2Values.remove(value);
        activity2Labels.remove(label);
        updateActivity2Button();
      }
      loadVilles();
    });
    checkbox.replaceWith(newCheckbox);
  });
}

function updateTypeButton() {
  var limitedText = "";
  if (typeLabels.getAll().length == 0) {
    limitedText = "Type de destination";
  } else {
    limitedText = createLimitedString(typeLabels.getAll(), 20);
  }

  const text = createString(typeLabels.getAll());
  typeButton
    .querySelector(".elementor-button-text")
    .querySelector("span").innerHTML = limitedText;
  typeButton.title = text;
}
function updateDifficultyButton() {
  var limitedText = "";
  if (difficultyLabels.getAll().length == 0) {
    limitedText = "Niveau de Randonnée";
  } else {
    limitedText = createLimitedString(difficultyLabels.getAll(), 20);
  }

  const text = createString(difficultyLabels.getAll());
  difficultyButton
    .querySelector(".elementor-button-text")
    .querySelector("span").innerHTML = limitedText;
  difficultyButton.title = text;
}
function updateActivityButton() {
  var limitedText = "";
  if (activityLabels.getAll().length == 0) {
    limitedText = "Activités outdoor";
  } else {
    limitedText = createLimitedString(activityLabels.getAll(), 20);
  }

  const text = createString(activityLabels.getAll());
  activityButton
    .querySelector(".elementor-button-text")
    .querySelector("span").innerHTML = limitedText;
  activityButton.title = text;
}
function updateDateButton() {
  var limitedText = "";
  if (dateLabels.getAll().length == 0) {
    limitedText = "Date de départ";
  } else {
    limitedText = createLimitedString(dateLabels.getAll(), 20);
  }

  const text = createString(dateLabels.getAll());
  dateButton
    .querySelector(".elementor-button-text")
    .querySelector("span").innerHTML = limitedText;
  dateButton.title = text;
}
function updateVilleButton() {
  var limitedText = "";
  if (villeLabels.getAll().length == 0) {
    limitedText = "Ville";
  } else {
    limitedText = createLimitedString(villeLabels.getAll(), 20);
  }

  const text = createString(villeLabels.getAll());
  villeButton
    .querySelector(".elementor-button-text")
    .querySelector("span").innerHTML = limitedText;
  villeButton.title = text;
}
function updateActivity2Button() {
  var limitedText = "";
  if (activity2Labels.getAll().length == 0) {
    limitedText = "Activité";
  } else {
    limitedText = createLimitedString(activity2Labels.getAll(), 20);
  }

  const text = createString(activity2Labels.getAll());
  activity2Button
    .querySelector(".elementor-button-text")
    .querySelector("span").innerHTML = limitedText;
  activity2Button.title = text;
}
function createLimitedString(array, maxChars) {
  let result = ""; // Initialize an empty string
  let charCount = 0; // Counter for characters

  for (let i = 0; i < array.length; i++) {
    const element = array[i];
    const nextPart = (i === 0 ? "" : ", ") + element;

    // Check if adding this element exceeds the character limit
    if (charCount + nextPart.length > maxChars) {
      result += "...";
      break;
    }

    result += nextPart;
    charCount += nextPart.length;
  }

  return result;
}
function createString(array) {
  let result = ""; // Initialize an empty string
  let charCount = 0; // Counter for characters

  for (let i = 0; i < array.length; i++) {
    const element = array[i];
    const nextPart = (i === 0 ? "" : ", ") + element;

    result += nextPart;
    charCount += nextPart.length;
  }

  return result;
}

function loadTypes() {
  const typeContainer = document.querySelector("#voyage-categories");
  // Make an AJAX request to fetch ACF data for the current product
  const endPoint =
    "/wp-admin/admin-ajax.php?action=get_types&difficulties=" +
    createString(difficultyValues.getAll()) +
    "&activities=" +
    createString(activityValues.getAll()) +
    "&dates=" +
    createString(dateValues.getAll());
  fetch(endPoint)
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        var categories = data.data.categories;
        var html = "";
        const typeValuesArray = typeValues.getAll();
        const typeLabelsArray = typeLabels.getAll();
        for (var i = 0; i < typeValuesArray.length; i++) {
          html += '<label class="custom-checkbox">';
          html +=
            '<input type="checkbox" name="voyage_categories[]" value="' +
            typeValuesArray[i] +
            '" checked class="type-checkbox">';
          html += "<span></span> " + typeLabelsArray[i] + "</label><br>";
        }
        categories.forEach(function (category) {
          if (!typeValuesArray.includes("" + category.term_id)) {
            html += '<label class="custom-checkbox">';
            html +=
              '<input type="checkbox" name="voyage_categories[]" value="' +
              category.term_id +
              '" class="type-checkbox">';
            html += "<span></span> " + category.name + "</label><br>";
          }
        });
        typeContainer.innerHTML = html;
        setupCheckboxListeners();
      } else {
        console.error("Error fetching start dates:", data.message);
      }
    })
    .catch((error) => {
      console.error("AJAX error:", error);
    });
}

function loadDifficulties() {
  const difficultyContainer = document.querySelector("#voyage-difficulties");
  // Make an AJAX request to fetch ACF data for the current product
  const endPoint =
    "/wp-admin/admin-ajax.php?action=get_difficulties&types=" +
    createString(typeValues.getAll()) +
    "&activities=" +
    createString(activityValues.getAll()) +
    "&dates=" +
    createString(dateValues.getAll());
  fetch(endPoint)
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        var difficulties = data.data.difficulties;
        var html = "";
        const difficultyValuesArray = difficultyValues.getAll();
        const difficultyLabelsArray = difficultyLabels.getAll();
        for (var i = 0; i < difficultyValuesArray.length; i++) {
          html += '<label class="custom-checkbox">';
          html +=
            '<input type="checkbox" name="voyage_difficulties[]" value="' +
            difficultyValuesArray[i] +
            '" checked class="difficulty-checkbox">';
          html += "<span></span> " + difficultyLabelsArray[i] + "</label><br>";
        }
        difficulties.forEach(function (difficulty) {
          if (!difficultyValuesArray.includes("" + difficulty.term_id)) {
            html += '<label class="custom-checkbox">';
            html +=
              '<input type="checkbox" name="voyage_difficulties[]" value="' +
              difficulty.term_id +
              '" class="difficulty-checkbox">';
            html += "<span></span> " + difficulty.name + "</label><br>";
          }
        });
        difficultyContainer.innerHTML = html;
        setupCheckboxListeners();
      } else {
        console.error("Error fetching start dates:", data.message);
      }
    })
    .catch((error) => {
      console.error("AJAX error:", error);
    });
}

function loadActivities() {
  const activityContainer = document.querySelector("#voyage-activities");
  // Make an AJAX request to fetch ACF data for the current product
  const endPoint =
    "/wp-admin/admin-ajax.php?action=get_activities&difficulties=" +
    createString(difficultyValues.getAll()) +
    "&types=" +
    createString(typeValues.getAll()) +
    "&dates=" +
    createString(dateValues.getAll());
  fetch(endPoint)
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        var activities = data.data.activities;
        var html = "";
        const activityValuesArray = activityValues.getAll();
        const activityLabelsArray = activityLabels.getAll();
        for (var i = 0; i < activityValuesArray.length; i++) {
          html += '<label class="custom-checkbox">';
          html +=
            '<input type="checkbox" name="voyage_activities[]" value="' +
            activityValuesArray[i] +
            '" checked class="activity-checkbox">';
          html += "<span></span> " + activityLabelsArray[i] + "</label><br>";
        }
        activities.forEach(function (activity) {
          if (!activityValuesArray.includes(activity)) {
            html += '<label class="custom-checkbox">';
            html +=
              '<input type="checkbox" name="voyage_activities[]" value="' +
              activity +
              '" class="activity-checkbox">';
            html += "<span></span> " + activity + "</label><br>";
          }
        });
        activityContainer.innerHTML = html;
        setupCheckboxListeners();
      } else {
        console.error("Error fetching start dates:", data.message);
      }
    })
    .catch((error) => {
      console.error("AJAX error:", error);
    });
}

function loadSearchDates() {
  const dateContainer = document.querySelector("#voyage-dates");
  // Make an AJAX request to fetch ACF data for the current product
  const endPoint =
    "/wp-admin/admin-ajax.php?action=get_dates_filter&difficulties=" +
    createString(difficultyValues.getAll()) +
    "&types=" +
    createString(typeValues.getAll()) +
    "&activities=" +
    createString(activityValues.getAll());
  fetch(endPoint)
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        var dates = data.data.dates;
        var html = "";
        const datesValuesArray = dateValues.getAll();
        const datesLabelsArray = dateLabels.getAll();
        for (var i = 0; i < datesValuesArray.length; i++) {
          html += '<label class="custom-checkbox">';
          html +=
            '<input type="checkbox" name="voyage_dates[]" value="' +
            datesValuesArray[i] +
            '" checked class="date-checkbox">';
          html += "<span></span> " + datesLabelsArray[i] + "</label><br>";
        }
        dates.forEach(function (date) {
          if (!datesValuesArray.includes("" + date.value)) {
            html += '<label class="custom-checkbox">';
            html +=
              '<input type="checkbox" name="voyage_dates[]" value="' +
              date.value +
              '" class="date-checkbox">';
            html += "<span></span> " + date.label + "</label><br>";
          }
        });
        dateContainer.innerHTML = html;
        setupCheckboxListeners();
      } else {
        console.error("Error fetching start dates:", data.message);
      }
    })
    .catch((error) => {
      console.error("AJAX error:", error);
    });
}

function loadVilles() {
  const villeContainer = document.querySelector("#activity-villes");
  // Make an AJAX request to fetch ACF data for the current product
  const endPoint =
    "/wp-admin/admin-ajax.php?action=get_villes&activities=" +
    createString(activity2Values.getAll());
  fetch(endPoint)
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        var villes = data.data.villes;
        var html = "";
        const villeValuesArray = villeValues.getAll();
        const villeLabelsArray = villeLabels.getAll();
        for (var i = 0; i < villeValuesArray.length; i++) {
          html += '<label class="custom-checkbox">';
          html +=
            '<input type="checkbox" name="voyage_dates[]" value="' +
            villeValuesArray[i] +
            '" checked class="ville-checkbox">';
          html += "<span></span> " + villeLabelsArray[i] + "</label><br>";
        }
        villes.forEach(function (ville) {
          if (!villeValuesArray.includes(ville)) {
            html += '<label class="custom-checkbox">';
            html +=
              '<input type="checkbox" name="voyage_dates[]" value="' +
              ville +
              '" class="ville-checkbox">';
            html += "<span></span> " + ville + "</label><br>";
          }
        });
        villeContainer.innerHTML = html;
        setupCheckboxListeners();
      } else {
        console.error("Error fetching start dates:", data.message);
      }
    })
    .catch((error) => {
      console.error("AJAX error:", error);
    });
}

function loadActivities2() {
  const activityContainer = document.querySelector("#activity-activities");
  // Make an AJAX request to fetch ACF data for the current product
  const endPoint =
    "/wp-admin/admin-ajax.php?action=get_activities2&villes=" +
    createString(villeValues.getAll());
  fetch(endPoint)
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        var activities = data.data.activities;
        var html = "";
        const activityValuesArray = activity2Values.getAll();
        const activityLabelsArray = activity2Labels.getAll();
        for (var i = 0; i < activityValuesArray.length; i++) {
          html += '<label class="custom-checkbox">';
          html +=
            '<input type="checkbox" name="activity_activities[]" value="' +
            activityValuesArray[i] +
            '" checked class="activity2-checkbox">';
          html += "<span></span> " + activityLabelsArray[i] + "</label><br>";
        }
        activities.forEach(function (activity) {
          if (!activityValuesArray.includes(activity)) {
            html += '<label class="custom-checkbox">';
            html +=
              '<input type="checkbox" name="activity_activities[]" value="' +
              activity +
              '" class="activity2-checkbox">';
            html += "<span></span> " + activity + "</label><br>";
          }
        });
        activityContainer.innerHTML = html;
        setupCheckboxListeners();
      } else {
        console.error("Error fetching start dates:", data.message);
      }
    })
    .catch((error) => {
      console.error("AJAX error:", error);
    });
}

function applyFilter() {
  const searchBar = document.querySelector(".search-bar-container");
  searchBar.classList.remove("active");
  toggleTripActivity(!inActivities);
  if (inActivities) {
    activityContainer.querySelectorAll(".e-loop-item").forEach(function (item) {
      const activities = item
        .querySelector(".meta-data .meta-activity h2")
        .textContent.split(", ");
      const villes = item
        .querySelector(".meta-data .meta-ville h2")
        .textContent.split(",");
      item.style.display = "initial";
      const selectedActivities = activity2Values.getAll();
      const selectedVilles = villeValues.getAll();

      var communActivities = false;
      var communVilles = false;
      if (selectedVilles.length == 0) {
        communVilles = true;
      } else {
        communVilles = selectedVilles.some((value) => villes.includes(value));
      }
      if (selectedActivities.length == 0) {
        communActivities = true;
      } else {
        communActivities = selectedActivities.some((value) =>
          activities.includes(value)
        );
      }
      if (!communActivities || !communVilles) {
        item.style.display = "none";
      }
    });
    const swiperEl = activityContainer.querySelector(".swiper");
    if (!swiperEl || !swiperEl.swiper) return;
    const swiperInstance = swiperEl.swiper;
    swiperInstance.slides = Array.from(
      swiperInstance.el.querySelectorAll(".swiper-slide")
    ).filter((slide) => {
      return slide.offsetParent !== null; // only visible ones
    });
    swiperInstance.params.slidesPerView = destAct;
    swiperInstance.update();
    swiperInstance.update();
  } else {
    destinationContainer
      .querySelectorAll(".e-loop-item")
      .forEach(function (item) {
        const categories = item.querySelectorAll(
          ".meta-data .meta-category h2 span"
        );
        const categoryTexts = Array.from(categories).map((el) =>
          el.textContent.trim()
        );
        const difficulties = item
          .querySelector(".meta-data .meta-difficulty h2")
          .textContent.split(", ");
        const activities = item
          .querySelector(".meta-data .meta-activity h2")
          .textContent.split(", ");
        const dates = item
          .querySelector(".meta-data .meta-date h2")
          .textContent.split(",");

        item.style.display = "initial";

        const selectedCategories = typeLabels.getAll();
        const selectedDifficulties = difficultyValues.getAll();
        const selectedActivities = activityValues.getAll();
        const selectedDates = dateValues.getAll();

        var communCategoties = false;
        var communDifficulties = false;
        var communActivities = false;
        var communDates = false;

        if (selectedCategories.length == 0) {
          communCategoties = true;
        } else {
          communCategoties = categoryTexts.some((value) =>
            selectedCategories.includes(value)
          );
        }
        if (selectedDifficulties.length == 0) {
          communDifficulties = true;
        } else {
          communDifficulties = difficulties.some((value) =>
            selectedDifficulties.includes(value)
          );
        }
        if (selectedActivities.length == 0) {
          communActivities = true;
        } else {
          communActivities = selectedActivities.some((value) =>
            activities.includes(value)
          );
        }
        if (selectedDates.length == 0) {
          if (dates.length == 1 && dates[0] == "") {
            communDates = false;
          } else {
            communDates = true;
          }
        } else {
          communDates = selectedDates.some((value) => dates.includes(value));
        }
        if (
          !communDates ||
          !communActivities ||
          !communCategoties ||
          !communDifficulties
        ) {
          item.style.display = "none";
        }
      });
    const swiperEl = destinationContainer.querySelector(".swiper");
    if (!swiperEl || !swiperEl.swiper) return;
    const swiperInstance = swiperEl.swiper;
    swiperInstance.slides = Array.from(
      swiperInstance.el.querySelectorAll(".swiper-slide")
    ).filter((slide) => {
      return slide.offsetParent !== null; // only visible ones
    });
    swiperInstance.params.slidesPerView = destAct;
    swiperInstance.update();
    swiperInstance.update();
  }
}

searchButton.addEventListener("click", function (e) {
  e.preventDefault();
  applyFilter();
  toggleType(true);
  toggleActivity(true);
  toggleDate(true);
  const targetId = this.getAttribute("href").slice(1);
  const target = document.getElementById(targetId);
  if (target) {
    const offset = -70;
    const y = target.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  }
});
applyType.addEventListener("click", function (e) {
  e.preventDefault();
  applyFilter();
  toggleType(true);
  const targetId = this.getAttribute("href").slice(1);
  const target = document.getElementById(targetId);
  if (target) {
    const offset = -70;
    const y = target.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  }
});
applyDifficulty.addEventListener("click", function (e) {
  e.preventDefault();
  applyFilter();
  toggleDifficultyMenu(true);
  const targetId = this.getAttribute("href").slice(1);
  const target = document.getElementById(targetId);
  if (target) {
    const offset = -70;
    const y = target.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  }
});
applyDate.addEventListener("click", function (e) {
  e.preventDefault();
  applyFilter();
  toggleDate(true);
  const targetId = this.getAttribute("href").slice(1);
  const target = document.getElementById(targetId);
  if (target) {
    const offset = -70;
    const y = target.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  }
});
applyActivity.addEventListener("click", function (e) {
  e.preventDefault();
  applyFilter();
  toggleActivity(true);
  const targetId = this.getAttribute("href").slice(1);
  const target = document.getElementById(targetId);
  if (target) {
    const offset = -70;
    const y = target.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  }
});
searchButton2.addEventListener("click", function (e) {
  e.preventDefault();
  applyFilter();
  toggleVille(true);
  toggleActivity2(true);
  const targetId = this.getAttribute("href").slice(1);
  const target = document.getElementById(targetId);
  if (target) {
    const offset = -70;
    const y = target.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  }
});
applyVille.addEventListener("click", function (e) {
  e.preventDefault();
  applyFilter();
  toggleVille(true);
  const targetId = this.getAttribute("href").slice(1);
  const target = document.getElementById(targetId);
  if (target) {
    const offset = -70;
    const y = target.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  }
});
applyActivity2.addEventListener("click", function (e) {
  e.preventDefault();
  applyFilter();
  toggleActivity2(true);
  const targetId = this.getAttribute("href").slice(1);
  const target = document.getElementById(targetId);
  if (target) {
    const offset = -70;
    const y = target.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({ top: y, behavior: "smooth" });
  }
});

function toggleTripActivity(show) {
  if (show) {
    //buttonPrev.click();
    //buttonPrev.style.opacity = "0";
    //buttonPrev.style.pointer = "default";
    //buttonNext.style.opacity = "1";
    //buttonNext.style.pointer = "pointer";
  } else {
    //buttonNext.click();
    //buttonPrev.style.opacity = "1";
    //buttonPrev.style.pointer = "pointer";
    //buttonNext.style.opacity = "0";
    //buttonNext.style.pointer = "default";
  }
  switchDesstActivity(show);
}

function switchDesstActivity(dest) {
  const destination = document.getElementById("loop-destination");
  const activity = document.getElementById("loop-activity");
  const parent = destination.parentNode;

  // Animate fade out
  destination.style.transition = "opacity 0.4s";
  activity.style.transition = "opacity 0.4s";
  destination.style.opacity = 0;
  activity.style.opacity = 0;

  setTimeout(() => {
    if (dest) {
      parent.insertBefore(destination, activity);
    } else {
      parent.insertBefore(activity, destination);
    }

    // Animate fade in
    destination.style.opacity = 1;
    activity.style.opacity = 1;
  }, 400); // match the transition time
}

const wrapper = document.querySelector("#tabs-wrapper");
const wrapperScroller = document.querySelector("#tabs-wrapper>div");

function updateMask() {
  const scrollLeft = Math.ceil(wrapperScroller.scrollLeft);
  const scrollWidth = wrapperScroller.scrollWidth;
  const clientWidth = wrapperScroller.clientWidth;

  const fadeWidth = clientWidth * 0.2; // 20% of container width for fading
  const progress = scrollLeft / (scrollWidth - clientWidth); // How far we've scrolled (0 to 1)
  const opacity = 1 - progress;

  wrapper.style.maskImage = `linear-gradient(to right,rgba(0, 0, 0, ${opacity}) 0%, rgba(0, 0, 0, 1) 15%, rgba(0, 0, 0, 1) 85%, rgba(0, 0, 0, ${progress}))`;
  wrapper.style.webkitMaskImage = `linear-gradient(to right,rgba(0, 0, 0, ${opacity}) 0%, rgba(0, 0, 0, 1) 15%, rgba(0, 0, 0, 1) 85%, rgba(0, 0, 0, ${progress}))`;
}

if (window.innerWidth <= 768) {
  // Attach event listener to update the mask on scroll
  wrapperScroller.addEventListener("scroll", updateMask);

  // Run once on page load to set the correct initial state
  updateMask();
}

loadTypes();
loadDifficulties();
loadSearchDates();
loadActivities();
loadVilles();
loadActivities2();
applyFilter();
setupCheckboxListeners();

const searchBar = document.querySelector(".search-bar-container");
document.addEventListener("DOMContentLoaded", function () {
  const checkSwiperReady = setInterval(() => {
    const container = document.querySelector("#loop-destination");
    if (!container) return;

    const swiperEl = container.querySelector(".swiper");
    if (!swiperEl || !swiperEl.swiper) return;

    // ✅ Swiper is ready — now modify it
    const swiperInstance = swiperEl.swiper;
    swiperInstance.params.slidesPerView = destAct;
    swiperInstance.update();

    // ✅ Stop checking
    clearInterval(checkSwiperReady);
  }, 100); // Try every 100ms

  const checkSwiperReady1 = setInterval(() => {
    const container = document.querySelector("#popular-trip");
    if (!container) return;

    const swiperEl = container.querySelector(".swiper");
    if (!swiperEl || !swiperEl.swiper) return;

    // ✅ Swiper is ready — now modify it
    const swiperInstance = swiperEl.swiper;
    swiperInstance.params.slidesPerView = popu;
    swiperInstance.update();

    // ✅ Stop checking
    clearInterval(checkSwiperReady1);
  }, 100); // Try every 100ms

  const checkSwiperReady11 = setInterval(() => {
    const container = document.querySelector("#popular-activity");
    if (!container) return;

    const swiperEl = container.querySelector(".swiper");
    if (!swiperEl || !swiperEl.swiper) return;

    // ✅ Swiper is ready — now modify it
    const swiperInstance = swiperEl.swiper;
    swiperInstance.params.slidesPerView = popu;
    swiperInstance.update();

    // ✅ Stop checking
    clearInterval(checkSwiperReady11);
  }, 100); // Try every 100ms

  const checkSwiperReady2 = setInterval(() => {
    const container = document.querySelector("#loop-activity");
    if (!container) return;

    const swiperEl = container.querySelector(".swiper");
    if (!swiperEl || !swiperEl.swiper) return;

    // ✅ Swiper is ready — now modify it
    const swiperInstance = swiperEl.swiper;
    swiperInstance.params.slidesPerView = destAct;
    swiperInstance.update();

    // ✅ Stop checking
    clearInterval(checkSwiperReady2);
  }, 100); // Try every 100ms

  const checkSwiperReady3 = setInterval(() => {
    const container = document.querySelector("#loop-shop");
    if (!container) return;

    const swiperEl = container.querySelector(".swiper");
    if (!swiperEl || !swiperEl.swiper) return;

    // ✅ Swiper is ready — now modify it
    const swiperInstance = swiperEl.swiper;
    swiperInstance.params.slidesPerView = shop;
    swiperInstance.update();

    // ✅ Stop checking
    clearInterval(checkSwiperReady3);
  }, 100); // Try every 100ms

  const checkSwiperReady4 = setInterval(() => {
    const container = document.querySelector("#loop-blog");
    if (!container) return;

    const swiperEl = container.querySelector(".swiper");
    if (!swiperEl || !swiperEl.swiper) return;

    // ✅ Swiper is ready — now modify it
    const swiperInstance = swiperEl.swiper;
    swiperInstance.params.slidesPerView = shop;
    swiperInstance.update();

    // ✅ Stop checking
    clearInterval(checkSwiperReady4);
  }, 100); // Try every 100ms
  const checkSwiperReady5 = setInterval(() => {
    const container = document.querySelector("#popular-slide");
    if (!container) return;

    const swiperEl = container.querySelector(".swiper");
    if (!swiperEl || !swiperEl.swiper) return;

    // ✅ Swiper is ready — now modify it
    const swiperInstance = swiperEl.swiper;
    swiperInstance.allowTouchMove = false;

    // ✅ Stop checking
    clearInterval(checkSwiperReady5);
  }, 100); // Try every 100ms
});
