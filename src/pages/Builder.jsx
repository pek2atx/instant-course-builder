import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Builder() {
  const navigate = useNavigate();
  const [briefData, setBriefData] = useState(null);
  const [courseData, setCourseData] = useState({
    avatarIntro: {
      script:
        "Welcome to Crisis Documentation Best Practices for Clinical Care Teams. In high-acuity patient scenarios, every second counts—and so does every word you document. This training will equip you with the skills to capture critical clinical decisions with speed, accuracy, and alignment across medical, operations, and quality assurance perspectives. By the end of this module, you'll be able to create crisis notes that are not only audit-ready but also support safe, timely patient care decisions. Let's ensure your documentation protects both your patients and your team.",
      storyboard:
        'Opening: Avatar in clinical setting with urgency indicators. Cut to: Split-screen showing correct vs. incomplete crisis notes. Visual: Timeline of escalation flow. Close: Avatar emphasizing "speed + accuracy = patient safety."',
    },
    knowledgeCheck: [
      {
        id: 1,
        question:
          "What are the three key components that must be included in every crisis note?",
        answer:
          "Patient status snapshot, clinical decision rationale, and escalation/notification log",
      },
      {
        id: 2,
        question:
          "In a simulated crisis case where a patient's vitals suddenly deteriorate, what is the correct next documentation action?",
        answer:
          "Immediately log timestamp, current vitals, actions taken, and who was notified—before moving to next intervention",
      },
      {
        id: 3,
        question:
          "How do medical, operations, and QA teams use crisis documentation differently?",
        answer:
          "Medical: clinical decision-making; Operations: resource allocation and escalation; QA: compliance verification and audit trail",
      },
      {
        id: 4,
        question:
          "When documenting an urgent escalation, which detail is most critical for audit readiness?",
        answer:
          "Exact timestamp of notification and name/role of person notified",
      },
      {
        id: 5,
        question:
          "What is the primary risk of incomplete crisis documentation in a high-acuity scenario?",
        answer:
          "Care continuity gaps that can lead to delayed treatment, miscommunication, and regulatory non-compliance",
      },
    ],
    scenarios: [
      {
        id: "A",
        title: "Scenario A: Rapid Clinical Deterioration",
        content:
          "A 67-year-old post-surgical patient shows sudden respiratory distress. Vitals are dropping. The on-call physician is 15 minutes away. You need to document the crisis in real-time while coordinating care escalation across nursing, respiratory therapy, and the care coordination team. What do you document first, and how do you ensure alignment across all three perspectives?",
      },
      {
        id: "B",
        title: "Scenario B: Multi-Team Emergency Escalation",
        content:
          "A distributed care team of 100+ clinicians is managing a critical patient transfer during a system outage. Medical, ops, and QA all need live documentation. The patient's family is asking for updates. You have 3 minutes to create a crisis note that satisfies compliance requirements and supports immediate care decisions. What are your priorities?",
      },
    ],
  });

  useEffect(() => {
    const storedBrief = localStorage.getItem("briefData");
    if (storedBrief) {
      setBriefData(JSON.parse(storedBrief));
    }
  }, []);

  const handleEditIntro = () => {
    const newScript = prompt(
      "Edit Avatar Intro Script:",
      courseData.avatarIntro.script
    );
    if (newScript !== null) {
      setCourseData((prev) => ({
        ...prev,
        avatarIntro: { ...prev.avatarIntro, script: newScript },
      }));
    }
  };

  const handleEditQA = (id) => {
    const qa = courseData.knowledgeCheck.find((q) => q.id === id);
    const newQuestion = prompt("Edit Question:", qa.question);
    if (newQuestion !== null) {
      const newAnswer = prompt("Edit Answer:", qa.answer);
      if (newAnswer !== null) {
        setCourseData((prev) => ({
          ...prev,
          knowledgeCheck: prev.knowledgeCheck.map((q) =>
            q.id === id ? { ...q, question: newQuestion, answer: newAnswer } : q
          ),
        }));
      }
    }
  };

  const handleEditScenario = (id) => {
    const scenario = courseData.scenarios.find((s) => s.id === id);
    const newContent = prompt("Edit Scenario Content:", scenario.content);
    if (newContent !== null) {
      setCourseData((prev) => ({
        ...prev,
        scenarios: prev.scenarios.map((s) =>
          s.id === id ? { ...s, content: newContent } : s
        ),
      }));
    }
  };

  const handleConfigureBranching = () => {
    localStorage.setItem("courseData", JSON.stringify(courseData));
    navigate("/flow");
  };

  const handlePreview = () => {
    localStorage.setItem("courseData", JSON.stringify(courseData));
    navigate("/preview");
  };

  return (
    <div className="px-4 py-6">
      <div className="bg-white shadow rounded-lg p-6 max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Course Builder</h2>
          {briefData && (
            <div className="text-sm text-gray-600">
              Topic: <span className="font-medium">{briefData.topic}</span>
            </div>
          )}
        </div>

        <div className="space-y-8">
          <div className="border-b border-gray-200 pb-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-gray-900">
                1. Avatar Intro
              </h3>
              <button
                onClick={handleEditIntro}
                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded"
              >
                Edit
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded">
                <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase">
                  Script
                </h4>
                <p className="text-sm text-gray-700 mb-3">
                  {courseData.avatarIntro.script}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase">
                    Storyboard
                  </h4>
                  <p className="text-xs text-gray-500 italic">
                    {courseData.avatarIntro.storyboard}
                  </p>
                </div>
              </div>
              <div className="bg-gray-200 rounded flex items-center justify-center relative overflow-hidden h-80">
                {/* Stock photo placeholder with Unsplash - healthcare professional in clinical setting */}
                <img
                  src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&h=800&fit=crop&crop=faces,top"
                  alt="Healthcare professional educator"
                  className="w-full h-full object-cover object-top"
                />

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white text-xs font-medium">
                    Avatar Video Preview
                  </p>
                  <p className="text-gray-200 text-xs">
                    Clinical setting with urgency indicators
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-gray-200 pb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              2. Knowledge Check
            </h3>
            <div className="space-y-3">
              {courseData.knowledgeCheck.map((q) => (
                <div key={q.id} className="bg-gray-50 p-4 rounded">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 mb-1">
                        Q{q.id}: {q.question}
                      </p>
                      <p className="text-xs text-gray-600">
                        Answer: {q.answer}
                      </p>
                    </div>
                    <button
                      onClick={() => handleEditQA(q.id)}
                      className="px-3 py-1 text-xs bg-white hover:bg-gray-100 text-gray-700 rounded border border-gray-300 ml-4"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              3. Scenarios
            </h3>
            <div className="space-y-3">
              {courseData.scenarios.map((scenario) => (
                <div key={scenario.id} className="bg-gray-50 p-4 rounded">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 mb-1">
                        {scenario.title}
                      </p>
                      <p className="text-xs text-gray-600">
                        {scenario.content}
                      </p>
                    </div>
                    <button
                      onClick={() => handleEditScenario(scenario.id)}
                      className="px-3 py-1 text-sm bg-white hover:bg-gray-100 text-gray-700 rounded border border-gray-300 ml-4"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Course Actions
            </h3>
            <div className="flex space-x-4">
              <button
                onClick={handleConfigureBranching}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow"
              >
                Configure Branching/Flow
              </button>
              <button
                onClick={handlePreview}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded shadow"
              >
                Course Preview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
