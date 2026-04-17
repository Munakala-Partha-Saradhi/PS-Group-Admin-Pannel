import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import {
  ArrowLeft, ChevronLeft, ChevronRight, Save, Check,
  Plus, Trash2, TrendingUp, Calendar, Star
} from "lucide-react";
import {
  AVAILABLE_YEARS, AVAILABLE_QUARTERS, getSchemeData
} from "../../utils/schemesConfig";

// ─── STEPS ───────────────────────────────────────────────────────────────────
const STEPS = ["Period & Info", "Segments & Slabs", "AOP & Terms"];

const stepSchemas = [
  Yup.object({
    year: Yup.string().required("Fiscal year is required"),
    quarter: Yup.string().required("Quarter is required"),
    programTitle: Yup.string().required("Program title is required"),
    period: Yup.string().required("Period dates are required"),
    tagline: Yup.string(),
  }),
  Yup.object({}),
  Yup.object({}),
];

// ─── REUSABLE FIELD ───────────────────────────────────────────────────────────
const LF = ({ label, name, as, placeholder, rows = 3, type = "text" }) => (
  <div className="mb-4">
    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">{label}</label>
    <Field
      name={name} as={as} type={type} placeholder={placeholder}
      rows={as === "textarea" ? rows : undefined}
      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-bluetheme focus:ring-1 focus:ring-bluetheme/20 transition bg-white"
    />
    <ErrorMessage name={name} component="p" className="text-red-500 text-xs mt-1 font-medium" />
  </div>
);

// ─── GRADIENT PRESETS ─────────────────────────────────────────────────────────
const GRADIENTS = [
  { label: "Blue", value: ["#173B7A", "#2459B6"] },
  { label: "Dark", value: ["#1a1a2e", "#16213e"] },
  { label: "Emerald", value: ["#064e3b", "#059669"] },
  { label: "Purple", value: ["#4c1d95", "#7c3aed"] },
  { label: "Orange", value: ["#7c2d12", "#ea580c"] },
  { label: "Rose", value: ["#881337", "#e11d48"] },
];

// ─── STEP 1: Period & Info ────────────────────────────────────────────────────
const Step1 = ({ values, setFieldValue }) => (
  <div className="space-y-0">
    <div className="grid grid-cols-2 gap-4 mb-4">
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Fiscal Year *</label>
        <Field as="select" name="year" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme bg-white">
          {AVAILABLE_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
          <option value="2026-27">2026-27</option>
          <option value="2027-28">2027-28</option>
        </Field>
        <ErrorMessage name="year" component="p" className="text-red-500 text-xs mt-1" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Quarter *</label>
        <Field as="select" name="quarter" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme bg-white">
          {AVAILABLE_QUARTERS.map(q => <option key={q.id} value={q.id}>{q.label}</option>)}
        </Field>
        <ErrorMessage name="quarter" component="p" className="text-red-500 text-xs mt-1" />
      </div>
    </div>
    <LF label="Program Title *" name="programTitle" placeholder="e.g. Q1 Incentive Program" />
    <LF label="Period (dates)" name="period" placeholder="e.g. 1st April – 30th June 2026" />
    <LF label="Tagline" name="tagline" placeholder="e.g. ONWARD. TOGETHER. UPWARD." />
    <LF label="Welcome Message" name="welcomeMessage" as="textarea" rows={3} placeholder="Short welcome message..." />
    <LF label="Program Highlight" name="programHighlight" as="textarea" rows={2} placeholder="Key highlight of this scheme..." />
    <LF label="Disclaimer" name="disclaimer" as="textarea" rows={2} placeholder="Legal disclaimer text..." />
    <div className="mb-4">
      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Website</label>
      <Field name="website" placeholder="www.psgroup.in" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-bluetheme bg-white" />
    </div>
  </div>
);

// ─── SLAB ROW ─────────────────────────────────────────────────────────────────
const SlabRow = ({ prefix, onRemove, index }) => (
  <div className="grid grid-cols-5 gap-2 items-center bg-gray-50 border border-gray-200 rounded-xl p-3 group relative">
    <div>
      <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wide mb-1">Tier</label>
      <Field name={`${prefix}.tier`} type="number" min={1} className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm bg-white outline-none focus:border-bluetheme" />
    </div>
    <div className="col-span-2">
      <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wide mb-1">Units / Area Label</label>
      <Field name={`${prefix}.units`} placeholder="e.g. 1–5 Units" className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm bg-white outline-none focus:border-bluetheme" />
    </div>
    <div>
      <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wide mb-1">Payout %</label>
      <Field name={`${prefix}.payoutPercentage`} type="number" step="0.1" placeholder="3.5" className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm bg-white outline-none focus:border-bluetheme" />
    </div>
    <div className="flex justify-end">
      <button type="button" onClick={onRemove} className="p-1.5 text-gray-400 hover:text-red-500 border border-gray-200 rounded-lg bg-white opacity-0 group-hover:opacity-100 transition">
        <Trash2 size={13} />
      </button>
    </div>
  </div>
);

// ─── STEP 2: Segments & Slabs ─────────────────────────────────────────────────
const Step2 = ({ values }) => (
  <div>
    <FieldArray name="segments">
      {({ push: pushSeg, remove: removeSeg }) => (
        <div className="space-y-5">
          {(values.segments || []).map((seg, si) => (
            <div key={si} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
              {/* Segment header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-gray-50">
                <span className="text-xs font-bold text-gray-700">Segment {si + 1}</span>
                <button type="button" onClick={() => removeSeg(si)} className="p-1.5 text-gray-400 hover:text-red-500 transition">
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Segment Name</label>
                    <Field name={`segments.${si}.name`} placeholder="e.g. Premium Segment" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-bluetheme" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Badge (optional)</label>
                    <Field name={`segments.${si}.badge`} placeholder="e.g. NEW" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-bluetheme" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Description / Note</label>
                  <Field name={`segments.${si}.note`} placeholder="Short segment description..." className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-bluetheme" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Projects (comma separated)</label>
                  <Field name={`segments.${si}.projectsList`} placeholder="e.g. Sansara, PS One, PS Windsor" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-bluetheme" />
                </div>

                {/* Gradient picker */}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Card Color</label>
                  <div className="flex flex-wrap gap-2">
                    {GRADIENTS.map((g) => {
                      const val = g.value.join(",");
                      const cur = (seg.gradient || []).join(",");
                      return (
                        <button key={g.label} type="button"
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${cur === val ? "border-bluetheme ring-2 ring-bluetheme/20" : "border-gray-200 hover:bg-gray-50"}`}
                        >
                          <span className="w-4 h-4 rounded-full shrink-0" style={{ background: `linear-gradient(135deg, ${g.value[0]}, ${g.value[1]})` }} />
                          {g.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slabs */}
                <div>
                  <p className="text-xs font-bold text-gray-700 border-b border-gray-100 pb-2 mb-3 uppercase tracking-wide">Payout Slabs</p>
                  <FieldArray name={`segments.${si}.slabs`}>
                    {({ push: pushSlab, remove: removeSlab }) => (
                      <div className="space-y-2">
                        {(seg.slabs || []).map((_, ti) => (
                          <SlabRow
                            key={ti}
                            prefix={`segments.${si}.slabs.${ti}`}
                            index={ti}
                            onRemove={() => removeSlab(ti)}
                          />
                        ))}
                        <button type="button"
                          onClick={() => pushSlab({ tier: (seg.slabs?.length || 0) + 1, units: "", payoutPercentage: "", reimbursementPercentage: "NA", reimbursementAmount: "NA" })}
                          className="text-xs font-semibold text-bluetheme flex items-center gap-1 hover:underline mt-1">
                          <Plus size={12} /> Add Slab
                        </button>
                      </div>
                    )}
                  </FieldArray>
                </div>

                {/* Executive Incentive */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Star size={12} className="text-yellow-500" />
                    <p className="text-xs font-bold text-gray-700">Executive Incentive (optional)</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wide mb-1">Amount per Unit (₹)</label>
                      <Field name={`segments.${si}.executiveIncentive.amount`} type="number" placeholder="e.g. 5000"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wide mb-1">Digital Limit (₹)</label>
                      <Field name={`segments.${si}.digitalLimit`} type="number" placeholder="e.g. 50000"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button type="button"
            onClick={() => pushSeg({ name: "", note: "", badge: "", projectsList: "", gradient: ["#173B7A", "#2459B6"], textLight: true, slabs: [{ tier: 1, units: "", payoutPercentage: "", reimbursementPercentage: "NA", reimbursementAmount: "NA" }], executiveIncentive: null, digitalLimit: null })}
            className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-sm font-semibold text-gray-500 hover:text-bluetheme hover:border-blue-200 transition flex items-center justify-center gap-2"
          >
            <Plus size={16} /> Add Segment
          </button>
        </div>
      )}
    </FieldArray>
  </div>
);

// ─── STEP 3: AOP & Terms ─────────────────────────────────────────────────────
const Step3 = ({ values }) => (
  <div className="space-y-8">
    {/* AOP */}
    <div>
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4 flex items-center gap-2">
        <TrendingUp size={14} className="text-orange-400" /> Annual Operating Plan (AOP)
      </h3>
      <FieldArray name="annualOperatingPlan">
        {({ push, remove }) => (
          <div className="space-y-2">
            {(values.annualOperatingPlan || []).map((_, i) => (
              <div key={i} className="grid grid-cols-3 gap-3 items-center bg-gray-50 border border-gray-200 rounded-xl p-3 group">
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wide mb-1">Range</label>
                  <Field name={`annualOperatingPlan.${i}.range`} placeholder="e.g. 1–10 Units" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wide mb-1">Payout %</label>
                  <Field name={`annualOperatingPlan.${i}.payout`} type="number" step="0.1" placeholder="3.5" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme" />
                </div>
                <div className="flex justify-end">
                  <button type="button" onClick={() => remove(i)} className="p-1.5 text-gray-400 hover:text-red-500 border border-gray-200 rounded-lg bg-white opacity-0 group-hover:opacity-100 transition">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => push({ range: "", payout: "" })}
              className="text-xs font-semibold text-bluetheme flex items-center gap-1 hover:underline">
              <Plus size={12} /> Add AOP Row
            </button>
          </div>
        )}
      </FieldArray>
    </div>

    {/* Terms & Conditions */}
    <div>
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">
        Terms & Conditions
      </h3>
      <FieldArray name="termsAndConditions">
        {({ push, remove }) => (
          <div className="space-y-2">
            {(values.termsAndConditions || []).map((_, i) => (
              <div key={i} className="flex gap-2 items-start group">
                <span className="shrink-0 w-5 h-5 mt-2.5 rounded-full bg-orange-100 text-orange-500 text-[9px] font-black flex items-center justify-center">{i + 1}</span>
                <Field name={`termsAndConditions.${i}.condition`} as="textarea" rows={2} placeholder="Term or condition text..." className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white outline-none focus:border-bluetheme resize-none" />
                <button type="button" onClick={() => remove(i)} className="p-1.5 mt-1.5 text-gray-400 hover:text-red-500 border border-gray-200 rounded-lg bg-white opacity-0 group-hover:opacity-100 transition shrink-0">
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
            <button type="button" onClick={() => push({ condition: "" })}
              className="text-xs font-semibold text-bluetheme flex items-center gap-1 hover:underline mt-1">
              <Plus size={12} /> Add Term
            </button>
          </div>
        )}
      </FieldArray>
    </div>
  </div>
);

// ─── MAIN FORM ────────────────────────────────────────────────────────────────
const SchemeForm = () => {
  const navigate = useNavigate();
  const { year, quarter } = useParams();            // /schemes/:year/:quarter/edit
  const isEdit = Boolean(year && quarter);
  const [step, setStep] = useState(0);

  // Pre-fetch existing data if editing
  const existing = isEdit ? getSchemeData(decodeURIComponent(year), quarter) : null;

  const buildInitial = (data) => ({
    year: year ? decodeURIComponent(year) : AVAILABLE_YEARS[0],
    quarter: quarter || "Q1",
    programTitle: data?.programTitle || "",
    period: data?.period || "",
    tagline: data?.tagline || "",
    welcomeMessage: data?.welcomeMessage || "",
    programHighlight: data?.programHighlight || "",
    disclaimer: data?.disclaimer || "",
    website: data?.contactInfo?.website || "www.psgroup.in",
    segments: (data?.segments || []).map(seg => ({
      ...seg,
      projectsList: Object.values(seg.projects || {}).flat().join(", "),
    })),
    annualOperatingPlan: data?.annualOperatingPlan || [],
    termsAndConditions: data?.termsAndConditions || [],
  });

  const handleSubmit = (values) => {
    console.log("Scheme saved:", values);
    toast.success(isEdit ? "Scheme updated!" : "Scheme created!");
    navigate("/schemes");
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header — matches Schemes gradient style */}
      <div className="px-4 pt-6 pb-4 shrink-0">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={() => navigate("/schemes")}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition shrink-0">
            <ArrowLeft size={18} className="text-white" />
          </button>
          <div>
            <h1 className="font-playfair font-bold text-xl text-white leading-tight">
              {isEdit ? `Edit: ${existing?.programTitle || `${year} · ${quarter}`}` : "New Scheme"}
            </h1>
            <p className="text-white/50 text-xs mt-0.5">
              {isEdit ? "Update scheme details" : "Create a new incentive scheme"}
            </p>
          </div>
        </div>

        {/* Step tabs */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1 scrollbar-hide">
          {STEPS.map((label, i) => (
            <button key={i} type="button" onClick={() => setStep(i)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition border
                ${i === step ? "bg-white text-bluetheme border-white" :
                  i < step ? "bg-white/20 text-white border-white/30" : "bg-white/10 text-white/50 border-white/10"}`}>
              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] ${i === step ? "bg-bluetheme text-white" : i < step ? "bg-white/30 text-white" : "bg-white/10 text-white/40"}`}>
                {i < step ? <Check size={10} /> : i + 1}
              </span>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* White scroll area */}
      <div className="flex-1 min-h-0 bg-white rounded-t-2xl overflow-hidden">
        <div className="h-full overflow-y-auto scrollbar-hide px-4 sm:px-6 py-6">
          <Formik
            initialValues={buildInitial(existing)}
            validationSchema={stepSchemas[step]}
            enableReinitialize
            onSubmit={(values) => {
              if (step < STEPS.length - 1) { setStep(step + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }
              else handleSubmit(values);
            }}
          >
            {({ values, setFieldValue }) => (
              <Form className="max-w-3xl">
                <div className="mb-6">
                  <h2 className="text-base font-bold text-gray-900 mb-5" style={{ fontFamily: "Playfair Display, serif" }}>
                    {STEPS[step]}
                  </h2>
                  {step === 0 && <Step1 values={values} setFieldValue={setFieldValue} />}
                  {step === 1 && <Step2 values={values} />}
                  {step === 2 && <Step3 values={values} />}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                  <button type="button"
                    onClick={() => step === 0 ? navigate("/schemes") : setStep(step - 1)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition border border-gray-200">
                    <ChevronLeft size={16} /> {step === 0 ? "Cancel" : "Previous"}
                  </button>
                  <button type="submit"
                    className="flex items-center gap-2 bg-bluetheme text-white px-7 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-800 transition shadow-lg shadow-bluetheme/20">
                    {step < STEPS.length - 1
                      ? <> Next <ChevronRight size={16} /> </>
                      : <> <Save size={15} /> {isEdit ? "Save Changes" : "Create Scheme"} </>
                    }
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

export default SchemeForm;
