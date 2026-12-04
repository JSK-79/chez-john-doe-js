/_
| N° | Ma prévision | Résultat réel | Explication |
|----|-------------------------------------------|-------------------------------------------|--------------------------------------------------------------------------------------------------------------|
| 1 | A, D, C, B | A, D, C, B | Code synchrone (A, D), puis microtâche (C), puis tâche (B). |

| 2 | 1, 3, 2 | 1, 3, 2 | Code synchrone (1, 3), puis tâche (2). |

| 3 | début, fin, then 1, then 2 | début, fin, then 1, then 2 | Code synchrone (début, fin), puis les deux microtâches s'enchaînent dans l'ordre (then 1 puis then 2). |

| 4 | f1, f2, avant, après | avant, f1, après, f2 | Synchrone (avant, et f1 avant le await), puis fin du synchrone (après), puis microtâche (f2 après le await). |

| 5 | Y, X, Z | X, Y, Z | Tout est synchrone : X, appel de f() qui affiche Y (aucun await), puis Z. |

| 6 | go, await, fini, timeout 100, timeout 0 | go, fini, await, timeout 0, timeout 100 | Synchrone (go, fini), puis microtâche (await), puis tâches par ordre de disponibilité (0 ms avant 100 ms). |
_/
