import Navbar from './Navbar'

function Layout({ children }) {
    return (
        <div className="min-h-screen bg-dark-primary">
            <Navbar />
            <main className="pt-16">
                {children}
            </main>
        </div>
    )
}

export default Layout
