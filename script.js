// Liste des produits
let produits = [
  { id: 1, nom: "🍅 Tomato Bio", prix: 4.5 },
  { id: 2, nom: "🧀 Fromage", prix: 12.0 },
  { id: 3, nom: "🍎 Pommes", prix: 3.2 },
  { id: 4, nom: "🥖 Baguette", prix: 1.1 },
];

let buy = [];

let div = document.querySelector(".Produits");

// AFFICHAGE DES PRODUITS
produits.forEach((produit) => {
  let container = document.createElement("div");
  container.classList.add("produit-container");

  // produit nom
  let h1 = document.createElement("h1");
  h1.innerText = produit.nom;
  h1.style.cssText = "color:black;";

  // produit prix
  let span = document.createElement("span");
  span.classList.add("prix");
  span.innerText = produit.prix + " €";

  // produit ajouter button
  let button = document.createElement("button");
  button.innerText = "Ajouter au panier";
  button.classList.add("ajoute-panier");

  // button ajouter ou panier
  button.addEventListener("click", () => {
    let item = buy.find((i) => i.id === produit.id);

    if (item) {
      item.quntite += 1;
      console.log(buy);
    } else {
      buy.push({ ...produit, quntite: 1 });
    }

    up();
  });

  container.appendChild(h1);
  container.appendChild(span);
  container.appendChild(button);

  div.appendChild(container);
});

// METTRE À JOUR LE PANIER
function up() {
  const list = document.getElementById("panierlist");

  const total = document.getElementById("totale");

  list.innerHTML = "";
  let somme = 0;

  buy.forEach((item) => {
    const line = document.createElement("li");
    line.classList.add("panier-item-container");

    // ajouter a panier
    line.innerHTML = `
      <div class="panier-item">
        ${item.nom}(${item.quntite}) = ${(item.prix * item.quntite).toFixed(
      2
    )} €
      </div>
      <div class="buttons">
        <button class="decrease">-</button>
        <button class="increase">+</button>
      </div>
    `;

    // decrease la quntite
    line.querySelector(".decrease").addEventListener("click", () => {
      item.quntite -= 1;
      if (item.quntite === 0) {
        buy = buy.filter((i) => i.id !== item.id);
      }
      up();
    });

    // increase la quntite
    line.querySelector(".increase").addEventListener("click", () => {
      item.quntite += 1;

      up();
    });

    list.appendChild(line);
    somme += item.prix * item.quntite;
  });

  total.innerText = `Total : ${somme.toFixed(2)} €`;
}

// BOUTON VIDER LE PANIER
const videBtn = document.getElementById("Vider");

videBtn.addEventListener("click", () => {
  buy = [];
  up();
});
