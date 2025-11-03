import Header from "@/components/header"
import Hero from "@/components/hero"
import ContentRow from "@/components/content-row"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <div className="flex-1">
        <Header />
        <Hero />
        <div className="space-y-8 px-4 py-8 md:px-8">
          <ContentRow title="Trending Now" />
          <ContentRow title="Top 10 Today" />
          <ContentRow title="New Releases" />
          <ContentRow title="Recommended For You" />
        </div>
      </div>
      <Footer />
    </main>
  )
}
