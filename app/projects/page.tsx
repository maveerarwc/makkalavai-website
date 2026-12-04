import Link from 'next/link'
import { PROJECTS } from '@/lib/projects'

export default function ProjectsPage() {
  return (
    <div className="bg-[#12002e] min-h-screen">
      <div className="bg-[#1e0050] border-b border-[#3d0082] py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-1 h-8 bg-red-700" />
            <h1 className="text-3xl font-bold text-white uppercase tracking-wider">Projects & News</h1>
          </div>
          <p className="text-gray-400 pl-5">Latest updates, press releases and news from ICET.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map(project => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="group border border-[#3d0082] hover:border-red-700 transition block">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-red-400 border border-red-700 px-2 py-1">{project.category}</span>
                </div>
              </div>
              <div className="p-5">
                <h2 className="text-white font-bold text-xl mb-1 group-hover:text-red-400 transition">{project.title}</h2>
                <p className="text-gray-500 text-sm mb-3">{project.location} — {project.date}</p>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{project.summary}</p>
                <p className="text-red-400 text-sm font-semibold mt-4">Read more →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
