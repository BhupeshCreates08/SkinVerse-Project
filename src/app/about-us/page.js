import React from "react";

export default function AboutUs() {
  return (
    <div className="pt-24">
      <div className="px-4 md:px-8 lg:px-12">
        <div className="relative h-[420px] md:h-[550px] w-full rounded-[2.5rem] overflow-hidden max-w-6xl mx-auto">
          <img
            src="/Productsimg/Aboutusimg.png"
            alt=" SkinVerse Img"
            width={1600}
            height={900}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/10 to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-start p-8 md:p-14 max-w-md">
            <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-semibold text-white leading-tight drop-shadow-lg">
              About SkinVerse
            </h1>
          </div>
        </div>
      </div>

      <div className="bg-neutral-primary">
        <div className="max-w-3xl mx-auto px-6 md:px-8 py-16 md:py-20">
          <div className="text-body leading-8 text-base md:text-lg space-y-6">
            <p>
              At SkinVerse, we believe that skincare is more than a daily
              routine — it is a commitment to self-care, confidence, and
              long-term skin health. Our mission is to provide thoughtfully
              crafted skincare solutions that help individuals achieve healthy,
              radiant, and balanced skin through products inspired by nature and
              supported by modern skincare knowledge.
            </p>
            <br />
            <p>
              Founded with a passion for quality and authenticity, SkinVerse was
              created to bridge the gap between effective skincare and clean,
              reliable ingredients. We understand that every individual&apos;s
              skin is unique, which is why we focus on developing products that
              are gentle, nourishing, and suitable for a wide range of skin
              types and concerns. From daily hydration and nourishment to
              targeted care, our collection is designed to support your skin at
              every stage of its journey.
            </p>
            <br />
            <p>
              Our philosophy centers on simplicity, transparency, and
              consistency. We carefully select ingredients known for their
              beneficial properties and combine them into formulations that
              deliver comfort, hydration, and visible results. Every product is
              developed with attention to quality, ensuring that what reaches
              your skincare shelf meets the standards we set for ourselves and
              our customers.
            </p>
            <br />
            <p>
              At SkinVerse, we recognize that healthy skin begins with proper
              care and trust. That&apos;s why we prioritize ingredient
              integrity, product safety, and customer satisfaction in everything
              we do. We continually strive to create skincare experiences that
              not only improve the appearance of the skin but also help our
              customers feel confident and comfortable in their own skin.
            </p>
            <br />
            <p>
              Our range includes herbal serums, nourishing creams, moisturizing
              essentials, and botanical oils that work together to support a
              balanced skincare routine. Each product is designed to complement
              the skin&apos;s natural processes, helping to maintain hydration,
              enhance softness, and promote a healthy-looking glow.
            </p>
            <br />
            <p>
              Beyond products, SkinVerse is built on a commitment to education
              and empowerment. We want our customers to make informed decisions
              about their skincare routines and understand the importance of
              consistent care. Through trusted information, thoughtful product
              development, and ongoing innovation, we aim to become a dependable
              partner in your skincare journey.
            </p>
            <br />
            <p>
              As we continue to grow, our dedication remains unchanged: to
              create skincare solutions that combine quality, care, and
              reliability. Every formula we develop reflects our belief that
              skincare should be both effective and enjoyable, helping people
              embrace their natural beauty with confidence.
            </p>
            <br />
            <p>
              Thank you for choosing SkinVerse. We are honored to be a part of
              your skincare journey and remain committed to helping you discover
              products that nurture, protect, and celebrate your skin every day.
              Together, we are building a future where healthy, glowing skin is
              supported by trust, transparency, and care.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
