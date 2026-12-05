export type Speaker = {
  id: string
  name: string
  role: string
  photo: string | null
  video: string
  bio?: string[]
  highlights?: { label: string; text: string }[]
  recognition?: string
  speech?: string[]
}

export type Country = {
  code: string
  name: string
  flag: string
  speakers?: Speaker[]
}

export type Project = {
  slug: string
  title: string
  category: string
  date: string
  location: string
  coverImage: string
  summary: string
  // Multi-country event (e.g. Maveerar Naal)
  countries?: Country[]
  // Press release type
  images?: string[]
  paragraphs?: string[]
  pdfUrl?: string
  // Rich article content with photo captions
  content?: { type: 'text' | 'caption' | 'quote'; text: string; image?: string }[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'maveerar-naal-2026',
    title: 'Maveerar Naal 2026',
    category: 'Event',
    date: '27 November 2026',
    location: 'United Kingdom',
    coverImage: '/Projects/Maveerar Naal/UK/robert-evans.webp',
    summary: 'Commemorating Maveerar Naal 2026 in the United Kingdom with speeches from international supporters and community leaders.',
    countries: [
      {
        code: 'uk',
        name: 'United Kingdom',
        flag: '🇬🇧',
        speakers: [
      {
        id: 'robert-evans',
        name: 'Hon Robert Evans OBE',
        role: 'Former Labour Member of the European Parliament | Former Surrey County Councillor',
        photo: '/Projects/Maveerar Naal/UK/robert-evans.webp',
        video: '/Projects/Maveerar Naal/UK/speech1.mp4',
        bio: [
          'Awarded the Officer of the Order of the British Empire (OBE) in the 2023 New Year Honours.',
          'Career dedicated to public service:',
        ],
        highlights: [
          { label: 'Education', text: 'Served 16 years as a primary school teacher and headteacher.' },
          { label: 'European Politics', text: 'Served as a Labour MEP-Member of European Parliament for 15 years (1994–2009).' },
          { label: 'Human Rights', text: "Worked on citizens' freedoms, equality and fundamental rights." },
          { label: 'Disability Rights', text: 'Supported stronger protection and accessibility for disabled air passengers.' },
          { label: 'Community Development', text: 'Campaigned to protect local public services, including Staines Fire Station.' },
          { label: 'Fairtrade', text: "Helped secure Surrey County Council's support for Fairtrade." },
          { label: 'International Affairs', text: 'Contributed to parliamentary relations with South Asian countries.' },
          { label: 'Modern Slavery', text: 'Supported initiatives to combat human trafficking and modern slavery.' },
        ],
        recognition: 'An enduring commitment to education, equality, human rights and building stronger communities.',
      },
      {
        id: 'anjali-raam',
        name: 'Ms Anjali Raam',
        role: 'Council of Eelam Tamils United Kingdom',
        photo: null,
        video: '/Projects/Maveerar Naal/UK/speech2.mp4',
        speech: [
          'அன்பார்ந்த தமிழீழ மக்களே! Today, as we gather to commemorate Maaveerar Naal, we bow our heads in solemn remembrance of the thousands who lost their lives during the struggle for Tamil Eelam.',
          'The struggle for Tamil Eelam did not emerge overnight. It emerged from decades of ethnic discrimination, state violence, the erosion of Tamil political rights and concerns over state-sponsored settlement in the Tamil homeland. The recognition of the Tamil people as a nation, their right to self-determination and the establishment of an independent Tamil Eelam were and still are central political aspirations of that struggle.',
          'Today, remembrance is not merely about looking back at our history. It is also about recognising our responsibility to future generations and pursuing our people\'s political aspirations through peaceful and democratic means.',
          'But today, we must ask ourselves: Have the injustices that gave rise to the struggle been addressed? Have our people been freed from military occupation, land encroachment and discriminatory settlement policies? Can they live with dignity, security and control over their own future? Or have these injustices simply continued under successive governments?',
          'For our people in the homeland, the questions are painfully simple. Can we return to our land, cultivate our fields, worship at our temples and raise our children without military surveillance?',
          'Sri Lanka\'s NPP government promised a break with the past. Yet, decisions taken in 2025 and 2026 demonstrate the continuation of policies inherited from previous administrations.',
          'Consider Kivul Oya, in the Vavuniya and Mullaitivu districts. First approved under Mahinda Rajapaksa in 2011, the reservoir project was revived by the NPP Cabinet in 2026 at an estimated cost of 23.456 billion rupees. For the government, it is economic development. For the affected Tamil people, it is about the fear of losing their own land.',
          'Military occupation continues. In August 2026, approximately 12,861 acres remained occupied by security forces in the Northern Province. Years after the war, our people are still demanding the return of their land.',
          'At Thaiyiddy in Jaffna, a Buddhist vihara was built on privately owned land with military involvement. At Kurunthurmalai, boundary stones have been placed across 229 acres for proposed protection — Tamil families continue to contest the inclusion of their ancestral land. In Trincomalee, over 2,000 acres of land are reportedly occupied by the state, and 32 Buddhist temples have been established since the war, with at least 200 families unable to access land affected by religious zoning claims.',
          'According to the Northern Provincial Council, more than 130 Buddhist installations have been established in the Northern Province since 2009. In Batticaloa, farmers at Mayilaththamadu-Mathavanai continue to demand access to more than 3,025 hectares of traditional grazing land. Without pasture, there is no livelihood.',
          'A change of government must mean more than a change of faces in Colombo. It must mean a genuine change in the lives of our people.',
          'In August 2026, excavations at the Chemmani Siththupaththi mass grave in Jaffna revealed horrifying evidence demanding international scrutiny. Of the reported 583 sets of human remains recovered, at least 574 individuals — estimating that 41% were children and 22% were infants. Reports of bound skeletal remains raise serious questions about the circumstances of their deaths.',
          'Even more disturbingly, recent reports indicate that the court records of the 1999 Chemmani case are missing, and the 15 sets of human remains exhumed at the time cannot be located. How can families obtain justice when the very evidence needed to establish the truth goes missing?',
          'We must not allow history to repeat itself. The newly recovered human remains and forensic evidence must be protected against loss, destruction, tampering or disappearance. This makes an independent international investigation and internationally supervised evidence preservation urgent.',
          'Under Article 2 of the UN Genocide Convention, killing members of a national, ethnic, racial or religious group with the specific intent to destroy that group, in whole or in part, constitutes genocide. Examined alongside the wider history of enforced disappearances and alleged mass killings, the Chemmani mass grave could provide crucial forensic evidence in investigating genocide against the Tamil people.',
          'Remembrance alone is not enough. It must be accompanied by meaningful action. We must intensify our diplomatic engagement, strengthen our advocacy within the international community, and ensure that the voices of our people in the homeland are heard beyond the borders of Sri Lanka.',
          'We must urge governments, the United Nations and international human rights bodies to press Sri Lanka to end military occupation, put an end to land encroachment, protect Tamil livelihoods and cultural heritage, recognise Tamil self-determination, allow a fully independent international investigation into the Chemmani mass grave, establish the truth and bring those responsible to justice.',
          'Let this day of remembrance also be a day of renewed commitment to human rights, justice and the democratic aspirations of the Tamil people. We must not allow the injustices of the past to become the permanent reality of future generations.',
          'எமது நாட்டின் மேம்பாடு என்பது எங்கள் அனைவரின் கடின உழைப்பில் தான் தங்கியிருக்கிறது. ஆகவே அரசியல் மற்றும் பொருளாதர ரீதியாக நாம் இணைந்து செயல்படும் போது ஒட்டு மொத்த ஈழ சமுதாயமுமே தன்னை வேகமாக வளர்த்துக்கொள்ளும் என்பதிலும், என்றோ ஒருநாள் ஈழ தேசம் எம் கைகளில் தவழும் என்பதிலும் ஐயமில்லை.',
        ],
      },
        ],
      },
      { code: 'nl', name: 'Netherlands', flag: '🇳🇱' },
      { code: 'be', name: 'Belgium', flag: '🇧🇪' },
      { code: 'de', name: 'Germany', flag: '🇩🇪' },
      { code: 'ch', name: 'Switzerland', flag: '🇨🇭' },
      { code: 'fr', name: 'France', flag: '🇫🇷' },
      { code: 'dk', name: 'Denmark', flag: '🇩🇰' },
      { code: 'it', name: 'Italy', flag: '🇮🇹' },
      { code: 'fi', name: 'Finland', flag: '🇫🇮' },
      { code: 'no', name: 'Norway', flag: '🇳🇴' },
    ],
  },
  {
    slug: 'un-report-2026',
    title: '"I Died Many Times" — UN Affirms Tamil Genocide',
    category: 'Analysis',
    date: 'December 2026',
    location: 'International',
    coverImage: '/Projects/UN-Report-2026/photo3-food-queue.webp',
    summary: 'The latest OHCHR report recognises the systematic collapse of humanitarian protection during the final stages of the conflict, identifying September 2008 as a critical turning point in the Tamil Genocide.',
    pdfUrl: '/Projects/UN-Report-2026/un-report.pdf',
    content: [
      { type: 'text', text: 'The latest report by the Office of the United Nations High Commissioner for Human Rights (OHCHR), titled "I Died Many Times: Attacks on Humanitarian Assistance in Sri Lanka, 20 Years On", provides important recognition of the systematic collapse of humanitarian protection during the final years of the armed conflict.' },
      { type: 'text', text: 'This report draws particular attention to an earlier and crucial turning point: September 2008, when international humanitarian organisations and United Nations agencies were ordered to withdraw their personnel from the Vanni.' },
      { type: 'text', text: 'The report identifies this withdrawal as a decisive moment that deprived hundreds of thousands of Tamil civilians not only of essential humanitarian assistance but also of an international presence capable of witnessing, monitoring and documenting violations. It further acknowledges that the withdrawal severely weakened humanitarian operations, reduced aid convoys and removed the protective presence of international organisations at a time when civilians were increasingly exposed to grave danger.' },
      { type: 'text', text: 'The testimonies documented by OHCHR are particularly powerful. Humanitarian workers described the progressive restriction and manipulation of humanitarian assistance, creating increasingly unbearable conditions for civilians trapped in the conflict zone. Medical personnel recalled treating overwhelming numbers of wounded and critically ill patients without essential medicines, anaesthetics, antibiotics, blood supplies and surgical equipment. Many were left unable to provide even basic life-saving treatment.' },
      { type: 'text', text: 'There was no access to adequate medical care. Civilians were treated, if they were fortunate enough, with the very limited medicines available, as the Sri Lankan Government\'s embargo on food and medical supplies left essential resources desperately scarce.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo1-wounded-child.webp', text: '' },
      { type: 'caption', text: 'A mother holds her wounded child inside the No Fire Zone. With no access to adequate medical care and essential supplies cut off by the Sri Lankan Government\'s embargo, civilians were left without basic life-saving treatment.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo3-food-queue.webp', text: '' },
      { type: 'caption', text: 'Civilians queueing for food inside the No Fire Zone during the final stages of the war. With food supplies severely restricted by the Sri Lankan Government\'s embargo, people were left with virtually nothing to eat, surviving on occasional, thin, watery rice soup just to keep themselves alive.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo4-malnourished.webp', text: '' },
      { type: 'caption', text: 'The food embargo left civilians trapped in the No Fire Zone facing severe food shortages and widespread malnutrition. This photograph captures the devastating reality, showing a visibly malnourished child whose condition reflects the extreme hunger and deprivation endured by innocent civilians.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo2-wounded-ground.webp', text: '' },
      { type: 'caption', text: 'Wounded civilians lying on the ground in the No Fire Zone, unable to receive adequate medical care as essential supplies had been cut off and medical facilities destroyed by repeated attacks.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo13-food-distribution.webp', text: '' },
      { type: 'caption', text: 'Children and civilians receiving a small ration of food at a camp in the No Fire Zone. With the Sri Lankan Government\'s blockade severely restricting supplies, humanitarian organisations were unable to provide adequate nutrition to the hundreds of thousands of civilians trapped in the conflict zone.' },
      { type: 'text', text: 'Due to repeated and deliberate attacks on hospitals by the Sri Lankan Government\'s forces, despite healthcare facilities having shared their coordinates and locations, hospitals were reduced to makeshift tents. With medical infrastructure destroyed and resources exhausted, patients were forced to receive treatment on beds, wherever space remained, and even on the bare floors.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo10-hospital-door.webp', text: '' },
      { type: 'caption', text: 'The shattered glass door of an OPD Consultations room at a hospital in the Vanni. Despite hospitals having shared their GPS coordinates with all parties to the conflict, medical facilities were repeatedly targeted.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo11-hospital-exterior.webp', text: '' },
      { type: 'caption', text: 'The exterior of a hospital building riddled with bullet holes and shattered windows. The systematic targeting of healthcare infrastructure left the Tamil civilian population without access to medical care during the final stages of the conflict.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo12-destroyed-room.webp', text: '' },
      { type: 'caption', text: 'The interior of a destroyed hospital consultation room: a desk and chair remain amid rubble and broken glass. Medical equipment lies scattered across the debris-covered floor.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo8-field-hospital.webp', text: '' },
      { type: 'caption', text: 'Inside a makeshift field hospital under tarpaulin sheets: dozens of patients lie on the ground as improvised intravenous drips hang from bamboo poles. Following repeated attacks on established hospitals, medical personnel were forced to treat the wounded under the most extreme conditions.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo5-makeshift-hospital.webp', text: '' },
      { type: 'caption', text: 'Patients receiving treatment in a makeshift outdoor hospital in the No Fire Zone. Repeated attacks on healthcare facilities forced medical staff to operate under blue tarpaulin sheets with minimal equipment and supplies.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo6-destroyed-hospital.jpg', text: '' },
      { type: 'caption', text: 'The interior of a bombed hospital: a patient lies on the floor beside a destroyed hospital bed in what appears to have been a school converted into a medical facility. The alphabet and numbers visible on the wall bear witness to the destruction of civilian infrastructure.' },
      { type: 'text', text: 'Even emergency medical vehicles, intended to transport and save lives, were not spared from the continuous attacks.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo9-ambulance.webp', text: '' },
      { type: 'caption', text: 'This photograph captures the relentless attacks on civilian and medical infrastructure, showing an ambulance with its windscreen shattered by gunfire. Even emergency medical vehicles, clearly marked and intended to transport and save lives, were not spared.' },
      { type: 'text', image: '/Projects/UN-Report-2026/photo7-destroyed-grounds.jpg', text: '' },
      { type: 'caption', text: 'The grounds of a destroyed medical facility: a wheelchair stands abandoned amid rubble and debris. The systematic targeting of hospitals and medical infrastructure left civilians without any safe place to seek treatment.' },
      { type: 'text', text: 'Importantly, OHCHR also acknowledges that, twenty years later, none of the emblematic incidents examined in the report has resulted in an individual being held criminally responsible. It calls upon the Sri Lankan Government to acknowledge the attacks against humanitarian and medical personnel, issue a public apology, conduct independent investigations, prosecute those responsible, provide reparations to victims and families, and address responsibility at command level.' },
      { type: 'text', text: 'For the Tamil people, this recognition matters. It reinforces what survivors, witnesses and generations of advocates have been saying for years. The international community\'s withdrawal in September 2008 was a critical moment in the unfolding Tamil Genocide.' },
      { type: 'text', text: 'This report is not the final recognition, nor does it deliver the justice that victims and survivors deserve. It also does not constitute a formal United Nations determination that genocide occurred. Nevertheless, its documentation represents an important contribution to the historical record and strengthens the continuing demand for truth, accountability and justice.' },
      { type: 'text', text: 'After years of advocacy, the voices of those who witnessed these atrocities continue to find their way into international records. Their testimonies must not be forgotten, their suffering must not be denied, and their pursuit of justice must not be abandoned.' },
      { type: 'quote', text: 'The struggle for truth and accountability continues. Justice delayed must never become justice denied.' },
    ],
  },
  {
    slug: 'ezhu-tamila-2026',
    title: 'Urimaikkaha Ezhu Tamila 2026',
    category: 'Press Release',
    date: '22 June 2026',
    location: 'Brussels, Belgium',
    coverImage: '/Media/01_Ezhu Thamila 2026/1.jpg',
    summary: 'Tamils from across Europe gathered in Brussels for the annual Urimaikkaha Ezhu Tamila protest, uniting in a call for justice for the Tamil genocide and the liberation of Tamileelam.',
    images: [
      '/Media/01_Ezhu Thamila 2026/2.jpg',
      '/Media/01_Ezhu Thamila 2026/3.jpg',
      '/Media/01_Ezhu Thamila 2026/4.jpg',
    ],
    paragraphs: [
      'On 22 June 2026, Tamils from across Europe gathered in Brussels, Belgium, for the annual Urimaikkaha Ezhu Tamila protest. Youth, families, activists, and members of the public travelled from numerous countries to take part in a united call for justice for the Tamil genocide and the liberation of Tamileelam.',
      'The day\'s events began with a march through the streets of Brussels. Accompanied by drums, slogans, and national flags, participants carried banners highlighting the ongoing realities faced by Tamils in their homeland. The march passed through key areas of the city and attracted the attention of members of the public, tourists, and international institutions based in Brussels.',
      'Following the rally, participants gathered for the main event programme. The Common Flame of Remembrance (Pothu Chudar) was lit, followed by tributes to the martyrs and civilians who gave their lives during the Tamil national struggle. Floral tributes were placed and a moment of silence was observed in remembrance of all those who lost their lives.',
      'Speakers from different countries reflected on the continued challenges facing the Tamil people seventeen years after the end of the armed conflict. They highlighted ongoing militarisation, land occupation, enforced disappearances, political repression, and the lack of meaningful international accountability. Speakers stressed that despite repeated calls for justice, the Tamil national question remains unresolved.',
      'A recurring message throughout the day was the responsibility of the younger generation to continue raising the Tamil cause on international platforms. Youth representatives reaffirmed their commitment to ensuring that the history, rights, and aspirations of the Tamil nation are not forgotten.',
      'The event also featured cultural performances and artistic presentations which reflected the resilience and determination of the Tamil people. The programme concluded with the reading of a declaration reaffirming the Tamil nation\'s demand for justice, self-determination, and a permanent political solution based on the recognition of the Tamil people\'s collective rights.',
      'As the event came to a close, participants joined together in singing "Nambungal Tamileelam," bringing an emotional end to a day marked by remembrance, unity, and determination.',
      'Urimaikkaha Ezhu Tamila 2026 was organised by the Tamil Youth Organization (TYO) in coordination with Anaithulaga Thodarpakam and with the support of the Tamil Coordinating Committee (TCC) and the International Council of Eelam Tamils (ICET).',
      'The strong participation witnessed in Brussels once again demonstrated that the Tamil people\'s demand for justice, freedom, and self-determination continues to live on across generations and across borders.',
    ],
  },
]
