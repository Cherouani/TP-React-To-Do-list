export default function Footer() {
  const links = ["Accueil", "À propos", "Contact", "Politique de confidentialité"];
  const resources = ["Documentation", "FAQ", "Blog"];

  return (
    <footer className="border-t border-base-300 mt-10">
      <div className="max-w-5xl mx-auto px-6 py-8 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <h3 className="font-bold text-lg">To-Do App</h3>
          <p className="text-xs mt-2 opacity-80">
            Gérez vos tâches efficacement avec style et simplicité.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Liens Utiles</h4>
          <ul className="space-y-1 text-sm">
            {links.map((l) => <li key={l}><a className="link link-hover">{l}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Ressources</h4>
          <ul className="space-y-1 text-sm">
            {resources.map((l) => <li key={l}><a className="link link-hover">{l}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Suivez-nous</h4>
          <div className="flex gap-3 text-sm">
            <a className="link link-hover">GitHub</a>
            <a className="link link-hover">Twitter</a>
            <a className="link link-hover">LinkedIn</a>
          </div>
          <p className="text-xs mt-3 opacity-70">© 2025 To-Do App.</p>
        </div>
      </div>
      
    </footer>
  );
}
