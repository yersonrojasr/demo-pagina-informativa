import { BUSINESS_NAME } from '@/lib/contact'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-center text-xs text-muted-foreground sm:px-6">
        <p>
          © {BUSINESS_NAME}. Demo ilustrativa de diseño web one-page para Fali Digital.
        </p>
      </div>
    </footer>
  )
}
