'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface Service {
  title: string
  description: string
  ariaLabel: string
}

const services: Service[] = [
  {
    title: 'Consultancy',
    description: 'Riva Land is a privately owned real estate development company based in London. We specialise in the acquisition, planning, and development of residential and mixed-use projects across the UK.',
    ariaLabel: 'collapse consultancy',
  },
  {
    title: 'Acquisition',
    description: 'Our acquisition services help you identify and secure the right land opportunities for your development projects.',
    ariaLabel: 'expand acquisition',
  },
  {
    title: 'Planning',
    description: 'We navigate the complex planning system to secure planning consent and maximize land value for your projects.',
    ariaLabel: 'expand planning',
  },
]

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const hasActive = activeIndex !== null

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className={`services ${hasActive ? 'has-active-accordion' : ''}`} id="services">
      <div className="services-card">
        <p className="eyebrow">Meeting all demands within the development market</p>
        <Link className="link-button link-button-offset" href="#">
          What we offer <Image src="/assets/arrow.svg" alt="arrow" className="button-arrow" width={19} height={16} />
        </Link>
      </div>
      <div className="service-list">
        {services.map((service, index) => (
          <article key={index} className={`service-item ${activeIndex === index ? 'active' : ''}`}>
            <div 
              className="service-header"
              onClick={() => toggleAccordion(index)}
            >
              <p>{service.title}</p>
              <button 
                className="accordion-toggle" 
                aria-label={service.ariaLabel}
                onClick={(e) => {
                  e.stopPropagation()
                  toggleAccordion(index)
                }}
              >
                {activeIndex === index ? '×' : '+'}
              </button>
            </div>
            <div className="service-content">
              <p>{service.description}</p>
              <Link href="#" className="service-button">
                Discover more <Image src="/assets/arrow.svg" alt="arrow" className="button-arrow" width={19} height={16} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

