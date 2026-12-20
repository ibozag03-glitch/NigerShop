import { Link } from "@inertiajs/react"
import { ShoppingCart, Menu, Search } from "lucide-react"

function MobileHeader() {
    return (
        <header className="md:hidden">
            <div className="grid grid-cols-[7fr_1fr_1fr] border-b border-line bg-surface px-4 py-2.5">
                <Link href={"/"} className="flex items-center gap-2 font-heading font-semibold">
                    <div className="border rounded-sm h-8 w-8 
                        bg-primary text-white flex items-center justify-center">N</div>
                    NigerShop
                </Link>
                <Link href={"#Panier"} aria-label="Panier"><ShoppingCart size={22} /></Link>
                <Menu />
            </div>
            <div className="px-4 py-3">
                <div className="relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                    <input type="search"
                        className="border border-line w-full rounded-pill bg-surface py-1.5 pl-10 pr-4"
                        name="q" aria-label="Rechercher"
                        placeholder="Rechercher un produit"
                    />
                </div>
            </div>
        </header>
    )
}

export default MobileHeader