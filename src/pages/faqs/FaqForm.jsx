import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import {
  ArrowLeft, Save, Plus, Trash2, ChevronLeft,
  Send, LayoutGrid, HelpCircle, Shield, Presentation, FileCheck, Package
} from "lucide-react";

// The same modules data from Faqs.jsx — used to pre-fill when editing
const MODULES_DATA = [
  {
    id: 1,
    name: "Marketing Collaterals",
    description: "Brochures, banners, and promotional materials",
    iconName: "Send",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    route: "/faqs/marketing",
    totalFile: 10,
  },
  {
    id: 2,
    name: "RERA",
    description: "Regulatory compliance and RERA documentation",
    iconName: "LayoutGrid",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    totalFile: 10,
  },
  {
    id: 3,
    name: "Project FAQ",
    description: "Common questions and answers about projects",
    iconName: "HelpCircle",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    totalFile: 10,
  },
  {
    id: 4,
    name: "Brokerage Policies",
    description: "Commission structure and brokerage guidelines",
    iconName: "Shield",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    totalFile: 0,
  },
  {
    id: 5,
    name: "Pitch Decks",
    description: "Presentation decks for client meetings",
    iconName: "Presentation",
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    totalFile: 0,
  },
  {
    id: 6,
    name: "Legal Forms",
    description: "Agreements, contracts and legal documents",
    iconName: "FileCheck",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
    totalFile: 0,
  },
];

const ICON_OPTIONS = [
  { label: "Send", value: "Send" },
  { label: "Grid", value: "LayoutGrid" },
  { label: "Help Circle", value: "HelpCircle" },
  { label: "Shield", value: "Shield" },
  { label: "Presentation", value: "Presentation" },
  { label: "File Check", value: "FileCheck" },
  { label: "Package", value: "Package" },
];

const COLOR_OPTIONS = [
  { label: "Emerald", bg: "bg-emerald-50", color: "text-emerald-600" },
  { label: "Amber", bg: "bg-amber-50", color: "text-amber-600" },
  { label: "Violet", bg: "bg-violet-50", color: "text-violet-600" },
  { label: "Blue", bg: "bg-blue-50", color: "text-blue-600" },
  { label: "Green", bg: "bg-green-50", color: "text-green-600" },
  { label: "Orange", bg: "bg-orange-50", color: "text-orange-600" },
  { label: "Rose", bg: "bg-rose-50", color: "text-rose-600" },
];

const schema = Yup.object({
  name: Yup.string().required("Module name is required"),
  description: Yup.string().required("Description is required"),
});

const LabelField = ({ label, name, as, placeholder, rows = 3 }) => (
  <div className="mb-5">
    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">{label}</label>
    <Field
      name={name} as={as} placeholder={placeholder}
      rows={as === "textarea" ? rows : undefined}
      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-bluetheme focus:ring-1 focus:ring-bluetheme/20 transition bg-white"
    />
    <ErrorMessage name={name} component="p" className="text-red-500 text-xs mt-1 font-medium" />
  </div>
);

const FaqForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id) && id !== "new";

  // In edit mode, find the module by id
  const existing = isEdit ? MODULES_DATA.find((m) => String(m.id) === String(id)) : null;

  const initialValues = existing ? {
    name: existing.name,
    description: existing.description,
    route: existing.route || "",
    iconName: existing.iconName || "Package",
    iconBg: existing.iconBg || "bg-blue-50",
    iconColor: existing.iconColor || "text-blue-600",
    totalFile: existing.totalFile ?? 0,
    faqs: [],
  } : {
    name: "",
    description: "",
    route: "",
    iconName: "Package",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    totalFile: 0,
    faqs: [{ question: "", answer: "" }],
  };

  const handleSubmit = (values) => {
    // In a real app, this would call an API
    console.log("Saving module:", values);
    toast.success(isEdit ? `"${values.name}" updated!` : `"${values.name}" created!`);
    navigate("/faqs");
  };

  return (
    <div className="h-full w-full flex flex-col px-4 sm:px-6 pt-6 text-white">
      {/* Header — matches Faqs.jsx gradient header style */}
      <div className="shrink-0 mb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/faqs")}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors shrink-0"
          >
            <ArrowLeft size={18} className="text-white" />
          </button>
          <div>
            <h1 className="font-playfair font-bold text-2xl text-white leading-tight">
              {isEdit ? `Edit: ${existing?.name || "Module"}` : "New Module"}
            </h1>
            <p className="text-white/60 text-xs">
              {isEdit ? "Update module details below" : "Add a new training module"}
            </p>
          </div>
        </div>
      </div>

      {/* White content sheet */}
      <div className="relative flex-1 min-h-0 bg-white rounded-t-2xl overflow-hidden">
        <div className="h-full overflow-y-auto scrollbar-hide px-4 sm:px-6 py-6">

          <Formik
            initialValues={initialValues}
            validationSchema={schema}
            enableReinitialize
            onSubmit={handleSubmit}
          >
            {({ values, setFieldValue }) => (
              <Form className="max-w-2xl">

                {/* Basic Info */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 mb-5">
                  <h2 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-3 mb-5 uppercase tracking-wide">
                    Module Details
                  </h2>

                  <LabelField label="Module Name *" name="name" placeholder="e.g. Marketing Collaterals" />
                  <LabelField label="Description *" name="description" as="textarea" rows={2} placeholder="Short description of this module..." />
                  <LabelField label="Route (optional)" name="route" placeholder="e.g. /faqs/marketing" />

                  <div className="mb-5">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Total Files</label>
                    <Field name="totalFile" type="number" min={0} className="w-32 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme bg-white" />
                  </div>
                </div>

                {/* Icon & Color */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 mb-5">
                  <h2 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-3 mb-5 uppercase tracking-wide">
                    Icon & Color
                  </h2>

                  <div className="mb-5">
                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Icon</label>
                    <div className="flex flex-wrap gap-2">
                      {ICON_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setFieldValue("iconName", opt.value)}
                          className={`px-3 py-2 rounded-lg text-xs font-medium border transition ${values.iconName === opt.value ? "bg-bluetheme text-white border-bluetheme" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Color Theme</label>
                    <div className="flex flex-wrap gap-3">
                      {COLOR_OPTIONS.map((opt) => (
                        <button
                          key={opt.bg}
                          type="button"
                          onClick={() => { setFieldValue("iconBg", opt.bg); setFieldValue("iconColor", opt.color); }}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition ${values.iconBg === opt.bg ? "border-bluetheme ring-2 ring-bluetheme/20" : "border-gray-200 hover:bg-gray-50"}`}
                        >
                          <span className={`w-4 h-4 rounded-full ${opt.bg} border border-gray-200`} />
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {/* Live preview */}
                    <div className="mt-4 flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${values.iconBg}`}>
                        <Package size={20} className={values.iconColor} />
                      </div>
                      <span className="text-xs text-gray-400">Preview icon style</span>
                    </div>
                  </div>
                </div>

                {/* FAQs list — only for new modules */}
                {!isEdit && (
                  <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 mb-5">
                    <h2 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-3 mb-5 uppercase tracking-wide">
                      FAQ Items
                    </h2>
                    <FieldArray name="faqs">
                      {({ push, remove }) => (
                        <div className="space-y-4">
                          {values.faqs.map((_, i) => (
                            <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-4 relative group">
                              <button
                                type="button"
                                onClick={() => remove(i)}
                                className="absolute top-2 right-2 p-1.5 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition border border-gray-200 rounded-lg bg-white"
                              >
                                <Trash2 size={12} />
                              </button>
                              <div className="mb-3">
                                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Question</label>
                                <Field name={`faqs.${i}.question`} placeholder="e.g. What documents are required?" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Answer</label>
                                <Field name={`faqs.${i}.answer`} as="textarea" rows={3} placeholder="Detailed answer..." className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme resize-none" />
                              </div>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => push({ question: "", answer: "" })}
                            className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm font-medium text-gray-500 hover:text-bluetheme hover:border-blue-200 transition flex items-center justify-center gap-2"
                          >
                            <Plus size={16} /> Add FAQ Item
                          </button>
                        </div>
                      )}
                    </FieldArray>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between bg-white border border-gray-100 rounded-2xl shadow-sm p-4">
                  <button
                    type="button"
                    onClick={() => navigate("/faqs")}
                    className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
                  >
                    <ChevronLeft size={16} /> Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 bg-bluetheme text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-blue-800 transition shadow-lg shadow-bluetheme/20"
                  >
                    <Save size={16} /> {isEdit ? "Save Changes" : "Create Module"}
                  </button>
                </div>

              </Form>
            )}
          </Formik>

        </div>
      </div>
    </div>
  );
};

export default FaqForm;
