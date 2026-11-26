function sommeTableau(tab) {
  let somme = 0;
  for (let i = 0; i < tab.length; i++) {
    somme += tab[i];
  }
  return somme;
}

console.log(sommeTableau([1, 2, 3, 4]));
