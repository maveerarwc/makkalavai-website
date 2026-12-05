export const metadata = {
  title: 'Network — International Council of Eelam Tamils',
  description: 'Trusted Tamil organisations and resources recommended by ICET.',
}

const organisations = [
  {
    name: 'Tamil Genocide',
    url: 'https://tamilgenocide.com',
    display: 'tamilgenocide.com',
    description: 'A dedicated platform documenting evidence, testimonies and international recognition of the Tamil Genocide. An essential resource for researchers, advocates and the Tamil diaspora.',
    category: 'Documentation',
  },
  {
    name: 'TTN — Tamil Television Network',
    url: 'https://ttn.tv',
    display: 'ttn.tv',
    description: 'Tamil Television Network providing news, analysis and current affairs coverage relevant to the Tamil diaspora and the political situation in Tamileelam.',
    category: 'Media',
  },
  {
    name: 'Kuriyeedu',
    url: 'https://kuriyeedu.com',
    display: 'kuriyeedu.com',
    description: 'A Tamil-language platform providing news and information for the Tamil community, covering political, social and cultural developments.',
    category: 'News',
  },
  {
    name: 'Thaarakam',
    url: 'https://www.thaarakam.com/category/1724',
    display: 'thaarakam.com',
    description: 'Tamil media platform covering diaspora news, cultural events and community affairs across Europe and beyond.',
    category: 'Media',
  },
  {
    name: 'TELibrary',
    url: 'https://telibrary.com/en/',
    display: 'telibrary.com',
    description: 'The Tamil Eelam digital library — a comprehensive archive of books, documents and publications related to Tamil history, politics and culture.',
    category: 'Archive',
  },
  {
    name: 'Tamileelam Archive',
    url: 'https://tamileelamarchive.com',
    display: 'tamileelamarchive.com',
    description: 'A historical archive preserving documents, photographs and records related to the Tamil national struggle and the history of Tamileelam.',
    category: 'Archive',
  },
]

const categoryColors: Record<string, string> = {
  Documentation: 'bg-[#4B0082] text-white',
  Media: 'bg-[#3F51B5] text-white',
  News: 'bg-gray-700 text-white',
  Archive: 'bg-gray-500 text-white',
}

export default function NetworkPage() {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-gray-50 border-b border-gray-200 py-10 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-1 h-8 bg-[#4B0082]" />
            <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-wider">Network</h1>
          </div>
          <p className="text-gray-500 max-w-2xl leading-relaxed pl-5">
            Trusted organisations and resources recommended by the International Council of Eelam Tamils. These platforms provide reliable information about the Tamil people, our history and our ongoing struggle for justice.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {organisations.map(org => (
            <a
              key={org.url}
              href={org.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-gray-200 hover:border-[#4B0082] hover:shadow-md transition p-6 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <span className={`text-xs font-bold uppercase tracking-widest px-2 py-1 ${categoryColors[org.category]}`}>
                  {org.category}
                </span>
                <svg className="w-4 h-4 text-gray-400 group-hover:text-[#4B0082] transition shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <h2 className="text-gray-900 font-bold text-lg mb-1 group-hover:text-[#4B0082] transition">{org.name}</h2>
              <p className="text-[#4B0082] text-xs mb-3 font-mono">{org.display}</p>
              <p className="text-gray-500 text-sm leading-relaxed flex-1">{org.description}</p>
              <p className="text-[#4B0082] text-xs font-semibold mt-4">Visit website →</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
