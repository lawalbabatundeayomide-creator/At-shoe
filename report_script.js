// Custom modal (replaces alert)
function alertMessage(message, isSuccess = true) {
    const existing = document.getElementById("customModal");
    if (existing) existing.remove();

    const bgColor = isSuccess ? "bg-emerald-500" : "bg-red-500";
    const title = isSuccess ? "Report Submitted" : "Submission Error";

    const modal = `
        <div id="customModal" class="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div class="bg-white rounded-lg p-6 shadow-2xl max-w-sm w-full">
                <h4 class="text-xl font-bold ${isSuccess ? "text-emerald-600" : "text-red-600"} mb-4">${title}</h4>
                <p class="text-gray-700 mb-6">${message}</p>
                <button onclick="document.getElementById('customModal').remove()"
                    class="w-full py-2 ${bgColor} text-white font-semibold rounded-md hover:opacity-90 transition">
                    Close
                </button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modal);
}

// Handle form submit
document.getElementById("securityReportForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("reporterName").value;
    const type = document.getElementById("activityType").value;
    const details = document.getElementById("details").value;

    console.log("Report submitted:", { name, type, details });

    alertMessage(`Thank you, ${name}. Your report ("${type}") has been submitted. Our security team will investigate.`, true);

    this.reset();
});
