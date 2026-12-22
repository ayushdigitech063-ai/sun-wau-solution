import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";
import { ContactForm } from "@/components/contact-sections/ContactForm";
import { companyInfo } from "@/data/company";

export const metadata = {
  title: "Contact Us",
  description: `Get in touch with ${companyInfo.name} in Ahmedabad for housekeeping and facility management services.`,
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Book an appointment or request a customized housekeeping and facility management quote."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-background py-16 lg:py-24">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-5 rounded-3xl border border-border bg-white p-6 shadow-md sm:p-8">
                <h2 className="text-xl font-extrabold text-navy">
                  Contact Information
                </h2>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-green text-primary">
                      <PhoneIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-navy">Phone Numbers</p>
                      <a
                        href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                        className="block text-muted-foreground hover:text-primary"
                      >
                        {companyInfo.phone}
                      </a>
                      <a
                        href={`tel:${companyInfo.secondaryPhone.replace(/\s+/g, "")}`}
                        className="block text-muted-foreground hover:text-primary"
                      >
                        {companyInfo.secondaryPhone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-green text-primary">
                      <MailIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-navy">Email Address</p>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="text-muted-foreground hover:text-primary"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-green text-primary">
                      <MapPinIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-navy">Office Address</p>
                      <p className="text-muted-foreground">{companyInfo.address}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-green text-primary">
                      <ClockIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-navy">Business Hours</p>
                      <p className="text-muted-foreground">{companyInfo.hours}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-md">
                <iframe
                  title="Sunway Solution Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.18353869785!2d72.5475439!3d23.053731799999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e850564992e9b%3A0x152f2de38ae4f9f3!2sSUNWAY%20SOLUTION%20-%20Housekeeping%20%26%20Facility%20Management!5e0!3m2!1sen!2sin!4v1797929656674!5m2!1sen!2sin"
                  className="h-64 w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
