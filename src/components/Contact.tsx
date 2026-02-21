import { useState, type ChangeEvent, type FormEvent } from "react";
import { Calendar, Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import Caller_image from "../assets/homepage/caller_image.png";


export function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    quantityRequired: "",
    businessType: "Retailer",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSuccessMessage("We've received your message. Our team will reach out soon!");
      setFormData({
        fullName: "",
        phoneNumber: "",
        email: "",
        quantityRequired: "",
        businessType: "Retailer",
        message: "",
      });
    } catch (submitError) {
      console.error(submitError);
      setError("Error submitting form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="bg-[#fffdf8] pt-[120px] pb-16 px-6 md:px-10">
        <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10">
          <div className="bg-white rounded-3xl p-6 md:p-10 border border-[#f0e6d8] shadow-[0_18px_50px_rgba(78,47,27,0.08)]">
            <h1 className="font-['Lexend'] text-[#4e2f1b] text-3xl md:text-5xl mb-4">
              Contact FoxBowl
            </h1>
            <p className="font-['Golos_Text'] text-[#80624a] text-base md:text-lg leading-relaxed mb-8">
              Share your requirement and our team will connect with you for
              pricing, availability, and delivery support.
            </p>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block text-[#4e2f1b] font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#d8c9b6] bg-[#fffdfa] px-4 py-3 outline-none focus:border-[#dd6b26] focus:ring-2 focus:ring-[#dd6b26]/20"
                  required
                />
              </div>

              <div>
                <label className="block text-[#4e2f1b] font-medium mb-2">
                  Phone Number (Important)
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border-2 border-[#dd6b26] bg-[#fffdfa] px-4 py-3 outline-none focus:ring-2 focus:ring-[#dd6b26]/30"
                  required
                />
              </div>

              <div>
                <label className="block text-[#4e2f1b] font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className="w-full rounded-xl border border-[#d8c9b6] bg-[#fffdfa] px-4 py-3 outline-none focus:border-[#dd6b26] focus:ring-2 focus:ring-[#dd6b26]/20"
                  required
                />
              </div>

              <div>
                <label className="block text-[#4e2f1b] font-medium mb-2">Quantity Required</label>
                <input
                  type="text"
                  name="quantityRequired"
                  value={formData.quantityRequired}
                  onChange={handleChange}
                  placeholder="Example: 200 packs"
                  className="w-full rounded-xl border border-[#d8c9b6] bg-[#fffdfa] px-4 py-3 outline-none focus:border-[#dd6b26] focus:ring-2 focus:ring-[#dd6b26]/20"
                />
              </div>

              <div>
                <label className="block text-[#4e2f1b] font-medium mb-2">Business Type</label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#d8c9b6] bg-[#fffdfa] px-4 py-3 outline-none focus:border-[#dd6b26] focus:ring-2 focus:ring-[#dd6b26]/20"
                >
                  <option>Retailer</option>
                  <option>Distributor</option>
                  <option>Personal Use</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-[#4e2f1b] font-medium mb-2">Message</label>
                <textarea
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us your requirement..."
                  className="w-full rounded-xl border border-[#d8c9b6] bg-[#fffdfa] px-4 py-3 outline-none resize-none focus:border-[#dd6b26] focus:ring-2 focus:ring-[#dd6b26]/20"
                />
              </div>

              {error ? (
                <div className="md:col-span-2 text-red-600 font-medium">{error}</div>
              ) : null}

              {successMessage ? (
                <div className="md:col-span-2 text-green-700 font-medium">{successMessage}</div>
              ) : null}

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#dd6b26] hover:bg-[#c45b1d] text-[#fff4e9] font-semibold px-8 py-3 rounded-full transition-colors"
                >
                  {loading ? "Submitting..." : "Submit Inquiry"}
                </button>
              </div>
            </form>
          </div>

          <aside className="space-y-6">
            <div className="bg-[#4e2f1b] rounded-3xl p-7 md:p-8 text-[#f7e8d6]">
              <h2 className="font-['Lexend'] text-2xl mb-5">Contact Details</h2>
              <div className="space-y-5 font-['Golos_Text']">
                <div className="flex items-start gap-3">
                  <span className="bg-[#dd6b26] p-2 rounded-lg mt-0.5">
                    <Phone size={18} />
                  </span>
                  <p>+91 6356364600</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-[#dd6b26] p-2 rounded-lg mt-0.5">
                    <Mail size={18} />
                  </span>
                  <p>foxbowlexport@gmail.com</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-[#dd6b26] p-2 rounded-lg mt-0.5">
                    <MapPin size={18} />
                  </span>
                  <p>SURAT,GUJarat-395006, India</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-[#dd6b26] p-2 rounded-lg mt-0.5">
                    <Calendar size={18} />
                  </span>
                  <p>Open 8am-5pm IST <br />MON-FRI</p>
                </div>
              </div>

              {/* <img
                src={contactImage}
                alt="FoxBowl contact visual"
                className="w-full h-44 object-cover rounded-2xl mt-7"
              /> */}
            </div>
              <img
                      src={Caller_image}
                      alt="caller.name"
                      className="rounded-2xl"
                    />
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}
