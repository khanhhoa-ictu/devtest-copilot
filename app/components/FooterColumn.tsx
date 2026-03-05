import React from 'react'

function FooterColumn({ title, links }: {
  title: string
  links: string[]
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-white">
        {title}
      </h4>

      <ul className="mt-4 space-y-3">

        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-sm text-white/60 hover:text-white transition"
            >
              {link}
            </a>
          </li>
        ))}

      </ul>
    </div>
  )
}

export default FooterColumn