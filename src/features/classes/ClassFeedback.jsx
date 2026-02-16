import  { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuthContext from '../../hooks/useAuthContext';
import useFetchFeedbacks from '../../hooks/useFetchFeedbacks';
import AlertSuccess from '../../components/AlertSuccess';
import AlertError from '../../components/AlertError';

const FeedbackSection = ({ classId, onClose }) => {
    const { user } = useAuthContext();
    const { feedbacks, loading, refreshFeedbacks, addFeedback, updateFeedback, deleteFeedback } = useFetchFeedbacks(classId);
    const [submitting, setSubmitting] = useState(false);

    // Form State
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [editingId, setEditingId] = useState(null);

    // Alerts
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccessMsg('');
        setErrorMsg('');
        setSubmitting(true);

        try {
            if (editingId) {
                await updateFeedback(editingId, { rating, comment });
                setSuccessMsg("Feedback updated!");
                setEditingId(null);
            } else {
                await addFeedback({ fitness_class: classId, rating, comment });
                setSuccessMsg("Thank you for your feedback!");
            }

            setRating(5);
            setComment("");
            refreshFeedbacks();

            setTimeout(() => setSuccessMsg(''), 3000);

        } catch (err) {
            console.error("Submission failed", err);
            if (err.response?.status === 400) {
                setErrorMsg(err.response?.data?.non_field_errors?.[0] || "Already reviewed or invalid data.");
            } else {
                setErrorMsg("Failed to submit feedback. Make sure you attended this class.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    const handleEdit = (fb) => {
        setRating(fb.rating);
        setComment(fb.comment);
        setEditingId(fb.id);
        setErrorMsg('');
        setSuccessMsg('');
        document.getElementById('feedback-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this review?")) return;

        try {
            await deleteFeedback(id);
            setSuccessMsg("Review deleted.");
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch (err) {
            setErrorMsg("Could not delete review.");
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl animate-fade-in-up">

                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <h2 className="text-2xl font-bold text-gray-900 font-heading uppercase">Class Reviews</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-red-500 text-2xl font-bold">&times;</button>
                </div>

                <div className="p-6">
                    {successMsg && <AlertSuccess message={successMsg} onClose={() => setSuccessMsg('')} />}
                    {errorMsg && <AlertError message={errorMsg} onClose={() => setErrorMsg('')} />}

                    {/* Feedback List */}
                    <div className="space-y-6 mb-8">
                        {loading ? (
                            <p className="text-center text-gray-500">Loading reviews...</p>
                        ) : feedbacks.length === 0 ? (
                            <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                                <p className="text-gray-500">No reviews yet. Be the first!</p>
                            </div>
                        ) : (
                            feedbacks.map((fb) => (
                                <div key={fb.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100 relative group">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                                                <img
                                                    src={fb.member_image || `https://ui-avatars.com/api/?name=${fb.member_name || 'Member'}`}
                                                    alt={fb.member_name || "Member"}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm text-gray-900">{fb.member_name || "Gym Member"}</p>
                                                <div className="flex text-yellow-400 text-xs">
                                                    {[...Array(5)].map((_, i) => (
                                                        <span key={i}>{i < fb.rating ? '★' : '☆'}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <span className="text-xs text-gray-400">{new Date(fb.date).toLocaleDateString()}</span>
                                    </div>
                                    <p className="text-gray-600 text-sm ml-10">{fb.comment}</p>

                                    {/* Action Buttons (Only for Owner) */}
                                    {user && fb.member === user.id && (
                                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                                            <button onClick={() => handleEdit(fb)} className="text-blue-600 hover:text-blue-800 text-xs font-bold uppercase">Edit</button>
                                            <button onClick={() => handleDelete(fb.id)} className="text-red-600 hover:text-red-800 text-xs font-bold uppercase">Delete</button>
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>

                    {/* Feedback Form */}
                    {user ? (
                        <form id="feedback-form" onSubmit={handleSubmit} className="bg-white border-t border-gray-100 pt-6">
                            <h3 className="font-bold text-gray-900 mb-4">{editingId ? 'Edit Your Review' : 'Write a Review'}</h3>
                            <div className="mb-4">
                                <label className="block text-sm font-bold text-gray-700 mb-1">Rating</label>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            type="button"
                                            key={star}
                                            onClick={() => setRating(star)}
                                            className={`text-2xl transition ${star <= rating ? 'text-yellow-400 scale-110' : 'text-gray-300 hover:text-yellow-200'}`}
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-bold text-gray-700 mb-1">Comment</label>
                                <textarea
                                    className="w-full border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-50 h-24 resize-none"
                                    placeholder="Share your experience..."
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    required
                                ></textarea>
                            </div>
                            <div className="flex justify-end gap-3">
                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={() => { setEditingId(null); setRating(5); setComment(""); }}
                                        className="text-gray-500 font-bold hover:text-gray-800"
                                    >
                                        Cancel
                                    </button>
                                )}
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition shadow-lg disabled:opacity-50 uppercase tracking-wide"
                                >
                                    {submitting ? 'Submitting...' : (editingId ? 'Update Review' : 'Post Review')}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className="text-center bg-blue-50 p-4 rounded-xl border border-blue-100">
                            <p className="text-blue-800 font-medium mb-2">Please log in to leave a review.</p>
                            <Link to="/login" className="text-red-600 font-bold hover:underline">Log In Here</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FeedbackSection;
