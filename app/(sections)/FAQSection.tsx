import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import React from 'react'

function FAQSection() {
  return (
    <section className="py-32 px-6" id='faq'>
      <div className="mx-auto max-w-3xl">

        <h2 className="text-center text-4xl font-bold text-white">
          Frequently Asked Questions
        </h2>

        <div className="mt-16">

          <Accordion type="single" collapsible className='text-white'>

            <AccordionItem value="item-1">
              <AccordionTrigger>
                Does this work with VSCode?
              </AccordionTrigger>
              <AccordionContent className='text-white/70'>
                Yes. Our AI integrates seamlessly with VSCode and other modern editors.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>
                Can it analyze private repositories?
              </AccordionTrigger>
              <AccordionContent>
                Absolutely. Your code remains secure and private.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>
                What languages are supported?
              </AccordionTrigger>
              <AccordionContent>
                JavaScript, TypeScript, Python, Go, Rust and many more.
              </AccordionContent>
            </AccordionItem>

          </Accordion>

        </div>
      </div>
    </section>
  )
}

export default FAQSection