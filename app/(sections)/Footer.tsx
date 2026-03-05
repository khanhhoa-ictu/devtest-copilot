import { Github, Twitter } from 'lucide-react'
import React from 'react'
import FooterColumn from '../components/FooterColumn'

function Footer() {
  return (
    <footer className="border-t border-white/10 py-16 px-6">
      <div className="mx-auto max-w-7xl">

        {/* Top Grid */}
        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              AI Copilot
            </h3>

            <p className="mt-4 text-sm text-white/60 leading-relaxed">
              Build faster with AI-powered development tools designed
              for modern engineering teams.
            </p>

            {/* Social */}
            <div className="mt-6 flex gap-4">

              <a
                href="#"
                className="text-white/60 hover:text-white transition"
              >
                <Twitter size={18}/>
              </a>

              <a
                href="#"
                className="text-white/60 hover:text-white transition"
              >
                <Github size={18}/>
              </a>

            </div>
          </div>

          {/* Product */}
          <FooterColumn
            title="Product"
            links={[
              "Features",
              "Pricing",
              "Integrations",
              "Roadmap"
            ]}
          />

          {/* Resources */}
          <FooterColumn
            title="Resources"
            links={[
              "Documentation",
              "API",
              "Guides",
              "Support"
            ]}
          />

          {/* Company */}
          <FooterColumn
            title="Company"
            links={[
              "About",
              "Blog",
              "Careers",
              "Contact"
            ]}
          />

        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-white/60">
            © 2025 AI Copilot. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-white/60">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer