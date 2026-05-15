export function Footer() {
  return (
    <footer className="bg-[#0f1d36] border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-white font-bold text-sm tracking-tight">
              BRISON CULPEPPER
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Moving &amp; Junk Removal · Alpharetta, GA
            </p>
          </div>

          <div className="flex gap-6 text-xs text-gray-500">
            <span>Small Moves</span>
            <span>Junk Removal</span>
          </div>

          <p className="text-gray-500 text-xs text-center md:text-right">
            &copy; {new Date().getFullYear()} &nbsp;Brison&apos;s Moving &amp; Junk Removal, LLC.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
