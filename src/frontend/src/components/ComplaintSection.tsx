import { useState } from "react";

const issueTypes = [
  "Road Damage",
  "Water Leakage",
  "Garbage Issue",
  "Streetlight Not Working",
];

export default function ComplaintSection() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    issue: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [complaintId, setComplaintId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `GP-2024-${Math.floor(1000 + Math.random() * 9000)}`;
    setComplaintId(id);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: "", mobile: "", issue: "" });
    setSubmitted(false);
    setComplaintId("");
  };

  return (
    <section id="complaint" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-saffron font-semibold text-sm uppercase tracking-widest mb-2">
            We Listen
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800">
            Register Your Complaint
          </h2>
          <div className="w-20 h-1 bg-saffron mx-auto mt-3 rounded-full" />
          <p className="text-gray-500 mt-3">
            Your issues will be addressed within 7 working days
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-card p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="complaint-name"
                    className="block text-sm font-semibold text-gray-700 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="complaint-name"
                    data-ocid="complaint.name_input"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-saffron focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="complaint-mobile"
                    className="block text-sm font-semibold text-gray-700 mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="complaint-mobile"
                    data-ocid="complaint.mobile_input"
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) =>
                      setForm({ ...form, mobile: e.target.value })
                    }
                    placeholder="Enter 10-digit mobile number"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-saffron focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="complaint-issue"
                    className="block text-sm font-semibold text-gray-700 mb-1.5"
                  >
                    Issue Type *
                  </label>
                  <select
                    id="complaint-issue"
                    data-ocid="complaint.issue_select"
                    required
                    value={form.issue}
                    onChange={(e) =>
                      setForm({ ...form, issue: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-saffron focus:border-transparent bg-white"
                  >
                    <option value="">Select issue type</option>
                    {issueTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Upload Photo (Optional)
                  </p>
                  <button
                    type="button"
                    data-ocid="complaint.upload_button"
                    className="w-full border-2 border-dashed border-gray-300 hover:border-saffron rounded-lg px-4 py-4 text-sm text-gray-500 hover:text-saffron transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <i className="fas fa-camera text-lg" />
                    Click to upload photo of the issue
                  </button>
                </div>

                <button
                  type="submit"
                  data-ocid="complaint.submit_button"
                  className="w-full bg-gov-green hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <i className="fas fa-paper-plane" />
                  Submit Complaint
                </button>
              </div>
            </form>
          ) : (
            <div
              data-ocid="complaint.success_state"
              className="bg-white rounded-2xl shadow-card p-10 text-center"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <i className="fas fa-check-circle text-gov-green text-4xl" />
              </div>
              <h3 className="font-display text-2xl font-bold text-gray-800 mb-2">
                Complaint Submitted!
              </h3>
              <p className="text-gray-500 mb-4">
                Your complaint has been registered successfully.
              </p>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-600">Your Complaint ID</p>
                <p className="font-display font-bold text-2xl text-gov-green">
                  {complaintId}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Save this ID to track your complaint status
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="bg-saffron hover:bg-orange-500 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
              >
                Submit Another Complaint
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
