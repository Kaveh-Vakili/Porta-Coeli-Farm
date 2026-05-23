import fs from 'fs/promises'
import path from 'path'
import { getPlaiceholder } from 'plaiceholder'
import { Nav }     from '@/components/Nav'
import { Hero }    from '@/components/Hero'
import { Intro }   from '@/components/Intro'
import { About }   from '@/components/About'
import { Foals }     from '@/components/Foals'
import { Yearlings } from '@/components/Yearlings'
import { Racing }    from '@/components/Racing'
import { Gallery } from '@/components/Gallery'
import { Contact } from '@/components/Contact'
import { Footer }  from '@/components/Footer'

async function blur(imgPath: string): Promise<string> {
  const file = await fs.readFile(path.join(process.cwd(), 'public', imgPath))
  const { base64 } = await getPlaiceholder(file)
  return base64
}

export default async function Home() {
  const [heroBlur, aboutBlur, f1, f2, f3, f4] = await Promise.all([
    blur('images/hero-herd.jpg'),
    blur('images/mare-foal.jpg'),
    blur('images/foal-newborn.jpg'),
    blur('images/foal-stall.jpg'),
    blur('images/foal-grey-mare.jpg'),
    blur('images/foal-pasture.jpg'),
  ])

  return (
    <>
      <Nav />
      <Hero  blurDataURL={heroBlur} />
      <Intro />
      <About blurDataURL={aboutBlur} />
      <Foals blurDataURLs={[f1, f2, f3, f4]} />
      <Yearlings />
      <Racing />
      <Gallery />
      <Contact />
      <Footer />
    </>
  )
}
