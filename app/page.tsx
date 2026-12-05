import Image from 'next/image'
import Link from 'next/link'
import { PROJECTS } from '@/lib/projects'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#4B0082] min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#4B0082] z-10" />
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-20" />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <Image src="/logo.png" alt="ICET Logo" width={130} height={130} className="mx-auto mb-8 rounded-full" />
          <h1 className="text-3xl md:text-6xl font-bold text-white leading-tight mb-6">
            Coordinating the Global <span className="text-purple-200">Tamil Diaspora</span> for Rights, Justice & Self-Determination
          </h1>
          <p className="text-purple-100 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            We, Tamil Country Councils, Federation and Forums from many countries, recognizing the need to speak with one voice in asserting our legitimate rights, needs and concerns, wish to express our support for one International Council of Eelam Tamils to coordinate and represent the Diaspora Tamils internationally.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/about" className="bg-white hover:bg-purple-50 text-[#4B0082] px-8 py-3 font-semibold text-sm uppercase tracking-wide transition">
              Learn More
            </Link>
            <Link href="/donate" className="border border-white hover:bg-white hover:text-[#4B0082] text-white px-8 py-3 font-semibold text-sm uppercase tracking-wide transition">
              Support Us
            </Link>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 p-8 hover:border-[#4B0082] hover:shadow-md transition group">
            <div className="mb-5">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="17" stroke="#4B0082" strokeWidth="2"/>
                <ellipse cx="20" cy="20" rx="8" ry="17" stroke="#4B0082" strokeWidth="2"/>
                <line x1="3" y1="20" x2="37" y2="20" stroke="#4B0082" strokeWidth="2"/>
                <line x1="5" y1="12" x2="35" y2="12" stroke="#4B0082" strokeWidth="1.5"/>
                <line x1="5" y1="28" x2="35" y2="28" stroke="#4B0082" strokeWidth="1.5"/>
              </svg>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Representing the voice of Tamils at global platforms and promoting a political solution based on the Vaddukoddai Resolution (1976).
            </p>
            <div className="bg-[#4B0082] text-white text-xs font-bold uppercase tracking-widest px-4 py-2 inline-block">
              International Advocacy
            </div>
          </div>
          <div className="bg-white border border-gray-200 p-8 hover:border-[#4B0082] hover:shadow-md transition group">
            <div className="mb-5">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="13" cy="12" r="5" stroke="#4B0082" strokeWidth="2"/>
                <circle cx="27" cy="12" r="5" stroke="#4B0082" strokeWidth="2"/>
                <path d="M4 34c0-6 4-10 9-10" stroke="#4B0082" strokeWidth="2" strokeLinecap="round"/>
                <path d="M36 34c0-6-4-10-9-10" stroke="#4B0082" strokeWidth="2" strokeLinecap="round"/>
                <path d="M15 24c1.5-1 3.5-1.5 5-1.5s3.5.5 5 1.5" stroke="#4B0082" strokeWidth="2" strokeLinecap="round"/>
                <path d="M15 24c0 4 2 8 5 10" stroke="#4B0082" strokeWidth="2" strokeLinecap="round"/>
                <path d="M25 24c0 4-2 8-5 10" stroke="#4B0082" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Connecting and strengthening Tamil organizations worldwide through cooperation, communication and shared strategies.
            </p>
            <div className="bg-[#3F51B5] text-white text-xs font-bold uppercase tracking-widest px-4 py-2 inline-block">
              Diaspora Unity
            </div>
          </div>
          <div className="bg-white border border-gray-200 p-8 hover:border-[#4B0082] hover:shadow-md transition group">
            <div className="mb-5">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="26" width="8" height="10" stroke="#4B0082" strokeWidth="2"/>
                <rect x="16" y="18" width="8" height="18" stroke="#4B0082" strokeWidth="2"/>
                <rect x="28" y="10" width="8" height="26" stroke="#4B0082" strokeWidth="2"/>
                <polyline points="6,24 20,14 32,8" stroke="#4B0082" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="27,8 32,8 32,13" stroke="#4B0082" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Supporting projects that uplift, empower and advance Tamil communities everywhere.
            </p>
            <div className="bg-gray-800 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 inline-block">
              Community Development
            </div>
          </div>
        </div>
      </section>

      {/* Our Chapters */}
      <section className="bg-white py-20 px-4 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-1 h-8 bg-[#4B0082]" />
            <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-wider">Our Chapters</h2>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {[
              { code: 'gb', name: 'United Kingdom' },
              { code: 'nl', name: 'Netherlands' },
              { code: 'be', name: 'Belgium' },
              { code: 'de', name: 'Germany' },
              { code: 'fr', name: 'France' },
              { code: 'ch', name: 'Switzerland' },
              { code: 'it', name: 'Italy' },
              { code: 'dk', name: 'Denmark' },
              { code: 'no', name: 'Norway' },
              { code: 'fi', name: 'Finland' },
              { code: 'ca', name: 'Canada' },
              { code: 'au', name: 'Australia' },
            ].map(({ code, name }) => (
              <div key={name} className="flex flex-col items-center gap-3 p-4 border border-gray-100 hover:border-[#4B0082] hover:shadow-sm transition group">
                <img
                  src={`https://flagcdn.com/w80/${code}.png`}
                  srcSet={`https://flagcdn.com/w160/${code}.png 2x`}
                  width={80}
                  height={53}
                  alt={name}
                  className="w-full max-w-[72px] object-cover border border-gray-200"
                  style={{ aspectRatio: '3/2' }}
                />
                <span className="text-xs text-gray-600 font-medium text-center leading-tight group-hover:text-[#4B0082] transition">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-1 h-8 bg-[#4B0082]" />
            <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-wider">Latest News</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.map(project => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="group border border-gray-200 hover:border-[#4B0082] hover:shadow-md transition p-6 block">
                <p className="text-[#4B0082] text-xs uppercase tracking-wider mb-2">{project.category}</p>
                <h3 className="text-gray-900 font-bold mb-3 group-hover:text-[#4B0082] transition">{project.title}</h3>
                <p className="text-gray-500 text-sm">{project.location} — {project.date}</p>
                <p className="text-gray-500 text-sm mt-2 line-clamp-2">{project.summary}</p>
                <p className="text-[#4B0082] text-xs mt-4 font-semibold">Read more →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
