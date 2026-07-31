import React from "react";

export default function Contact() {
  return (
    <section className="bg-neutral-primary min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-14">
          <span className="font-[family-name:var(--font-poppins)] text-xs tracking-[0.3em] uppercase text-brand">
            Get In Touch
          </span>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-semibold mt-3 text-heading">
            Contact SkinVerse
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-body pt-2 leading-relaxed">
            We&apos;d love to hear from you. Whether you have questions about
            our products, need skincare guidance, or want to share your
            feedback, our team is here to help
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold mb-6 text-heading">
              Contact Information
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-lg text-heading">Address</h3>
                <p className="text-body mt-1">New Delhi, India</p>
              </div>
              <div>
                <h3 className="font-medium text-lg text-heading">Email</h3>
                <p className="text-body mt-1">support@SkinVerse.com</p>
              </div>
              <div>
                <h3 className="font-medium text-lg text-heading">
                  Phone Number
                </h3>
                <p className="text-body mt-1">+91 98XX5 4YX10</p>
              </div>
              <div>
                <h3 className="font-medium text-lg text-heading">
                  Working Hours
                </h3>
                <p className="text-body mt-1">
                  Monday - Saturday
                  <br />
                  10:00 AM - 7:00 PM
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden mt-2">
                <img
                  src="Productsimg/tempmapimg.png"
                  alt="SkinVerse Outlet Location"
                  className="w-full h-56 object-cover"
                />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold mb-6 text-heading">
              Send Us a Message
            </h2>
            <form className="space-y-5">
              <div>
                <label className="block mb-2 text-sm font-medium text-heading">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-default rounded-base px-4 py-3 text-heading bg-neutral-secondary-soft outline-none focus:border-brand focus:ring-2 focus:ring-brand transition-colors"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-heading">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-default rounded-base px-4 py-3 text-heading bg-neutral-secondary-soft outline-none focus:border-brand focus:ring-2 focus:ring-brand transition-colors"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-heading">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-default rounded-base px-4 py-3 text-heading bg-neutral-secondary-soft outline-none focus:border-brand focus:ring-2 focus:ring-brand transition-colors"
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-heading">
                  Message
                </label>
                <textarea
                  rows="10"
                  placeholder="Write your message..."
                  className="w-full border border-default rounded-base px-4 py-3 text-heading bg-neutral-secondary-soft outline-none focus:border-brand focus:ring-2 focus:ring-brand transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="font-[family-name:var(--font-poppins)] w-full bg-brand text-white text-sm font-medium tracking-widest uppercase py-3 rounded-full shadow-sm hover:bg-heading transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
