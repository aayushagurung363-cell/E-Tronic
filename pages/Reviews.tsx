
import React, { useState } from 'react';
import { Review } from '../types';

const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([
    { id: '1', userName: 'Anjali Sharma', rating: 5, comment: 'Prakriti Paila helped me connect with a local composting group in Lalitpur. Now my entire apartment complex is waste-free!', date: '3 days ago' },
    { id: '2', userName: 'Ramesh Karki', rating: 4, comment: 'The AI assistant gave me some really specific advice on dealing with the smog in Kathmandu. Very practical and not preachy at all.', date: '1 week ago' },
    { id: '3', userName: 'Sunita Gurung', rating: 5, comment: 'Joined the tree planting event in Pokhara. It was well organized and fulfilling. Happy to see our city getting greener!', date: '2 weeks ago' }
  ]);

  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  return (
    <div className="max-w-4xl mx-auto px-6 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-slate-800">Citizen Voices</h2>
        <p className="text-slate-500 max-w-xl mx-auto">
          Honest stories from across Nepal. See how we're changing our relationship with nature, one conversation at a time.
        </p>
      </div>

      {/* Leave a Review */}
      <section className="bg-emerald-600 rounded-[2.5rem] p-8 md:p-12 text-white shadow-xl shadow-emerald-200">
        <div className="max-w-2xl mx-auto space-y-6">
          <h3 className="text-2xl font-bold text-center">How's your experience?</h3>
          <div className="flex justify-center space-x-2">
            {[1, 2, 3, 4, 5].map(star => (
              <button 
                key={star} 
                onClick={() => setNewReview({...newReview, rating: star})}
                className={`text-3xl transition-transform hover:scale-125 ${newReview.rating >= star ? 'text-yellow-400' : 'text-emerald-400'}`}
              >
                <i className="fas fa-star"></i>
              </button>
            ))}
          </div>
          <textarea 
            className="w-full bg-white/10 border border-white/20 rounded-2xl p-6 placeholder:text-emerald-100/50 focus:outline-none focus:ring-2 focus:ring-white/50 h-32 text-white"
            placeholder="Share your story or feedback..."
            value={newReview.comment}
            onChange={e => setNewReview({...newReview, comment: e.target.value})}
          ></textarea>
          <button 
            onClick={() => {
              if (!newReview.comment) return;
              setReviews([{
                id: Date.now().toString(),
                userName: 'Anonymous Nepali',
                rating: newReview.rating,
                comment: newReview.comment,
                date: 'Just now'
              }, ...reviews]);
              setNewReview({rating: 5, comment: ''});
            }}
            className="w-full bg-white text-emerald-600 font-black py-4 rounded-xl text-lg hover:bg-emerald-50 transition-all"
          >
            Post My Review
          </button>
        </div>
      </section>

      {/* Review List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviews.map(review => (
          <div key={review.id} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-slate-800">{review.userName}</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{review.date}</p>
              </div>
              <div className="flex text-yellow-400 text-xs">
                {Array.from({length: review.rating}).map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed italic">"{review.comment}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
