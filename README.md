# Projet CAI
## **Prochaine étape** :
- #### Mettre en place la partie commentaire sur les slugs reports. Les commentaires doivent être stockés dans la base de donnée. Il faudra surement faire une route qui récupère les commentaires d'un report pour les afficher sous celui-ci.
- #### Afficher sur le dashboardAdmin la carte avec l'emplacement de tous les reports avec affichage d'un pin rouge vert si résolu, jaune si en cours et rouge si soumis
- #### Ajouter la possibilité de trier et filtrer les reports sur le dashboardPolice
- #### Ajouter une barre de recherche pour le MapPicker pour trouver plus facilement un lieu


## **Infos** :
- #### Les citoyens peuvent soumettre des signalements, les regarder les détails et la map (à venir), mettre un commentaire / une question sous un report.
- #### Les policier pourront voir tous les reports, ils pouront les filtrer, rechercher et trier. Voir les détails d'un report
- #### Les admins auront en plus des actions de la police, la liste de tous les user, avec la possiblité de les supprimer, supprimer/consulter tous leurs reports et mettre à jour leur rôle. Ils auront aussi accès aux statistiques


## **Organisation du backend** :
### **Controllers** :
- #### auth.controller.ts
    - register
    - login

- #### reports.controller.ts
    - createReport
    - getAllReports
    - getAllReportsForAdmin
    - getReportById
    - updateReportStatus
    - getUserReports
    - getReportByIdForPolice

- #### users.controller.ts
    - getAllUsers

### **Routes** :
- #### auth.route.ts
    - `router.post("/register", register);`

    - `router.post("/login", login);`
- #### reports.route.ts
    - `router.post("/", verifyToken, createReport);`

    - `router.get("/", verifyToken, getUserReports);`

    - `router.get("/all", verifyToken, verifyPolice, getAllReports);`

    - `router.get("/admin/all", verifyToken, verifyAdmin, getAllReportsForAdmin);`

    - `router.patch("/:id/status", verifyToken, updateReportStatus);`

    - `router.get("/:id", verifyToken, getReportById);`

    - `router.get("/police/:id", verifyToken, verifyPolice, getReportByIdForPolice);`
- #### users.route.ts
    - `router.get("/", verifyToken, verifyAdmin, getAllUsers);`

### **Middleware** :
- #### auth.middleware.ts
    - verifyToken
    - verifyAdmin
    - verifyPolice