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
        createdAt: serverTimestamp(),
      });
      setCommentText("");
    } catch (error) {
      console.error("Error posting comment:", error);
    } finally {
      setIsPosting(false);
    }
  };

  // Admin Only: Delete a Live Comment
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

    return (
    <section
      id="Contact"
      className="mx-auto max-w-7xl px-6 py-16 sm:px-10 md:py-24"
    >
      <h1 className="text-center font-['Gasoek_One'] text-4xl text-gray-200 sm:text-5xl md:text-6xl xl:text-8xl">
        CONTACT
      </h1>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* LEFT SIDE: CONTACT FORM */}
        <div className="flex flex-col justify-between rounded-3xl border-2 border-gray-800 bg-gray-900/40 p-6 font-['Bricolage_Grotesque'] backdrop-blur-md sm:p-8">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Send a Message
            </h2>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Have a project idea or want to collaborate? Reach out directly.
            </p>

            <form onSubmit={handleContactSubmit} className="mt-6 flex flex-col gap-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="rounded-xl border border-gray-800 bg-black/60 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="Your Email"
                className="rounded-xl border border-gray-800 bg-black/60 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
              />

              <textarea
                name="message"
                rows="5"
                required
                placeholder="Write your message..."
                className="resize-none rounded-xl border border-gray-800 bg-black/60 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
              ></textarea>

              <button
                type="submit"
                disabled={isSending}
                className="mt-2 cursor-pointer rounded-full bg-white px-6 py-3 font-bold tracking-wider text-black transition active:scale-95 hover:bg-gray-200 disabled:opacity-50"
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

        {/* RIGHT SIDE: LIVE PUBLIC COMMENTS WITH MOBILE & DESKTOP ADMIN MODERATION */}
        <div className="flex flex-col rounded-3xl border-2 border-gray-800 bg-gray-900/40 p-6 font-['Bricolage_Grotesque'] backdrop-blur-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Live Wall
            </h2>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-2 rounded-full border border-gray-700 bg-black/50 px-3 py-1 text-xs text-gray-300">
                <span className="size-2 animate-pulse rounded-full bg-green-400"></span>
                {comments.length} Comments
              </span>
              <AdminControls isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
            </div>
          </div>

          <p className="mt-2 text-sm text-gray-400 sm:text-base">
            Leave a public note—no login needed, visible to everyone!
          </p>

          {/* Post Comment Form */}
          <form onSubmit={handlePostComment} className="mt-5 flex flex-col gap-3">
            <input
              type="text"
              required
              maxLength={30}
              value={viewerName}
              onChange={(e) => setViewerName(e.target.value)}
              placeholder="Your Name"
              className="rounded-xl border border-gray-800 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
            />

            <div className="flex gap-2">
              <input
                type="text"
                required
                maxLength={200}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 rounded-xl border border-gray-800 bg-black/60 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-gray-400"
              />
              <button
                type="submit"
                disabled={isPosting}
                className="cursor-pointer rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-black transition active:scale-95 hover:bg-gray-200 disabled:opacity-50"
              >
                {isPosting ? "..." : "POST"}
              </button>
            </div>
          </form>

          {/* Live Scrollable Comment Feed */}
          <div className="mt-6 flex max-h-80 flex-col gap-3 overflow-y-auto pr-1">
            {comments.length === 0 ? (
              <p className="py-8 text-center text-sm text-gray-500">
                No comments yet. Be the first to leave one!
              </p>
            ) : (
              comments.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-gray-800 bg-black/50 p-4 sm:flex-row sm:items-start sm:gap-4"
                >
                  {/* Top / Left: Name & Message */}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-white">{item.name}</p>
                    <p className="mt-1 wrap-break-word text-sm text-gray-300">
                      {item.message}
                    </p>
                  </div>

                  {/* Bottom / Right: Like, Dislike, and Admin-Only Delete Button */}
                  <div className="flex shrink-0 items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleVote(item.id, "like")}
                      className={`flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                        voted[item.id] === "like"
                          ? "border-white bg-white text-black"
                          : "border-gray-700 bg-gray-900 text-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <span>👍</span>
                      <span>{item.likes || 0}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleVote(item.id, "dislike")}
                      className={`flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                        voted[item.id] === "dislike"
                          ? "border-white bg-white text-black"
                          : "border-gray-700 bg-gray-900 text-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <span>👎</span>
                      <span>{item.dislikes || 0}</span>
                    </button>

                    {/* ONLY VISIBLE WHEN ADMIN IS UNLOCKED */}
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDeleteComment(item.id)}
                        title="Delete comment"
                        className="cursor-pointer rounded-full border border-red-500/50 bg-red-500/20 px-3 py-1.5 text-xs font-bold text-red-400 transition active:scale-95 hover:bg-red-600 hover:text-white"
                      >
                        Delete
                      </button>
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
