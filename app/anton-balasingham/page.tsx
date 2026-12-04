'use client'
export default function AntonBalasinghamPage() {
  const photos = [
    '1-11.jpg','2-7.jpg','3-5.jpg','4-6.jpg','5-5.jpg','6-5.jpg',
    '7-5.jpg','8-5.jpg','9.jpg','te1-10.jpg','te10.jpg','te11.jpg',
    'te2-4.jpg','te3-5.jpg','te4-2.jpg','te5-3.jpg','te6-1.jpg',
    'te7.jpg','te8.jpg','te9.jpg'
  ]

  const audioFiles = [
    { file: 'Thesathinkural-ninaivil-1.mp3', label: 'Thesathinkural Ninaivil' },
    { file: 'anton-balasingam-patty-balakumar-1.mp3', label: 'Patty Balakumar' },
    { file: 'anton-balasingam-patty-balakumaran-1.mp3', label: 'Patty Balakumaran' },
    { file: 'anton-balasingam-patty-ezhumathi-karikallan-1.mp3', label: 'Patty Ezhumathi Karikallan' },
    { file: 'anton-balasingam-patty-nadesan-karuthu-pakirvu-1.mp3', label: 'Patty Nadesan Karuthu Pakirvu' },
    { file: 'anton-balasingam-patty-soosai-vithusha-1.mp3', label: 'Patty Soosai Vithusha' },
    { file: 'anton-balasingam-patty-sudarmakal-chenchollai-1.mp3', label: 'Patty Sudarmakal Chenchollai' },
    { file: 'anton-balasingam-patty-thamilselvan-1.mp3', label: 'Patty Thamilselvan' },
    { file: 'anton-balasingam-patty-theepa-thalir-kappakam-1.mp3', label: 'Patty Theepa Thalir Kappakam' },
    { file: 'kallakanippu-anton-balasingam-1.mp3', label: 'Kallakanippu' },
    { file: 'kavithai-puthuvai-rathinathurai-for-anton-balasingam-1.mp3', label: 'Kavithai — Puthuvai Rathinathurai' },
  ]

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-gray-50 border-b border-gray-200 py-10 md:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-1 h-8 bg-[#4B0082]" />
            <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-wider">Anton Balasingham</h1>
          </div>
          <p className="text-[#4B0082] text-lg font-semibold">The Voice of the Nation</p>
          <p className="text-gray-500 mt-2 text-sm max-w-3xl">
            This is the official archive of the works and interviews of Anton Balasingham. His works have been published by kind permission of his wife Dr Adele Balasingham, the sole heir and copyright holder of his works.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 md:py-16 space-y-10 md:space-y-16">

        {/* Photo */}
        <div className="flex justify-center">
          <img
            src="/Anton Balasingam/Anton Balasingam.avif"
            alt="Anton Balasingham"
            className="w-56 h-56 object-cover rounded-full border-4 border-[#4B0082]"
            onError={(e) => { (e.target as HTMLImageElement).src = '/Anton Balasingam.avif' }}
          />
        </div>

        {/* Who Was */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-l-4 border-[#4B0082] pl-4">Who Was Anton Balasingham?</h2>
          <p className="text-gray-700 leading-relaxed text-lg mb-4">
            Anton Balasingham was the chief political strategist, chief negotiator and political adviser of the Liberation Tigers of Tamil Eelam. Affectionately known among the Tamil people as <span className="text-[#4B0082] font-semibold">"Bala Annai"</span> (elder brother), he dedicated his entire life to the cause of Tamil liberation and the pursuit of a just and peaceful resolution to the Tamil national question.
          </p>
          <p className="text-gray-500 leading-relaxed">
            He was a prolific writer, a powerful orator and a deeply principled thinker whose works spanned decades of political struggle. His speeches, interviews, booklets and books remain essential documents for understanding the Tamil struggle for self-determination.
          </p>
        </div>

        {/* Quote */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-l-4 border-[#4B0082] pl-4">His Words, His Vision</h2>
          <p className="text-gray-500 leading-relaxed mb-6">
            Balasingham's writings and speeches reveal a man driven not by hatred, but by an unwavering commitment to justice for his people. In his historic speech at the inaugural session of the peace talks in Thailand in September 2002, he expressed the core aspiration of the Tamil people in words that still resonate today:
          </p>
          <blockquote className="border-l-4 border-yellow-500 bg-gray-50 p-6 my-6">
            <p className="text-[#4B0082] text-xl italic leading-relaxed">
              "The deepest aspiration of our people is peace, a peace with justice and freedom; a permanent peace in which our people enjoy their right to self-determination and co-exist with others."
            </p>
          </blockquote>
          <p className="text-gray-500 leading-relaxed">
            He consistently argued that the Tamil struggle was not one of aggression, but of defence against a state that had systematically oppressed and marginalised the Tamil people. In his booklet "A Struggle for Justice", he wrote that the document sought to clarify misconceptions surrounding the Tamil armed struggle, arguing that the Tamils reserved the right to armed defence against military repression and genocide.
          </p>
        </div>

        {/* Diplomat */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-l-4 border-[#4B0082] pl-4">Diplomat, Negotiator, Theoretician</h2>
          <p className="text-gray-500 leading-relaxed mb-4">
            Balasingham led the LTTE delegation in every major round of peace talks, from the Thimpu talks of 1985 through to the Geneva talks of 2006. He engaged with governments, international bodies and the media with remarkable clarity and intellectual force.
          </p>
          <p className="text-gray-500 leading-relaxed mb-4">
            In interview after interview — from 1991 through to his final weeks in 2006 — he consistently called for a negotiated political solution, warning that military approaches would only deepen the conflict. He argued for federal models of governance, the protection of Tamil civilian rights, and the recognition of the Tamil homeland.
          </p>
          <p className="text-gray-500 leading-relaxed">
            His published works include speeches, interviews, booklets and books in both English and Tamil. Among his key works are <span className="text-gray-900 font-semibold">"The Birth of the Tiger Movement"</span>, <span className="text-gray-900 font-semibold">"Our Theoretical Guide to the National Question"</span>, and <span className="text-gray-900 font-semibold">"A Struggle for Justice"</span>.
          </p>
        </div>

        {/* Final Words */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-l-4 border-[#4B0082] pl-4">His Final Words</h2>
          <p className="text-gray-500 leading-relaxed mb-6">
            In his last public statement, published on 22 November 2006 — just weeks before his passing — Balasingham spoke with characteristic humility and selflessness:
          </p>
          <blockquote className="border-l-4 border-[#4B0082] bg-gray-50 p-6 my-6">
            <p className="text-gray-700 text-lg italic leading-relaxed">
              "It is an unfortunate personal tragedy. However, when compared to the vast ocean of the collective tragedy faced by my people, my illness is merely a pebble. I am deeply sad that I am crippled by this illness, unable to contribute anything substantial towards the alleviation of the immense suffering and oppression of my people."
            </p>
          </blockquote>
          <p className="text-gray-500 leading-relaxed">
            These words capture the essence of the man — someone who, even in his final days, thought not of himself but of his people.
          </p>
        </div>

        {/* Legacy */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-l-4 border-[#4B0082] pl-4">His Legacy</h2>
          <p className="text-gray-500 leading-relaxed mb-6">
            Anton Balasingham passed away on 14 December 2006. His works continue to inspire and guide the Tamil liberation movement and all those who believe in justice, self-determination and the rights of oppressed peoples.
          </p>
          <div className="bg-gray-50 border border-gray-200 p-6">
            <p className="text-gray-500 text-sm mb-2">His complete collection is preserved and accessible at:</p>
            <p className="text-[#4B0082] font-semibold">antonbalasingham.com</p>
            <p className="text-gray-600 text-xs mt-3">Published by kind permission of Dr Adele Balasingham, sole heir and copyright holder of his works.</p>
          </div>
        </div>

        {/* Photo Gallery */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-l-4 border-[#4B0082] pl-4">Photo Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {photos.map(photo => (
              <img
                key={photo}
                src={`/Anton Balasingam/03_Photos/${photo}`}
                alt="Anton Balasingham"
                className="w-full h-40 object-cover hover:opacity-80 transition cursor-pointer"
              />
            ))}
          </div>
        </div>

        {/* Audio */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-l-4 border-[#4B0082] pl-4">Audio — About Balasingham</h2>
          <div className="space-y-4">
            {audioFiles.map(({ file, label }) => (
              <div key={file} className="bg-gray-50 border border-gray-200 p-4">
                <p className="text-gray-900 text-sm font-semibold mb-2">{label}</p>
                <audio controls className="w-full">
                  <source src={`/Anton Balasingam/04_Audio about Balasingam/${file}`} type="audio/mpeg" />
                </audio>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
