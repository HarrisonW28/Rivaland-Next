import Image from 'next/image'

interface NewsItem {
  eyebrow: string
  title: string
  image: string
  alt: string
}

const newsItems: NewsItem[] = [
  {
    eyebrow: 'Project news',
    title: 'Planning land for future generations',
    image: '/assets/images/feature.jpg',
    alt: 'Coastline',
  },
  {
    eyebrow: 'Project news',
    title: 'Planning land for future generations',
    image: '/assets/images/feature.jpg',
    alt: 'Coastline',
  },
]

export default function News() {
  return (
    <section className="news" id="news">
      {newsItems.map((item, index) => (
        <article key={index} className="news-card">
          <Image 
            src={item.image} 
            alt={item.alt}
            width={590}
            height={400}
            style={{ width: '590px', height: '400px', objectFit: 'cover' }}
          />
          <div className="news-content">
            <p className="news-eyebrow">{item.eyebrow}</p>
            <p className="news-title">{item.title}</p>
            <span className="news-arrow">→</span>
          </div>
        </article>
      ))}
    </section>
  )
}

