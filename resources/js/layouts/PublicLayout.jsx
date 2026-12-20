import Footer from "../components/Footer"
import Navbar from "../components/Navbar"

function PublicLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-cream">
            <header className="border-b border-line bg-surface "><Navbar /></header>
            <main className="flex-1">{ children }</main>
            <footer className="bg-primary text-white"><Footer /></footer>
        </div>
    )
}

export default PublicLayout