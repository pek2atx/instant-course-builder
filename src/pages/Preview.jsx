import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Preview() {
  const navigate = useNavigate();
  const [courseData, setCourseData] = useState(null);
  const [briefData, setBriefData] = useState(null);
  const [flowFrozen, setFlowFrozen] = useState(false);

  useEffect(() => {
    const storedCourse = localStorage.getItem("courseData");
    const storedBrief = localStorage.getItem("briefData");
    const storedFlowStatus = localStorage.getItem("flowFrozen");

    if (storedCourse) {
      setCourseData(JSON.parse(storedCourse));
    }
    if (storedBrief) {
      setBriefData(JSON.parse(storedBrief));
    }
    if (storedFlowStatus) {
      setFlowFrozen(true);
    }
  }, []);

  const handleExport = () => {
    alert(
      "Export functionality would generate a SCORM/xAPI package for LMS import."
    );
  };

  const handleBackToFlow = () => {
    navigate("/flow");
  };

  const handleBackToBuilder = () => {
    navigate("/builder");
  };

  if (!courseData || !briefData) {
    return (
      <div className="px-4 py-6">
        <div className="bg-white shadow rounded-lg p-6 max-w-5xl mx-auto text-center">
          <p className="text-gray-600">
            No course data available. Please start from the Brief page.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
          >
            Go to Brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      <div className="bg-white shadow rounded-lg p-6 max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Course Preview</h2>
          <div className="flex space-x-2">
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded">
              ✓ Content Frozen
            </span>
            <span
              className={`px-3 py-1 text-sm font-medium rounded ${
                flowFrozen
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {flowFrozen ? "✓ Flow Frozen" : "Flow Draft"}
            </span>
          </div>
        </div>

        <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            Course Overview
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-blue-900">Topic:</span>
              <span className="ml-2 text-blue-800">{briefData.topic}</span>
            </div>
            <div>
              <span className="font-medium text-blue-900">Audience:</span>
              <span className="ml-2 text-blue-800">{briefData.audience}</span>
            </div>
            <div className="col-span-2">
              <span className="font-medium text-blue-900">Learning Goal:</span>
              <span className="ml-2 text-blue-800">
                {briefData.learningGoal}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Modality Tag
          </h3>
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
            Video Intro + Branching Scenario-Based Interactive Exercise
            (Approved)
          </div>
        </div>

        <div className="mb-6 border-b border-gray-200 pb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Intro Script
          </h3>
          <div className="bg-gray-50 p-4 rounded">
            <p className="text-sm text-gray-700">
              {courseData.avatarIntro.script}
            </p>
          </div>
        </div>

        <div className="mb-6 border-b border-gray-200 pb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Knowledge Check
          </h3>
          <div className="space-y-3">
            {courseData.knowledgeCheck.map((q) => (
              <div key={q.id} className="bg-gray-50 p-4 rounded">
                <p className="text-sm font-medium text-gray-900 mb-1">
                  Q{q.id}: {q.question}
                </p>
                <p className="text-xs text-green-700">✓ Answer: {q.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6 border-b border-gray-200 pb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Flow View
          </h3>
          <div className="bg-gray-50 p-4 rounded">
            <div className="flex items-center space-x-3 text-sm text-gray-700">
              <span className="font-medium">Start</span>
              <span>→</span>
              <span>Avatar Intro</span>
              <span>→</span>
              <span>Knowledge Check</span>
              <span>→</span>
              <span>Scenarios (A/B)</span>
              <span>→</span>
              <span>End</span>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Branch paths: Pass/Fail gating with remediation loop on Node 1
            </p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Scenarios
          </h3>
          <div className="space-y-3">
            {courseData.scenarios.map((scenario) => (
              <div key={scenario.id} className="bg-gray-50 p-4 rounded">
                <p className="text-sm font-medium text-gray-900 mb-1">
                  {scenario.title}
                </p>
                <p className="text-xs text-gray-600">{scenario.content}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="flex justify-between items-center">
            <div className="flex space-x-3">
              <button
                onClick={handleBackToBuilder}
                className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded shadow"
              >
                Back to Builder
              </button>
              <button
                onClick={handleBackToFlow}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow"
              >
                Back to Flow
              </button>
            </div>
            <button
              onClick={handleExport}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded shadow font-medium"
            >
              Export for LMS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
