let produits = [
    { nom: "PC portable", prix: 900, image: "images/pc.png" },
    { nom: "Clavier mécanique", prix: 45, image: "images/clavier.png" },
    { nom: "Souris sans fil", prix: 25, image: "images/souris.png" }
  ];
  
  let catalogue = document.getElementById("catalogue");
  
  produits.forEach(p => {
    let carte = document.createElement("div");
    carte.className = "carte";
    carte.innerHTML = `
      <img src="${p.image}" alt="${p.nom}">
      <h3>${p.nom}</h3>
      <p>Prix : ${p.prix} €</p>
    `;
    catalogue.appendChild(carte);
  });
  