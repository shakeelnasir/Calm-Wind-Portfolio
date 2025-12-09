import { ContactForm } from "@/components/ContactForm";

export function GetQuote() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Request a Quote</h1>
            <p className="text-gray-500 text-lg">
              Tell us about your project requirements and we'll provide you with a customized proposal.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
