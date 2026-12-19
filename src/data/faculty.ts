import deepak from '../assets/images/team/deepak-singh.webp'
import shalini from '../assets/images/team/shalini-singh.webp'
import ishan from '../assets/images/team/ishan-gupta.webp'
import prem from '../assets/images/team/prem-kumar.webp'

/**
 * Team as shown on the existing homepage. Names, designations, photographs and
 * personal quotes are original. No qualifications or experience are added.
 * Garima Kulshreshtha's original photo is too small (114×99px) to use, so a
 * placeholder is shown until an approved photograph is supplied.
 */
export type Member = { name: string; role: string; photo?: string; quote?: string }

export const faculty: Member[] = [
  { name: 'Deepak Singh', role: 'Director', photo: deepak, quote: 'It’s never too late to start over. If you weren’t happy with yesterday, try something different today. Don’t stay stuck. Do better.' },
  { name: 'Shalini Singh', role: 'Coordinator', photo: shalini, quote: 'Education is having the courage and strength to walk on the path of truth, humility and hard work, which I am trying to follow.' },
  { name: 'Garima Kulshreshtha', role: 'Center Manager', quote: 'Perfection is not attainable, but if we chase perfection we can catch excellence.' },
  { name: 'CA Ishan Gupta', role: 'Faculty Member', photo: ishan },
  { name: 'Prem Kumar', role: 'Technical Executive', photo: prem, quote: 'Education is learning not only how to succeed in life, but also how to fail and stand up again.' },
]
