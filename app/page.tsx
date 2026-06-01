"use client"

import { AnimatePresence, motion, Variants } from 'motion/react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
const array: { imgUrl: string, about: string, nameOfTheAuthor: string }[] = [{
  imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzgENA2k-8YzsFJa7kPYEErdZ493IzRjCbRqhajByFDy0aifcxR19NfBWCw9Pgrhshnpu7trkxGcee6jV3wNachkJo0ku8zCeZbOxdhK73&s=10',
  nameOfTheAuthor: 'Melanie Lynskey', about: `Melanie Jayne Lynskey is a New Zealand actress. Known for her portrayals of complex women and her command of American accents, she works predominantly in independent films and television. She is the recipient of numerous accolades, including three Critics' Choice Awards and nominations for three Primetime Emmy Awards.`

},
{ about: 'Angus Turner Jones is an American former actor. Jones made his film debut in Simpatico at the age of six and followed with roles in the films See Spot Run, The Rookie and Bringing Down the House.', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbK-aCyltNdAdZhq5KpcPt40vupEPOTJJHofBZXjMQH8P-wchTdo7I8HSSeqTUZcaq14YYKuYVDCtgosIMycMuYW2MfyGzfk44RI8-Z1lnEw&s=10', nameOfTheAuthor: 'Angus T. Jones' },
{ about: `Holland Taylor is an American actress. She won the 1999 Primetime Emmy Award for Outstanding Supporting Actress in a Drama Series for her role as Judge Roberta Kittleson on ABC's The Practice and she received four Primetime Emmy Award nominations for her role as Evelyn Harper on Two`, imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTubV2yB7lraoR3e8DlnRDbZapXrBNZISmkGbJEXXTQk8un6zszyhdafORFufG4N0i3Kp2I470mRWULFGvcejGUt9CdbU1Jm_fXe6Qa2iZb&s=10', nameOfTheAuthor: 'Holland Taylor' },
{ about: '  Marin Hinkle is an American actress. Among many television and movie roles, she is best known for playing Judy Brooks in the ABC television drama Once and Again, Judith Harper-Melnick in the CBS sitcom Two and a Half Men, and Rose Weissman in the Amazon Prime Video comedy-drama series The Marvelous Mrs. Maisel.', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-atFKxBAGZ-6GPBi7e2Fbg2GXcVK8eNCyB_dSVPPHxTLdZMbItC3E5VET8YOnKcOrrWsGQow8Pp2UEADlkP3Yow-ZeyJkjMya-GXdYnMUUQ&s=10', nameOfTheAuthor: 'Marin Hinkle' },


]
export default function Input() {
  const [activeIndex, setActiveIndex] = useState(0)
  useEffect(() => {
    console.log(2)
    const interv1 = setInterval(() => {
      setActiveIndex((prev) => { return (prev + 1) % array.length })
    }, 6000);
    return () => { clearInterval(interv1) }
  }, [])

  return (
    <motion.section className={`min-h-screen overflow-hidden
     flex justify-center items-center bg-sky-600`}>
      <AnimatePresence mode={'popLayout'}>
        <motion.div
          key={activeIndex}
          exit={{ transition: { duration: 3, ease: 'linear' }, x: '-100vw', }}
          initial={{ x: '100vw' }} animate={{ x: 0, transition: { duration: 3, ease: 'linear' } }}
          className={`bg-gray-700 cursor-pointer rounded-2xl box
            flex justify-center flex-col max-[750px]:w-100 max-[440px]:w-80 relative min-h-100 w-170 p-4`}>
          <div className={`absolute left-1/2 p-1 bg-gray-700 -translate-x-1/2 top-0 -translate-y-1/2 rounded-full overflow-hidden `}><Image alt={'image '} width={300} height={300}
            className={`w-30 object-cover h-auto rounded-full`}
            src={array[activeIndex].imgUrl} />
          </div>

          <p className={`max-[500px]:text-sm`}>{array[activeIndex].about}</p>
          <h3 className={`text-3xl relative max-[500px]:text-2xl top-4 text-sky-600 font-black `}>{array[activeIndex].nameOfTheAuthor}</h3>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  )
}
