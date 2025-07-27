export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-28 py-12 text-sm text-gray-600">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Column 1 - Branding */}
        <div>
          <h3 className="text-blue-700 text-lg font-bold">LedgerMatch.ai</h3>
          <p className="mt-2 text-sm text-gray-500">
            Automating sales tax reconciliation for small businesses. Built with love in Denver.
          </p>
        </div>

        {/* Column 2 - Product */}
        <div>
          <h4 className="text-gray-800 font-semibold mb-2">Product</h4>
          <ul className="space-y-1">
            <li><a href="/features" className="hover:text-blue-600">Features</a></li>
            <li><a href="/pricing" className="hover:text-blue-600">Pricing</a></li>
            <li><a href="/faq" className="hover:text-blue-600">FAQ</a></li>
          </ul>
        </div>

        {/* Column 3 - Resources */}
        <div>
          <h4 className="text-gray-800 font-semibold mb-2">Resources</h4>
          <ul className="space-y-1">
            <li><a href="/docs" className="hover:text-blue-600">Documentation</a></li>
            <li><a href="/support" className="hover:text-blue-600">Support</a></li>
            <li><a href="/blog" className="hover:text-blue-600">Blog</a></li>
          </ul>
        </div>

        {/* Column 4 - Legal */}
        <div>
          <h4 className="text-gray-800 font-semibold mb-2">Legal</h4>
          <ul className="space-y-1">
            <li><a href="/terms" className="hover:text-blue-600">Terms of Service</a></li>
            <li><a href="/privacy" className="hover:text-blue-600">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom note */}
      <div className="mt-10 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} LedgerMatch.ai — All rights reserved.
      </div>
    </footer>
  )
}
