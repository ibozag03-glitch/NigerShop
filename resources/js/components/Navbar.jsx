import { Link } from "@inertiajs/react"
import { Search, ShoppingCart } from "lucide-react"

function Navbar() {
    return (
        <nav className="flex items-center gap-6 px-10 py-4 mx-auto max-w-7xl text-label">
            <Link href={"/"} className="flex items-center gap-2">
                <div className="border border-primary rounded-sm h-8 w-8 bg-primary text-white flex items-center justify-center">N</div>
                NigerShop
            </Link>
            <div className="relative flex-1 max-w-100">
                <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"/>
                <input type="search"
                    className="border border-line rounded-pill bg-cream px-16 py-1.5 pl-10"
                    name="q" aria-label="Rechercher"
                    placeholder="Rechercher un produit ou une boutique"
                />
            </div>
            <div className="flex items-center gap-6 ml-auto">
                <Link href={"#Catalogue"} aria-label="Catalogue">Catalogue</Link>
                <Link href={"#Boutiques"} aria-label="Boutiques">Boutiques</Link>
                <Link href={"#Panier"} aria-label="Panier"><ShoppingCart size={16} /></Link>
                <Link href={"#Connexion"} aria-label="Connexion"
                    className="border border-primary text-button rounded-md px-4 py-1"
                >
                    Connexion
                </Link>
                <Link href={"#Inscription"} aria-label="Inscription"
                    className="border border-primary bg-primary text-button text-white rounded-md px-4 py-1"
                >
                    Inscription
                </Link>
            </div>
        </nav>
    )
}

export default Navbar