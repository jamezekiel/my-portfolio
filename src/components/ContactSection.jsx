import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  doc,
  updateDoc,
  increment,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { AdminControls } from "./AdminControls.jsx";

export function ContactSection() {
  // --- CONTACT FORM STATE (LEFT) ---
  const [formStatus, setFormStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  // --- LIVE COMMENTS & ADMIN STATE (RIGHT) ---
  const [comments, setComments] = useState([]);
  const [viewerName, setViewerName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Track which comments this browser already liked/disliked
  const [voted, setVoted] = useState(() => {
    const saved = localStorage.getItem("portfolio_votes");
    return saved ? JSON.parse(saved) : {};
  });

  // Listen to live comments in real time
  useEffect(() => {
    const q = query(collection(db, "comments"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const liveData = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));
      setComments(liveData);
    });
    return () => unsubscribe();
  }, []);

  // Save Contact Message directly to Firebase Firestore
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setFormStatus("Sending...");

    const formData = new FormData(e.target);

    try {
      await addDoc(collection(db, "messages"), {
        name: formData.get("name").trim(),
        email: formData.get("email").trim(),
        message: formData.get("message").trim(),
        createdAt: serverTimestamp(),
      });
      setFormStatus("Message sent! I'll check it soon.");
      e.target.reset();
    } catch (error) {
      console.error("Error sending message:", error);
      setFormStatus("Failed to send. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  // Post a Live Comment
  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!viewerName.trim() || !commentText.trim() || isPosting) return;

    setIsPosting(true);
    try {
      await addDoc(collection(db, "comments"), {
        name: viewerName.trim(),
        message: commentText.trim(),
        likes: 0,
        dislikes: 0,
        hidden: false,
        createdAt: serverTimestamp(),
      });
      setCommentText("");
    } catch (error) {
      console.error("Error posting comment:", error);
    } finally {
      setIsPosting(false);
    }
  };

  // Admin Only: Toggle Hide / Unhide on a Comment (Live for everyone)
  const handleToggleHide = async (commentId, currentHidden) => {
    if (!isAdmin) return;
    try {
      await updateDoc(doc(db, "comments", commentId), {
        hidden: !currentHidden,
      });
    } catch (error) {
      console.error("Error hiding/unhiding comment:", error);
    }
  };

  // Admin Only: Permanently Delete a Comment
  const handleDeleteComment = async (commentId) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, "comments", commentId));
    } catch (error) {
      console.error("Error deleting comment:", error);
    }
  };

  // Handle Live Like / Dislike
  const handleVote = async (commentId, type) => {
    const previousVote = voted[commentId];
    if (previousVote === type) return;

    const commentRef = doc(db, "comments", commentId);
    const updates = {};

    if (type === "like") {
      updates.likes = increment(1);
      if (previousVote === "dislike") updates.dislikes = increment(-1);
    } else {
      updates.dislikes = increment(1);
      if (previousVote === "like") updates.likes = increment(-1);
    }

    const updatedVotes = { ...voted, [commentId]: type };
    setVoted(updatedVotes);
    localStorage.setItem("portfolio_votes", JSON.stringify(updatedVotes));

    await updateDoc(commentRef, updates);
  };

  // Visitors only see unhidden comments; Admin sees all comments
  const visibleComments = isAdmin
    ? comments
    : comments.filter((item) => !item.hidden);
  return (
    <section
      id="Contact"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-10 md:py-24"
    >
      <h1 className="text-center font-['Gasoek_One'] text-4xl text-gray-200 sm:text-5xl md:text-6xl xl:text-8xl">
        CONTACT
      </h1>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* LEFT SIDE: CONTACT FORM */}
        <div className="flex flex-col justify-between rounded-3xl border-2 border-gray-800 bg-gray-900/40 p-5 font-['Inter_Tight'] backdrop-blur-md sm:p-8">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Send a Message
            </h2>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Have a project idea or want to collaborate? Reach out directly.
            </p>

            <form
              onSubmit={handleContactSubmit}
              className="mt-6 flex flex-col gap-4"
            >
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full min-w-0 rounded-xl border border-gray-800 bg-black/60 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="Your Email"
                className="w-full min-w-0 rounded-xl border border-gray-800 bg-black/60 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
              />

              <textarea
                name="message"
                rows="5"
                required
                placeholder="Write your message..."
                className="w-full min-w-0 resize-none rounded-xl border border-gray-800 bg-black/60 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
              ></textarea>

              <button
                type="submit"
                disabled={isSending}
                className="mt-2 w-full cursor-pointer rounded-full bg-white px-6 py-3 font-bold tracking-wider text-black transition active:scale-95 hover:bg-gray-200 disabled:opacity-50"
              >
                {isSending ? "SENDING..." : "SEND MESSAGE"}
              </button>

              {formStatus && (
                <p className="mt-2 text-center text-sm text-gray-300">
                  {formStatus}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* RIGHT SIDE: LIVE PUBLIC COMMENTS WITH ADMIN HIDE/UNHIDE & DELETE */}
        <div className="flex flex-col rounded-3xl border-2 border-gray-800 bg-gray-900/40 p-5 font-['Inter_Tight'] backdrop-blur-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Comments
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-2 rounded-full border border-gray-700 bg-black/50 px-3 py-1.5 text-xs text-gray-300">
                <span className="size-2 animate-pulse rounded-full bg-green-400"></span>
                {visibleComments.length} Comments
              </span>

              <AdminControls isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
            </div>
          </div>

          <p className="mt-2 text-sm text-gray-400 sm:text-base">
            Leave a comment below! Your feedback is valuable and helps me improve.
          </p>

          {/* Post Comment Form (Fixed for Mobile) */}
          <form onSubmit={handlePostComment} className="mt-5 flex flex-col gap-3">
            <input
              type="text"
              required
              maxLength={30}
              value={viewerName}
              onChange={(e) => setViewerName(e.target.value)}
              placeholder="Your Name"
              className="w-full min-w-0 rounded-xl border border-gray-800 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
            />

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                required
                maxLength={200}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="w-full min-w-0 flex-1 rounded-xl border border-gray-800 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
              />
              <button
                type="submit"
                disabled={isPosting}
                className="w-full shrink-0 cursor-pointer rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black transition active:scale-95 hover:bg-gray-200 disabled:opacity-50 sm:w-auto"
              >
                {isPosting ? "..." : "POST"}
              </button>
            </div>
          </form>
          {/* Live Scrollable Comment Feed */}
          <div className="mt-6 flex max-h-80 flex-col gap-3 overflow-y-auto pr-1">
            {visibleComments.length === 0 ? (
              <p className="py-8 text-center text-sm text-gray-500">
                No comments yet. Be the first to leave one!
              </p>
            ) : (
              visibleComments.map((item) => (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 transition sm:flex-row sm:items-start sm:gap-4 ${
                    item.hidden
                      ? "border-yellow-500/40 bg-black/30 opacity-60"
                      : "border-gray-800 bg-black/50"
                  }`}
                >
                  {/* Top / Left: Name, Hidden Badge (Admin only), & Message */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-white">{item.name}</p>
                      {isAdmin && item.hidden && (
                        <span className="rounded-full border border-yellow-500/50 bg-yellow-500/20 px-2 py-0.5 text-[10px] font-semibold text-yellow-300">
                          Hidden from public
                        </span>
                      )}
                    </div>
                    <p className="mt-1 wrap-break-word text-sm text-gray-300">
                      {item.message}
                    </p>
                  </div>

                  {/* Bottom / Right: Like, Dislike, and Admin Hide/Unhide + Delete */}
                  <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleVote(item.id, "like")}
                      aria-label="Like comment"
                      className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                        voted[item.id] === "like"
                          ? "border-white bg-white text-black"
                          : "border-gray-700 bg-gray-900 text-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-3.5"
                      >
                        <path d="M7 10v12" />
                        <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                      </svg>
                      <span>{item.likes || 0}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleVote(item.id, "dislike")}
                      aria-label="Dislike comment"
                      className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                        voted[item.id] === "dislike"
                          ? "border-white bg-white text-black"
                          : "border-gray-700 bg-gray-900 text-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-3.5"
                      >
                        <path d="M17 14V2" />
                        <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
                      </svg>
                      <span>{item.dislikes || 0}</span>
                    </button>

                    {/* ADMIN-ONLY HIDE / UNHIDE & DELETE BUTTONS */}
                    {isAdmin && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleToggleHide(item.id, item.hidden)}
                          className="cursor-pointer rounded-full border border-yellow-500/50 bg-yellow-500/20 px-3 py-1.5 text-xs font-bold text-yellow-300 transition active:scale-95 hover:bg-yellow-500 hover:text-black"
                        >
                          {item.hidden ? "Unhide" : "Hide"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteComment(item.id)}
                          className="cursor-pointer rounded-full border border-red-500/50 bg-red-500/20 px-3 py-1.5 text-xs font-bold text-red-400 transition active:scale-95 hover:bg-red-600 hover:text-white"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
