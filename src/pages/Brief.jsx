import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Brief() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    topic: "Crisis Documentation Best Practices for Clinical Care Teams",
    audience:
      "Internal clinicians, nurses, and care-coordination staff working in high-acuity patient scenarios",
    learningGoal:
      "Enable care teams to document urgent clinical situations with speed, accuracy, and alignment—so patient care decisions are safe, timely, and audit-ready",
    supplementalDocs: null,
  });

  const [suggestedDocs, setSuggestedDocs] = useState([
    {
      id: 1,
      name: "Internal compliance checklist for crisis documentation",
      icon: "document",
      color: "blue",
    },
    {
      id: 2,
      name: "Example real crisis notes (redacted) that passed audit with 100% accuracy",
      icon: "check",
      color: "green",
    },
    {
      id: 3,
      name: "Structured flow of emergency escalations across 100-person distributed medical team",
      icon: "lightning",
      color: "purple",
    },
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, supplementalDocs: file.name }));
    }
  };

  const handleRemoveDoc = (id) => {
    setSuggestedDocs(suggestedDocs.filter((doc) => doc.id !== id));
  };

  const handleDocClick = (docName) => {
    alert(
      `Opening: ${docName}\n\n(This would open the document for review in a real implementation)`
    );
  };

  const handleGenerateDrafts = (e) => {
    e.preventDefault();
    localStorage.setItem("briefData", JSON.stringify(formData));
    navigate("/builder");
  };

  return (
    <div className="px-4 py-6">
      <div className="bg-white shadow rounded-lg p-6 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Brief</h2>

        <form onSubmit={handleGenerateDrafts} className="space-y-6">
          <div>
            <label
              htmlFor="topic"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Topic
            </label>
            <input
              type="text"
              id="topic"
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter course topic"
              required
            />
          </div>

          <div>
            <label
              htmlFor="audience"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Audience
            </label>
            <input
              type="text"
              id="audience"
              name="audience"
              value={formData.audience}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter target audience"
              required
            />
          </div>

          <div>
            <label
              htmlFor="learningGoal"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Learning Goal
            </label>
            <textarea
              id="learningGoal"
              name="learningGoal"
              value={formData.learningGoal}
              onChange={handleChange}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter learning goal"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Supplemental Doc/Notes (optional)
            </label>

            <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="space-y-2">
                {suggestedDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between group hover:bg-white p-2 rounded transition-colors"
                  >
                    <div className="flex items-center flex-1">
                      {doc.icon === "document" && (
                        <svg
                          className={`w-5 h-5 mr-2 text-${doc.color}-500 flex-shrink-0`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      )}
                      {doc.icon === "check" && (
                        <svg
                          className={`w-5 h-5 mr-2 text-${doc.color}-500 flex-shrink-0`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      )}
                      {doc.icon === "lightning" && (
                        <svg
                          className={`w-5 h-5 mr-2 text-${doc.color}-500 flex-shrink-0`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDocClick(doc.name)}
                        className="text-sm text-gray-600 hover:text-blue-600 underline text-left"
                      >
                        {doc.name}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveDoc(doc.id)}
                      className="ml-2 text-gray-400 hover:text-red-600 transition-colors"
                      title="Remove document"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-1 flex items-center">
              <label className="cursor-pointer bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
                <span>Upload</span>
                <input
                  type="file"
                  className="sr-only"
                  onChange={handleFileUpload}
                  accept=".pdf,.doc,.docx,.txt"
                />
              </label>
              {formData.supplementalDocs && (
                <span className="ml-3 text-sm text-gray-600">
                  {formData.supplementalDocs}
                </span>
              )}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Generate Drafts
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
