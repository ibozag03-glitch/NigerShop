import PublicLayout from "../layouts/PublicLayout"

function Home() {
    return (
        <div className="p-10">
            <h1 className="text-h1">NigerShop</h1>
            <p className="text-muted">Le marché en ligne du Niger</p>
            <button className="mt-4 rounded-md bg-primary px-7 py-3 text-button text-white">
                Voir le catalogue
            </button>
        </div>
    )
}

Home.layout = PublicLayout

export default Home