# CRGC - Site Web Corporate

Site web premium pour le Cabinet de Recouvrement et Gestion Clients (CRGC), dirigé par Ronan Bellanger.

## 🎯 Objectifs

- **Inspirer confiance** : Design corporate premium qui rassure les décisionnaires
- **Démontrer l'expertise** : Valoriser l'approche sur mesure et data-driven
- **Convertir** : Inciter les dirigeants et DAF à prendre contact
- **Préserver la relation client** : Message centré sur l'équilibre entre performance et respect

## ✨ Caractéristiques

### Design & UX/UI

- **Style** : Corporate premium, moderne, clean
- **Palette** : Bleu profond (#0F172A), gris clair/anthracite, blanc structuré
- **Typographie** : Inter pour une excellente lisibilité
- **Animations** : Apparitions progressives, transitions douces, micro-interactions

### Sections

1. **Hero** - Titre impactant + CTA + visualisations de données
2. **Qui sommes-nous** - Présentation de Ronan Bellanger et du cabinet
3. **Nos Solutions** - 3 offres principales avec cards premium
4. **Notre Méthodologie** - Process en 5 étapes visuelles
5. **Pilotage & Visibilité** - Dashboard mockup data-driven
6. **Notre Engagement** - 4 valeurs clés
7. **Contact** - Formulaire + coordonnées
8. **Footer** - Navigation complète + mentions légales

## 🚀 Lancement

### Installation

Aucune installation nécessaire. Le site utilise du HTML/CSS/JavaScript vanilla.

### Démarrage local

```bash
# Option 1 : Python
python3 -m http.server 8080

# Option 2 : Node.js
npx http-server -p 8080

# Option 3 : PHP
php -S localhost:8080
```

Puis ouvrez : `http://localhost:8080`

## 📁 Structure

```
CRGC-main/
├── index.html          # Structure HTML du site
├── styles.css          # Styles CSS complets
├── script.js           # Interactions JavaScript
└── README.md           # Documentation
```

## 🎨 Design System

### Couleurs

```css
--color-primary: #0F172A       /* Bleu profond */
--color-secondary: #3B82F6     /* Bleu accent */
--color-accent: #60A5FA        /* Bleu clair */
--color-gray-50: #F8FAFC       /* Fond clair */
--color-white: #FFFFFF         /* Blanc */
```

### Typographie

- **Police principale** : Inter
- **Tailles** :
  - H1 : 3.5rem (Hero)
  - H2 : 2.25rem (Sections)
  - H3 : 1.5rem (Cards)
  - Body : 1rem

### Espacements

```css
--spacing-sm: 1rem
--spacing-md: 1.5rem
--spacing-lg: 2rem
--spacing-xl: 3rem
--spacing-2xl: 4rem
--spacing-3xl: 6rem
```

## 🛠️ Fonctionnalités JavaScript

### Navigation
- Smooth scroll vers les sections
- Effet de transparence au scroll
- Menu mobile responsive

### Formulaire
- Validation en temps réel
- Messages d'erreur contextuels
- Notification de succès/erreur
- Protection RGPD

### Animations
- Scroll reveal pour les éléments
- Hover effects sur les cards
- Animations des graphiques
- Micro-interactions premium

### Analytics
- Tracking des clics CTA
- Suivi des conversions
- Compatible Google Analytics / Matomo

## 📱 Responsive

Le site est entièrement responsive avec 3 breakpoints :

- **Desktop** : > 1024px
- **Tablet** : 768px - 1024px
- **Mobile** : < 768px

## ♿ Accessibilité

- Balises sémantiques HTML5
- Navigation au clavier optimisée
- Contraste WCAG AA minimum
- Labels descriptifs sur les formulaires
- ARIA attributes où nécessaire

## 🔧 Personnalisation

### Modifier les couleurs

Éditer les variables CSS dans `styles.css` :

```css
:root {
    --color-primary: #VotreCouleur;
    --color-secondary: #VotreCouleur;
}
```

### Modifier le contenu

Le contenu est directement dans `index.html`. Sections facilement identifiables :

```html
<section class="section qui-sommes-nous" id="qui-sommes-nous">
    <!-- Votre contenu -->
</section>
```

### Intégrer un backend

Pour connecter le formulaire à un backend :

Modifier dans `script.js` la fonction `simulateFormSubmission()` :

```javascript
async function submitForm(data) {
    const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
}
```

## 🔐 Sécurité

- Validation côté client ET serveur requise
- Protection CSRF recommandée
- Sanitization des inputs
- HTTPS obligatoire en production

## 📊 Optimisations

### Performance
- CSS optimisé sans framework lourd
- JavaScript vanilla (pas de dépendances)
- Lazy loading des images (ready)
- Animations GPU-accelerated

### SEO
- Structure sémantique HTML5
- Meta tags optimisés
- Headings hiérarchiques
- Alt texts sur les images
- Schema.org ready

## 🚢 Déploiement

### Hébergement statique

Le site peut être hébergé sur :
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- OVH
- O2Switch

### Déploiement simple

```bash
# Build (si nécessaire)
# Aucun build requis pour ce projet vanilla

# Upload des fichiers
# index.html, styles.css, script.js
```

## 📞 Contact & Support

**Cabinet CRGC**
- Téléphone : 09 70 71 41 30
- Email : contact@crgc.fr
- Dirigeant : Ronan Bellanger

## 📝 Licence

© 2026 CRGC - Tous droits réservés

---

**Développé avec attention pour CRGC** 🚀

Un site web qui inspire confiance et convertit.