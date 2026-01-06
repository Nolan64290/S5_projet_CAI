# Projet CAI
## **Prochaine étape** :
- #### Essayer de résoudre le bug d'affichage lors de l'envoi d'un commentaire
- #### Ajouter une barre de recherche pour le MapPicker pour trouver plus facilement un lieu


## **Infos** :
- #### Les citoyens peuvent soumettre des signalements, les regarder les détails avec l'affichage sur la map, mettre un commentaire / une question sous un report.
- #### Les policier pourront voir tous les reports, ils pourront les filtrer, rechercher et trier. Voir les détails d'un report et répondre dans l'espace commentaires / questions
- #### Les admins auront la liste de tous les user, avec la possibilité de les supprimer et de modifier leur rôle. Ils pourront aussi supprimer leurs reports. Ils auront aussi accès aux statistiques concernant les signalements (map affichant tous les reports avec un code couleur en fonction du status)


## **Utilisation du site** :
#### Voici pour tester le site, des emails / passwords possédant déjà les données nécessaires.
- ### **citoyen@mail.com** : 123456
- ### **police@mail.com** : 123456
- ### **admin@mail.com** : 123456


## **Fonctionnalités implémentées** :
- ### Authentification et inscription
- ### Gestion des rôles (accès restreint)
- ### Création de signalements
- ### Création de signalements anonymes
- ### Géolocalisation des signalements avec une carte leaflet
- ### Un espace commentaire entre les citoyens et les policiers
- ### Liste (avec tri et filtres) de tous les signalements pour les policiers
- ### Modification d'un signalement par les policiers
- ### Suppression des utilisateurs par les admins
- ### Modification du rôle des utilisateurs par les admins
- ### Suppression d'un signalement par les admins
- ### Accès aux statistiques
- ### Carte globale avec tous les signalements (avec un code couleur)
- ### Notification par mail (Mailgun):
    - #### Création d'un signalement 
    - #### maj du status d'un report
    - #### création d'un commentaire
    - #### inscription d'un user
            Pour des raisons de simplicité et de démonstration (compte Mailgun gratuit), toutes les notifications sont envoyées vers une seule adresse email`
- ### Types :
    - #### Users :
        - id
        - email
        - password
        - created_at
        - role
        
    - #### Reports :
        - id
        - user_id
        - type
        - description
        - location
        - incident_date
        - status
        - created_at
        - latitude
        - longitude
        - is_anonyme

    - #### Comments :
        - id
        - report_id
        - user_id
        - content
        - created_at


## **Organisation du backend** :
### **Controllers** :
- #### auth.controller.ts
    - register
    - login

- #### reports.controller.ts
    - createReport
    - createAnonymousReport
    - getAllReports
    - getAllReportsForAdmin
    - getReportById
    - updateReportStatus
    - getUserReports
    - getReportByIdForPolice
    - getUserReportsByAdmin
    - deleteReportByAdmin

- #### users.controller.ts
    - getAllUsers
    - getUserById
    - updateUser
    - deleteUser

- #### comments.controller.ts
    - createComment
    - getCommentsByReport

- #### stats.controller.ts
    - getStatsOverview
    - getReportsByDay
    - getReportsByType

### **Routes** :
- #### auth.route.ts
    - `router.post("/register", register);`

    - `router.post("/login", login);`
- #### reports.route.ts
    - `router.post("/anonymous", createAnonymousReport);`

    - `router.use(verifyToken);`

    - `router.post("/", createReport);`

    - `router.get("/", getUserReports);`

    - `router.get("/all", verifyPolice, getAllReports);`

    - `router.get("/admin/all", verifyAdmin, getAllReportsForAdmin);`

    - `router.patch("/:id/status", updateReportStatus);`

    - `router.get("/:id", getReportById);`

    - `router.get("/police/:id", verifyPolice, getReportByIdForPolice);`

    - `router.delete("/:reportId", verifyAdmin, deleteReportByAdmin);`
    
    - `router.get("/admin/:id", verifyAdmin, getUserReportsByAdmin);`
- #### users.route.ts
    - `router.use(verifyToken, verifyAdmin)`

    - `router.get("/", getAllUsers);`

    - `router.get("/:id", getUserById);`

    - `router.put("/:id", updateUser);`

    - `router.delete("/:id", deleteUser);`

- #### comments.route.ts
    - `router.use(verifyToken);`

    - `router.post("/", createComment);`

    - `router.get("/:reportId", getCommentsByReport);`

- #### stats.route.ts
    - `router.use(verifyToken, verifyAdmin);`
    
    - `router.get("/overview", getStatsOverview);`
    
    - `router.get("/by-day", getReportsByDay);`
    
    - `router.get("/by-type", getReportsByType);`

### **Middleware** :
- #### auth.middleware.ts
    - verifyToken
    - verifyAdmin
    - verifyPolice

### **Services** :
- #### email.service.ts
    sendmail() utilisé dans :
     
        - createReport (reports.controller.ts)
        - updateReportStatus (reports.controller.ts)
        - register (auth.controller.ts)
        - createComment (comments.controller.ts)


Projet réalisé par :
***CAZENAVE Victor & CASTERAN Nolan***