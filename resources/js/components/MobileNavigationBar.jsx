import { Link, usePage } from "@inertiajs/react"
import { House, LayoutGrid, ShoppingCart, User } from "lucide-react"

const navigations = [
    { label: "Accueil", href: "/", icon: House },
    { label: "Catalogue", href: "#Catalogue", icon: LayoutGrid },
    { label: "Panier", href: "#Panier", icon: ShoppingCart },
    { label: "Compte", href: "#Compte", icon: User }
]

function MobileNavigationBar() {
    const { url } = usePage()

    return (
        <nav className="fixed bottom-0 inset-x-0 border-t border-line bg-surface md:hidden">
            <ul className="grid grid-cols-4">
                {navigations.map(({label, href, icon: Icon}) => (
                    <li key={label}>
                        <Link href={href} className={`flex flex-col items-center gap-1 py-2 text-caption 
                            ${url === href ? "text-primary" : "text-muted"}`}>
                            <Icon size={18} />
                            {label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default MobileNavigationBar