import { notFound } from 'next/navigation'
import Link from 'next/link'
import { PROJECTS } from '@/lib/projects'
import type { Metadata } from 'next'

export function generateStaticParams() {
  return PROJECTS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECTS.find(p => p.slug === slug)
  if (!project) return {}

  const imageUrl = `https://makkalavai.com${project.coverImage}`

  return {
    title: `${project.title} — ICET`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `https://makkalavai.com/projects/${project.slug}`,
      siteName: 'International Council of Eelam Tamils',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: project.title }],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.summary,
      images: [imageUrl],
    },
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = PROJECTS.find(p => p.slug === slug)
  if (!project) notFound()

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/projects" className="text-gray-500 hover:text-[#4B0082] text-sm mb-4 inline-block transition">← Back to Projects</Link>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-1 h-8 bg-[#3F51B5]" />
            <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-wider">{project.title}</h1>
          </div>
          <p className="text-gray-500 pl-5">{project.location} — {project.date}</p>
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
                  className={`px-4 py-2 text-sm font-semibold border transition ${country.speakers?.length ? 'border-[#6A5ACD] text-gray-900 hover:bg-[#3F51B5]' : 'border-gray-200 text-gray-500 cursor-default'}`}>
                  {country.flag} {country.name}
                </a>
              ))}
            </div>

            {project.countries.map(country => (
              <div key={country.code} id={country.code}>
                <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6A5ACD] pl-4 mb-6">
                  {country.flag} {country.name}
                </h2>

                {country.speakers && country.speakers.length > 0 ? (
                  <div className="space-y-10">
                    {country.speakers.map(speaker => (
                      <div key={speaker.id} className="border border-gray-200 p-6 md:p-8 space-y-6">
                        <div className="flex items-center gap-4">
                          {speaker.photo && (
                            <img src={speaker.photo} alt={speaker.name} className="w-16 h-16 rounded-full object-cover shrink-0 border-2 border-gray-200" />
                          )}
                          <div>
                            <p className="text-gray-900 font-bold text-lg">{speaker.name}</p>
                            <p className="text-[#4B0082] text-sm">{speaker.role}</p>
                          </div>
                        </div>

                        <video controls className="w-full border border-gray-200" style={{ maxHeight: '480px' }}>
                          <source src={speaker.video} type="video/mp4" />
                        </video>

                        {speaker.bio && speaker.highlights && (
                          <div className="space-y-3 text-sm text-gray-500">
                            {speaker.bio.map((line, i) => <p key={i}>{line}</p>)}
                            <ul className="space-y-2 mt-2">
                              {speaker.highlights.map((h, i) => (
                                <li key={i} className="flex gap-2">
                                  <span className="text-gray-900 font-semibold shrink-0">{h.label}:</span>
                                  <span>{h.text}</span>
                                </li>
                              ))}
                            </ul>
                            {speaker.recognition && <p className="italic text-gray-500 mt-3">{speaker.recognition}</p>}
                          </div>
                        )}

                        {speaker.speech && (
                          <div className="space-y-3 text-sm text-gray-500 leading-relaxed">
                            {speaker.speech.map((para, i) => <p key={i}>{para}</p>)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border border-gray-200 border-dashed p-8 text-center">
                    <p className="text-gray-600 text-sm">Content coming soon.</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Rich article content (text / image+caption / quote) */}
        {project.content && (
          <div className="max-w-3xl mx-auto space-y-6">
            {project.content.map((block, i) => {
              if (block.type === 'text' && block.image) {
                return (
                  <figure key={i} className="my-10 -mx-4 md:-mx-16">
                    <img src={block.image} alt="" className="w-full object-cover max-h-[560px]" />
                  </figure>
                )
              }
              if (block.type === 'caption') {
                return (
                  <figcaption key={i} className="border-l-4 border-gray-300 pl-4 text-sm text-gray-500 italic leading-relaxed -mt-4 mb-6 max-w-2xl">
                    {block.text}
                  </figcaption>
                )
              }
              if (block.type === 'quote') {
                return (
                  <blockquote key={i} className="border-l-4 border-[#4B0082] pl-5 my-10">
                    <p className="text-xl font-semibold text-gray-800 italic leading-relaxed">{block.text}</p>
                  </blockquote>
                )
              }
              return (
                <p key={i} className="text-gray-800 leading-8 text-[17px] max-w-2xl">{block.text}</p>
              )
            })}

            {/* PDF */}
            {project.pdfUrl && (
              <div className="mt-12 border-t border-gray-200 pt-10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">UN Full Report</h2>
                  <a href={project.pdfUrl} target="_blank" rel="noopener noreferrer"
                    className="border border-[#4B0082] text-[#4B0082] hover:bg-[#4B0082] hover:text-white text-xs font-semibold px-4 py-2 transition">
                    Download PDF
                  </a>
                </div>
                <iframe src={project.pdfUrl} className="hidden md:block w-full border border-gray-200" style={{ height: '85vh' }} title="UN Report" />
                <iframe src={`https://docs.google.com/viewer?url=${encodeURIComponent(`https://makkalavai.com${project.pdfUrl}`)}&embedded=true`} className="block md:hidden w-full border border-gray-200" style={{ height: '85vh' }} title="UN Report" />
              </div>
            )}
          </div>
        )}

        {/* Legacy press release (paragraphs only) */}
        {project.paragraphs && !project.content && (
          <div className="max-w-2xl mx-auto space-y-6">
            {project.paragraphs.map((para, i) => (
              <p key={i} className="text-gray-800 leading-8 text-[17px]">{para}</p>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}
