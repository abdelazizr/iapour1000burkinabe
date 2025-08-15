# #IAPour1000Burkinabe Website

Une initiative pour former 1000 citoyens burkinabè aux bases de l'intelligence artificielle.

## 🎯 Objectif

Démocratiser l'accès à l'IA en formant 1000 citoyens burkinabè aux concepts fondamentaux de l'intelligence artificielle pour construire un avenir numérique inclusif et prospère.

## 🌟 Fonctionnalités

- **Page d'accueil** avec mission et progression en temps réel
- **Système de suivi de progression** (350/1000 formés)
- **Calendrier de sessions** de formation interactif
- **Intégration Google Forms** pour les inscriptions
- **Bibliothèque vidéo YouTube** avec filtrage et recherche
- **Formulaire de contact** avec validation
- **Interface d'administration** pour la gestion du contenu
- **Design responsive** optimisé mobile
- **Thème africain** avec couleurs chaleureuses

## 🚀 Installation Rapide

1. **Cloner ou télécharger** le projet
2. **Ouvrir** `index.html` dans un navigateur web
3. **Accéder à l'admin** via `/admin/` (mot de passe: `iapour1000admin2025`)

## 📁 Structure du Projet

```
iapour1000burkinabe/
├── index.html              # Page principale
├── README.md               # Documentation
├── css/
│   ├── styles.css          # Styles principaux
│   ├── components.css      # Styles des composants
│   └── responsive.css      # Styles responsifs
├── js/
│   ├── main.js            # JavaScript principal
│   ├── progress-tracker.js # Suivi de progression
│   ├── calendar.js        # Calendrier des sessions
│   ├── video-manager.js   # Gestion des vidéos
│   └── contact-form.js    # Formulaire de contact
└── admin/
    ├── index.html         # Interface d'administration
    ├── admin.css          # Styles admin
    └── admin.js           # JavaScript admin
```

## 🎨 Design et Couleurs

### Palette de Couleurs (Thème Africain)
- **Primaire**: #D2691E (Terracotta)
- **Secondaire**: #CD853F (Brun sablé)
- **Accent**: #DAA520 (Or)
- **Arrière-plan**: #FFF8DC (Crème)
- **Texte**: #2F1B14 (Brun foncé)

### Typographie
- **Titres**: Poppins (Google Fonts)
- **Corps**: Open Sans (Google Fonts)
- **Accent**: Ubuntu (connexion africaine)

## 📱 Responsive Design

- **Mobile**: 320px - 768px
- **Tablette**: 768px - 1024px
- **Desktop**: 1024px+

Design mobile-first avec navigation hamburger et composants optimisés.

## 🔧 Configuration

### 1. Intégration Google Forms

1. Créer un Google Form avec ces champs:
   - Nom complet (requis)
   - Email (requis)
   - Téléphone (optionnel)
   - Ville (requis)
   - Niveau d'expérience IA
   - Session souhaitée
   - Questions/Commentaires

2. Obtenir le code d'intégration iframe
3. Remplacer la section placeholder dans `index.html`:

```html
<!-- Remplacer cette section -->
<div class="form-placeholder">
    <!-- Instructions actuelles -->
</div>

<!-- Par -->
<iframe src="VOTRE_URL_GOOGLE_FORM" 
        width="100%" 
        height="600" 
        frameborder="0">
</iframe>
```

### 2. Intégration YouTube

#### Option A: Gestion Manuelle
Modifier le fichier `js/video-manager.js` pour ajouter vos vidéos:

```javascript
// Dans getDefaultVideos()
{
    id: 'VOTRE_VIDEO_ID',
    title: 'Titre de votre vidéo',
    date: '2025-01-15',
    topic: 'basics', // basics, applications, ethics, tools
    duration: '1h 45min',
    instructor: 'Nom instructeur',
    description: 'Description de la vidéo'
}
```

#### Option B: API YouTube (Avancé)
1. Obtenir une clé API YouTube
2. Créer une playlist
3. Modifier `video-manager.js` pour utiliser l'API

### 3. Configuration Email

#### Option A: EmailJS (Recommandé)
```javascript
// Dans contact-form.js, décommenter et configurer:
await emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", formData);
```

#### Option B: Netlify Forms
```html
<!-- Ajouter à la balise form -->
<form name="contact" method="POST" data-netlify="true">
```

## 🔐 Interface d'Administration

### Accès
- URL: `/admin/`
- Mot de passe par défaut: `iapour1000admin2025`

### Fonctionnalités Admin
- **Progression**: Mise à jour des compteurs
- **Sessions**: Gestion du calendrier
- **Vidéos**: Ajout/suppression de contenu
- **Contacts**: Consultation des messages
- **Paramètres**: Configuration système

### Sécurité
⚠️ **Important**: Changez le mot de passe par défaut dans `admin/admin.js`:

```javascript
this.password = 'VOTRE_NOUVEAU_MOT_DE_PASSE';
```

## 💾 Stockage des Données

Le site utilise le localStorage du navigateur pour:
- Progression des formations
- Sessions programmées
- Données vidéos
- Messages de contact (métadonnées uniquement)

### Sauvegarde
- Export automatique via l'interface admin
- Fichiers JSON téléchargeables
- Import/export pour migration

## 🌐 Déploiement

### Option 1: Netlify (Recommandé)
1. Connecter le dépôt GitHub
2. Configuration de build: Aucune (site statique)
3. Dossier de publication: `/`
4. SSL automatique inclus

### Option 2: Vercel
1. Importer depuis GitHub
2. Framework: Other
3. Commande de build: Aucune
4. Dossier de sortie: `./`

### Option 3: GitHub Pages
1. Activer GitHub Pages dans les paramètres
2. Source: Deploy from branch (main)
3. Configuration domaine personnalisé dans CNAME

### Option 4: Hébergement Traditionnel
1. Upload via FTP/SFTP
2. S'assurer que HTTPS est activé
3. Configurer domaine personnalisé si nécessaire

## 📊 Analytics (Optionnel)

### Google Analytics 4
Ajouter dans `<head>`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔍 SEO

### Métadonnées Incluses
- Balises Open Graph (Facebook)
- Twitter Cards
- Métadonnées structurées
- Sitemap XML (à générer)

### Optimisations
- Images optimisées (WebP recommandé)
- Lazy loading des vidéos
- Compression gzip
- Cache headers appropriés

## ♿ Accessibilité

### Fonctionnalités Incluses
- Navigation clavier complète
- Lecteurs d'écran compatibles
- Contrastes WCAG AA
- Textes alternatifs
- ARIA labels et rôles

### Tests Recommandés
- Lighthouse audit
- WAVE Web Accessibility Evaluator
- Tests navigation clavier
- Tests lecteur d'écran

## 🛠️ Maintenance

### Tâches Régulières
- **Hebdomadaire**: Mise à jour progression via admin
- **Bi-hebdomadaire**: Ajout nouvelles sessions
- **Mensuel**: Révision bibliothèque vidéo
- **Trimestriel**: Sauvegarde données complète

### Mises à Jour Contenu
- Déclaration de mission
- Nouveaux sujets de formation
- Statistiques et réalisations
- Témoignages et success stories

## 🐛 Dépannage

### Problèmes Courants

#### Google Forms ne se charge pas
- Vérifier l'URL iframe
- S'assurer que le formulaire est public
- Vérifier les paramètres de partage

#### Compteur de progression ne se met pas à jour
- Vérifier les permissions localStorage
- Authentification admin correcte
- Vider le cache navigateur

#### Vidéos ne se lisent pas
- Vérifier les IDs YouTube
- S'assurer que les vidéos sont publiques
- Vérifier les permissions iframe

### Support Technique
- Vérifier la console navigateur pour erreurs
- Tester sur différents navigateurs
- Vérifier la connectivité internet

## 📈 Performances

### Optimisations Incluses
- CSS et JS minifiés (en production)
- Images lazy loading
- Fonts optimisées
- Cache stratégique

### Métriques Cibles
- **First Contentful Paint**: < 2s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🤝 Contribution

### Pour Contribuer
1. Fork le projet
2. Créer une branche feature
3. Commit les changements
4. Push vers la branche
5. Ouvrir une Pull Request

### Standards de Code
- Commentaires en français
- Nommage des variables explicite
- Respect des conventions CSS/JS
- Tests sur mobile et desktop

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

## 📞 Contact

- **Email**: contact@iapour1000burkinabe.org
- **Site Web**: https://iapour1000burkinabe.org
- **Réseaux Sociaux**: @IAPour1000Burkinabe

## 🙏 Remerciements

- Communauté tech burkinabè
- Contributeurs open source
- Partenaires de formation
- Tous les participants aux sessions

---

**#IAPour1000Burkinabe** - Démocratiser l'IA au Burkina Faso 🇧🇫

*Dernière mise à jour: Janvier 2025*