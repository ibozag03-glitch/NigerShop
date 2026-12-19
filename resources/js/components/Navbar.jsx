import { Link } from "@inertiajs/react"

function Navbar() {
    return (
        <nav className="flex items-center gap-6 py-4 mx-auto max-w-7xl text-label">
            <Link href={"/"} className="flex items-center gap-2">
                <div className="border border-primary rounded-sm h-6 px-2 bg-primary text-white flex items-center justify-center">N</div>
                NigerShop
            </Link>
            <input type="search" 
                className="flex-1 border border-line rounded-pill bg-cream px-4 py-1.5 max-w-100" 
                name="q" aria-label="Rechercher" 
                placeholder="Rechercher un produit ou une boutique" 
            />
            <div className="flex items-center gap-6 ml-auto">
                <Link href={"#Catalogue"}>Catalogue</Link>
                <Link href={"#Boutiques"}>Boutiques</Link>
                panier
                <Link href={"#Connexion"} 
                    className="border border-primary text-button rounded-md px-4 py-1"
                >
                    Connexion
                </Link>
                <Link href={"#Inscription"} 
                    className="border border-primary bg-primary text-button text-white rounded-md px-4 py-1"
                >
                    Inscription
                </Link>
            </div>
        </nav>
    )
}

export default Navbar