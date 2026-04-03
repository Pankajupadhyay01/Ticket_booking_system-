import { useState } from "react";
import { InputField } from "@/components/InputField";
import { Button } from "@/components/ui/button";
import { createShow } from "@/services/api";
import { handleError } from "@/lib/error-handler";

export const AdminCreateShowPage = () => {
    const [isLoading, setIsLoading] = useState(false)
    const [form, setForm] = useState({
        movieName: "",
        theatreName: "",
        showTime: "",
        totalRows: 5,
        seatsPerRow: 8,
    });

    const handleChange = (key: string, value: any) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const handleSubmit = async () => {
        try {
            setIsLoading(true)
            await createShow(form);
            alert("Show created successfully!");

            setForm({
                movieName: "",
                theatreName: "",
                showTime: "",
                totalRows: 5,
                seatsPerRow: 8,
            });
        } catch (err) {
            handleError(err);
        } finally {
            setIsLoading(false);
        }
    };

    const isFormValid =
        form.movieName.trim() !== "" &&
        form.theatreName.trim() !== "" &&
        form.showTime.trim() !== "" &&
        form.totalRows > 0 &&
        form.seatsPerRow > 0;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all hover:shadow-2xl">
                <div className="bg-black p-8 text-white">
                    <h2 className="text-3xl font-bold tracking-tight">Create New Show</h2>
                </div>

                <div className="p-8 space-y-6">
                    <div className="grid grid-cols-1 gap-6">
                        <InputField
                            label="Movie Title"
                            placeholder="e.g. Inception"
                            value={form.movieName}
                            onChange={(val) => handleChange("movieName", val)}
                        />

                        <InputField
                            label="Theatre Name"
                            placeholder="e.g. Grand Cinema Hall"
                            value={form.theatreName}
                            onChange={(val) => handleChange("theatreName", val)}
                        />

                        <InputField
                            label="Show Date & Time"
                            type="datetime-local"
                            value={form.showTime}
                            onChange={(val) => handleChange("showTime", val)}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <InputField
                                label="Total Rows"
                                type="number"
                                min={1}
                                placeholder="Rows"
                                value={form.totalRows}
                                onChange={(val) => handleChange("totalRows", Number(val))}
                            />
                            <InputField
                                label="Seats Per Row"
                                type="number"
                                min={1}
                                placeholder="Seats"
                                value={form.seatsPerRow}
                                onChange={(val) => handleChange("seatsPerRow", Number(val))}
                            />
                        </div>
                    </div>

                    <Button
                        onClick={handleSubmit}
                        disabled={!isFormValid || isLoading}
                        className="w-full py-6 text-lg font-semibold bg-black  transition-all duration-300 transform active:scale-[0.98] rounded-xl shadow-lg hover:shadow-indigo-500/25"
                    >
                        {isLoading ? (
                            <>
                                <span className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin"></span>
                                Processing...
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                Create Show
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
};