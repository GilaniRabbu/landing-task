import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  return (
    <div className="p-4 py-8 md:p-10 lg:p-30">
      <div className="container mx-auto">
        <h1 className="text-2xl md:text-[32px] lg:text-5xl font-bold text-center text-[#1B1743] mb-8 md:mb-10 lg:mb-30 leading-tight">
          Frequently asked questions
        </h1>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-1"
          className="space-y-4 md:space-y-5 lg:space-y-6"
        >
          <AccordionItem
            value="item-1"
            className="border-none md:px-10 lg:px-12 py-1"
          >
            <AccordionTrigger className="text-base md:text-xl lg:text-[28px] cursor-pointer font-semibold text-[#1B1743] hover:no-underline rounded-none">
              Do plumbers deal with heating?
            </AccordionTrigger>
            <AccordionContent className="text-sm lg:text-lg leading-relaxed pt-4 md:pt-5 lg:pt-6">
              Some of our local plumbers are also gas registered and experienced
              working on heating systems, bathrooms and kitchens.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-2"
            className="border-none md:px-10 lg:px-12 py-1"
          >
            <AccordionTrigger className="text-base md:text-xl lg:text-[28px] cursor-pointer pt-6 md:pt-7 lg:pt-8 font-semibold border-t border-[#D4DBE0] text-[#1B1743] hover:no-underline rounded-none">
              Do you charge a call out fee?
            </AccordionTrigger>
            <AccordionContent className="text-sm lg:text-lg leading-relaxed pt-4 md:pt-5 lg:pt-6">
              Contact us for details about our pricing structure and any
              applicable call out fees.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-3"
            className="border-none md:px-10 lg:px-12 py-1"
          >
            <AccordionTrigger className="text-base md:text-xl lg:text-[28px] cursor-pointer pt-6 md:pt-7 lg:pt-8 font-semibold border-t border-[#D4DBE0] text-[#1B1743] hover:no-underline rounded-none">
              How quickly can your company send out an engineer?
            </AccordionTrigger>
            <AccordionContent className="text-sm lg:text-lg leading-relaxed pt-4 md:pt-5 lg:pt-6">
              We strive to respond to all service requests as quickly as
              possible, often within the same day for urgent matters.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="item-4"
            className="border-none md:px-10 lg:px-12 py-1"
          >
            <AccordionTrigger className="text-base md:text-xl lg:text-[28px] cursor-pointer pt-6 md:pt-7 lg:pt-8 font-semibold border-t border-[#D4DBE0] text-[#1B1743] hover:no-underline rounded-none">
              What should I do if I get a water leak?
            </AccordionTrigger>
            <AccordionContent className="text-sm lg:text-lg leading-relaxed pt-4 md:pt-5 lg:pt-6">
              Turn off your main water supply immediately and contact us for
              emergency plumbing assistance.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
