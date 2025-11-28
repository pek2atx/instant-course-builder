import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Flow() {
  const navigate = useNavigate();
  const [flowFrozen, setFlowFrozen] = useState(false);
  const [courseData, setCourseData] = useState(null);

  useEffect(() => {
    const storedCourse = localStorage.getItem('courseData');
    if (storedCourse) {
      setCourseData(JSON.parse(storedCourse));
    }
  }, []);

  const handleFreezeFlow = () => {
    setFlowFrozen(true);
    localStorage.setItem('flowFrozen', 'true');
  };

  const handleBackToBuilder = () => {
    navigate('/builder');
  };

  const handleGoToPreview = () => {
    navigate('/preview');
  };

  return (
    <div className="px-4 py-6">
      <div className="bg-white shadow rounded-lg p-6 max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Studio Flow Editor</h2>
          {flowFrozen && (
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded">
              Flow Frozen
            </span>
          )}
        </div>

        <div className="bg-gray-50 p-8 rounded-lg mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Course Sequence Nodes</h3>
          
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="bg-blue-500 text-white px-4 py-2 rounded font-medium min-w-[100px] text-center">
                Start
              </div>
              <div className="mx-4 text-gray-400">→</div>
              <div className="bg-white border-2 border-blue-500 px-6 py-3 rounded-lg flex-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                  <span className="font-medium">Avatar Intro</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 ml-6">
                  Welcome script and storyboard outline
                </p>
              </div>
            </div>

            <div className="flex items-center ml-12">
              <div className="text-gray-400 text-2xl">↓</div>
            </div>

            <div className="flex items-center">
              <div className="bg-purple-500 text-white px-4 py-2 rounded font-medium min-w-[100px] text-center">
                Node 1
              </div>
              <div className="mx-4 text-gray-400">→</div>
              <div className="bg-white border-2 border-purple-500 px-6 py-3 rounded-lg flex-1">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                  <span className="font-medium">Knowledge Check (Q1–Q5)</span>
                </div>
                <div className="ml-6 space-y-1">
                  <div className="flex items-center text-sm">
                    <span className="text-green-600 mr-2">⇢</span>
                    <span className="text-gray-700">Pass → (Node 2)</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="text-red-600 mr-2">⇠</span>
                    <span className="text-gray-700">Fail → ⟳ Loop back to Node 1</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center ml-12">
              <div className="text-gray-400 text-2xl">↓</div>
            </div>

            <div className="flex items-center">
              <div className="bg-orange-500 text-white px-4 py-2 rounded font-medium min-w-[100px] text-center">
                Node 2
              </div>
              <div className="mx-4 text-gray-400">→</div>
              <div className="bg-white border-2 border-orange-500 px-6 py-3 rounded-lg flex-1">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                  <span className="font-medium">Branch to scenarios:</span>
                </div>
                <div className="ml-6 flex space-x-4">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                    <span className="text-sm">Scenario A</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                    <span className="text-sm">Scenario B</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center ml-12">
              <div className="text-gray-400 text-2xl">↓</div>
            </div>

            <div className="flex items-center">
              <div className="bg-gray-500 text-white px-4 py-2 rounded font-medium min-w-[100px] text-center">
                End
              </div>
              <div className="mx-4 text-gray-400">→</div>
              <div className="bg-white border-2 border-gray-500 px-6 py-3 rounded-lg flex-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-500 rounded-full mr-3"></div>
                  <span className="font-medium">Preview-ready lesson handoff</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Logic Controls</h3>
          <div className="flex flex-wrap gap-3 mb-6">
            <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm font-medium">
              Add Node
            </button>
            <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm font-medium">
              Connect Blocks
            </button>
            <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm font-medium">
              Add Branch
            </button>
            <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm font-medium">
              Add Loop
            </button>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Version:</span>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded">
                {flowFrozen ? 'Frozen' : 'Draft'}
              </span>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleBackToBuilder}
                className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded shadow"
              >
                Back to Builder
              </button>
              {!flowFrozen && (
                <button
                  onClick={handleFreezeFlow}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow"
                >
                  Freeze Flow
                </button>
              )}
              <button
                onClick={handleGoToPreview}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded shadow"
              >
                Go to Preview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
