import Image from 'next/image'
import Link from 'next/link'

export default function Feature() {
  return (
    <section className="feature">
      <div className="feature-image">
        <Image 
          src="/assets/images/feature.jpg" 
          alt="Rugged coastline with turquoise water"
          width={522}
          height={400}
          style={{ maxWidth: '522px', width: '100%', height: 'auto' }}
        />
      </div>
      <div className="feature-copy">
        <p className="feature-eyebrow">Unrivalled expertise</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam semper interdum lacinia.
          Vestibulum pretium ante ut ligula fermentum rhoncus eget id neque. Pellentesque sit
          amet lacus convallis maximus in id felis. Suspendisse potenti. Donec et erat eget nulla
          dapibus bibendum. Cras feugiat condimentum enim dignissim varius. Integer tincidunt
          condimentum odio et tristique.
        </p>
        <Link className="link-button" href="#">
          More about us <Image src="/assets/arrow.svg" alt="arrow" className="button-arrow" width={19} height={16} />
        </Link>
      </div>
    </section>
  )
}

