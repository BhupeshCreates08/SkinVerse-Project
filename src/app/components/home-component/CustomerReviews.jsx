import React from "react";

const reviews = [
  {
    name: "Badmash Billi",
    role: "Verified Buyer",
    rating: 5,
    image: "https://i.pinimg.com/736x/25/b6/04/25b604a3593661ffbdca55b5b0b3a738.jpg",
    text: "Meowww Meowwww"
  },
  {
    name: "Doggesh Pardhan",
    role: "Verified Buyer",
    rating: 5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR38nU7M1TphpK2TGRIgsa-m_Ql0EVeVZYQROKMz5s2gNsTA8i1tEg3Msd1&s=10",
    text: "Bhau Bhau Bhau",
  },
  {
    name: "Chicken Diver",
    role: "Verified Buyer",
    rating: 4,
    image: "https://media.tenor.com/QBlEGlD1DhsAAAAe/chicken-flying.png",
    text: "Puckk Puckk Kudkdukooo",
  },

];

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-brand" : "text-neutral-tertiary"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 0 0-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.538 1.118l-3.367-2.447a1 1 0 0 0-1.176 0l-3.367 2.447c-.783.57-1.838-.196-1.538-1.118l1.287-3.957a1 1 0 0 0-.363-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.958Z" />
        </svg>
      ))}
    </div>
  );
}

export default function CustomerReviews() {
  return (
    <section className="bg-neutral-primary py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-semibold mt-3 text-heading pb-5">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <StarRating rating={review.rating} />
              <p className="text-body mt-4 leading-relaxed">{review.text}</p>
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-default">
                <div className="w-10 h-10 rounded-full bg-neutral-tertiary overflow-hidden">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-heading font-medium text-sm">
                    {review.name}
                  </p>
                  <p className="text-body text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
