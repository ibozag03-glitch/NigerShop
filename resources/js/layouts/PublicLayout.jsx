function PublicLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-cream">
            <header></header>
            <main className="flex-1">{ children }</main>
            <footer></footer>
        </div>
    )
}

export default PublicLayout