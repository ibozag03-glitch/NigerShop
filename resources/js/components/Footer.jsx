import { Link } from "@inertiajs/react"

const columns = [
    { title: "Acheter", links: [{ label: "Catalogue", href: "#Catalogue" }, { label: "Boutiques", href: "#Boutiques" }, { label: "Promotions", href: "#Promotions" },] },
    { title: "Vendre", links: [{ label: "Devenir vendeur", href: "#Devenir-vendeur" }, { label: "Espace vendeur", href: "#Espace-vendeur" }, { label: "Conditions", href: "#Conditions" },] },
    { title: "Aide", links: [{ label: "Support", href: "#Support" }, { label: "FAQ", href: "#FAQ" }, { label: "Livraison", href: "#Livraison" },] }
]

function Footer() {
    return (
        <div className="px-10 py-7 mx-auto max-w-7xl text-label">
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-8">
                <div className="">
                    <Link href={"/"} className="flex items-center gap-2 font-heading font-semibold">
                        <div className="border border-primary 
                        rounded-sm h-8 w-8 bg-surface text-primary flex items-center justify-center">N</div>
                        NigerShop
                    </Link>
                    <p className="text-white/70">
                        La marketplace nigérienne: des produits locaux, 
                        des vendeurs vérifiés, paiement à la livraison et sécurisé.
                    </p>
                </div>
                {columns.map((column) => (
                    <div key={column.title}>
                        <h2 className="font-heading font-semibold">{column.title}</h2>
                        <ul className="mt-3 space-y-2">
                            {column.links.map((link) => (
                                <li className="text-label text-white/70" key={link.label}>
                                    <Link href={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <p className="mt-2 text-caption text-white/70">© {new Date().getFullYear()} NigerShop - ibozag03-glitch</p>
        </div>
    )
}

export default Footer