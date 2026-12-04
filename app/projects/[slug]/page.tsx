import { notFound } from 'next/navigation'
import Link from 'next/link'
import { PROJECTS } from '@/lib/projects'

export function generateStaticParams() {
  return PROJECTS.map(p => ({ slug: p.slug }))
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = PROJECTS.find(p => p.slug === slug)
  if (!project) notFound()

  return (
    <div className="bg-royal-950 min-h-screen">
      {/* Header */}
      <div className="bg-royal-900 border-b border-royal-800 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/projects" className="text-gray-500 hover:text-accent-300 text-sm mb-4 inline-block transition">← Back to Projects</Link>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-1 h-8 bg-accent-600" />
            <h1 className="text-3xl font-bold text-white uppercase tracking-wider">{project.title}</h1>
          </div>
          <p className="text-gray-400 pl-5">{project.location} — {project.date}</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-16">

        {/* Multi-country event (Maveerar Naal) */}
        {project.countries && (
          <div className="space-y-10">
            {/* Country tabs overview */}
            <div className="flex flex-wrap gap-2">
              {project.countries.map(country => (
                <a key={country.code} href={`#${country.code}`}
                  className={`px-4 py-2 text-sm font-semibold border transition ${country.speakers?.length ? 'border-accent-500 text-white hover:bg-accent-600' : 'border-royal-700 text-gray-500 cursor-default'}`}>
                  {country.flag} {country.name}
                </a>
              ))}
            </div>

            {project.countries.map(country => (
              <div key={country.code} id={country.code}>
                <h2 className="text-2xl font-bold text-white border-l-4 border-accent-500 pl-4 mb-6">
                  {country.flag} {country.name}
                </h2>

                {country.speakers && country.speakers.length > 0 ? (
                  <div className="space-y-10">
                    {country.speakers.map(speaker => (
                      <div key={speaker.id} className="border border-royal-800 p-6 md:p-8 space-y-6">
                        <div className="flex items-center gap-4">
                          {speaker.photo && (
                            <img src={speaker.photo} alt={speaker.name} className="w-16 h-16 rounded-full object-cover shrink-0 border-2 border-royal-700" />
                          )}
                          <div>
                            <p className="text-white font-bold text-lg">{speaker.name}</p>
                            <p className="text-accent-300 text-sm">{speaker.role}</p>
                          </div>
                        </div>

                        <video controls className="w-full border border-royal-700" style={{ maxHeight: '480px' }}>
                          <source src={speaker.video} type="video/mp4" />
                        </video>

                        {speaker.bio && speaker.highlights && (
                          <div className="space-y-3 text-sm text-gray-400">
                            {speaker.bio.map((line, i) => <p key={i}>{line}</p>)}
                            <ul className="space-y-2 mt-2">
                              {speaker.highlights.map((h, i) => (
                                <li key={i} className="flex gap-2">
                                  <span className="text-white font-semibold shrink-0">{h.label}:</span>
                                  <span>{h.text}</span>
                                </li>
                              ))}
                            </ul>
                            {speaker.recognition && <p className="italic text-gray-500 mt-3">{speaker.recognition}</p>}
                          </div>
                        )}

                        {speaker.speech && (
                          <div className="space-y-3 text-sm text-gray-400 leading-relaxed">
                            {speaker.speech.map((para, i) => <p key={i}>{para}</p>)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border border-royal-800 border-dashed p-8 text-center">
                    <p className="text-gray-600 text-sm">Content coming soon.</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Press release */}
        {project.paragraphs && (
          <>
            <div className="relative w-full h-64 md:h-96 overflow-hidden">
              <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            </div>

            {project.images && (
              <div className="grid grid-cols-3 gap-1">
                {project.images.map((img, i) => (
                  <div key={i} className="h-28 overflow-hidden">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-4">
              {project.paragraphs.map((p, i) => (
                <p key={i} className="text-gray-400 leading-relaxed">{p}</p>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  )
}
