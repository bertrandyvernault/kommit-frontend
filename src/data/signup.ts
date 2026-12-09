export const signup = {
  title: 'Créer un compte',
  fields: {
    firstName: { label: 'Prénom*', placeholder: '' },
    email: { label: 'Email*', placeholder: 'jean.dev@gmail.com' },
    password: { label: 'Mot de passe*', placeholder: '' },
  },
  errors: {
    firstName: 'Le prénom est requis.',
    email: "L'email n'est pas valide.",
    password: 'Le mot de passe doit contenir au moins 8 caractères.',
  },
  submit: 'Créer un compte',
  pending: 'Création du compte en cours',
  arrivalToast: (firstName: string) => `Bienvenue ${firstName}, ton compte est créé.`,
  switchPrompt: 'Tu as déjà un compte ?',
  switchLink: 'Connecte-toi.',
}
