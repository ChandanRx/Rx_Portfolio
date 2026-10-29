'use client'

import { RiYoutubeFill, RiGithubFill, RiFacebookFill, RiLinkedinFill, RiInstagramFill } from 'react-icons/ri'
import Link from 'next/link'

const icons = [
  {
    path: 'https://www.linkedin.com/in/chandan-pargi-459272187',
    name: <RiLinkedinFill />,
    label: 'LinkedIn'
  },
  {
    path: 'https://github.com/ChandanRx',
    name: <RiGithubFill />,
    label: 'GitHub'
  },
  {
    path: 'https://instagram.com',
    name: <RiInstagramFill />,
    label: 'Instagram'
  },
]

const Socials = ({ containerStyles, iconStyles }) => {
  return (
    <div className={`${containerStyles}`}>
      {icons.map((icon, index) => {
        return (
          <Link
            href={icon.path}
            key={index}
            target={icon.path.startsWith('http') ? '_blank' : '_self'}
            rel="noopener noreferrer"
            aria-label={icon.label}
          >
            <div className={`${iconStyles}`}>
              {icon.name}
            </div>
          </Link>
        )
      })}
    </div>
  )
}

export default Socials