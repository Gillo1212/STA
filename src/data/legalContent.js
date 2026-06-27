// client/src/data/legalContent.js
// Contenu des pages légales (front-only). Textes informatifs adaptés au projet
// SeneTech Adventures - à faire valider par un juriste avant mise en production.

export const legalDocs = {
  legal: {
    title: 'Mentions légales',
    path: '/legal',
    updated: '24 juin 2026',
    intro:
      "Conformément à la législation en vigueur, vous trouverez ci-dessous les informations relatives à l'éditeur et à l'hébergeur du site SeneTech Adventures.",
    sections: [
      {
        heading: "Éditeur du site",
        body: [
          "Le site SeneTech Adventures est édité par la startup SeneTech Adventures, dont le siège social est situé 123 Boulevard de la République, Dakar, Sénégal.",
          "Contact : contact@sta.com - Téléphone : +221 77 123 45 67.",
        ],
      },
      {
        heading: "Direction de la publication",
        body: [
          "Le directeur de la publication est l'équipe fondatrice de SeneTech Adventures.",
        ],
      },
      {
        heading: "Hébergement",
        body: [
          "Le site est hébergé par un prestataire d'hébergement web. Les coordonnées complètes de l'hébergeur sont disponibles sur simple demande à l'adresse contact@sta.com.",
        ],
      },
      {
        heading: "Propriété intellectuelle",
        body: [
          "L'ensemble des contenus présents sur ce site (textes, images, logos, éléments graphiques, structure) est protégé par le droit de la propriété intellectuelle. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation préalable est interdite.",
          "Les photographies d'illustration peuvent provenir de banques d'images libres de droits et restent la propriété de leurs auteurs respectifs.",
        ],
      },
      {
        heading: "Responsabilité",
        body: [
          "SeneTech Adventures s'efforce d'assurer l'exactitude des informations publiées sur le site, sans toutefois pouvoir en garantir l'exhaustivité ou l'absence d'erreurs. L'éditeur ne saurait être tenu responsable d'éventuels dommages liés à l'utilisation du site.",
        ],
      },
    ],
  },

  privacy: {
    title: 'Politique de confidentialité',
    path: '/privacy-policy',
    updated: '24 juin 2026',
    intro:
      "Votre vie privée est importante pour nous. Cette politique explique quelles données nous collectons, comment nous les utilisons et quels sont vos droits.",
    sections: [
      {
        heading: "Données collectées",
        body: ["Nous collectons uniquement les données strictement nécessaires aux services proposés :"],
        list: [
          "Données de contact (nom, adresse email) lors de l'inscription ou de l'envoi d'un message.",
          "Adresse email lors de l'inscription à la newsletter.",
          "Données de navigation anonymisées (statistiques de fréquentation).",
        ],
      },
      {
        heading: "Utilisation des données",
        body: ["Les données collectées servent à :"],
        list: [
          "Vous permettre d'accéder à votre compte et à ses fonctionnalités.",
          "Vous envoyer nos actualités si vous y avez consenti.",
          "Répondre à vos demandes via le formulaire de contact.",
          "Améliorer l'expérience et la sécurité du site.",
        ],
      },
      {
        heading: "Partage des données",
        body: [
          "Vos données ne sont ni vendues ni cédées à des tiers à des fins commerciales. Elles peuvent uniquement être partagées avec des prestataires techniques de confiance, dans le strict cadre du fonctionnement du service.",
        ],
      },
      {
        heading: "Conservation",
        body: [
          "Vos données sont conservées pendant la durée nécessaire aux finalités décrites, puis supprimées ou anonymisées. Vous pouvez demander leur suppression à tout moment.",
        ],
      },
      {
        heading: "Vos droits",
        body: [
          "Vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition concernant vos données personnelles. Pour exercer ces droits, contactez-nous à contact@sta.com.",
        ],
      },
    ],
  },

  terms: {
    title: "Conditions d'utilisation",
    path: '/terms',
    updated: '24 juin 2026',
    intro:
      "En accédant au site SeneTech Adventures, vous acceptez les présentes conditions générales d'utilisation. Merci de les lire attentivement.",
    sections: [
      {
        heading: "Objet",
        body: [
          "Les présentes conditions définissent les modalités d'accès et d'utilisation du site et de ses services (consultation d'articles, création de compte, commentaires, newsletter).",
        ],
      },
      {
        heading: "Accès au service",
        body: [
          "Le site est accessible gratuitement. Certaines fonctionnalités (commentaires, espace personnel) nécessitent la création d'un compte. Vous êtes responsable de la confidentialité de vos identifiants.",
        ],
      },
      {
        heading: "Comportement des utilisateurs",
        body: ["En utilisant le site, vous vous engagez à ne pas :"],
        list: [
          "Publier de contenus illégaux, haineux, diffamatoires ou contraires aux bonnes mœurs.",
          "Porter atteinte au fonctionnement du site ou à la sécurité d'autrui.",
          "Usurper l'identité d'un tiers ou diffuser des informations trompeuses.",
        ],
      },
      {
        heading: "Modération des contenus",
        body: [
          "Les commentaires sont publiés après modération. Nous nous réservons le droit de refuser ou de retirer tout contenu ne respectant pas les présentes conditions.",
        ],
      },
      {
        heading: "Modification des conditions",
        body: [
          "SeneTech Adventures se réserve le droit de modifier ces conditions à tout moment. La version applicable est celle en vigueur lors de votre visite.",
        ],
      },
    ],
  },

  cookies: {
    title: 'Politique des cookies',
    path: '/cookies',
    updated: '24 juin 2026',
    intro:
      "Ce site utilise des cookies pour améliorer votre expérience. Cette page vous explique lesquels et comment les gérer.",
    sections: [
      {
        heading: "Qu'est-ce qu'un cookie ?",
        body: [
          "Un cookie est un petit fichier texte déposé sur votre appareil lors de la visite d'un site. Il permet de mémoriser certaines informations afin de faciliter et de personnaliser votre navigation.",
        ],
      },
      {
        heading: "Cookies utilisés",
        body: ["Nous utilisons principalement deux catégories de cookies :"],
        list: [
          "Cookies essentiels : nécessaires au fonctionnement du site (session, préférences).",
          "Cookies de mesure d'audience : pour comprendre l'utilisation du site, de façon anonyme.",
        ],
      },
      {
        heading: "Gérer les cookies",
        body: [
          "Vous pouvez à tout moment configurer votre navigateur pour accepter, refuser ou supprimer les cookies. Le refus de certains cookies peut toutefois limiter l'accès à des fonctionnalités du site.",
        ],
      },
      {
        heading: "Consentement",
        body: [
          "En poursuivant votre navigation sur le site, vous acceptez l'utilisation des cookies décrits dans la présente politique.",
        ],
      },
    ],
  },
};
