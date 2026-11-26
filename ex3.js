function valeurMaximale(tab) {
  let max = tab[0];
  for (let i = 1; i < tab.length; i++) {
    if (tab[i] > max) {
      max = tab[i];
    }
  }
  return max;
}
console.log(valeurMaximale([5, 8, 3, 9, 2]));
