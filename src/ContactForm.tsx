import { useState, FormEvent } from "react";
import { Send, CheckCircle, Lock } from "lucide-react";

interface ContactFormProps {
  section: string;
  accentColor: string;
}

export default function ContactForm({
  section,
  accentColor,
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    comments: "",
    section: section,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPasswordBox, setShowPasswordBox] = useState(false);
  const [password, setPassword] = useState("");
  const [entries, setEntries] = useState<any[]>(
    JSON.parse(localStorage.getItem("contactEntries") || "[]")
  );

  const ADMIN_PASSWORD = "Parvathi@1977"; // 🔐 admin password

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newEntry = { ...formData, date: new Date().toLocaleString() };

    // Save to localStorage
    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);
    localStorage.setItem("contactEntries", JSON.stringify(updatedEntries));

    await new Promise((r) => setTimeout(r, 1000));
    setSubmitSuccess(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      comments: "",
      section: section,
    });

    // Show success message briefly before redirect
    setTimeout(() => {
      setSubmitSuccess(false);
      setIsSubmitting(false);

      // Navigate to AWS link
      window.location.href = "https://aws3.link/OeEVUw";
    }, 2000);
  };

  const handleAdminLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
    } else {
      alert("Incorrect password!");
    }
  };

  const clearEntries = () => {
    if (window.confirm("Delete all stored entries?")) {
      localStorage.removeItem("contactEntries");
      setEntries([]);
    }
  };

  return (
    <div className="mt-12">
      <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200">
        {!isAdmin ? (
          <>
            {/* --- Contact Form --- */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">
              Get in Touch
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Have questions? Fill out the form below and we’ll get back to you.
            </p>

            {submitSuccess ? (
              <div className="text-center py-8">
                <CheckCircle className={`w-16 h-16 mx-auto mb-4 ${accentColor}`} />
                <p className="text-xl font-semibold text-gray-900 mb-2">
                  Thank You!
                </p>
                <p className="text-gray-600">
                  Your submission has been securely stored.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    title="Enter a valid 10-digit phone number"
                  />
                </div>

                <div>
                  <label
                    htmlFor="comments"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Comments
                  </label>
                  <textarea
                    id="comments"
                    rows={4}
                    value={formData.comments}
                    onChange={(e) =>
                      setFormData({ ...formData, comments: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Tell us more about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-gradient-to-r ${
                    accentColor === "text-blue-600"
                      ? "from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                      : accentColor === "text-green-600"
                      ? "from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                      : "from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                  } text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 shadow-lg disabled:opacity-50`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {/* --- Admin Access Section --- */}
            <div className="mt-10 border-t pt-6 text-center">
              {!showPasswordBox ? (
                <button
                  onClick={() => setShowPasswordBox(true)}
                  className="flex items-center justify-center gap-2 mx-auto bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900"
                >
                  <Lock className="w-4 h-4" /> Admin Access
                </button>
              ) : (
                <div className="mt-4 flex flex-col sm:flex-row justify-center items-center gap-3">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="px-3 py-2 border border-gray-300 rounded-lg"
                  />
                  <button
                    onClick={handleAdminLogin}
                    className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900"
                  >
                    View Entries
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          // --- Admin View ---
          <div>
            <h2 className="text-2xl font-bold text-center mb-6">
              Stored Form Entries
            </h2>
            {entries.length === 0 ? (
              <p className="text-center text-gray-600">No entries found.</p>
            ) : (
              <div className="space-y-4">
                {entries.map((entry, index) => (
                  <div
                    key={index}
                    className="border border-gray-300 rounded-xl p-4 bg-gray-50"
                  >
                    <p><strong>Name:</strong> {entry.name}</p>
                    <p><strong>Email:</strong> {entry.email}</p>
                    <p><strong>Phone:</strong> {entry.phone}</p>
                    <p><strong>Comments:</strong> {entry.comments}</p>
                    <p className="text-sm text-gray-500">
                      Submitted on: {entry.date}
                    </p>
                  </div>
                ))}
              </div>
            )}
            <div className="text-center mt-6">
              <button
                onClick={clearEntries}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Clear All
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
