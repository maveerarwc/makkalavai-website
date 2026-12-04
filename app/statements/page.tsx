import fs from 'fs'
import path from 'path'

function getStatements() {
  const dir = path.join(process.cwd(), 'public', 'Statementes')
  if (!fs.existsSync(dir)) return []

  return fs
    .readdirSync(dir)
    .filter(f => f.endsWith('.pdf'))
    .sort()
    .map(filename => {
      const title = filename
        .replace(/^\d+_/, '')
        .replace(/\.\.\.pdf$/, '')
        .replace(/\.pdf$/, '')
        .trim()
      return { filename, title, path: `/Statementes/${filename}` }
    })
}

export default function StatementsPage() {
  const statements = getStatements()

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-gray-50 border-b border-gray-200 py-10 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-1 h-8 bg-[#4B0082]" />
            <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-wider">Statements</h1>
          </div>
          <p className="text-gray-500 max-w-3xl leading-relaxed">
            Official statements and communications from the International Council of Eelam Tamils.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-16">
        {statements.map((statement, i) => (
          <div key={statement.filename}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-[#4B0082] pl-4">
                {statement.title}
              </h2>
              <a
                href={statement.path}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4B0082] hover:text-red-300 text-xs font-semibold border border-[#4B0082] px-3 py-1 transition shrink-0 ml-4"
              >
                Open PDF
              </a>
            </div>
            {/* Desktop: native PDF embed */}
            <iframe
              src={statement.path}
              className="hidden md:block w-full border border-gray-200"
              style={{ height: '85vh' }}
              title={statement.title}
            />
            {/* Mobile: Google Docs viewer scales PDF to screen width */}
            <iframe
              src={`https://docs.google.com/viewer?url=${encodeURIComponent(`https://makkalavai.com${statement.path}`)}&embedded=true`}
              className="block md:hidden w-full border border-gray-200"
              style={{ height: '85vh' }}
              title={statement.title}
            />
          </div>
        ))}

        {statements.length === 0 && (
          <p className="text-gray-500 text-center py-20">No statements yet.</p>
        )}
      </div>
    </div>
  )
}
