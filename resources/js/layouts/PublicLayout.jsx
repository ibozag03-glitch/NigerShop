import Footer from "../components/Footer"
import MobileHeader from "../components/MobileHeader"
import MobileNavigationBar from "../components/MobileNavigationBar"
import Navbar from "../components/Navbar"

function PublicLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-cream">
            <MobileHeader />
            <header className="border-b border-line bg-surface hidden md:block"><Navbar /></header>
            <main className="flex-1 pb-16 md:pb-0">{ children }</main>
            <footer className="bg-primary text-white hidden md:block"><Footer /></footer>
            <MobileNavigationBar />
        </div>
    )
}

export default PublicLayout