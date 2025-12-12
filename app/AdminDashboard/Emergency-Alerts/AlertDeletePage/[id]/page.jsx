"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiRequest } from "@/app/authservice/page";
import { FaTrash, FaCheckCircle, FaArrowLeft, FaTimes } from "react-icons/fa";

export default function AlertDeletePage() {
    const router = useRouter();
    const params = useParams(); // { id }
    const alertId = params.id;

    const [alert, setAlert] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [showConfirm, setShowConfirm] = useState(false);

    // Fetch alert details
    useEffect(() => {
        const fetchAlert = async () => {
            try {
                const res = await apiRequest(`/emergencies/${alertId}`, {
                    method: "GET",
                    includeAuth: true,
                    timeout: 30000,
                });
                if (res?.data) setAlert(res.data);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch alert details.");
            }
            setLoading(false);
        };

        if (alertId) fetchAlert();
    }, [alertId]);

    // Delete alert
    const handleDelete = async () => {
        try {
            await apiRequest(`/emergencies/deleteEmergency/${alertId}`, {
                method: "DELETE",
                includeAuth: true,
                timeout: 30000,
            });
            setSuccessMsg("Alert deleted successfully.");
            setShowConfirm(false);
            setTimeout(() => router.push("/AdminDashboard/Emergency-Alerts"), 1500);
        } catch (err) {
            console.error(err);
            setError("Failed to delete alert. Try again.");
            setShowConfirm(false);
        }
    };

    if (loading)
        return <p className="text-center mt-4 text-gray-600">Loading...</p>;
    if (error)
        return <p className="text-center mt-4 text-red-600 font-semibold">{error}</p>;

    if (!alert) return null;

    return (
        <div className="flex justify-center p-4 bg-gray-50 min-h-screen">
            <div className="w-full max-w-md bg-white shadow rounded-lg p-6 relative">
                {/* Header */}
                <div className="flex items-center mb-6">
                    <button
                        onClick={() => router.push("/AdminDashboard/Emergency-Alerts")}
                        className="text-gray-600 hover:text-gray-900 mr-2"
                    >
                        <FaArrowLeft size={20} />
                    </button>
                    <h1 className="text-xl font-bold">Delete Alert</h1>
                </div>

                {/* Success Message */}
                {successMsg && (
                    <div className="flex items-center text-green-600 mb-4 font-semibold">
                        <FaCheckCircle className="mr-2" /> {successMsg}
                    </div>
                )}

                {/* Alert Details */}
                <div className="mb-4 text-sm text-gray-700">
                    <p><strong>User:</strong> {alert.user}</p>
                    <p><strong>Emergency Type:</strong> {alert.emergencyType}</p>
                    <p><strong>Priority:</strong> {alert.priority}</p>
                    <p><strong>Status:</strong> {alert.status}</p>
                    <p><strong>Location:</strong> {alert.fullAddress}</p>
                    <p><strong>Details:</strong> {alert.details}</p>
                </div>

                {/* Delete Button */}
                <button
                    onClick={() => setShowConfirm(true)}
                    className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                >
                    <FaTrash /> Delete Alert
                </button>

                {/* Confirmation Modal */}
                {showConfirm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
                        <div className="bg-white rounded-lg shadow-lg w-full max-w-sm p-6">
                            <h2 className="text-lg font-bold mb-4">Confirm Deletion</h2>
                            <p className="mb-6">Do you want to delete this alert?</p>
                            <div className="flex justify-end gap-4">
                                <button
                                    onClick={handleDelete}
                                    className="flex items-center gap-1 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                                >
                                    <FaTrash /> Yes
                                </button>
                                <button
                                    onClick={() => setShowConfirm(false)}
                                    className="flex items-center gap-1 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                                >
                                    <FaTimes /> No
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
