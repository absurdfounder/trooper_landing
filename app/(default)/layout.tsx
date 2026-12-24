import Footer from '@/components/ui/footer'
import Newsletter from '@/components/newsletter'
import SectionShell from '@/components/ui/SectionShell'

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="grow bg-canvas">
        {children}
      </main>

      <SectionShell bgClass="bg-canvas" noBorder noBorderBottom>
        <Newsletter />
      </SectionShell>
      <Footer />
    </>
  )
}
