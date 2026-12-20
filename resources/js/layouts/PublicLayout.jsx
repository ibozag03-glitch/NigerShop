import Footer from "../components/Footer"
import MobileNavigationBar from "../components/MobileTabBar"
import Navbar from "../components/Navbar"

function PublicLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-cream">
            <header className="border-b border-line bg-surface hidden md:block"><Navbar /></header>
            <main className="flex-1">{ children }</main>
            <footer className="bg-primary text-white hidden md:block"><Footer /></footer>
            <MobileNavigationBar />
        </div>
    )
}

export default PublicLayout