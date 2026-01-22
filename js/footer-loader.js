// footer-loader.js
document.addEventListener('DOMContentLoaded', function () {
    // Vérifier si le footer n'existe pas déjà
    if (!document.querySelector('footer')) {
        // Charger le footer depuis le fichier externe
        fetch('footer.html')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Footer non trouvé');
                }
                return response.text();
            })
            .then(html => {
                // Ajouter le footer à la fin du body
                document.body.insertAdjacentHTML('beforeend', html);
                console.log('Footer chargé avec succès');
            })
            .catch(error => {
                console.error('Erreur lors du chargement du footer:', error);
                // Fallback en cas d'erreur
                const fallbackFooter = `
                <footer>
                    <div class="container text-center py-3">
                        <p>&copy; 2026 Training Form Brive. Tous droits réservés.</p>
                    </div>
                </footer>`;
                document.body.insertAdjacentHTML('beforeend', fallbackFooter);
            });
    }
});