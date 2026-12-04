// Séance 3 – Atelier 1, étape 3 : un calcul long bloque la boucle d'événements.
//   node seance-3/bloquant.js

const debut = Date.now();
const depuis = () => `${Date.now() - debut} ms`;

setTimeout(() => console.log(`⏰ Message prévu à 500 ms… affiché à ${depuis()}`), 500);

console.log("Début d'un calcul de 3 secondes…");
while (Date.now() - debut < 3000) {
  // on « travaille » : la pile d'appels n'est jamais vide
}
console.log(`Calcul fini à ${depuis()}`);


/*
1.
   Le message s'affiche au bout de 3000 ms (3 secondes), juste après "Calcul fini".
   Même si le minuteur est prêt dans la file des tâches au bout de 500 ms, la boucle d'événements attend obligatoirement que la pile d'appels soit complètement vide avant d'exécuter le rappel. La boucle while synchrone monopolise la pile pendant 3 secondes.

2. 
   La page serait complètement figée (gelée) : l'utilisateur ne pourrait ni cliquer sur un bouton, ni faire défiler la page, ni voir les animations ou les réponses réseau s'afficher tant que le calcul n'est pas terminé.
*/