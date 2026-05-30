import SectionHeading from "../components/SectionHeading";
import ReviewCard from "../components/ReviewCard";
import { reviews } from "../data/reviews";

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Customer Reviews"
          title="What Clients Say About My Work"
          description="Real feedback from satisfied customers across Kerala."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <ReviewCard key={review.id} {...review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
