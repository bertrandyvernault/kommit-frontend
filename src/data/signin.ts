export const signin = {
  title: 'Se connecter',
  fields: {
    email: { label: 'Email', placeholder: 'jean.dev@gmail.com' },
    password: { label: 'Mot de passe', placeholder: '' },
  },
  submit: 'Me connecter',
  pending: 'Connexion en cours',
  arrivalToast: (firstName: string) => `Content de te revoir, ${firstName}.`,
  switchPrompt: 'Pas de compte ?',
  switchLink: 'Créer un compte maintenant',
}
