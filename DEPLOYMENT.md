# Guide de Déploiement - Site CRGC

## 🚀 Options de Déploiement

### Option 1 : Netlify (Recommandé)

**Avantages** : Gratuit, HTTPS automatique, déploiement en 2 minutes

#### Étapes :

1. **Créer un compte sur Netlify**
   - Aller sur [netlify.com](https://www.netlify.com)
   - S'inscrire avec GitHub, GitLab ou email

2. **Déployer le site**
   - Cliquer sur "Add new site" > "Deploy manually"
   - Glisser-déposer le dossier CRGC-main
   - Le site sera en ligne en quelques secondes

3. **Configurer le domaine**
   - Aller dans "Domain settings"
   - Ajouter votre nom de domaine personnalisé
   - Suivre les instructions pour configurer les DNS

4. **Activer HTTPS**
   - HTTPS est automatiquement activé par Netlify

#### Formulaire de contact sur Netlify

Pour que le formulaire fonctionne, modifier dans `index.html` :

```html
<form class="contact-form" id="contactForm" method="POST" data-netlify="true">
    <input type="hidden" name="form-name" value="contact" />
    <!-- Reste du formulaire -->
</form>
```

---

### Option 2 : Vercel

**Avantages** : Gratuit, très rapide, optimisé pour les performances

#### Étapes :

1. Installer Vercel CLI
   ```bash
   npm i -g vercel
   ```

2. Déployer
   ```bash
   cd CRGC-main
   vercel
   ```

3. Suivre les instructions à l'écran

---

### Option 3 : GitHub Pages

**Avantages** : Gratuit, intégré à GitHub, versionning

#### Étapes :

1. **Créer un repo GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Site CRGC"
   git remote add origin https://github.com/votre-username/crgc-site.git
   git push -u origin main
   ```

2. **Activer GitHub Pages**
   - Aller dans Settings > Pages
   - Source : "Deploy from a branch"
   - Branch : main / root
   - Sauvegarder

3. **Accéder au site**
   - URL : `https://votre-username.github.io/crgc-site/`

---

### Option 4 : Hébergement Traditionnel (OVH, O2Switch, etc.)

**Avantages** : Contrôle total, adapté si vous avez déjà un hébergement

#### Étapes :

1. **Via FTP (FileZilla)**
   - Se connecter au serveur FTP
   - Uploader tous les fichiers dans le dossier `public_html` ou `www`
   - Vérifier que `index.html` est à la racine

2. **Via SSH (plus rapide)**
   ```bash
   # Se connecter au serveur
   ssh user@votre-domaine.com
   
   # Aller dans le dossier web
   cd public_html
   
   # Uploader les fichiers (depuis votre machine locale)
   scp -r CRGC-main/* user@votre-domaine.com:/path/to/public_html/
   ```

3. **Configurer HTTPS**
   - Utiliser Let's Encrypt (gratuit)
   - Ou activer SSL dans le panneau d'administration de l'hébergeur

---

## 🔧 Configuration du Backend pour le Formulaire

### Option A : Formspree (Simple)

1. Créer un compte sur [formspree.io](https://formspree.io)
2. Créer un nouveau formulaire
3. Modifier `index.html` :

```html
<form action="https://formspree.io/f/votre-id" method="POST">
    <!-- Champs du formulaire -->
</form>
```

### Option B : EmailJS (JavaScript)

1. Créer un compte sur [emailjs.com](https://www.emailjs.com)
2. Configurer un service email
3. Ajouter dans `script.js` :

```javascript
emailjs.send("service_id", "template_id", {
    nom: data.nom,
    entreprise: data.entreprise,
    email: data.email,
    telephone: data.telephone,
    message: data.message
});
```

### Option C : Backend Custom (PHP)

Créer un fichier `contact.php` :

```php
<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nom = filter_input(INPUT_POST, 'nom', FILTER_SANITIZE_STRING);
    $entreprise = filter_input(INPUT_POST, 'entreprise', FILTER_SANITIZE_STRING);
    $email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
    $telephone = filter_input(INPUT_POST, 'telephone', FILTER_SANITIZE_STRING);
    $message = filter_input(INPUT_POST, 'message', FILTER_SANITIZE_STRING);
    
    // Validation
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['error' => 'Email invalide']);
        exit;
    }
    
    // Envoyer l'email
    $to = "contact@crgc.fr";
    $subject = "Nouveau contact depuis le site CRGC";
    $body = "Nom: $nom\nEntreprise: $entreprise\nEmail: $email\nTéléphone: $telephone\n\nMessage:\n$message";
    $headers = "From: no-reply@crgc.fr";
    
    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(['success' => true]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Erreur d\'envoi']);
    }
}
?>
```

Modifier dans `script.js` :

```javascript
async function simulateFormSubmission(data) {
    const response = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data)
    });
    return response.json();
}
```

---

## 📊 Analytics & Tracking

### Google Analytics 4

1. Créer une propriété GA4
2. Ajouter avant `</head>` dans `index.html` :

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Matomo (Alternative respectueuse de la vie privée)

1. Installer Matomo sur votre serveur ou utiliser Matomo Cloud
2. Ajouter le code de tracking avant `</head>`

---

## 🔒 Sécurité en Production

### Checklist :

- [ ] **HTTPS activé** (obligatoire)
- [ ] **Validation serveur** du formulaire implémentée
- [ ] **Protection CSRF** ajoutée
- [ ] **Rate limiting** sur le formulaire (éviter le spam)
- [ ] **reCAPTCHA** ajouté si nécessaire
- [ ] **En-têtes de sécurité** configurés :
  ```
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Strict-Transport-Security: max-age=31536000
  ```

---

## 🎯 SEO - Étapes Post-Déploiement

1. **Google Search Console**
   - Ajouter votre site
   - Soumettre le sitemap.xml

2. **Créer un sitemap.xml**
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://www.crgc.fr/</loc>
       <lastmod>2026-01-13</lastmod>
       <priority>1.0</priority>
     </url>
   </urlset>
   ```

3. **Créer un robots.txt**
   ```
   User-agent: *
   Allow: /
   
   Sitemap: https://www.crgc.fr/sitemap.xml
   ```

4. **Open Graph pour réseaux sociaux**
   Ajouter dans `<head>` :
   ```html
   <meta property="og:title" content="CRGC - Recouvrement Amiable">
   <meta property="og:description" content="Cabinet de recouvrement et gestion clients">
   <meta property="og:image" content="https://www.crgc.fr/og-image.jpg">
   <meta property="og:url" content="https://www.crgc.fr">
   ```

---

## ✅ Checklist Finale

Avant de mettre en ligne :

- [ ] Tester le site sur plusieurs navigateurs (Chrome, Firefox, Safari, Edge)
- [ ] Tester sur mobile et tablette
- [ ] Vérifier tous les liens
- [ ] Tester le formulaire de contact
- [ ] Vérifier les informations de contact (téléphone, email)
- [ ] Optimiser les images (compression)
- [ ] Configurer les redirections (www vers non-www ou inverse)
- [ ] Configurer la sauvegarde automatique
- [ ] Tester les performances (PageSpeed Insights)
- [ ] Vérifier l'accessibilité (Wave, Axe)

---

## 🆘 Support & Maintenance

### Mises à jour régulières

- Vérifier les liens cassés mensuellement
- Mettre à jour le contenu selon l'actualité du cabinet
- Surveiller les performances et temps de chargement
- Analyser les stats Analytics pour optimiser

### Sauvegarde

- Faire une sauvegarde complète avant chaque modification
- Utiliser Git pour le versionning

---

**Site prêt pour le déploiement !** 🚀

Pour toute question technique, consultez la documentation dans README.md et FEATURES.md
